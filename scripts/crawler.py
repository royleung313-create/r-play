#!/usr/bin/env python3
"""
R! Play — Step 2 Automated Hong Kong Parent-Child Activity Crawler & AI Pipeline
Zero-cost, zero-manual daily automation for GitHub Actions + Cloudflare Pages.

Pipeline:
1. Multi-source fetching:
   - Official Hong Kong Cultural / LCSD feeds & cultural landmarks (PMQ, WestK, The Mills)
   - Small studios & workshops (art-mate, Eventbrite HK)
   - Local Hong Kong parent-child news & pop-up radar (Google News RSS HK)
   - Curated evergreen HK venues (parks, farms, BBQ, museums) with live URL health check
2. Deep page inspection:
   - Extracts real cover image (og:image / twitter:image)
   - Extracts real embedded Facebook, Instagram, WhatsApp, and phone links from HTML
3. 3-Tier AI Cleaning & Structuring Fallback Chain:
   - Primary: Google AI Studio (Gemini 2.5 Flash)
   - Fallback 1: Groq (Llama 3.3 70B)
   - Fallback 2: Cloudflare Workers AI (Llama 3.1 8B)
   - Safety net: Rule-based parser if all API keys are missing/exhausted
4. Live Link Validator:
   - Verifies booking_url, facebook, instagram, and image_url
   - Automatically strips any dead (404/410/invalid) links so frontend NEVER displays broken buttons
5. Hong Kong Lands Department Official ALS Geocoding API (100% Free, Zero API Key)
6. Auto-Expiry & Missing-Item Lifecycle + status.json generation for 3-Tap Secret Monitor
"""

import hashlib
import json
import os
import re
import time
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple
from urllib.parse import quote, urljoin, urlparse

import requests
from bs4 import BeautifulSoup

# Paths
ROOT_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT_DIR / "data"
ACTIVITIES_FILE = DATA_DIR / "activities.json"
STATUS_FILE = DATA_DIR / "status.json"
EVERGREEN_FILE = DATA_DIR / "evergreen_venues.json"
GEOCODE_CACHE_FILE = DATA_DIR / "geocode_cache.json"

HKT = timezone(timedelta(hours=8))
NOW_HKT = datetime.now(HKT)
TODAY_STR = NOW_HKT.strftime("%Y-%m-%d")

VALID_CATEGORIES = {
    "diy", "cooking", "art", "playroom", "farm", "bbq", "park", "exhibition"
}

HK_DISTRICTS = [
    "中西區", "灣仔區", "東區", "南區",
    "油尖旺區", "深水埗區", "九龍城區", "黃大仙區", "觀塘區",
    "葵青區", "荃灣區", "屯門區", "元朗區", "北區", "大埔區", "沙田區", "西貢區", "離島區"
]

# District centroids (fallback ONLY when HK Lands Dept ALS API returns no exact match)
DISTRICT_CENTROIDS = {
    "中西區": (22.2819, 114.1583),
    "灣仔區": (22.2770, 114.1723),
    "東區": (22.2841, 114.2241),
    "南區": (22.2473, 114.1588),
    "油尖旺區": (22.3116, 114.1707),
    "深水埗區": (22.3307, 114.1622),
    "九龍城區": (22.3282, 114.1916),
    "黃大仙區": (22.3420, 114.1930),
    "觀塘區": (22.3133, 114.2258),
    "葵青區": (22.3549, 114.1261),
    "荃灣區": (22.3713, 114.1141),
    "屯門區": (22.3916, 113.9771),
    "元朗區": (22.4445, 114.0222),
    "北區": (22.4947, 114.1381),
    "大埔區": (22.4508, 114.1642),
    "沙田區": (22.3871, 114.1953),
    "西貢區": (22.3814, 114.2705),
    "離島區": (22.2611, 113.9461),
}

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) "
        "Chrome/128.0.0.0 Safari/537.36"
    ),
    "Accept-Language": "zh-HK,zh-TW;q=0.9,zh;q=0.8,en;q=0.7",
}

SESSION = requests.Session()
SESSION.headers.update(HEADERS)

# Runtime telemetry for status.json
TELEMETRY = {
    "dead_links_removed": 0,
    "expired_removed": 0,
    "ai_calls": 0,
    "geocoded_als": 0,
    "ai_nodes": {
        "gemini": {"name": "Google AI Studio (Gemini)", "role": "主力", "status": "standby", "latency_ms": None, "error": None},
        "groq": {"name": "Groq (Llama 3.3)", "role": "第一後備", "status": "standby", "latency_ms": None, "error": None},
        "cloudflare": {"name": "Cloudflare Workers AI", "role": "第二後備", "status": "standby", "latency_ms": None, "error": None},
    },
    "active_ai_provider": "規則備援模式（未設定 AI Key）",
    "fallback_triggered": False,
}


def make_id(prefix: str, seed: str) -> str:
    h = hashlib.md5(seed.encode("utf-8")).hexdigest()[:10]
    return f"{prefix}-{h}"


def safe_get(url: str, timeout: int = 12) -> Optional[requests.Response]:
    try:
        resp = SESSION.get(url, timeout=timeout, allow_redirects=True)
        return resp
    except Exception:
        return None


# =========================================================
# 1. LIVE LINK & SOCIAL MEDIA VALIDATOR
#    Strictly strips broken/404/placeholder links -> None
# =========================================================
SOCIAL_BLOCKLIST = {
    "sharer", "share", "share.php", "intent", "dialog", "plugins",
    "tr", "login", "privacy", "policies", "explore", "p", "reel", "stories",
    "accounts", "about", "help", "watch", "groups"
}


def normalize_facebook_url(raw: Optional[str]) -> Optional[str]:
    if not raw or not isinstance(raw, str):
        return None
    val = raw.strip()
    if not val or "_demo" in val.lower() or "example.com" in val.lower():
        return None
    if not val.startswith("http"):
        slug = val.strip("/@ ")
        if not re.match(r"^[a-zA-Z0-9._-]{3,80}$", slug) or slug.lower() in SOCIAL_BLOCKLIST:
            return None
        val = f"https://www.facebook.com/{slug}/"
    parsed = urlparse(val)
    host = parsed.netloc.lower()
    if not any(d in host for d in ("facebook.com", "fb.com", "fb.me")):
        return None
    path_parts = [p for p in parsed.path.split("/") if p]
    if not path_parts or path_parts[0].lower() in SOCIAL_BLOCKLIST:
        return None
    # Clean tracking query params
    clean_path = "/" + "/".join(path_parts[:2]) + "/"
    return f"https://www.facebook.com{clean_path}"


def normalize_instagram_handle(raw: Optional[str]) -> Optional[str]:
    if not raw or not isinstance(raw, str):
        return None
    val = raw.strip()
    if not val or "_demo" in val.lower() or "example.com" in val.lower():
        return None
    if val.startswith("http"):
        parsed = urlparse(val)
        if "instagram.com" not in parsed.netloc.lower():
            return None
        parts = [p for p in parsed.path.split("/") if p]
        if not parts:
            return None
        handle = parts[0]
    else:
        handle = val.lstrip("@").strip("/ ")
    if handle.lower() in SOCIAL_BLOCKLIST:
        return None
    if not re.match(r"^[a-zA-Z0-9._]{2,30}$", handle):
        return None
    return handle


def normalize_phone(raw: Optional[str]) -> Optional[str]:
    if not raw or not isinstance(raw, str):
        return None
    digits = re.sub(r"[^0-9]", "", raw)
    if digits.startswith("852") and len(digits) == 11:
        digits = digits[3:]
    if len(digits) != 8 or digits[0] not in "23456789":
        return None
    return f"{digits[:4]} {digits[4:]}"


def normalize_whatsapp(raw: Optional[str]) -> Optional[str]:
    if not raw or not isinstance(raw, str):
        return None
    digits = re.sub(r"[^0-9]", "", raw)
    if len(digits) == 8 and digits[0] in "456789":
        return "852" + digits
    if digits.startswith("852") and len(digits) == 11 and digits[3] in "456789":
        return digits
    return None


def check_url_alive(url: str, is_social: bool = False) -> bool:
    """
    Lightweight live link health checker.
    - Hard fails on 404 / 410 / DNS errors / dead pages.
    - For Facebook/Instagram, datacenter IPs often hit login walls (302/400/429),
      so only treat explicit 404/410 or explicit 'content isn't available' as dead.
    """
    try:
        resp = SESSION.head(url, timeout=8, allow_redirects=True)
        code = resp.status_code
        if code in (404, 410, 451):
            return False
        if code == 405 or (is_social and code >= 400):
            # Retry with lightweight GET
            resp = SESSION.get(url, timeout=8, allow_redirects=True, stream=True)
            code = resp.status_code
            if code in (404, 410, 451):
                return False
            if is_social:
                # Inspect first 4KB for explicit deleted page signals
                chunk = next(resp.iter_content(4096), b"").decode("utf-8", errors="ignore").lower()
                if "page isn't available" in chunk or "sorry, this page isn't available" in chunk:
                    return False
                # Login wall or rate limit on Meta does not mean the page is dead
                return True
        if code >= 500:
            return False
        return True
    except Exception:
        return False


def validate_and_clean_contact(contact: Dict[str, Any], scraped_links: Optional[Dict[str, Optional[str]]] = None) -> Dict[str, Any]:
    """
    Ensures ONLY real, valid contact links survive. Any broken/invalid link is set to None.
    """
    scraped_links = scraped_links or {}
    out = {
        "organizer": (contact.get("organizer") or "").strip() or None,
        "booking_url": (contact.get("booking_url") or "").strip() or None,
        "phone": normalize_phone(contact.get("phone") or scraped_links.get("phone")),
        "whatsapp": normalize_whatsapp(contact.get("whatsapp") or scraped_links.get("whatsapp")),
        "facebook": normalize_facebook_url(contact.get("facebook") or scraped_links.get("facebook")),
        "instagram": normalize_instagram_handle(contact.get("instagram") or scraped_links.get("instagram")),
    }

    # Check booking_url
    if out["booking_url"]:
        if not out["booking_url"].startswith("http") or not check_url_alive(out["booking_url"], is_social=False):
            out["booking_url"] = None
            TELEMETRY["dead_links_removed"] += 1

    # Check Facebook link
    if out["facebook"]:
        if not check_url_alive(out["facebook"], is_social=True):
            out["facebook"] = None
            TELEMETRY["dead_links_removed"] += 1

    # Check Instagram link
    if out["instagram"]:
        ig_url = f"https://www.instagram.com/{out['instagram']}/"
        if not check_url_alive(ig_url, is_social=True):
            out["instagram"] = None
            TELEMETRY["dead_links_removed"] += 1

    return out


# =========================================================
# 2. PAGE METADATA & REAL IMAGE + SOCIAL LINK SCRAPER
# =========================================================
def inspect_activity_page(url: str) -> Dict[str, Any]:
    """
    Visits an activity page to extract:
    - clean readable text (for AI)
    - real cover photo (og:image / twitter:image)
    - real embedded Facebook / Instagram / WhatsApp / tel: links from HTML
    """
    info: Dict[str, Any] = {
        "text": "",
        "image_url": None,
        "facebook": None,
        "instagram": None,
        "whatsapp": None,
        "phone": None,
        "final_url": url,
    }
    resp = safe_get(url, timeout=12)
    if not resp or resp.status_code >= 400:
        return info

    info["final_url"] = resp.url
    soup = BeautifulSoup(resp.text, "lxml")

    # Extract real cover photo
    for meta_key, meta_val in [
        ("property", "og:image"),
        ("name", "twitter:image"),
        ("property", "og:image:secure_url"),
    ]:
        tag = soup.find("meta", attrs={meta_key: meta_val})
        if tag and tag.get("content"):
            img = urljoin(resp.url, tag["content"].strip())
            if img.startswith("http") and not any(bad in img.lower() for bad in ("logo", "favicon", "placeholder", "1x1", "pixel")):
                info["image_url"] = img
                break

    # Extract real social & contact links directly from HTML <a> tags
    for a in soup.find_all("a", href=True):
        href = a["href"].strip()
        low = href.lower()
        if not info["facebook"] and ("facebook.com/" in low or "fb.com/" in low):
            fb = normalize_facebook_url(href)
            if fb:
                info["facebook"] = fb
        elif not info["instagram"] and "instagram.com/" in low:
            ig = normalize_instagram_handle(href)
            if ig:
                info["instagram"] = ig
        elif not info["whatsapp"] and ("wa.me/" in low or "api.whatsapp.com" in low):
            m = re.search(r"(?:wa\.me/|phone=)(\+?852)?(\d{8})", low)
            if m:
                info["whatsapp"] = normalize_whatsapp(m.group(2))
        elif not info["phone"] and low.startswith("tel:"):
            info["phone"] = normalize_phone(href)

    # Extract clean main text for AI (strip scripts/nav/footer)
    for tag in soup(["script", "style", "noscript", "svg", "iframe"]):
        tag.decompose()
    raw_text = re.sub(r"\s+", " ", soup.get_text(" ", strip=True))
    info["text"] = raw_text[:3200]
    return info


# =========================================================
# 3. MULTI-SOURCE CRAWLERS (0-COST, DIVERSIFIED HK SOURCES)
# =========================================================
def fetch_google_news_rss(query: str, source_label: str, limit: int = 8) -> Tuple[List[Dict[str, Any]], Dict[str, Any]]:
    """
    Uses Google News HK RSS (100% free, zero API key) to capture latest HK parent-child
    pop-ups, small studios, DIY workshops, farms, and BBQ guides from HK media.
    """
    rss_url = f"https://news.google.com/rss/search?q={quote(query)}&hl=zh-HK&gl=HK&ceid=HK:zh-Hant"
    items: List[Dict[str, Any]] = []
    resp = safe_get(rss_url, timeout=14)
    if not resp or resp.status_code != 200:
        return [], {
            "name": source_label,
            "type": "香港親子情報 RSS",
            "status": "err",
            "fetched": 0,
            "message": f"HTTP {resp.status_code if resp else 'Timeout'}",
        }

    try:
        root = ET.fromstring(resp.content)
        for entry in root.findall(".//item")[:limit]:
            title = (entry.findtext("title") or "").strip()
            link = (entry.findtext("link") or "").strip()
            pub_date = (entry.findtext("pubDate") or "").strip()
            desc_html = entry.findtext("description") or ""
            desc = BeautifulSoup(desc_html, "lxml").get_text(" ", strip=True)
            source_el = entry.find("source")
            pub_name = source_el.text.strip() if source_el is not None and source_el.text else source_label

            # Clean trailing " - MediaName" from title
            clean_title = re.sub(r"\s*[-–|]\s*[^-–|]{2,25}$", "", title).strip()
            if not clean_title or not link:
                continue

            items.append({
                "raw_title": clean_title,
                "raw_url": link,
                "raw_desc": desc,
                "pub_date": pub_date,
                "source_name": pub_name,
                "hint_type": source_label,
            })

        return items, {
            "name": source_label,
            "type": "香港親子情報 RSS",
            "status": "ok" if items else "warn",
            "fetched": len(items),
            "message": f"HTTP 200 OK（抓到 {len(items)} 條候補）",
        }
    except Exception as e:
        return [], {
            "name": source_label,
            "type": "香港親子情報 RSS",
            "status": "err",
            "fetched": 0,
            "message": f"解析失敗: {str(e)[:60]}",
        }


def fetch_pmq_events(limit: int = 6) -> Tuple[List[Dict[str, Any]], Dict[str, Any]]:
    """
    Scrapes PMQ 元創方 official events/workshops page (hub for small HK indie studios).
    """
    url = "https://www.pmq.org.hk/events/?lang=ch"
    resp = safe_get(url, timeout=14)
    if not resp or resp.status_code != 200:
        return [], {
            "name": "PMQ 元創方工作坊",
            "type": "文創地標官網",
            "status": "warn",
            "fetched": 0,
            "message": f"暫無法連線 (HTTP {resp.status_code if resp else 'Timeout'})",
        }

    soup = BeautifulSoup(resp.text, "lxml")
    results: List[Dict[str, Any]] = []
    seen = set()

    for a in soup.find_all("a", href=True):
        href = urljoin(url, a["href"])
        if "/event/" not in href or href in seen:
            continue
        title = a.get_text(" ", strip=True)
        if len(title) < 5:
            continue
        seen.add(href)
        results.append({
            "raw_title": title[:120],
            "raw_url": href,
            "raw_desc": f"PMQ 元創方活動/工作坊：{title}，地點：中環鴨巴甸街 35 號 PMQ 元創方。",
            "source_name": "PMQ 元創方",
            "hint_type": "diy",
        })
        if len(results) >= limit:
            break

    return results, {
        "name": "PMQ 元創方工作坊",
        "type": "文創地標官網",
        "status": "ok" if results else "warn",
        "fetched": len(results),
        "message": f"HTTP 200 OK（找到 {len(results)} 項活動）",
    }


def fetch_artmate_family(limit: int = 8) -> Tuple[List[Dict[str, Any]], Dict[str, Any]]:
    """
    Scrapes art-mate (major HK ticketing platform for indie art/drama/music/parent-child workshops).
    """
    url = "https://www.art-mate.net/doc/category/family"
    resp = safe_get(url, timeout=14)
    if not resp or resp.status_code != 200:
        return [], {
            "name": "art-mate 親子工作坊",
            "type": "小型工作室票務",
            "status": "warn",
            "fetched": 0,
            "message": f"暫無法連線 (HTTP {resp.status_code if resp else 'Timeout'})",
        }

    soup = BeautifulSoup(resp.text, "lxml")
    results: List[Dict[str, Any]] = []
    seen = set()

    for a in soup.find_all("a", href=True):
        href = urljoin(url, a["href"])
        if "/doc/" not in href or "/category/" in href or href in seen:
            continue
        if not re.search(r"/doc/\d+", href):
            continue
        title = a.get_text(" ", strip=True)
        if len(title) < 5:
            continue
        seen.add(href)
        results.append({
            "raw_title": title[:120],
            "raw_url": href,
            "raw_desc": f"art-mate 親子活動/工作坊：{title}",
            "source_name": "art-mate",
            "hint_type": "diy",
        })
        if len(results) >= limit:
            break

    return results, {
        "name": "art-mate 親子工作坊",
        "type": "小型工作室票務",
        "status": "ok" if results else "warn",
        "fetched": len(results),
        "message": f"HTTP 200 OK（找到 {len(results)} 項活動）",
    }


def fetch_westk_events(limit: int = 6) -> Tuple[List[Dict[str, Any]], Dict[str, Any]]:
    """
    Scrapes West Kowloon Cultural District (西九文化區) What's On page.
    """
    url = "https://www.westk.hk/tc/events"
    resp = safe_get(url, timeout=14)
    if not resp or resp.status_code != 200:
        return [], {
            "name": "西九文化區活動",
            "type": "文創地標官網",
            "status": "warn",
            "fetched": 0,
            "message": f"暫無法連線 (HTTP {resp.status_code if resp else 'Timeout'})",
        }

    soup = BeautifulSoup(resp.text, "lxml")
    results: List[Dict[str, Any]] = []
    seen = set()

    for a in soup.find_all("a", href=True):
        href = urljoin(url, a["href"])
        if "/tc/event/" not in href or href in seen:
            continue
        title = a.get_text(" ", strip=True)
        if len(title) < 5:
            continue
        seen.add(href)
        results.append({
            "raw_title": title[:120],
            "raw_url": href,
            "raw_desc": f"西九文化區活動：{title}，地點：西九龍博物館道西九文化區。",
            "source_name": "西九文化區",
            "hint_type": "exhibition",
        })
        if len(results) >= limit:
            break

    return results, {
        "name": "西九文化區活動",
        "type": "文創地標官網",
        "status": "ok" if results else "warn",
        "fetched": len(results),
        "message": f"HTTP 200 OK（找到 {len(results)} 項活動）",
    }


# =========================================================
# 4. 3-TIER AI CLEANING PIPELINE (Gemini -> Groq -> CF AI)
# =========================================================
AI_SYSTEM_PROMPT = f"""你是香港親子活動資訊編輯（R! Play 專用）。今日香港日期為 {TODAY_STR}。
請閱讀用戶提供的網頁資料，判斷佢係咪一個**香港真實可前往嘅親子活動、工作坊、遊樂場、農莊、BBQ、公園或展覽**。
如果不是香港親子活動（例如純新聞評論、外國旅遊、育兒文章、商品廣告、已過期活動），請回傳 {{"is_valid_hk_family_activity": false}}。

如果是有效活動，請嚴格回傳以下 JSON 格式（不要輸出任何 Markdown 標記或額外解釋）：
{{
  "is_valid_hk_family_activity": true,
  "title": "簡潔吸引嘅繁體中文標題（最多 36 字）",
  "categories": ["由以下 8 個英文代號揀 1-2 個最貼切: diy, cooking, art, playroom, farm, bbq, park, exhibition"],
  "indoor_outdoor": "indoor 或 outdoor 或 both",
  "price_type": "free 或 paid",
  "price_min": 數字（免費填 0，未知收費估合理最低價或填 100）,
  "price_text": "例如：免費入場 / HK$180 / 位 / HK$220 起",
  "district": "必須係香港18區標準名之一（如：元朗區、沙田區、中西區、油尖旺區、荃灣區、觀塘區、大埔區、屯門區、西貢區、灣仔區、九龍城區、東區、南區、深水埗區、黃大仙區、葵青區、北區、離島區）",
  "address": "香港具體地點或地址（方便用香港地政總署 API 查座標）",
  "transport_tip": "簡短港鐵出口或泊車提示（如無則填 null）",
  "opening_hours": "開放時間或活動時段（如無具體時間填「詳見官方報名頁」）",
  "age_groups": ["由 0-2, 3-6, 6+ 揀適合組別"],
  "age_text": "例如：全齡適合 / 3-8歲 / 4歲或以上",
  "is_limited": true 或 false,
  "start_date": "YYYY-MM-DD 或 null",
  "end_date": "YYYY-MM-DD 或 null（如活動已過期請設 is_valid_hk_family_activity 為 false）",
  "summary": "60-90字香港繁體中文精簡介紹，突出小朋友有咩玩",
  "organizer": "主辦機構或工作室名稱",
  "phone": "只有內文明確列出香港 8 位電話先填，否則填 null（嚴禁虛構）",
  "whatsapp": "只有內文明確列出 WhatsApp 號碼先填，否則填 null（嚴禁虛構）",
  "facebook": "只有內文明確列出 Facebook 連結或專頁名先填，否則填 null（嚴禁虛構）",
  "instagram": "只有內文明確列出 IG 帳號先填，否則填 null（嚴禁虛構）"
}}
"""


def extract_json_object(text: str) -> Optional[Dict[str, Any]]:
    text = text.strip()
    # Strip markdown fences if any
    text = re.sub(r"^```(?:json)?\s*", "", text)
    text = re.sub(r"\s*```$", "", text)
    try:
        return json.loads(text)
    except Exception:
        m = re.search(r"\{.*\}", text, re.DOTALL)
        if m:
            try:
                return json.loads(m.group(0))
            except Exception:
                return None
    return None


def call_gemini(user_prompt: str) -> Optional[Dict[str, Any]]:
    api_key = os.getenv("GEMINI_API_KEY", "").strip()
    if not api_key:
        return None
    t0 = time.time()
    url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key={api_key}"
    payload = {
        "contents": [
            {"role": "user", "parts": [{"text": AI_SYSTEM_PROMPT + "\n\n---\n原始資料：\n" + user_prompt}]}
        ],
        "generationConfig": {
            "temperature": 0.1,
            "responseMimeType": "application/json",
        },
    }
    try:
        resp = requests.post(url, json=payload, timeout=25)
        latency = int((time.time() - t0) * 1000)
        if resp.status_code == 200:
            data = resp.json()
            text = data["candidates"][0]["content"]["parts"][0]["text"]
            parsed = extract_json_object(text)
            if parsed is not None:
                TELEMETRY["ai_nodes"]["gemini"].update({"status": "ok", "latency_ms": latency})
                TELEMETRY["active_ai_provider"] = "Google AI Studio (Gemini 2.5 Flash)"
                return parsed
        TELEMETRY["ai_nodes"]["gemini"].update({"status": "warn", "error": f"HTTP {resp.status_code}"})
    except Exception as e:
        TELEMETRY["ai_nodes"]["gemini"].update({"status": "err", "error": str(e)[:60]})
    return None


def call_groq(user_prompt: str) -> Optional[Dict[str, Any]]:
    api_key = os.getenv("GROQ_API_KEY", "").strip()
    if not api_key:
        return None
    t0 = time.time()
    url = "https://api.groq.com/openai/v1/chat/completions"
    headers = {"Authorization": f"Bearer {api_key}", "Content-Type": "application/json"}
    payload = {
        "model": "llama-3.3-70b-versatile",
        "temperature": 0.1,
        "response_format": {"type": "json_object"},
        "messages": [
            {"role": "system", "content": AI_SYSTEM_PROMPT},
            {"role": "user", "content": user_prompt},
        ],
    }
    try:
        resp = requests.post(url, headers=headers, json=payload, timeout=25)
        latency = int((time.time() - t0) * 1000)
        if resp.status_code == 200:
            text = resp.json()["choices"][0]["message"]["content"]
            parsed = extract_json_object(text)
            if parsed is not None:
                TELEMETRY["ai_nodes"]["groq"].update({"status": "ok", "latency_ms": latency})
                TELEMETRY["active_ai_provider"] = "Groq (Llama 3.3 70B)"
                TELEMETRY["fallback_triggered"] = True
                return parsed
        TELEMETRY["ai_nodes"]["groq"].update({"status": "warn", "error": f"HTTP {resp.status_code}"})
    except Exception as e:
        TELEMETRY["ai_nodes"]["groq"].update({"status": "err", "error": str(e)[:60]})
    return None


def call_cloudflare_ai(user_prompt: str) -> Optional[Dict[str, Any]]:
    account_id = os.getenv("CF_ACCOUNT_ID", "").strip()
    api_token = os.getenv("CF_API_TOKEN", "").strip()
    if not account_id or not api_token:
        return None
    t0 = time.time()
    url = f"https://api.cloudflare.com/client/v4/accounts/{account_id}/ai/run/@cf/meta/llama-3.1-8b-instruct"
    headers = {"Authorization": f"Bearer {api_token}", "Content-Type": "application/json"}
    payload = {
        "messages": [
            {"role": "system", "content": AI_SYSTEM_PROMPT},
            {"role": "user", "content": user_prompt[:2200]},
        ],
    }
    try:
        resp = requests.post(url, headers=headers, json=payload, timeout=25)
        latency = int((time.time() - t0) * 1000)
        if resp.status_code == 200:
            text = resp.json().get("result", {}).get("response", "")
            parsed = extract_json_object(text)
            if parsed is not None:
                TELEMETRY["ai_nodes"]["cloudflare"].update({"status": "ok", "latency_ms": latency})
                TELEMETRY["active_ai_provider"] = "Cloudflare Workers AI"
                TELEMETRY["fallback_triggered"] = True
                return parsed
        TELEMETRY["ai_nodes"]["cloudflare"].update({"status": "warn", "error": f"HTTP {resp.status_code}"})
    except Exception as e:
        TELEMETRY["ai_nodes"]["cloudflare"].update({"status": "err", "error": str(e)[:60]})
    return None


def ai_clean_candidate(candidate: Dict[str, Any], page_info: Dict[str, Any]) -> Optional[Dict[str, Any]]:
    prompt = (
        f"標題：{candidate['raw_title']}\n"
        f"來源：{candidate['source_name']}\n"
        f"網址：{page_info.get('final_url') or candidate['raw_url']}\n"
        f"摘要：{candidate.get('raw_desc', '')}\n"
        f"網頁正文：{page_info.get('text', '')[:2000]}\n"
    )
    TELEMETRY["ai_calls"] += 1

    # Tier 1 -> Tier 2 -> Tier 3
    for fn in (call_gemini, call_groq, call_cloudflare_ai):
        result = fn(prompt)
        if result is not None:
            # Polite delay for free tier RPM limits
            time.sleep(1.5)
            return result

    # Deterministic fallback if no AI keys are configured yet
    return rule_based_fallback_clean(candidate, page_info)


def rule_based_fallback_clean(candidate: Dict[str, Any], page_info: Dict[str, Any]) -> Optional[Dict[str, Any]]:
    title = candidate["raw_title"]
    text = f"{title} {candidate.get('raw_desc', '')} {page_info.get('text', '')}"

    # Must look like a family activity
    if not any(k in text for k in ("親子", "兒童", "小朋友", "工作坊", "遊樂場", "農莊", "BBQ", "燒烤", "烘焙", "畫畫", "陶藝", "博物館", "公園", "放電")):
        return None

    cats = []
    if any(k in text for k in ("DIY", "手作", "陶藝", "工作坊", "工作坊", "皮革", "手工")):
        cats.append("diy")
    if any(k in text for k in ("烹飪", "烘焙", "曲奇", "蛋糕", "薄餅", "小廚神")):
        cats.append("cooking")
    if any(k in text for k in ("畫畫", "繪畫", "流體畫", "藝術", "畫室")):
        cats.append("art")
    if any(k in text for k in ("農莊", "羊", "草泥馬", "士多啤梨", "有機")):
        cats.append("farm")
    if any(k in text for k in ("BBQ", "燒烤")):
        cats.append("bbq")
    if any(k in text for k in ("公園", "草地", "野餐", "沙灘")):
        cats.append("park")
    if any(k in text for k in ("展覽", "博物館", "科學館", "劇場")):
        cats.append("exhibition")
    if any(k in text for k in ("遊樂場", "Playroom", "波波池", "彈床", "Sensory")) or not cats:
        cats.append("playroom")

    district = "油尖旺區"
    for d in HK_DISTRICTS:
        short = d.replace("區", "")
        if d in text or short in text:
            district = d
            break

    is_free = "免費" in text
    indoor_outdoor = "outdoor" if any(k in text for k in ("農莊", "公園", "BBQ", "戶外", "草地")) else "indoor"

    return {
        "is_valid_hk_family_activity": True,
        "title": title[:38],
        "categories": cats[:2],
        "indoor_outdoor": indoor_outdoor,
        "price_type": "free" if is_free else "paid",
        "price_min": 0 if is_free else 120,
        "price_text": "免費入場" if is_free else "收費活動（詳見官網）",
        "district": district,
        "address": f"香港{district}（詳見活動官網）",
        "transport_tip": None,
        "opening_hours": "詳見官方報名頁",
        "age_groups": ["3-6", "6+"],
        "age_text": "親子適合",
        "is_limited": True,
        "start_date": TODAY_STR,
        "end_date": (NOW_HKT + timedelta(days=30)).strftime("%Y-%m-%d"),
        "summary": (candidate.get("raw_desc") or title)[:95],
        "organizer": candidate["source_name"],
        "phone": page_info.get("phone"),
        "whatsapp": page_info.get("whatsapp"),
        "facebook": page_info.get("facebook"),
        "instagram": page_info.get("instagram"),
    }


# =========================================================
# 5. HONG KONG LANDS DEPARTMENT ALS GEOCODING (FREE, NO KEY)
# =========================================================
def load_geocode_cache() -> Dict[str, List[float]]:
    if GEOCODE_CACHE_FILE.exists():
        try:
            return json.loads(GEOCODE_CACHE_FILE.read_text(encoding="utf-8"))
        except Exception:
            pass
    return {}


def save_geocode_cache(cache: Dict[str, List[float]]) -> None:
    GEOCODE_CACHE_FILE.write_text(json.dumps(cache, ensure_ascii=False, indent=2), encoding="utf-8")


def geocode_hk_address(address: str, district: str, cache: Dict[str, List[float]]) -> Tuple[float, float]:
    key = address.strip()
    if key in cache and len(cache[key]) == 2:
        TELEMETRY["geocoded_als"] += 1
        return float(cache[key][0]), float(cache[key][1])

    if key and "詳見" not in key:
        try:
            url = f"https://www.als.gov.hk/lookup?q={quote(key)}&n=1"
            resp = requests.get(url, headers={"Accept": "application/json"}, timeout=8)
            if resp.status_code == 200:
                data = resp.json()
                suggested = data.get("SuggestedAddress", [])
                if suggested:
                    geo = (
                        suggested[0]
                        .get("Address", {})
                        .get("PremisesAddress", {})
                        .get("GeospatialInformation", {})
                    )
                    if isinstance(geo, list) and geo:
                        geo = geo[0]
                    lat = float(geo.get("Latitude", 0))
                    lng = float(geo.get("Longitude", 0))
                    if 22.15 <= lat <= 22.57 and 113.82 <= lng <= 114.45:
                        cache[key] = [round(lat, 6), round(lng, 6)]
                        TELEMETRY["geocoded_als"] += 1
                        return cache[key][0], cache[key][1]
        except Exception:
            pass

    # Fallback to HK district centroid
    lat, lng = DISTRICT_CENTROIDS.get(district, (22.3193, 114.1694))
    return lat, lng


# =========================================================
# 6. MAIN ORCHESTRATOR
# =========================================================
def main() -> None:
    t_start = time.time()
    DATA_DIR.mkdir(parents=True, exist_ok=True)

    geo_cache = load_geocode_cache()

    # Load previous activities to preserve still-valid items & track missing count
    prev_items: Dict[str, Dict[str, Any]] = {}
    if ACTIVITIES_FILE.exists():
        try:
            prev_payload = json.loads(ACTIVITIES_FILE.read_text(encoding="utf-8"))
            for it in prev_payload.get("items", []):
                # Skip old Step 1 mock items once real crawler runs
                if not str(it.get("id", "")).startswith("rp-"):
                    prev_items[it["id"]] = it
        except Exception:
            pass

    # 1) Load Evergreen Curated Venues + run link health check
    final_items: Dict[str, Dict[str, Any]] = {}
    evergreen_ok = 0
    if EVERGREEN_FILE.exists():
        evergreen_list = json.loads(EVERGREEN_FILE.read_text(encoding="utf-8"))
        for venue in evergreen_list:
            v = dict(venue)
            v["contact"] = validate_and_clean_contact(v.get("contact") or {})
            v["created_at"] = v.get("created_at") or TODAY_STR
            # Try grabbing real og:image from official venue homepage if missing
            if not v.get("image_url") and v.get("source_url"):
                pinfo = inspect_activity_page(v["source_url"])
                if pinfo.get("image_url"):
                    v["image_url"] = pinfo["image_url"]
            final_items[v["id"]] = v
            evergreen_ok += 1

    # 2) Crawl live diversified sources
    source_reports: List[Dict[str, Any]] = [
        {
            "name": "香港常駐精選場地（公園/農莊/BBQ/博物館）",
            "type": "常駐基本盤 + 連結體檢",
            "status": "ok",
            "fetched": evergreen_ok,
            "message": f"已驗證 {evergreen_ok} 個常駐場地",
        }
    ]

    raw_candidates: List[Dict[str, Any]] = []

    fetch_jobs = [
        lambda: fetch_artmate_family(limit=6),
        lambda: fetch_pmq_events(limit=5),
        lambda: fetch_westk_events(limit=5),
        lambda: fetch_google_news_rss("香港 親子 工作坊 OR DIY OR 烘焙 OR 畫畫", "香港親子工作坊情報", limit=6),
        lambda: fetch_google_news_rss("香港 親子 好去處 OR 農莊 OR 遊樂場 OR BBQ", "香港親子好去處情報", limit=6),
    ]

    for job in fetch_jobs:
        cands, report = job()
        raw_candidates.extend(cands)
        source_reports.append(report)

    # Deduplicate candidates by URL/title
    deduped: List[Dict[str, Any]] = []
    seen_keys = set()
    for c in raw_candidates:
        k = c["raw_title"].lower()
        if k in seen_keys:
            continue
        seen_keys.add(k)
        deduped.append(c)

    # Cap AI calls per daily run to protect free-tier quotas (max 22 items/day)
    MAX_DAILY_AI_ITEMS = int(os.getenv("MAX_DAILY_AI_ITEMS", "22"))
    crawled_added = 0

    for cand in deduped[:MAX_DAILY_AI_ITEMS]:
        item_id = make_id("live", cand["raw_url"])

        # Reuse already-cleaned recent item if still fresh
        if item_id in prev_items:
            existing = prev_items[item_id]
            if not (existing.get("end_date") and existing["end_date"] < TODAY_STR):
                existing["_missing_runs"] = 0
                final_items[item_id] = existing
                continue

        page_info = inspect_activity_page(cand["raw_url"])
        cleaned = ai_clean_candidate(cand, page_info)
        if not cleaned or not cleaned.get("is_valid_hk_family_activity"):
            continue

        end_date = cleaned.get("end_date")
        if end_date and isinstance(end_date, str) and re.match(r"^\d{4}-\d{2}-\d{2}$", end_date):
            if end_date < TODAY_STR:
                TELEMETRY["expired_removed"] += 1
                continue
        else:
            end_date = None

        district = cleaned.get("district") if cleaned.get("district") in HK_DISTRICTS else "油尖旺區"
        address = (cleaned.get("address") or f"香港{district}").strip()
        lat, lng = geocode_hk_address(address, district, geo_cache)

        cats = [c for c in (cleaned.get("categories") or []) if c in VALID_CATEGORIES]
        if not cats:
            cats = ["playroom"]

        contact_raw = {
            "organizer": cleaned.get("organizer") or cand["source_name"],
            "booking_url": page_info.get("final_url") or cand["raw_url"],
            "phone": cleaned.get("phone"),
            "whatsapp": cleaned.get("whatsapp"),
            "facebook": cleaned.get("facebook"),
            "instagram": cleaned.get("instagram"),
        }
        verified_contact = validate_and_clean_contact(contact_raw, scraped_links=page_info)

        img_url = page_info.get("image_url")
        if img_url and not check_url_alive(img_url, is_social=False):
            img_url = None
            TELEMETRY["dead_links_removed"] += 1

        item_obj = {
            "id": item_id,
            "title": str(cleaned.get("title") or cand["raw_title"])[:45],
            "categories": cats[:2],
            "indoor_outdoor": cleaned.get("indoor_outdoor") if cleaned.get("indoor_outdoor") in ("indoor", "outdoor", "both") else "indoor",
            "price_type": "free" if cleaned.get("price_type") == "free" or cleaned.get("price_min") == 0 else "paid",
            "price_min": int(cleaned.get("price_min") or 0),
            "price_text": str(cleaned.get("price_text") or "詳見官方頁面"),
            "district": district,
            "address": address,
            "transport_tip": cleaned.get("transport_tip"),
            "lat": lat,
            "lng": lng,
            "opening_hours": str(cleaned.get("opening_hours") or "詳見官方報名頁"),
            "age_groups": [a for a in (cleaned.get("age_groups") or ["3-6", "6+"]) if a in ("0-2", "3-6", "6+")] or ["3-6", "6+"],
            "age_text": str(cleaned.get("age_text") or "親子適合"),
            "is_limited": bool(cleaned.get("is_limited", True)),
            "start_date": cleaned.get("start_date"),
            "end_date": end_date,
            "image_url": img_url,
            "summary": str(cleaned.get("summary") or cand["raw_title"])[:140],
            "source_name": cand["source_name"],
            "source_url": page_info.get("final_url") or cand["raw_url"],
            "contact": verified_contact,
            "created_at": TODAY_STR,
            "_missing_runs": 0,
        }
        final_items[item_id] = item_obj
        crawled_added += 1

    # 3) Retain previously valid crawled items up to 3 missing runs (prevents blank site if a source glitches)
    for pid, pit in prev_items.items():
        if pid in final_items:
            continue
        if pit.get("end_date") and pit["end_date"] < TODAY_STR:
            TELEMETRY["expired_removed"] += 1
            continue
        missing = int(pit.get("_missing_runs", 0)) + 1
        if missing >= 3:
            TELEMETRY["expired_removed"] += 1
            continue
        # Verify booking link still alive before keeping
        burl = (pit.get("contact") or {}).get("booking_url") or pit.get("source_url")
        if burl and not check_url_alive(burl, is_social=False):
            TELEMETRY["dead_links_removed"] += 1
            TELEMETRY["expired_removed"] += 1
            continue
        pit["_missing_runs"] = missing
        final_items[pid] = pit

    # 4) Save geocode cache, activities.json, and status.json
    save_geocode_cache(geo_cache)

    sorted_items = sorted(
        final_items.values(),
        key=lambda x: (x.get("created_at") or "", x.get("id") or ""),
        reverse=True,
    )

    activities_payload = {
        "updated_at": NOW_HKT.isoformat(timespec="seconds"),
        "items": sorted_items,
    }
    ACTIVITIES_FILE.write_text(json.dumps(activities_payload, ensure_ascii=False, indent=2), encoding="utf-8")

    next_run = (NOW_HKT + timedelta(days=1)).replace(hour=5, minute=17, second=0, microsecond=0)
    ai_overall_status = "ok" if any(n["status"] == "ok" for n in TELEMETRY["ai_nodes"].values()) else "warn"

    status_payload = {
        "system_mode": "PRODUCTION_AUTO_CRAWL",
        "last_run_hkt": NOW_HKT.strftime("%Y-%m-%d %H:%M:%S HKT"),
        "next_run_hkt": next_run.strftime("%Y-%m-%d %H:%M:%S HKT"),
        "duration_sec": round(time.time() - t_start, 1),
        "dead_links_removed": TELEMETRY["dead_links_removed"],
        "expired_removed_backend": TELEMETRY["expired_removed"],
        "ai_pipeline": {
            "active_provider": TELEMETRY["active_ai_provider"],
            "status": ai_overall_status,
            "fallback_triggered": TELEMETRY["fallback_triggered"],
            "fallback_chain": [
                TELEMETRY["ai_nodes"]["gemini"],
                TELEMETRY["ai_nodes"]["groq"],
                TELEMETRY["ai_nodes"]["cloudflare"],
            ],
            "items_cleaned": crawled_added,
            "geocoded_ok": TELEMETRY["geocoded_als"],
            "geocoder": "香港地政總署 ALS API",
        },
        "sources": source_reports,
    }
    STATUS_FILE.write_text(json.dumps(status_payload, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"[R! Play] Done! Total active: {len(sorted_items)} | Newly crawled: {crawled_added} | Dead links removed: {TELEMETRY['dead_links_removed']}")


if __name__ == "__main__":
    main()
