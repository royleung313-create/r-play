#!/usr/bin/env python3
"""
R! Play — Step 3 Production Crawler & AI Cleaning Pipeline
Fixes & Upgrades:
1. Real Photos Everywhere:
   - Decodes Google News URLs (googlenewsdecoder) to grab real publisher og:image photos
   - Strictly blocks Google News G logos / generic placeholder images
   - Automatically fetches genuine Wikimedia Commons photos for all 46 HK evergreen venues
2. Hardened 3-Tier AI Chain (Gemini -> Groq -> Cloudflare AI) with exact error diagnostics
3. 100% Political Event Filter (hard blocklist + AI prompt rules — zero Basic Law/Constitution/politics)
4. 10 Categories including 親子魚排 (fishing) & 商場優惠 (deals), targeting 60+ active HK activities
5. Pinpoint `venue_name` extraction for accurate Google Maps Reviews & Directions
6. Dead social/website link auto-cleaner (never shows broken links)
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

try:
    from googlenewsdecoder import new_decoderv1
except Exception:
    new_decoderv1 = None

# Paths
ROOT_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT_DIR / "data"
ACTIVITIES_FILE = DATA_DIR / "activities.json"
STATUS_FILE = DATA_DIR / "status.json"
EVERGREEN_FILE = DATA_DIR / "evergreen_venues.json"
GEOCODE_CACHE_FILE = DATA_DIR / "geocode_cache.json"
PHOTO_CACHE_FILE = DATA_DIR / "photo_cache.json"

HKT = timezone(timedelta(hours=8))
NOW_HKT = datetime.now(HKT)
TODAY_STR = NOW_HKT.strftime("%Y-%m-%d")

VALID_CATEGORIES = {
    "diy", "cooking", "art", "playroom", "farm", "bbq", "fishing", "deals", "park", "exhibition"
}

HK_DISTRICTS = [
    "中西區", "灣仔區", "東區", "南區",
    "油尖旺區", "深水埗區", "九龍城區", "黃大仙區", "觀塘區",
    "葵青區", "荃灣區", "屯門區", "元朗區", "北區", "大埔區", "沙田區", "西貢區", "離島區"
]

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

# STRICT POLITICAL / CIVIC PROPAGANDA BLOCKLIST (Zero tolerance — 100% filtered out)
POLITICAL_KEYWORDS = [
    "憲法", "基本法", "國安", "國家安全", "政黨", "選舉", "立法會", "區議會",
    "議員", "政治", "愛國", "黨史", "施政報告", "財政預算案", "民建聯", "工聯會",
    "經民聯", "自由黨", "新民黨", "民主黨", "人大", "政協", "兩會", "一國兩制",
    "二十大", "三中全會", "升旗禮", "國旗", "國民教育", "國家憲法日", "法治教育",
    "抗戰", "解放軍", "軍營開放", "總體國家安全觀", "維穩", "統戰", "政府諮詢"
]

BAD_IMAGE_PATTERNS = [
    "googleusercontent.com", "news.google.", "gstatic.com", "google.com/images",
    "favicon", "logo", "placeholder", "1x1", "pixel", "default-share", "spacer.gif"
]

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) "
        "Chrome/129.0.0.0 Safari/537.36"
    ),
    "Accept-Language": "zh-HK,zh-TW;q=0.9,zh;q=0.8,en;q=0.7",
}

SESSION = requests.Session()
SESSION.headers.update(HEADERS)

TELEMETRY = {
    "dead_links_removed": 0,
    "expired_removed": 0,
    "political_blocked": 0,
    "ai_calls": 0,
    "geocoded_als": 0,
    "photos_resolved": 0,
    "ai_nodes": {
        "gemini": {"name": "Google AI Studio (Gemini)", "role": "主力", "status": "standby", "latency_ms": None, "error": None},
        "groq": {"name": "Groq (Llama 3.3)", "role": "第一後備", "status": "standby", "latency_ms": None, "error": None},
        "cloudflare": {"name": "Cloudflare Workers AI", "role": "第二後備", "status": "standby", "latency_ms": None, "error": None},
    },
    "active_ai_provider": "規則備援模式（AI 暫未連通）",
    "fallback_triggered": False,
}


def make_id(prefix: str, seed: str) -> str:
    h = hashlib.md5(seed.encode("utf-8")).hexdigest()[:10]
    return f"{prefix}-{h}"


def is_political_content(text: str) -> bool:
    if not text:
        return False
    for kw in POLITICAL_KEYWORDS:
        if kw in text:
            return True
    return False


def is_valid_photo_url(url: Optional[str]) -> bool:
    if not url or not isinstance(url, str):
        return False
    low = url.strip().lower()
    if not low.startswith("http"):
        return False
    return not any(bad in low for bad in BAD_IMAGE_PATTERNS)


def safe_get(url: str, timeout: int = 12) -> Optional[requests.Response]:
    try:
        return SESSION.get(url, timeout=timeout, allow_redirects=True)
    except Exception:
        return None


# =========================================================
# 1. LINK & SOCIAL MEDIA VALIDATOR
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
    try:
        resp = SESSION.head(url, timeout=7, allow_redirects=True)
        code = resp.status_code
        if code in (404, 410, 451):
            return False
        if code == 405 or (is_social and code >= 400):
            resp = SESSION.get(url, timeout=7, allow_redirects=True, stream=True)
            code = resp.status_code
            if code in (404, 410, 451):
                return False
            if is_social:
                chunk = next(resp.iter_content(4096), b"").decode("utf-8", errors="ignore").lower()
                if "page isn't available" in chunk or "sorry, this page isn't available" in chunk:
                    return False
                return True
        if code >= 500:
            return False
        return True
    except Exception:
        return False


def validate_and_clean_contact(contact: Dict[str, Any], scraped_links: Optional[Dict[str, Optional[str]]] = None) -> Dict[str, Any]:
    scraped_links = scraped_links or {}
    out = {
        "organizer": (contact.get("organizer") or "").strip() or None,
        "booking_url": (contact.get("booking_url") or "").strip() or None,
        "phone": normalize_phone(contact.get("phone") or scraped_links.get("phone")),
        "whatsapp": normalize_whatsapp(contact.get("whatsapp") or scraped_links.get("whatsapp")),
        "facebook": normalize_facebook_url(contact.get("facebook") or scraped_links.get("facebook")),
        "instagram": normalize_instagram_handle(contact.get("instagram") or scraped_links.get("instagram")),
    }

    if out["booking_url"]:
        if not out["booking_url"].startswith("http") or not check_url_alive(out["booking_url"], is_social=False):
            out["booking_url"] = None
            TELEMETRY["dead_links_removed"] += 1

    if out["facebook"]:
        if not check_url_alive(out["facebook"], is_social=True):
            out["facebook"] = None
            TELEMETRY["dead_links_removed"] += 1

    if out["instagram"]:
        if not check_url_alive(f"https://www.instagram.com/{out['instagram']}/", is_social=True):
            out["instagram"] = None
            TELEMETRY["dead_links_removed"] += 1

    return out


# =========================================================
# 2. REAL PHOTO RESOLVER (Publisher og:image + Wikimedia Commons API)
# =========================================================
def load_json_cache(path: Path) -> Dict[str, Any]:
    if path.exists():
        try:
            return json.loads(path.read_text(encoding="utf-8"))
        except Exception:
            pass
    return {}


def save_json_cache(path: Path, data: Dict[str, Any]) -> None:
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")


def decode_google_news_url(url: str) -> str:
    """Decodes news.google.com/rss/articles/... into the real HK publisher article URL."""
    if "news.google.com" not in url:
        return url
    if new_decoderv1 is not None:
        try:
            res = new_decoderv1(url, interval=0.5)
            if isinstance(res, dict) and res.get("status") and res.get("decoded_url"):
                return res["decoded_url"]
        except Exception:
            pass
    return url


def fetch_wikimedia_photo(query: str, photo_cache: Dict[str, str]) -> Optional[str]:
    """
    Fetches a genuine, verified Hong Kong photo thumbnail from Wikimedia Commons API
    (100% free, zero API key, never blocks GitHub Actions).
    """
    if not query:
        return None
    if query in photo_cache and is_valid_photo_url(photo_cache[query]):
        return photo_cache[query]

    try:
        params = {
            "action": "query",
            "generator": "search",
            "gsrsearch": query,
            "gsrnamespace": 6,  # File namespace
            "gsrlimit": 5,
            "prop": "imageinfo",
            "iiprop": "url|mime",
            "iiurlwidth": 640,
            "format": "json",
        }
        headers = {"User-Agent": "RPlayHongKongBot/1.0 (https://r-play.pages.dev)"}
        resp = requests.get("https://commons.wikimedia.org/w/api.php", params=params, headers=headers, timeout=10)
        if resp.status_code == 200:
            pages = resp.json().get("query", {}).get("pages", {})
            for page in pages.values():
                title = (page.get("title") or "").lower()
                if any(skip in title for skip in ("map", "logo", "icon", "diagram", "plan", ".svg", ".pdf")):
                    continue
                infos = page.get("imageinfo", [])
                if not infos:
                    continue
                mime = (infos[0].get("mime") or "").lower()
                if mime not in ("image/jpeg", "image/png", "image/webp"):
                    continue
                thumb = infos[0].get("thumburl") or infos[0].get("url")
                if is_valid_photo_url(thumb):
                    photo_cache[query] = thumb
                    TELEMETRY["photos_resolved"] += 1
                    return thumb
    except Exception:
        pass
    return None


def inspect_activity_page(url: str) -> Dict[str, Any]:
    real_url = decode_google_news_url(url)
    info: Dict[str, Any] = {
        "text": "",
        "image_url": None,
        "facebook": None,
        "instagram": None,
        "whatsapp": None,
        "phone": None,
        "final_url": real_url,
    }
    resp = safe_get(real_url, timeout=11)
    if not resp or resp.status_code >= 400:
        return info

    info["final_url"] = resp.url
    soup = BeautifulSoup(resp.text, "lxml")

    # 1) Try standard og:image / twitter:image
    for meta_key, meta_val in [
        ("property", "og:image"),
        ("property", "og:image:secure_url"),
        ("name", "twitter:image"),
    ]:
        tag = soup.find("meta", attrs={meta_key: meta_val})
        if tag and tag.get("content"):
            img = urljoin(resp.url, tag["content"].strip())
            if is_valid_photo_url(img):
                info["image_url"] = img
                TELEMETRY["photos_resolved"] += 1
                break

    # 2) Fallback: first large content <img> in article
    if not info["image_url"]:
        for img_tag in soup.find_all("img", src=True)[:15]:
            src = urljoin(resp.url, img_tag["src"].strip())
            if is_valid_photo_url(src) and any(ext in src.lower() for ext in (".jpg", ".jpeg", ".webp", ".png")):
                info["image_url"] = src
                TELEMETRY["photos_resolved"] += 1
                break

    # 3) Real embedded social & phone links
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

    for tag in soup(["script", "style", "noscript", "svg", "iframe"]):
        tag.decompose()
    raw_text = re.sub(r"\s+", " ", soup.get_text(" ", strip=True))
    info["text"] = raw_text[:3200]
    return info


# =========================================================
# 3. MULTI-SOURCE CRAWLERS (Direct HK RSS + Google News Decoded)
# =========================================================
def fetch_generic_rss(rss_url: str, source_label: str, source_type: str, limit: int = 8) -> Tuple[List[Dict[str, Any]], Dict[str, Any]]:
    items: List[Dict[str, Any]] = []
    resp = safe_get(rss_url, timeout=14)
    if not resp or resp.status_code != 200:
        return [], {
            "name": source_label,
            "type": source_type,
            "status": "warn",
            "fetched": 0,
            "message": f"暫無法連線 (HTTP {resp.status_code if resp else 'Timeout'})",
        }

    try:
        root = ET.fromstring(resp.content)
        for entry in root.findall(".//item")[: limit * 2]:
            title = (entry.findtext("title") or "").strip()
            link = (entry.findtext("link") or "").strip()
            desc_html = entry.findtext("description") or ""
            desc_soup = BeautifulSoup(desc_html, "lxml")
            desc = desc_soup.get_text(" ", strip=True)
            source_el = entry.find("source")
            pub_name = source_el.text.strip() if source_el is not None and source_el.text else source_label

            # Clean trailing " - MediaName"
            clean_title = re.sub(r"\s*[-–|]\s*[^-–|]{2,25}$", "", title).strip()
            if not clean_title or not link:
                continue

            # Hard political filter BEFORE doing anything else
            if is_political_content(clean_title + " " + desc):
                TELEMETRY["political_blocked"] += 1
                continue

            # Check RSS-embedded image (WordPress feeds often put real photo in enclosure / media:content / img inside description)
            rss_img = None
            enc = entry.find("enclosure")
            if enc is not None and is_valid_photo_url(enc.get("url")):
                rss_img = enc.get("url")
            if not rss_img:
                for child in entry:
                    if child.tag.endswith("content") or child.tag.endswith("thumbnail"):
                        cand_img = child.attrib.get("url")
                        if is_valid_photo_url(cand_img):
                            rss_img = cand_img
                            break
            if not rss_img:
                img_el = desc_soup.find("img", src=True)
                if img_el and is_valid_photo_url(img_el["src"]):
                    rss_img = img_el["src"]

            items.append({
                "raw_title": clean_title,
                "raw_url": link,
                "raw_desc": desc[:600],
                "rss_image": rss_img,
                "source_name": pub_name,
                "hint_type": source_label,
            })
            if len(items) >= limit:
                break

        return items, {
            "name": source_label,
            "type": source_type,
            "status": "ok" if items else "warn",
            "fetched": len(items),
            "message": f"HTTP 200 OK（抓到 {len(items)} 條候補）",
        }
    except Exception as e:
        return [], {
            "name": source_label,
            "type": source_type,
            "status": "warn",
            "fetched": 0,
            "message": f"解析略過: {str(e)[:50]}",
        }


def fetch_google_news_hk(query: str, source_label: str, limit: int = 8) -> Tuple[List[Dict[str, Any]], Dict[str, Any]]:
    # Exclude political keywords directly in Google News query too!
    clean_query = f"({query}) -憲法 -基本法 -國安 -選舉 -立法會 -區議會"
    rss_url = f"https://news.google.com/rss/search?q={quote(clean_query)}&hl=zh-HK&gl=HK&ceid=HK:zh-Hant"
    return fetch_generic_rss(rss_url, source_label, "香港親子情報 RSS", limit=limit)


# =========================================================
# 4. HARDENED 3-TIER AI CLEANING PIPELINE (Gemini -> Groq -> CF AI)
# =========================================================
AI_SYSTEM_PROMPT = f"""你是香港親子活動資訊編輯（R! Play 專用）。今日香港日期為 {TODAY_STR}。
請閱讀原始資料，判斷是否為**香港真實可前往嘅純玩樂親子活動、DIY工作坊、烹飪班、畫畫班、遊樂場、農莊、BBQ、魚排、商場親子優惠或博物館展覽**。

【嚴格過濾規則（必須遵守）】：
1. 任何涉及政治、憲法、基本法、國家安全、政黨、議員、選舉、升旗、愛國教育、純時事新聞、育兒醫療文章、外國旅遊（日本/深圳/台灣等非香港地點）或已過期活動，一律回傳 {{"is_valid_hk_family_activity": false}}！
2. 必須抽出準確嘅 `venue_name`（純場地或商場名，例如「南豐紗廠」「大棠有機生態園」「海港城」，唔好放活動口號或年份，方便 Google Maps 精準搵到評價）。

請嚴格回傳 JSON 物件（不要任何 Markdown 符號）：
{{
  "is_valid_hk_family_activity": true,
  "venue_name": "純場地/商場/工作室名稱（如：南豐紗廠 / 尖沙咀海港城 / 錦田紅磚屋）",
  "title": "吸引嘅香港繁體中文標題（最多 36 字）",
  "categories": ["由以下 10 個代號揀 1-2 個: diy, cooking, art, playroom, farm, bbq, fishing, deals, park, exhibition"],
  "indoor_outdoor": "indoor 或 outdoor 或 both",
  "price_type": "free 或 paid",
  "price_min": 數字（免費填 0，未知收費估合理數字或填 100）,
  "price_text": "例如：免費入場 / HK$180 起 / 買一送一優惠",
  "district": "必須係香港18區標準名之一（中西區、灣仔區、東區、南區、油尖旺區、深水埗區、九龍城區、黃大仙區、觀塘區、葵青區、荃灣區、屯門區、元朗區、北區、大埔區、沙田區、西貢區、離島區）",
  "address": "香港具體地址或商場名（用於香港地政總署查座標）",
  "transport_tip": "簡短港鐵出口或泊車提示（無則 null）",
  "opening_hours": "開放時間或活動日期時段",
  "age_groups": ["由 0-2, 3-6, 6+ 揀適合組別"],
  "age_text": "例如：全齡適合 / 3-8歲 / 4歲或以上",
  "is_limited": true 或 false,
  "start_date": "YYYY-MM-DD 或 null",
  "end_date": "YYYY-MM-DD 或 null",
  "summary": "60-90字香港繁體中文介紹，突出有咩玩或優惠重點",
  "organizer": "主辦機構或商場/工作室名稱",
  "phone": "內文明確列出嘅香港 8 位電話，否則 null（嚴禁虛構）",
  "whatsapp": "內文明確列出嘅 WhatsApp 號碼，否則 null（嚴禁虛構）",
  "facebook": "內文明確列出嘅 Facebook 專頁網址，否則 null（嚴禁虛構）",
  "instagram": "內文明確列出嘅 IG 帳號，否則 null（嚴禁虛構）"
}}
"""


def extract_json_object(raw: Any) -> Optional[Dict[str, Any]]:
    if isinstance(raw, dict):
        return raw
    if not isinstance(raw, str):
        return None
    text = raw.strip()
    text = re.sub(r"^```(?:json)?\s*", "", text)
    text = re.sub(r"\s*```$", "", text)
    try:
        obj = json.loads(text)
        return obj if isinstance(obj, dict) else None
    except Exception:
        m = re.search(r"\{.*\}", text, re.DOTALL)
        if m:
            try:
                obj = json.loads(m.group(0))
                return obj if isinstance(obj, dict) else None
            except Exception:
                return None
    return None


def call_gemini(user_prompt: str) -> Optional[Dict[str, Any]]:
    api_key = os.getenv("GEMINI_API_KEY", "").strip()
    if not api_key:
        TELEMETRY["ai_nodes"]["gemini"].update({"status": "standby", "error": "未設定 GEMINI_API_KEY"})
        return None

    models = ["gemini-2.5-flash", "gemini-2.0-flash", "gemini-2.5-flash-lite"]
    last_err = None

    for model_name in models:
        t0 = time.time()
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{model_name}:generateContent?key={api_key}"
        payload = {
            "contents": [
                {"role": "user", "parts": [{"text": AI_SYSTEM_PROMPT + "\n\n---\n請以 JSON 格式分析以下原始資料：\n" + user_prompt}]}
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
                parts = data.get("candidates", [{}])[0].get("content", {}).get("parts", [])
                # Combine non-thought text parts cleanly
                full_text = "".join(p.get("text", "") for p in parts if not p.get("thought"))
                parsed = extract_json_object(full_text)
                if parsed is not None:
                    TELEMETRY["ai_nodes"]["gemini"].update({
                        "name": f"Google AI Studio ({model_name})",
                        "status": "ok",
                        "latency_ms": latency,
                        "error": None,
                    })
                    TELEMETRY["active_ai_provider"] = f"Google AI Studio ({model_name})"
                    return parsed
                last_err = f"{model_name}: JSON 解析失敗"
            else:
                snippet = resp.text[:90].replace("\n", " ")
                last_err = f"{model_name} HTTP {resp.status_code}: {snippet}"
                # Auth error -> no point trying other Gemini models
                if resp.status_code in (401, 403):
                    break
        except Exception as e:
            last_err = f"{model_name} 連線異常: {str(e)[:60]}"

    TELEMETRY["ai_nodes"]["gemini"].update({"status": "warn", "error": last_err})
    return None


def call_groq(user_prompt: str) -> Optional[Dict[str, Any]]:
    api_key = os.getenv("GROQ_API_KEY", "").strip()
    if not api_key:
        TELEMETRY["ai_nodes"]["groq"].update({"status": "standby", "error": "未設定 GROQ_API_KEY"})
        return None

    models = ["llama-3.3-70b-versatile", "llama-3.1-8b-instant"]
    last_err = None

    for model_name in models:
        t0 = time.time()
        url = "https://api.groq.com/openai/v1/chat/completions"
        headers = {"Authorization": f"Bearer {api_key}", "Content-Type": "application/json"}
        payload = {
            "model": model_name,
            "temperature": 0.1,
            "response_format": {"type": "json_object"},
            "messages": [
                {"role": "system", "content": AI_SYSTEM_PROMPT},
                {"role": "user", "content": "請回傳 JSON：\n" + user_prompt[:2200]},
            ],
        }
        try:
            resp = requests.post(url, headers=headers, json=payload, timeout=25)
            latency = int((time.time() - t0) * 1000)
            if resp.status_code == 200:
                text = resp.json()["choices"][0]["message"]["content"]
                parsed = extract_json_object(text)
                if parsed is not None:
                    TELEMETRY["ai_nodes"]["groq"].update({
                        "name": f"Groq ({model_name})",
                        "status": "ok",
                        "latency_ms": latency,
                        "error": None,
                    })
                    TELEMETRY["active_ai_provider"] = f"Groq ({model_name})"
                    TELEMETRY["fallback_triggered"] = True
                    return parsed
                last_err = f"{model_name}: JSON 解析失敗"
            else:
                snippet = resp.text[:90].replace("\n", " ")
                last_err = f"{model_name} HTTP {resp.status_code}: {snippet}"
                if resp.status_code in (401, 403):
                    break
        except Exception as e:
            last_err = f"{model_name} 連線異常: {str(e)[:60]}"

    TELEMETRY["ai_nodes"]["groq"].update({"status": "warn", "error": last_err})
    return None


def call_cloudflare_ai(user_prompt: str) -> Optional[Dict[str, Any]]:
    account_id = os.getenv("CF_ACCOUNT_ID", "").strip()
    api_token = os.getenv("CF_API_TOKEN", "").strip()
    if not account_id or not api_token:
        TELEMETRY["ai_nodes"]["cloudflare"].update({"status": "standby", "error": "未設定 CF_ACCOUNT_ID / CF_API_TOKEN"})
        return None

    t0 = time.time()
    url = f"https://api.cloudflare.com/client/v4/accounts/{account_id}/ai/run/@cf/meta/llama-3.1-8b-instruct"
    headers = {"Authorization": f"Bearer {api_token}", "Content-Type": "application/json"}
    payload = {
        "messages": [
            {"role": "system", "content": AI_SYSTEM_PROMPT},
            {"role": "user", "content": "請只回傳 JSON：\n" + user_prompt[:1800]},
        ],
    }
    try:
        resp = requests.post(url, headers=headers, json=payload, timeout=25)
        latency = int((time.time() - t0) * 1000)
        if resp.status_code == 200:
            raw_resp = resp.json().get("result", {}).get("response", "")
            parsed = extract_json_object(raw_resp)
            if parsed is not None:
                TELEMETRY["ai_nodes"]["cloudflare"].update({"status": "ok", "latency_ms": latency, "error": None})
                TELEMETRY["active_ai_provider"] = "Cloudflare Workers AI"
                TELEMETRY["fallback_triggered"] = True
                return parsed
            TELEMETRY["ai_nodes"]["cloudflare"].update({"status": "warn", "error": "回應格式非有效 JSON"})
        else:
            snippet = resp.text[:90].replace("\n", " ")
            TELEMETRY["ai_nodes"]["cloudflare"].update({"status": "warn", "error": f"HTTP {resp.status_code}: {snippet}"})
    except Exception as e:
        TELEMETRY["ai_nodes"]["cloudflare"].update({"status": "err", "error": str(e)[:80]})
    return None


def ai_clean_candidate(candidate: Dict[str, Any], page_info: Dict[str, Any]) -> Optional[Dict[str, Any]]:
    prompt = (
        f"標題：{candidate['raw_title']}\n"
        f"來源：{candidate['source_name']}\n"
        f"網址：{page_info.get('final_url') or candidate['raw_url']}\n"
        f"摘要：{candidate.get('raw_desc', '')}\n"
        f"網頁正文：{page_info.get('text', '')[:1800]}\n"
    )
    TELEMETRY["ai_calls"] += 1

    for fn in (call_gemini, call_groq, call_cloudflare_ai):
        result = fn(prompt)
        if result is not None:
            time.sleep(1.2)
            return result

    return rule_based_fallback_clean(candidate, page_info)


def rule_based_fallback_clean(candidate: Dict[str, Any], page_info: Dict[str, Any]) -> Optional[Dict[str, Any]]:
    title = candidate["raw_title"]
    text = f"{title} {candidate.get('raw_desc', '')} {page_info.get('text', '')}"

    if is_political_content(text):
        TELEMETRY["political_blocked"] += 1
        return None

    if not any(k in text for k in ("親子", "兒童", "小朋友", "工作坊", "遊樂場", "農莊", "BBQ", "燒烤", "魚排", "釣魚", "烘焙", "畫畫", "陶藝", "博物館", "公園", "放電", "買一送一", "商場優惠")):
        return None

    cats = []
    if any(k in text for k in ("買一送一", "優惠", "著數", "半價", "免費換領", "折")):
        cats.append("deals")
    if any(k in text for k in ("魚排", "釣魚", "漁民", "漁村")):
        cats.append("fishing")
    if any(k in text for k in ("DIY", "手作", "陶藝", "工作坊", "皮革", "手工")):
        cats.append("diy")
    if any(k in text for k in ("烹飪", "烘焙", "曲奇", "蛋糕", "薄餅", "小廚神")):
        cats.append("cooking")
    if any(k in text for k in ("畫畫", "繪畫", "流體畫", "畫室")):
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

    # Better Hong Kong district detection (including landmark/area aliases)
    area_map = {
        "中環": "中西區", "上環": "中西區", "金鐘": "中西區", "銅鑼灣": "灣仔區", "灣仔": "灣仔區",
        "太古": "東區", "柴灣": "東區", "北角": "東區", "香港仔": "南區", "赤柱": "南區", "海洋公園": "南區",
        "尖沙咀": "油尖旺區", "旺角": "油尖旺區", "西九": "油尖旺區", "奧海城": "油尖旺區", "大角咀": "油尖旺區",
        "深水埗": "深水埗區", "荔枝角": "深水埗區", "美孚": "深水埗區", "啟德": "九龍城區", "紅磡": "九龍城區",
        "黃大仙": "黃大仙區", "慈雲山": "黃大仙區", "樂富": "黃大仙區", "觀塘": "觀塘區", "九龍灣": "觀塘區",
        "將軍澳": "西貢區", "西貢": "西貢區", "坑口": "西貢區", "荃灣": "荃灣區", "馬灣": "荃灣區",
        "葵芳": "葵青區", "青衣": "葵青區", "屯門": "屯門區", "元朗": "元朗區", "天水圍": "元朗區", "錦田": "元朗區",
        "大埔": "大埔區", "沙田": "沙田區", "馬鞍山": "沙田區", "粉嶺": "北區", "上水": "北區",
        "東涌": "離島區", "大嶼山": "離島區", "長洲": "離島區", "南丫島": "離島區", "愉景灣": "離島區"
    }
    district = "油尖旺區"
    for alias, dname in area_map.items():
        if alias in text:
            district = dname
            break

    is_free = "免費" in text
    indoor_outdoor = "outdoor" if any(k in text for k in ("農莊", "公園", "BBQ", "魚排", "戶外", "草地")) else "indoor"

    return {
        "is_valid_hk_family_activity": True,
        "venue_name": title.split("｜")[0].split("|")[0].split("：")[0].strip()[:24],
        "title": title[:38],
        "categories": cats[:2],
        "indoor_outdoor": indoor_outdoor,
        "price_type": "free" if is_free else "paid",
        "price_min": 0 if is_free else 120,
        "price_text": "免費入場" if is_free else "詳見活動官網",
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
# 5. HONG KONG LANDS DEPARTMENT ALS GEOCODING
# =========================================================
def geocode_hk_address(address: str, venue_name: str, district: str, cache: Dict[str, List[float]]) -> Tuple[float, float]:
    query = address.strip() if address and "詳見" not in address else (venue_name or "").strip()
    if query in cache and len(cache[query]) == 2:
        TELEMETRY["geocoded_als"] += 1
        return float(cache[query][0]), float(cache[query][1])

    if query and len(query) >= 3:
        try:
            url = f"https://www.als.gov.hk/lookup?q={quote(query)}&n=1"
            resp = requests.get(url, headers={"Accept": "application/json"}, timeout=8)
            if resp.status_code == 200:
                suggested = resp.json().get("SuggestedAddress", [])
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
                        cache[query] = [round(lat, 6), round(lng, 6)]
                        TELEMETRY["geocoded_als"] += 1
                        return cache[query][0], cache[query][1]
        except Exception:
            pass

    return DISTRICT_CENTROIDS.get(district, (22.3193, 114.1694))


# =========================================================
# 6. MAIN ORCHESTRATOR
# =========================================================
def main() -> None:
    t_start = time.time()
    DATA_DIR.mkdir(parents=True, exist_ok=True)

    geo_cache = load_json_cache(GEOCODE_CACHE_FILE)
    photo_cache = load_json_cache(PHOTO_CACHE_FILE)

    # Load previous live items (skip legacy demo rp-* & drop any previously political items)
    prev_items: Dict[str, Dict[str, Any]] = {}
    if ACTIVITIES_FILE.exists():
        try:
            prev_payload = json.loads(ACTIVITIES_FILE.read_text(encoding="utf-8"))
            for it in prev_payload.get("items", []):
                iid = str(it.get("id", ""))
                if iid.startswith("rp-") or iid.startswith("eg-"):
                    continue
                if is_political_content(f"{it.get('title', '')} {it.get('summary', '')}"):
                    TELEMETRY["political_blocked"] += 1
                    continue
                # Also drop old items stuck with Google News logos so they get re-fetched cleanly
                if it.get("image_url") and not is_valid_photo_url(it.get("image_url")):
                    continue
                prev_items[iid] = it
        except Exception:
            pass

    # 1) Load 46 Curated Evergreen Venues + Resolve Real Photos (og:image -> Wikimedia Commons)
    final_items: Dict[str, Dict[str, Any]] = {}
    evergreen_ok = 0
    if EVERGREEN_FILE.exists():
        evergreen_list = json.loads(EVERGREEN_FILE.read_text(encoding="utf-8"))
        for venue in evergreen_list:
            v = dict(venue)
            v["contact"] = validate_and_clean_contact(v.get("contact") or {})
            v["created_at"] = v.get("created_at") or TODAY_STR

            # Resolve real photo (prefer cached photo, then official og:image, then Wikimedia Commons)
            img = v.get("image_url")
            if not is_valid_photo_url(img):
                cached_img = photo_cache.get(v["id"])
                if is_valid_photo_url(cached_img):
                    img = cached_img
                else:
                    # Try official site og:image first (quick timeout)
                    if v.get("source_url") and "facebook.com" not in v["source_url"]:
                        pinfo = inspect_activity_page(v["source_url"])
                        if is_valid_photo_url(pinfo.get("image_url")):
                            img = pinfo["image_url"]
                    # Fallback to Wikimedia Commons real HK photo
                    if not is_valid_photo_url(img) and v.get("wiki_search"):
                        img = fetch_wikimedia_photo(v["wiki_search"], photo_cache)
                    if is_valid_photo_url(img):
                        photo_cache[v["id"]] = img

            v["image_url"] = img if is_valid_photo_url(img) else None
            # Strip internal wiki_search key from public JSON
            v.pop("wiki_search", None)
            final_items[v["id"]] = v
            evergreen_ok += 1

    # 2) Crawl live diversified HK sources (Direct Media RSS + Decoded Google News HK)
    source_reports: List[Dict[str, Any]] = [
        {
            "name": "香港精選常駐場地（農莊/魚排/BBQ/公園/博物館）",
            "type": "常駐基本盤 + 實景相片",
            "status": "ok",
            "fetched": evergreen_ok,
            "message": f"已收錄 {evergreen_ok} 個常駐場地",
        }
    ]

    raw_candidates: List[Dict[str, Any]] = []
    fetch_jobs = [
        lambda: fetch_generic_rss("https://www.sundaykiss.com/feed/", "Sunday Kiss 親子", "香港親子網媒 RSS", limit=6),
        lambda: fetch_generic_rss("https://www.weekendhk.com/feed/", "新假期好去處", "香港生活網媒 RSS", limit=6),
        lambda: fetch_google_news_hk("香港 親子 工作坊 OR DIY OR 烘焙 OR 畫畫", "香港親子工作坊情報", limit=7),
        lambda: fetch_google_news_hk("香港 親子 好去處 OR 室內遊樂場 OR 親子農莊", "香港親子好去處情報", limit=7),
        lambda: fetch_google_news_hk("香港 商場 親子 優惠 OR 買一送一 OR 免費工作坊", "香港商場親子優惠", limit=6),
        lambda: fetch_google_news_hk("香港 親子 魚排 OR 釣魚 OR 親子BBQ", "香港魚排與BBQ情報", limit=5),
    ]

    for job in fetch_jobs:
        cands, report = job()
        raw_candidates.extend(cands)
        source_reports.append(report)

    # Deduplicate candidates
    deduped: List[Dict[str, Any]] = []
    seen_titles = set()
    for c in raw_candidates:
        k = c["raw_title"].lower()
        if k in seen_titles or is_political_content(c["raw_title"]):
            continue
        seen_titles.add(k)
        deduped.append(c)

    MAX_DAILY_AI_ITEMS = int(os.getenv("MAX_DAILY_AI_ITEMS", "24"))
    crawled_added = 0

    for cand in deduped[:MAX_DAILY_AI_ITEMS]:
        item_id = make_id("live", cand["raw_title"])

        if item_id in prev_items:
            existing = prev_items[item_id]
            if not (existing.get("end_date") and existing["end_date"] < TODAY_STR):
                existing["_missing_runs"] = 0
                final_items[item_id] = existing
                continue

        page_info = inspect_activity_page(cand["raw_url"])
        if is_political_content(page_info.get("text", "")[:800]):
            TELEMETRY["political_blocked"] += 1
            continue

        cleaned = ai_clean_candidate(cand, page_info)
        if not cleaned or not cleaned.get("is_valid_hk_family_activity"):
            continue

        # Double-check AI output against political blocklist
        if is_political_content(f"{cleaned.get('title', '')} {cleaned.get('summary', '')}"):
            TELEMETRY["political_blocked"] += 1
            continue

        end_date = cleaned.get("end_date")
        if end_date and isinstance(end_date, str) and re.match(r"^\d{4}-\d{2}-\d{2}$", end_date):
            if end_date < TODAY_STR:
                TELEMETRY["expired_removed"] += 1
                continue
        else:
            end_date = None

        district = cleaned.get("district") if cleaned.get("district") in HK_DISTRICTS else "油尖旺區"
        venue_name = (cleaned.get("venue_name") or "").strip() or None
        address = (cleaned.get("address") or f"香港{district}").strip()
        lat, lng = geocode_hk_address(address, venue_name or "", district, geo_cache)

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

        # Pick best real photo: publisher og:image > RSS embedded image > None (never Google logo!)
        img_url = None
        for candidate_img in (page_info.get("image_url"), cand.get("rss_image")):
            if is_valid_photo_url(candidate_img):
                img_url = candidate_img
                break

        item_obj = {
            "id": item_id,
            "venue_name": venue_name,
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

    # 3) Retain previously valid crawled items up to 3 missing runs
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
        pit["_missing_runs"] = missing
        final_items[pid] = pit

    # 4) Save caches & final JSON outputs
    save_json_cache(GEOCODE_CACHE_FILE, geo_cache)
    save_json_cache(PHOTO_CACHE_FILE, photo_cache)

    # Sort: newest live crawled first, then evergreen venues
    sorted_items = sorted(
        final_items.values(),
        key=lambda x: (1 if str(x.get("id", "")).startswith("live-") else 0, x.get("created_at") or "", x.get("id") or ""),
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
        "political_blocked": TELEMETRY["political_blocked"],
        "photos_resolved": TELEMETRY["photos_resolved"],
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
    print(
        f"[R! Play] Done! Active: {len(sorted_items)} | Live new: {crawled_added} | "
        f"Photos: {TELEMETRY['photos_resolved']} | Political blocked: {TELEMETRY['political_blocked']} | "
        f"AI: {TELEMETRY['active_ai_provider']}"
    )


if __name__ == "__main__":
    main()
