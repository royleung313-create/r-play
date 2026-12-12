#!/usr/bin/env python3
"""
R! Play — Step 4 Production Crawler & Batched AI Pipeline
Upgrades:
1. Batched AI Processing (5 candidates per call -> only ~6 calls total!)
   Eliminates Gemini / Groq free-tier RPM throttling completely.
2. Honest Link Classification:
   - Actively hunts inside news articles for the real official booking/organizer link
   - Clearly flags media articles vs official links so frontend labels them honestly
3. Real Photos Everywhere:
   - Uses Wikimedia Commons API for all 82 HK curated evergreen venues
   - Extracts real publisher og:image / RSS <media:content> photos
   - Strictly blocks Google News G logo icons
4. 100% Political Event Filter (4-layer blocklist)
5. Accurate Telemetry per AI node (ok_count, fail_count, exact error)
"""

import hashlib
import html
import json
import os
import re
import struct
import time
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple
from urllib.parse import quote, quote_plus, urljoin, urlparse

import requests
from bs4 import BeautifulSoup

try:
    from googlenewsdecoder import new_decoderv1
except Exception:
    new_decoderv1 = None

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
    "diy", "cooking", "art", "playroom", "restaurant", "farm", "bbq", "fishing", "deals", "park", "exhibition"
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

POLITICAL_KEYWORDS = [
    "憲法", "基本法", "國安", "國家安全", "政黨", "選舉", "立法會", "區議會",
    "議員", "政治", "愛國", "黨史", "施政報告", "財政預算案", "民建聯", "工聯會",
    "經民聯", "自由黨", "新民黨", "民主黨", "人大", "政協", "兩會", "一國兩制",
    "二十大", "三中全會", "升旗禮", "國旗", "國民教育", "國家憲法日", "法治教育",
    "抗戰", "解放軍", "軍營開放", "總體國家安全觀", "維穩", "統戰", "政府諮詢"
]

# STRICT HARD NEWS / CRIME / ACCIDENT / MEDICAL / GOSSIP / NON-HK BLOCKLIST
NON_ACTIVITY_KEYWORDS = [
    # Crime, Police, Accidents, Court
    "報警", "醉駕", "酒駕", "酒精測試", "超標", "被捕", "警方", "警員", "拘捕", "護送",
    "法庭", "判囚", "判刑", "入獄", "控告", "起訴", "車禍", "撞車", "翻車", "高速公路",
    "護欄", "主線車道", "墮樓", "自殺", "輕生", "火災", "火警", "三級火", "受傷", "送院",
    "身亡", "死亡", "不治", "命案", "謀殺", "騙案", "詐騙", "電騙", "盜竊", "爆竊", "搶劫",
    "毒品", "販毒", "非禮", "強姦", "走私", "通緝", "黑社會", "斬人", "襲擊", "打架",
    "投訴", "爭議", "道歉", "結業", "執笠", "倒閉", "裁員", "欠薪", "罷工", "示威", "遊行",
    "獨留", "虐兒", "家暴", "失蹤", "尋人",
    # Medical / Health Scare / Celebrity Gossip
    "確診", "急症室", "衛生署", "食安中心", "回收", "召回", "致癌", "中風", "癌症", "腫瘤",
    "手術", "猝死", "離婚", "出軌", "緋聞", "去世", "離世", "病逝", "追悼", "喪禮",
    "樓價", "股市", "恒指", "加息", "減息", "破產", "清盤",
    # Non-Hong Kong Cities / Overseas Travel (Title check)
    "南京", "北京", "上海", "廣州", "深圳", "珠海", "東莞", "佛山", "惠州", "中山",
    "成都", "重慶", "杭州", "蘇州", "武漢", "西安", "廈門", "順德", "清遠", "內地", "大陸",
    "台灣", "台北", "高雄", "台中", "台南", "日本", "東京", "大阪", "京都", "北海道",
    "沖繩", "福岡", "名古屋", "韓國", "首爾", "釜山", "濟州", "泰國", "曼谷", "布吉",
    "新加坡", "馬來西亞", "吉隆坡", "澳洲", "英國", "倫敦", "美國", "紐約", "歐洲",
    "澳門", "橫琴", "長隆"
]

# MANDATORY TITLE POSITIVE GATE: Crawled titles MUST contain at least one play/activity/venue/promo keyword!
ACTIVITY_TITLE_WHITELIST = [
    "親子", "好去處", "工作坊", "DIY", "diy", "手作", "遊樂場", "Playroom", "playroom",
    "彈床", "波波池", "農莊", "士多啤梨", "摘果", "BBQ", "bbq", "燒烤", "魚排", "釣魚",
    "公園", "博物館", "展覽", "市集", "體驗日", "體驗館", "放電", "畫畫", "繪畫", "陶藝",
    "烘焙", "烹飪", "買一送一", "免費玩", "免費入場", "門票", "樂園", "嘉年華", "打卡",
    "主題展", "商場", "兒童", "小朋友", "小童", "繪本", "恐龍", "海洋公園", "迪士尼",
    "滑梯", "露營", "野餐", "優惠", "換領", "工作坊", "劇場", "音樂會", "魔術", "親子餐廳", "Kids Cafe", "Playhouse", "playhouse", "冒險樂園", "兒童餐"
]

BAD_IMAGE_PATTERNS = [
    "googleusercontent.com", "news.google.", "gstatic.com", "google.com/images",
    "favicon", "logo", "placeholder", "1x1", "pixel", "default-share", "spacer.gif",
    ".svg", "blank", "transparent", "avatar", "spinner", "loading", "icon-", "/icons/",
    "/icon/", "icon_", "_icon", "-icon", "qrcode", "qr-code", "wechat", "no-image",
    "no_image", "default.jpg", "default.png", "close.", "close-", "close_", "_close",
    "-close", "cross.", "cross-", "cancel.", "dismiss", "xmark", "x-mark", "menu.",
    "menu-", "burger", "hamburger", "arrow", "chevron", "caret", "sprite", "btn-",
    "btn_", "-btn", "_btn", "button", "search.", "nav-", "header-", "footer-",
    "white-", "-white", "popup-close", "modal-close"
]

BAD_WIKI_TITLE_KEYWORDS = (
    "map", "logo", "icon", "diagram", "plan", ".svg", ".pdf",
    "bmi", "scale", "weight", "toilet", "washroom", "sign", "notice", "poster",
    "truck", "lorry", "bus", "car", "taxi", "road", "street", "mtr", "exit",
    "ancestral", "temple", "shrine", "food republic", "muji", "market", "wet market",
    "parking", "carpark", "construction", "hoarding", "lift", "escalator"
)

FAST_FOOD_CHAINS = (
    "麥當勞", "mcdonald", "kfc", "肯德基", "大家樂", "大快活", "美心mx",
    "吉野家", "pizza hut", "必勝客", "薩莉亞", "爭鮮", "譚仔", "元氣壽司",
    "太興", "敏華冰廳", "burger king", "jollibee", "快樂蜂", "popeyes", "subway"
)

MEMBERSHIP_PROMO_TERMS = (
    "親子會", "入會", "會員", "送餐具", "陶瓷餐具", "換購", "積分", "印花",
    "優惠券", "現金券", "電子券", "外賣", "套餐優惠", "早餐優惠", "下午茶優惠"
)

CLOSURE_NOTICE_PHRASES = (
    "光榮結業", "正式結業", "永久停業", "永久結業", "結束營業", "停止營業",
    "已結業", "已經結業", "現已結業", "permanently closed", "closed permanently"
)

NEWS_DOMAINS = (
    "hket.com", "hk01.com", "sundaykiss.com", "weekendhk.com", "etnet.com.hk",
    "ulifestyle.com.hk", "ohpama.com", "stheadline.com", "mingpao.com",
    "am730.com.hk", "orientalsunday.hk", "gotrip.hk", "news.google.com",
    "yahoo.com", "bastillepost.com", "orangenews.hk", "skypost.hk"
)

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
    "geocoded_als": 0,
    "photos_resolved": 0,
    "photos_borrowed": 0,
    "ai_nodes": {
        "gemini": {"name": "Google AI Studio (Gemini 3)", "role": "輪替分流 #1", "status": "standby", "latency_ms": None, "ok_count": 0, "error": None},
        "groq": {"name": "Groq (GPT-OSS / Qwen3.8)", "role": "輪替分流 #2", "status": "standby", "latency_ms": None, "ok_count": 0, "error": None},
        "cloudflare": {"name": "Cloudflare Workers AI", "role": "終極後備 #3", "status": "standby", "latency_ms": None, "ok_count": 0, "error": None},
    },
    "active_ai_provider": "規則備援模式（AI 暫未連通）",
    "fallback_triggered": False,
}



def sanitize_price_fields(raw_type: Any, raw_min: Any, price_text: str) -> Tuple[str, Optional[int]]:
    """
    Cross-checks price_text against AI's price_type & price_min so paid events
    like 'HK$180 起' or 'HK$50 兩小時' are NEVER mislabeled as free / 0.
    """
    text = str(price_text or "").strip()
    main_text = re.sub(r"[（(][^）)]*[）)]", "", text).strip()

    # Extract explicit positive fee in main text (e.g. HK$180, $50, 120元)
    fee_match = re.search(r"(?:HK\$|\$|港幣)\s*([1-9]\d*)|([1-9]\d*)\s*元", main_text, re.IGNORECASE)
    extracted_fee = None
    if fee_match:
        extracted_fee = int(fee_match.group(1) or fee_match.group(2))

    has_free_in_main = bool(re.search(r"免費|免入場|免門票", main_text))

    try:
        parsed_min = int(raw_min) if raw_min is not None and str(raw_min).strip() != "" else None
    except Exception:
        parsed_min = None

    # Rule 1: Main text has an explicit fee and does NOT say free -> definitely PAID
    if extracted_fee is not None and not has_free_in_main:
        final_min = extracted_fee if (parsed_min is None or parsed_min <= 0) else parsed_min
        return "paid", final_min

    # Rule 2: Explicit free in main text & not explicitly paid with positive fee -> FREE
    if has_free_in_main and not (raw_type == "paid" and parsed_min and parsed_min > 0):
        return "free", 0

    # Rule 3: Respect AI's price_type='free' only if no positive fee is present
    if raw_type == "free" and (parsed_min is None or parsed_min == 0):
        return "free", 0

    # Otherwise PAID (never coerce unknown paid price to 0!)
    return "paid", (parsed_min if (parsed_min and parsed_min > 0) else None)


def make_id(prefix: str, seed: str) -> str:
    return f"{prefix}-{hashlib.md5(seed.encode('utf-8')).hexdigest()[:10]}"


def is_political_content(text: str) -> bool:
    return bool(text) and any(kw in text for kw in POLITICAL_KEYWORDS)


def is_non_activity_news(text: str) -> bool:
    return bool(text) and any(kw in text for kw in NON_ACTIVITY_KEYWORDS)


def is_title_likely_activity(title: str) -> bool:
    if not title or is_political_content(title) or is_non_activity_news(title):
        return False
    return any(kw in title for kw in ACTIVITY_TITLE_WHITELIST)


def is_valid_photo_url(url: Optional[str]) -> bool:
    if not url or not isinstance(url, str):
        return False
    low = url.strip().lower()
    if not low.startswith("http"):
        return False
    if any(bad in low for bad in BAD_IMAGE_PATTERNS):
        return False
    return True


def parse_image_meta(data: bytes) -> Optional[Tuple[int, int, bool]]:
    """
    Pure-Python image header parser (zero external dependencies).
    Returns (width, height, is_alpha_png) for PNG, JPEG, WEBP, GIF, or None if unreadable.
    """
    if not data or len(data) < 24:
        return None

    # PNG: 8-byte signature + IHDR chunk (width, height, bit_depth, color_type)
    if data[:8] == b"\x89PNG\r\n\x1a\n" and data[12:16] == b"IHDR":
        w, h = struct.unpack(">II", data[16:24])
        color_type = data[25] if len(data) > 25 else 2
        has_alpha = (color_type in (4, 6)) or (b"tRNS" in data[:1024])
        return int(w), int(h), bool(has_alpha)

    # GIF: GIF87a / GIF89a
    if data[:6] in (b"GIF87a", b"GIF89a"):
        w, h = struct.unpack("<HH", data[6:10])
        return int(w), int(h), False

    # WEBP: RIFF....WEBP (VP8X / VP8L / VP8 )
    if data[:4] == b"RIFF" and data[8:12] == b"WEBP" and len(data) >= 30:
        chunk_type = data[12:16]
        if chunk_type == b"VP8X" and len(data) >= 30:
            w = 1 + int.from_bytes(data[24:27], "little")
            h = 1 + int.from_bytes(data[27:30], "little")
            return w, h, False
        if chunk_type == b"VP8L" and len(data) >= 25:
            bits = struct.unpack("<I", data[21:25])[0]
            w = (bits & 0x3FFF) + 1
            h = ((bits >> 14) & 0x3FFF) + 1
            return w, h, False
        if chunk_type == b"VP8 " and len(data) >= 30 and data[23:26] == b"\x9d\x01\x2a":
            w = struct.unpack("<H", data[26:28])[0] & 0x3FFF
            h = struct.unpack("<H", data[28:30])[0] & 0x3FFF
            return w, h, False

    # JPEG: scan SOF markers for true pixel dimensions
    if data[:2] == b"\xff\xd8":
        idx = 2
        n = len(data)
        while idx + 4 < n:
            if data[idx] != 0xFF:
                idx += 1
                continue
            while idx < n and data[idx] == 0xFF:
                idx += 1
            if idx >= n:
                break
            marker = data[idx]
            idx += 1
            if marker in (0xD8, 0xD9, 0x01) or (0xD0 <= marker <= 0xD7):
                continue
            if idx + 2 > n:
                break
            seg_len = struct.unpack(">H", data[idx : idx + 2])[0]
            if seg_len < 2:
                break
            if marker in (0xC0, 0xC1, 0xC2, 0xC3, 0xC5, 0xC6, 0xC7, 0xC9, 0xCA, 0xCB, 0xCD, 0xCE, 0xCF):
                if idx + 7 <= n:
                    h, w = struct.unpack(">HH", data[idx + 3 : idx + 7])
                    return int(w), int(h), False
                break
            idx += seg_len

    return None


def verify_image_asset(url: Optional[str], allow_alpha_png: bool = True) -> bool:
    """
    Verify remote image is a genuine venue/activity photo:
    - Real image MIME (not SVG/icon)
    - Size >= 8KB (blocks 1x1 / blank stubs)
    - Real pixel dimensions >= 320x180 & sane photo aspect ratio (0.45..3.2)
    - Blocks transparent PNG logos/buttons when allow_alpha_png=False (or tiny alpha PNGs < 28KB)
    """
    if not is_valid_photo_url(url):
        return False
    try:
        r = SESSION.get(url, timeout=7, stream=True, allow_redirects=True)
        if r.status_code >= 400:
            return False
        ctype = (r.headers.get("Content-Type") or "").lower()
        if not ctype.startswith("image/") or "svg" in ctype or "icon" in ctype:
            return False
        clen_hdr = r.headers.get("Content-Length")
        clen = int(clen_hdr) if (clen_hdr and clen_hdr.isdigit()) else None
        if clen is not None and clen < 8000:
            return False

        # Read up to 64KB to parse real pixel dimensions & PNG alpha status cleanly
        buf = bytearray()
        for chunk in r.iter_content(chunk_size=8192):
            if not chunk:
                break
            buf.extend(chunk)
            if len(buf) >= 65536:
                break
        r.close()

        if len(buf) < 4096:
            return False

        meta = parse_image_meta(bytes(buf))
        if meta is not None:
            w, h, is_alpha_png = meta
            if w < 320 or h < 180:
                return False
            ratio = w / max(h, 1)
            if ratio < 0.45 or ratio > 3.2:
                return False
            if is_alpha_png:
                if not allow_alpha_png:
                    return False
                if clen is not None and clen < 28000:
                    return False
                if clen is None and len(buf) < 28000:
                    return False
        return True
    except Exception:
        return False


def is_fast_food_or_membership_promo(title: str, summary: str = "", categories: Optional[List[str]] = None) -> bool:
    blob = f"{title or ''} {summary or ''}".lower()
    has_fast_food = any(ff in blob for ff in FAST_FOOD_CHAINS)
    if not has_fast_food:
        return False
    cats = categories or []
    # Fast-food chains are NEVER 親子餐廳, and fast-food membership/gift promos are excluded!
    if "restaurant" in cats:
        return True
    if any(term in blob for term in MEMBERSHIP_PROMO_TERMS):
        return True
    # Also exclude pure fast-food meal/gift ads unless it explicitly mentions a physical workshop/party
    if not any(w in blob for w in ("工作坊", "參觀工場", "嘉年華")):
        return True
    return False


def is_vague_or_generic_address(address: str, title: str = "") -> bool:
    addr = re.sub(r"\s+", "", str(address or ""))
    if not addr or len(addr) < 4:
        return True
    if any(bad in addr for bad in ("詳見內文", "詳見活動官網", "香港各區", "全港多區", "多間分店", "各區分店", "多間酒店", "全港分店", "視餐廳而定")):
        return True
    # Reject bare district-only fallback like "香港油尖旺區" or "油尖旺區"
    if re.match(r"^(香港)?[\u4e00-\u9fff]{2,3}區$", addr):
        return True
    # Reject multi-venue hotel/buffet roundup articles with no specific hotel name in address
    if "酒店自助餐" in (title or "") and not any(k in addr for k in ("道", "街", "路", "號", "酒店", "廣場", "中心", "商場")):
        return True
    return False


def safe_get(url: str, timeout: int = 11) -> Optional[requests.Response]:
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
    # Ignore news media's own Facebook pages!
    if any(m in path_parts[0].lower() for m in ("hket", "topick", "hk01", "sundaykiss", "weekendhk", "etnet", "ulifestyle", "stheadline")):
        return None
    return f"https://www.facebook.com/{'/'.join(path_parts[:2])}/"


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
    if any(m in handle.lower() for m in ("hket", "topick", "hk01", "sundaykiss", "weekendhk", "etnet", "ulifestyle")):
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
        resp = SESSION.head(url, timeout=6, allow_redirects=True)
        code = resp.status_code
        if code in (404, 410, 451):
            return False
        if code == 405 or (is_social and code >= 400):
            resp = SESSION.get(url, timeout=6, allow_redirects=True, stream=True)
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
# 2. REAL PHOTO & OFFICIAL LINK RESOLVER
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
    if "news.google.com" not in url:
        return url
    if new_decoderv1 is not None:
        try:
            res = new_decoderv1(url, interval=0.3)
            if isinstance(res, dict) and res.get("status") and res.get("decoded_url"):
                return res["decoded_url"]
        except Exception:
            pass
    return url


def fetch_wikimedia_photo(query: str, photo_cache: Dict[str, str]) -> Optional[str]:
    if not query:
        return None
    if query in photo_cache and is_valid_photo_url(photo_cache[query]):
        return photo_cache[query]
    try:
        params = {
            "action": "query",
            "generator": "search",
            "gsrsearch": query,
            "gsrnamespace": 6,
            "gsrlimit": 5,
            "prop": "imageinfo",
            "iiprop": "url|mime",
            "iiurlwidth": 640,
            "format": "json",
        }
        headers = {"User-Agent": "RPlayHongKongBot/1.0 (https://r-play.pages.dev)"}
        resp = requests.get("https://commons.wikimedia.org/w/api.php", params=params, headers=headers, timeout=9)
        if resp.status_code == 200:
            pages = resp.json().get("query", {}).get("pages", {})
            for page in pages.values():
                title = (page.get("title") or "").lower()
                if any(skip in title for skip in BAD_WIKI_TITLE_KEYWORDS):
                    continue
                infos = page.get("imageinfo", [])
                if not infos:
                    continue
                if (infos[0].get("mime") or "").lower() not in ("image/jpeg", "image/png", "image/webp"):
                    continue
                thumb = infos[0].get("thumburl") or infos[0].get("url")
                if verify_image_asset(thumb):
                    photo_cache[query] = thumb
                    TELEMETRY["photos_resolved"] += 1
                    return thumb
    except Exception:
        pass
    return None


def inspect_activity_page(url: str, timeout: int = 10) -> Dict[str, Any]:
    real_url = decode_google_news_url(url)
    info: Dict[str, Any] = {
        "text": "",
        "image_url": None,
        "official_url": None,
        "facebook": None,
        "instagram": None,
        "whatsapp": None,
        "phone": None,
        "final_url": real_url,
        "http_status": None,
        "closure_detected": False,
    }
    resp = safe_get(real_url, timeout=timeout)
    if not resp:
        return info
    info["http_status"] = resp.status_code
    if resp.status_code >= 400:
        return info

    info["final_url"] = resp.url
    page_host = urlparse(resp.url).netloc.lower()
    is_news_page = any(nd in page_host for nd in NEWS_DOMAINS)
    soup = BeautifulSoup(resp.text, "lxml")

    for meta_key, meta_val in [
        ("property", "og:image"),
        ("property", "og:image:secure_url"),
        ("name", "twitter:image"),
    ]:
        tag = soup.find("meta", attrs={meta_key: meta_val})
        if tag and tag.get("content"):
            img = urljoin(resp.url, tag["content"].strip())
            if verify_image_asset(img, allow_alpha_png=is_news_page):
                info["image_url"] = img
                TELEMETRY["photos_resolved"] += 1
                break

    if not info["image_url"]:
        # Only hunt for fallback photos inside real content area (exclude header/nav/footer/modals/UI chrome!)
        img_root = soup.find("article") or soup.find("main") or soup.body or soup
        ui_skip_words = ("logo", "icon", "close", "cross", "cancel", "menu", "nav", "btn", "button", "arrow", "qr", "avatar", "badge", "popup", "modal", "footer", "header")
        checked_fallback_imgs = 0
        for img_tag in img_root.find_all("img"):
            if checked_fallback_imgs >= 4:
                break
            # Skip any image sitting inside nav/header/footer/aside/button
            if img_tag.find_parent(["header", "nav", "footer", "aside", "button"]):
                continue
            attr_blob = " ".join([
                str(img_tag.get("alt") or ""),
                str(img_tag.get("id") or ""),
                " ".join(img_tag.get("class") or []) if isinstance(img_tag.get("class"), list) else str(img_tag.get("class") or ""),
            ]).lower()
            if any(w in attr_blob for w in ui_skip_words):
                continue
            # Check explicit tiny HTML dimensions before making any network call
            try:
                w_attr = int(re.sub(r"[^0-9]", "", str(img_tag.get("width") or "")) or 0)
                h_attr = int(re.sub(r"[^0-9]", "", str(img_tag.get("height") or "")) or 0)
                if (w_attr and w_attr < 260) or (h_attr and h_attr < 150):
                    continue
            except Exception:
                pass
            raw_src = (img_tag.get("data-src") or img_tag.get("src") or "").strip()
            if not raw_src or raw_src.startswith("data:"):
                continue
            src = urljoin(resp.url, raw_src)
            if not is_valid_photo_url(src):
                continue
            if not any(ext in src.lower() for ext in (".jpg", ".jpeg", ".webp", ".png")):
                continue
            checked_fallback_imgs += 1
            # Strictly require verified real photo dimensions & reject transparent PNG logos!
            if verify_image_asset(src, allow_alpha_png=False):
                info["image_url"] = src
                TELEMETRY["photos_resolved"] += 1
                break

    # Hunt inside article body for real official booking/organizer links (skip publisher's own nav/footer!)
    search_root = soup.find("article") or soup.find("main") or soup
    for a in search_root.find_all("a", href=True):
        href = a["href"].strip()
        if not href.startswith("http"):
            continue
        low = href.lower()
        host = urlparse(href).netloc.lower()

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
        elif is_news_page and not info["official_url"]:
            # If the article links to a real booking/official site (not a news/social/ad domain), capture it!
            if (
                host != page_host
                and not any(nd in host for nd in NEWS_DOMAINS)
                and not any(skip in host for skip in ("facebook.", "instagram.", "youtube.", "youtu.be", "whatsapp.", "apple.com", "play.google.", "bit.ly", "t.me", "twitter.", "x.com", "doubleclick", "google."))
            ):
                anchor_txt = a.get_text(" ", strip=True)
                if any(k in anchor_txt for k in ("報名", "購票", "官網", "詳情", "預約", "按此", "網址", "連結", "登記")) or any(
                    plat in host for plat in ("klook.", "kkday.", "art-mate.", "eventbrite.", "popticket.", "forms.gle", "gov.hk", "org.hk")
                ):
                    info["official_url"] = href

    for tag in soup(["script", "style", "noscript", "svg", "iframe"]):
        tag.decompose()
    raw_text = re.sub(r"\s+", " ", soup.get_text(" ", strip=True))
    info["text"] = raw_text[:2000]
    head_text = f"{(soup.title.string if soup.title and soup.title.string else '')} {info['text'][:1200]}".lower()
    if not is_news_page and any(cp in head_text for cp in CLOSURE_NOTICE_PHRASES):
        info["closure_detected"] = True
    return info


# =========================================================
# 3. MULTI-SOURCE RSS CRAWLERS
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
        for entry in root.findall(".//item")[: limit * 5]:
            title = (entry.findtext("title") or "").strip()
            link = (entry.findtext("link") or "").strip()
            desc_html = entry.findtext("description") or ""
            desc_soup = BeautifulSoup(desc_html, "lxml")
            desc = desc_soup.get_text(" ", strip=True)
            source_el = entry.find("source")
            pub_name = source_el.text.strip() if source_el is not None and source_el.text else source_label

            clean_title = re.sub(r"\s*[-–|]\s*[^-–|]{2,25}$", "", title).strip()
            if not clean_title or not link:
                continue

            if is_political_content(clean_title + " " + desc):
                TELEMETRY["political_blocked"] += 1
                continue

            # Reject crime / breaking news / overseas articles & non-activity titles immediately!
            if not is_title_likely_activity(clean_title) or is_non_activity_news(desc[:250]):
                continue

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
                "raw_desc": desc[:500],
                "rss_image": rss_img,
                "source_name": pub_name,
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


def fetch_google_news_hk(query: str, source_label: str, limit: int = 7) -> Tuple[List[Dict[str, Any]], Dict[str, Any]]:
    clean_query = f"({query}) -憲法 -基本法 -國安 -選舉 -立法會 -區議會 -報警 -醉駕 -被捕 -車禍 -深圳 -日本 -台灣"
    rss_url = f"https://news.google.com/rss/search?q={quote(clean_query)}&hl=zh-HK&gl=HK&ceid=HK:zh-Hant"
    return fetch_generic_rss(rss_url, source_label, "香港親子情報 RSS", limit=limit)


# =========================================================
# 4. BATCHED 3-TIER AI ENGINE (5 items per call -> ~6 calls total!)
# =========================================================
BATCH_SYSTEM_PROMPT = f"""你是香港親子活動資訊編輯（R! Play 專用）。今日香港日期為 {TODAY_STR}。
你會收到一個包含多筆香港原始資訊嘅陣列（每筆有 idx）。請逐筆判斷是否為**香港真實可前往嘅純玩樂親子活動、工作坊、遊樂場、農莊、BBQ、魚排、商場優惠或展覽**。

【嚴格規則】：
1. 任何涉及政治、憲法、基本法、國家安全、政黨、議員、選舉、突發新聞、罪案、交通意外、醉駕、報警、火災、娛樂八卦、育兒醫療文章、內地/外國旅遊（南京/深圳/日本/台灣等非香港地點）、連鎖快餐店會員入會／送餐具／外賣折扣（如麥當勞親子會、KFC、大家樂等，絕唔屬於親子餐廳）、無單一具體地點地址嘅多間酒店/餐廳合集文章、或已過期活動，一律必須設 "is_valid": false！只有家長可以真正帶小朋友前往香港單一具體場地玩樂或體驗嘅活動、工作坊、Playhouse、真正親子餐廳或展覽先可以設為 true！
2. `organizer` 必須填真正主辦機構或商場名（例如「香港紅十字會」「海港城」），**嚴禁填媒體名稱**（如經濟日報/HK01/Sunday Kiss/新假期），未知主辦則填 null。
3. `venue_name` 必須填純場地/商場名稱（方便 Google Maps 精準搵評價）。
4. 嚴禁虛構電話、WhatsApp、FB 或 IG，只有內文出現先填，否則填 null。

請只回傳一個 JSON 物件，結構必須為 {{"results": [ ... ]}}，每筆元素格式：
{{
  "idx": 原輸入數字,
  "is_valid": true 或 false,
  "venue_name": "純場地或商場名（如：南豐紗廠）",
  "title": "吸引嘅香港繁體中文標題（最多 36 字）",
  "categories": ["由 diy, cooking, art, playroom, restaurant, farm, bbq, fishing, deals, park, exhibition 揀 1-2 個（親子餐廳選 restaurant，Playhouse/冒險樂園選 playroom）"],
  "indoor_outdoor": "indoor / outdoor / both",
  "price_type": "free / paid",
  "price_min": 數字（免費填 0）,
  "price_text": "例如：免費入場 / HK$180 起 / 買一送一",
  "district": "必須係香港18區標準名之一（中西區/灣仔區/東區/南區/油尖旺區/深水埗區/九龍城區/黃大仙區/觀塘區/葵青區/荃灣區/屯門區/元朗區/北區/大埔區/沙田區/西貢區/離島區）",
  "address": "香港具體地址或商場名",
  "transport_tip": "簡短港鐵出口或泊車提示（無則 null）",
  "opening_hours": "開放時間或活動時段",
  "age_groups": ["0-2", "3-6", "6+"],
  "age_text": "全齡適合 / 3-8歲 等",
  "is_limited": true（僅限節日嘉年華/限時展/市集/快閃優惠）或 false（常年營業嘅DIY工作室/陶藝/畫室/烘焙店/親子餐廳/Playhouse/BBQ場/農莊）,
  "start_date": "YYYY-MM-DD 或 null",
  "end_date": "YYYY-MM-DD 或 null",
  "summary": "55-85字香港繁體中文介紹",
  "organizer": "真正主辦機構或商場名（非媒體名，無則 null）",
  "phone": "香港8位電話或 null",
  "whatsapp": "WhatsApp號碼或 null",
  "facebook": "FB網址或 null",
  "instagram": "IG帳號或 null"
}}
"""


def extract_json_object(raw: Any) -> Optional[Dict[str, Any]]:
    if isinstance(raw, dict):
        return raw
    if not isinstance(raw, str):
        return None
    text = re.sub(r"^```(?:json)?\s*", "", raw.strip())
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


def record_ai_success(node_key: str, label: str, latency_ms: int, is_fallback: bool) -> None:
    node = TELEMETRY["ai_nodes"][node_key]
    node["name"] = label
    node["status"] = "ok"
    node["latency_ms"] = latency_ms
    node["ok_count"] = node.get("ok_count", 0) + 1
    node["error"] = None
    TELEMETRY["active_ai_provider"] = label
    if is_fallback:
        TELEMETRY["fallback_triggered"] = True


def record_ai_failure(node_key: str, err_msg: str) -> None:
    node = TELEMETRY["ai_nodes"][node_key]
    # Keep green 'ok' if it already succeeded on earlier batches; only mark 'warn' if 0 successes!
    if node.get("ok_count", 0) == 0:
        node["status"] = "warn"
    node["error"] = err_msg


# Runtime provider state (dynamic model auto-discovery + permanent-error skip + round-robin counter)
AI_RUNTIME = {
    "gemini_models": None,
    "groq_models": None,
    "disabled_providers": set(),
    "batch_counter": 0,
}


def discover_gemini_models(api_key: str) -> List[str]:
    """
    Dynamically queries Google AI Studio /v1beta/models so we NEVER get stuck on retired models.
    Prefers current Gemini 3.5 / 3.8 Flash-Lite & Flash models.
    """
    if AI_RUNTIME["gemini_models"] is not None:
        return AI_RUNTIME["gemini_models"]

    preferred = [
        "gemini-3.5-flash-lite",
        "gemini-3.8-flash",
        "gemini-3.6-flash",
        "gemini-3.1-flash-lite",
    ]
    discovered: List[str] = []
    try:
        resp = requests.get(
            f"https://generativelanguage.googleapis.com/v1beta/models?key={api_key}",
            timeout=12,
        )
        if resp.status_code == 200:
            for m in resp.json().get("models", []):
                methods = m.get("supportedGenerationMethods", [])
                if "generateContent" not in methods:
                    continue
                mid = (m.get("name") or "").replace("models/", "").strip()
                low = mid.lower()
                # Exclude audio/tts/image/live/embedding/vision/retired 2.x models
                if any(skip in low for skip in ("tts", "live", "image", "embed", "audio", "computer-use", "2.0", "2.5", "1.5", "1.0", "nano-banana")):
                    continue
                if "flash" in low or "gemma" in low:
                    discovered.append(mid)
    except Exception:
        pass

    # Merge: preferred active models first (if available or as fallback), then any newly discovered models
    final_list: List[str] = []
    for p in preferred:
        if not discovered or p in discovered:
            final_list.append(p)
    for d in discovered:
        if d not in final_list:
            final_list.append(d)
    if not final_list:
        final_list = preferred

    AI_RUNTIME["gemini_models"] = final_list[:4]
    return AI_RUNTIME["gemini_models"]


def discover_groq_models(api_key: str) -> List[str]:
    """
    Dynamically queries Groq /openai/v1/models so retired Llama 3.1/3.3 models are NEVER called.
    Prefers current active free-tier Groq models (openai/gpt-oss-120b, openai/gpt-oss-20b, qwen/qwen3.8-27b).
    """
    if AI_RUNTIME["groq_models"] is not None:
        return AI_RUNTIME["groq_models"]

    preferred = [
        "openai/gpt-oss-120b",
        "openai/gpt-oss-20b",
        "qwen/qwen3.8-27b",
    ]
    discovered: List[str] = []
    try:
        resp = requests.get(
            "https://api.groq.com/openai/v1/models",
            headers={"Authorization": f"Bearer {api_key}"},
            timeout=12,
        )
        if resp.status_code == 200:
            for m in resp.json().get("data", []):
                mid = (m.get("id") or "").strip()
                low = mid.lower()
                if any(skip in low for skip in ("whisper", "tts", "guard", "safeguard", "orpheus", "embed", "playai", "compound", "prompt-guard")):
                    continue
                if mid:
                    discovered.append(mid)
    except Exception:
        pass

    final_list: List[str] = []
    for p in preferred:
        if not discovered or p in discovered:
            final_list.append(p)
    for d in discovered:
        if d not in final_list:
            final_list.append(d)
    if not final_list:
        final_list = preferred

    AI_RUNTIME["groq_models"] = final_list[:4]
    return AI_RUNTIME["groq_models"]


def call_gemini_batch(batch_prompt: str) -> Optional[List[Dict[str, Any]]]:
    if "gemini" in AI_RUNTIME["disabled_providers"]:
        return None
    api_key = os.getenv("GEMINI_API_KEY", "").strip()
    if not api_key:
        record_ai_failure("gemini", "未設定 GEMINI_API_KEY")
        AI_RUNTIME["disabled_providers"].add("gemini")
        return None

    models = discover_gemini_models(api_key)
    last_err = None

    for model_name in models:
        t0 = time.time()
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{model_name}:generateContent?key={api_key}"
        # Gemini 3 API compliance: omit deprecated temperature / top_p / top_k / thinkingBudget
        payload = {
            "contents": [
                {"role": "user", "parts": [{"text": BATCH_SYSTEM_PROMPT + "\n\n---\n原始資料陣列：\n" + batch_prompt}]}
            ],
            "generationConfig": {
                "responseMimeType": "application/json",
            },
        }
        try:
            resp = requests.post(url, json=payload, timeout=35)
            latency = int((time.time() - t0) * 1000)
            if resp.status_code == 200:
                parts = resp.json().get("candidates", [{}])[0].get("content", {}).get("parts", [])
                full_text = "".join(p.get("text", "") for p in parts if not p.get("thought"))
                parsed = extract_json_object(full_text)
                if parsed and isinstance(parsed.get("results"), list):
                    record_ai_success("gemini", f"Google AI Studio ({model_name})", latency, is_fallback=False)
                    return parsed["results"]
                last_err = f"{model_name} JSON 結構不符"
            else:
                raw_err = resp.text[:140].replace("\n", " ")
                if resp.status_code == 403 and "free tier is not available" in raw_err.lower():
                    last_err = f"{model_name} 403：此 Google 專案未開放免費額度（已自動交由 Groq / CF 處理）"
                    AI_RUNTIME["disabled_providers"].add("gemini")
                    break
                if resp.status_code in (401, 403):
                    last_err = f"{model_name} HTTP {resp.status_code}: API Key 權限無效"
                    AI_RUNTIME["disabled_providers"].add("gemini")
                    break
                last_err = f"{model_name} HTTP {resp.status_code}: {raw_err[:80]}"
        except Exception as e:
            last_err = f"{model_name} 連線異常: {str(e)[:60]}"

    record_ai_failure("gemini", last_err or "未知錯誤")
    return None


def call_groq_batch(batch_prompt: str) -> Optional[List[Dict[str, Any]]]:
    if "groq" in AI_RUNTIME["disabled_providers"]:
        return None
    api_key = os.getenv("GROQ_API_KEY", "").strip()
    if not api_key:
        record_ai_failure("groq", "未設定 GROQ_API_KEY")
        AI_RUNTIME["disabled_providers"].add("groq")
        return None

    models = discover_groq_models(api_key)
    last_err = None

    for model_name in models:
        t0 = time.time()
        url = "https://api.groq.com/openai/v1/chat/completions"
        headers = {"Authorization": f"Bearer {api_key}", "Content-Type": "application/json"}
        payload = {
            "model": model_name,
            "temperature": 0.1,
            "max_completion_tokens": 2800,
            "response_format": {"type": "json_object"},
            "messages": [
                {"role": "system", "content": BATCH_SYSTEM_PROMPT},
                {"role": "user", "content": "請嚴格只回傳 JSON 物件 {\"results\": [...]}：\n" + batch_prompt[:5500]},
            ],
        }
        try:
            resp = requests.post(url, headers=headers, json=payload, timeout=35)
            latency = int((time.time() - t0) * 1000)
            if resp.status_code == 200:
                text = resp.json()["choices"][0]["message"]["content"]
                parsed = extract_json_object(text)
                if parsed and isinstance(parsed.get("results"), list):
                    record_ai_success("groq", f"Groq ({model_name})", latency, is_fallback=False)
                    return parsed["results"]
                last_err = f"{model_name} JSON 結構不符"
            else:
                msg = resp.text[:110].replace("\n", " ")
                last_err = f"{model_name} HTTP {resp.status_code}: {msg}"
                if resp.status_code in (401, 403):
                    AI_RUNTIME["disabled_providers"].add("groq")
                    break
        except Exception as e:
            last_err = f"{model_name} 連線異常: {str(e)[:60]}"

    record_ai_failure("groq", last_err or "未知錯誤")
    return None


def call_cloudflare_batch(batch_prompt: str) -> Optional[List[Dict[str, Any]]]:
    if "cloudflare" in AI_RUNTIME["disabled_providers"]:
        return None
    account_id = os.getenv("CF_ACCOUNT_ID", "").strip()
    api_token = os.getenv("CF_API_TOKEN", "").strip()
    if not account_id or not api_token:
        record_ai_failure("cloudflare", "未設定 CF_ACCOUNT_ID / CF_API_TOKEN")
        AI_RUNTIME["disabled_providers"].add("cloudflare")
        return None

    cf_models = [
        "@cf/meta/llama-3.3-70b-instruct-fp8-fast",
        "@cf/meta/llama-3.1-8b-instruct",
    ]
    last_err = None

    for cf_model in cf_models:
        t0 = time.time()
        url = f"https://api.cloudflare.com/client/v4/accounts/{account_id}/ai/run/{cf_model}"
        headers = {"Authorization": f"Bearer {api_token}", "Content-Type": "application/json"}
        payload = {
            "max_tokens": 2048,
            "messages": [
                {"role": "system", "content": BATCH_SYSTEM_PROMPT},
                {"role": "user", "content": "只回傳 JSON 物件 {\"results\": [...]}：\n" + batch_prompt[:3800]},
            ],
        }
        try:
            resp = requests.post(url, headers=headers, json=payload, timeout=35)
            latency = int((time.time() - t0) * 1000)
            if resp.status_code == 200:
                raw_resp = resp.json().get("result", {}).get("response", "")
                parsed = extract_json_object(raw_resp)
                if parsed and isinstance(parsed.get("results"), list):
                    short_name = cf_model.split("/")[-1]
                    record_ai_success("cloudflare", f"Cloudflare AI ({short_name})", latency, is_fallback=False)
                    return parsed["results"]
                last_err = f"{cf_model}: 回應非標準 JSON 陣列"
            else:
                last_err = f"HTTP {resp.status_code}: {resp.text[:90]}"
                if resp.status_code in (401, 403):
                    AI_RUNTIME["disabled_providers"].add("cloudflare")
                    break
        except Exception as e:
            last_err = f"連線異常: {str(e)[:60]}"

    record_ai_failure("cloudflare", last_err or "未知錯誤")
    return None


def rule_based_fallback_one(idx: int, cand: Dict[str, Any], page_info: Dict[str, Any]) -> Optional[Dict[str, Any]]:
    title = cand["raw_title"]
    text = f"{title} {cand.get('raw_desc', '')} {page_info.get('text', '')}"
    if is_political_content(text):
        TELEMETRY["political_blocked"] += 1
        return None
    if not any(k in text for k in ("親子", "兒童", "小朋友", "工作坊", "遊樂場", "農莊", "BBQ", "燒烤", "魚排", "釣魚", "烘焙", "畫畫", "陶藝", "博物館", "公園", "放電", "買一送一", "優惠")):
        return None

    cats = []
    if any(k in text for k in ("買一送一", "優惠", "著數", "半價", "免費換領", "折")):
        cats.append("deals")
    if any(k in text for k in ("魚排", "釣魚", "漁民", "漁村")):
        cats.append("fishing")
    if any(k in text for k in ("DIY", "手作", "陶藝", "工作坊", "皮革", "手工")):
        cats.append("diy")
    if any(k in text for k in ("烹飪", "烘焙", "曲奇", "蛋糕", "薄餅")):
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

    area_map = {
        "中環": "中西區", "上環": "中西區", "金鐘": "中西區", "醫學博物館": "中西區",
        "銅鑼灣": "灣仔區", "灣仔": "灣仔區", "太古": "東區", "北角": "東區", "香港仔": "南區", "海洋公園": "南區",
        "尖沙咀": "油尖旺區", "旺角": "油尖旺區", "西九": "油尖旺區", "奧海城": "油尖旺區", "紅十字會": "油尖旺區",
        "深水埗": "深水埗區", "荔枝角": "深水埗區", "啟德": "九龍城區", "紅磡": "九龍城區",
        "黃大仙": "黃大仙區", "彩虹": "黃大仙區", "觀塘": "觀塘區", "九龍灣": "觀塘區",
        "將軍澳": "西貢區", "西貢": "西貢區", "荃灣": "荃灣區", "馬灣": "荃灣區",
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
        "idx": idx,
        "is_valid": True,
        "venue_name": title.split("｜")[0].split("|")[0].split("：")[0].strip()[:24],
        "title": title[:38],
        "categories": cats[:2],
        "indoor_outdoor": indoor_outdoor,
        "price_type": "free" if is_free else "paid",
        "price_min": 0 if is_free else 120,
        "price_text": "免費入場" if is_free else "詳見報導內容",
        "district": district,
        "address": f"香港{district}（詳見內文）",
        "transport_tip": None,
        "opening_hours": "詳見內文介紹",
        "age_groups": ["3-6", "6+"],
        "age_text": "親子適合",
        "is_limited": True,
        "start_date": TODAY_STR,
        "end_date": (NOW_HKT + timedelta(days=30)).strftime("%Y-%m-%d"),
        "summary": (cand.get("raw_desc") or title)[:90],
        "organizer": None,
        "phone": page_info.get("phone"),
        "whatsapp": page_info.get("whatsapp"),
        "facebook": page_info.get("facebook"),
        "instagram": page_info.get("instagram"),
    }


def clean_batch_with_ai(batch: List[Tuple[int, Dict[str, Any], Dict[str, Any]]]) -> Dict[int, Dict[str, Any]]:
    """
    True Round-Robin AI Load-Balancing across Gemini 3 / Groq / Cloudflare Workers AI.
    Distributes batches evenly so no single free-tier quota gets hammered!
    """
    payload_list = []
    for idx, cand, page_info in batch:
        payload_list.append({
            "idx": idx,
            "title": cand["raw_title"],
            "media_source": cand["source_name"],
            "snippet": (cand.get("raw_desc") or "")[:240],
            "body_excerpt": (page_info.get("text") or "")[:650],
        })
    batch_prompt = json.dumps(payload_list, ensure_ascii=False)

    # Primary Round-Robin ONLY between high-accuracy models (Gemini 3.5 <-> Groq 120B/Qwen3.8)
    # Cloudflare Workers AI serves strictly as Emergency Backup #3 if both primary models fail
    primary = [call_gemini_batch, call_groq_batch]
    offset = AI_RUNTIME["batch_counter"] % len(primary)
    ordered = primary[offset:] + primary[:offset] + [call_cloudflare_batch]
    AI_RUNTIME["batch_counter"] += 1

    ai_results = None
    for fn in ordered:
        ai_results = fn(batch_prompt)
        if ai_results is not None:
            time.sleep(1.5)
            break

    mapped: Dict[int, Dict[str, Any]] = {}
    if ai_results:
        for item in ai_results:
            if isinstance(item, dict) and "idx" in item:
                try:
                    mapped[int(item["idx"])] = item
                except Exception:
                    pass
    # If all 3 AI providers fail, do NOT publish unverified raw news via rule fallback!
    return mapped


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
            resp = requests.get(url, headers={"Accept": "application/json"}, timeout=7)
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

def run_closure_radar(venues_map: Dict[str, Dict[str, Any]]) -> Tuple[List[Dict[str, Any]], Dict[str, Any]]:
    """
    Free Layer-2 Closure Detection Radar using Google News HK RSS (zero paid API).
    Scans recent HK closure headlines against permanent venues and flags potential closures
    for review inside the Secret Monitor without risking false-positive auto-deletion.
    """
    alerts: List[Dict[str, Any]] = []
    query = '香港 ("親子餐廳" OR "Playhouse" OR "農莊" OR "燒烤場" OR "冒險樂園" OR "室內遊樂場" OR "烘焙") ("結業" OR "光榮結業" OR "最後營業" OR "永久停業" OR "執笠")'
    rss_url = f"https://news.google.com/rss/search?q={quote_plus(query)}&hl=zh-HK&gl=HK&ceid=HK:zh-Hant"
    matched_ids = set()

    # Build normalized distinctive name index for permanent (non-limited, non-jumpin-branch) venues
    venue_keys: List[Tuple[str, str, List[str]]] = []
    generic_stops = (
        "香港", "親子餐廳", "餐廳", "playhouse", "樂園", "農莊", "燒烤場", "公園",
        "商場", "廣場", "中心", "分店", "旗艦店", "酒店", "自助餐", "工作室", "體驗",
        "cafe", "café", "kids", "park", "club", "house", "hong kong"
    )
    for vid, v in venues_map.items():
        if v.get("is_jumpin_gym") or v.get("is_limited"):
            continue
        vname = str(v.get("venue_name") or "").strip()
        if not vname:
            continue
        # Extract meaningful distinctive tokens (brand name before space/district)
        base = vname.lower()
        for gs in generic_stops:
            base = base.replace(gs, " ")
        tokens = [t.strip() for t in re.split(r"[\s·・/()（）\-]+", base) if len(t.strip()) >= 3]
        # Keep only distinctive tokens (avoid pure HK district names)
        dist_names = {"中環", "灣仔", "銅鑼灣", "北角", "太古", "鰂魚涌", "柴灣", "尖沙咀", "旺角", "油麻地", "深水埗", "荔枝角", "長沙灣", "觀塘", "九龍灣", "藍田", "油塘", "將軍澳", "荃灣", "葵芳", "屯門", "元朗", "大埔", "沙田", "馬灣", "東涌", "赤柱", "山頂"}
        distinct = [t for t in tokens if t not in dist_names and len(t) >= 3]
        if distinct:
            venue_keys.append((vid, vname, distinct[:3]))

    checked_articles = 0
    try:
        resp = safe_get(rss_url, timeout=11)
        if resp and resp.status_code == 200:
            root = ET.fromstring(resp.content)
            for entry in root.findall(".//item")[:20]:
                checked_articles += 1
                raw_title = html.unescape((entry.findtext("title") or "")).strip()
                link_url = (entry.findtext("link") or "").strip()
                clean_title = re.sub(r"\s*[-–|]\s*[^-–|]{2,25}$", "", raw_title).strip()
                low_title = clean_title.lower()
                if not any(kw in low_title for kw in ("結業", "停業", "最後營業", "執笠", "撤出")):
                    continue
                for vid, vname, d_tokens in venue_keys:
                    if vid in matched_ids:
                        continue
                    if any(tok in low_title for tok in d_tokens):
                        matched_ids.add(vid)
                        alerts.append({
                            "venue_id": vid,
                            "venue_name": vname,
                            "reason": "新聞疑似結業報道",
                            "news_title": clean_title[:80],
                            "news_url": link_url,
                            "detected_at": TODAY_STR,
                        })
    except Exception:
        pass

    report = {
        "name": "香港親子場地結業監察雷達",
        "type": "免費 Google News 結業掃描",
        "status": "ok",
        "fetched": len(alerts),
        "message": f"已掃描 {checked_articles} 條結業資訊 · 發現 {len(alerts)} 項待確認警示",
    }
    return alerts, report


def main() -> None:
    t_start = time.time()
    DATA_DIR.mkdir(parents=True, exist_ok=True)

    geo_cache = load_json_cache(GEOCODE_CACHE_FILE)
    photo_cache = load_json_cache(PHOTO_CACHE_FILE)

    # Load previous live items (drop legacy items & any political items & items without real photos so they refresh)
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
                # Auto-purge old junk/news/fallback entries from previous runs!
                addr_str = str(it.get("address", ""))
                title_str = str(it.get("title", ""))
                summary_str = str(it.get("summary", ""))
                if (
                    is_vague_or_generic_address(addr_str, title_str)
                    or is_fast_food_or_membership_promo(title_str, summary_str, it.get("categories"))
                    or is_non_activity_news(f"{title_str} {summary_str}")
                    or not is_title_likely_activity(title_str)
                ):
                    continue
                pt, pm = sanitize_price_fields(it.get("price_type"), it.get("price_min"), it.get("price_text", ""))
                it["price_type"] = pt
                it["price_min"] = pm
                prev_items[iid] = it
        except Exception:
            pass

    # 1) Load Curated HK Evergreen Venues + Accurate Official-First Photos + Layer-1 Closure Check
    final_items: Dict[str, Dict[str, Any]] = {}
    closure_alerts: List[Dict[str, Any]] = []
    evergreen_ok = 0
    cache_migrated = (photo_cache.get("_schema_v") == "3")

    if EVERGREEN_FILE.exists():
        evergreen_list = json.loads(EVERGREEN_FILE.read_text(encoding="utf-8"))
        for venue in evergreen_list:
            v = dict(venue)
            v["contact"] = v.get("contact") or {} if v.get("is_jumpin_gym") else validate_and_clean_contact(v.get("contact") or {})
            v["created_at"] = v.get("created_at") or TODAY_STR

            has_wiki = bool(v.get("wiki_search"))
            src_url = str(v.get("source_url") or "")
            can_inspect_official = (
                bool(src_url)
                and not v.get("is_jumpin_gym")
                and not any(s in src_url.lower() for s in ("facebook.com", "instagram.com", "childrenplayroom.html"))
            )

            # Auto-heal bad cached Wikimedia photos for indoor venues that no longer use wiki_search
            cached_img = photo_cache.get(v["id"])
            if cached_img and (
                not is_valid_photo_url(cached_img)
                or (not has_wiki and "wikimedia.org" in str(cached_img).lower())
                or (not cache_migrated and not verify_image_asset(cached_img, allow_alpha_png=("wikimedia.org" in str(cached_img).lower())))
            ):
                photo_cache.pop(v["id"], None)
                cached_img = None

            img = v.get("image_url")
            if not is_valid_photo_url(img):
                if is_valid_photo_url(cached_img):
                    img = cached_img
                else:
                    # Priority 1: Official venue website og:image (most accurate!)
                    if can_inspect_official:
                        pinfo = inspect_activity_page(src_url, timeout=6)
                        if pinfo.get("closure_detected"):
                            closure_alerts.append({
                                "venue_id": v["id"],
                                "venue_name": v.get("venue_name") or v.get("title"),
                                "reason": "官網出現結業字眼",
                                "news_title": f"官網偵測到停業/結業公告",
                                "news_url": src_url,
                                "detected_at": TODAY_STR,
                            })
                        if is_valid_photo_url(pinfo.get("image_url")):
                            img = pinfo["image_url"]
                    # Priority 2: Approved iconic outdoor landmark/museum Wikimedia photo ONLY
                    if not is_valid_photo_url(img) and has_wiki:
                        img = fetch_wikimedia_photo(v["wiki_search"], photo_cache)
                    if is_valid_photo_url(img):
                        photo_cache[v["id"]] = img

            v["image_url"] = img if is_valid_photo_url(img) else None
            v.pop("wiki_search", None)
            final_items[v["id"]] = v
            evergreen_ok += 1

    photo_cache["_schema_v"] = "3"

    # 2) Crawl live diversified HK sources
    source_reports: List[Dict[str, Any]] = [
        {
            "name": "香港精選常駐場地（全港18區・Playhouse/親子餐廳/40間冒險樂園/DIY烘焙/農莊/魚排/BBQ/公園）",
            "type": "常駐多元基本盤 + 實景相片",
            "status": "ok",
            "fetched": evergreen_ok,
            "message": f"已收錄 {evergreen_ok} 個常駐場地",
        }
    ]

    source_buckets: List[List[Dict[str, Any]]] = []
    fetch_jobs = [
        lambda: fetch_generic_rss("https://www.sundaykiss.com/category/%E8%A6%AA%E5%AD%90%E5%A5%BD%E5%8E%BB%E8%99%95/feed/", "Sunday Kiss 親子好去處", "香港親子網媒分類 RSS", limit=7),
        lambda: fetch_generic_rss("https://www.weekendhk.com/category/%E9%A6%99%E6%B8%AF%E5%A5%BD%E5%8E%BB%E8%99%95/feed/", "新假期香港好去處", "香港生活網媒分類 RSS", limit=7),
        lambda: fetch_google_news_hk("香港 親子餐廳 OR \"Kids Cafe\" 推介 OR 新開", "香港親子餐廳情報", limit=7),
        lambda: fetch_google_news_hk("香港 Playhouse OR 室內遊樂場 新開 OR 買一送一", "香港 Playhouse 情報", limit=7),
        lambda: fetch_google_news_hk("香港 親子 工作坊 OR DIY OR 烘焙 OR 畫畫", "香港親子工作坊情報", limit=7),
        lambda: fetch_google_news_hk("香港 親子 好去處 OR 親子農莊 OR 放電", "香港親子好去處情報", limit=7),
        lambda: fetch_google_news_hk("香港 親子 優惠 OR 買一送一 OR 商場活動", "香港商場親子優惠", limit=6),
        lambda: fetch_google_news_hk("香港 親子 魚排 OR 釣魚 OR 親子BBQ", "香港魚排與BBQ情報", limit=6),
    ]

    for job in fetch_jobs:
        cands, report = job()
        source_buckets.append(cands)
        source_reports.append(report)

    # Fair round-robin interleaving across all 8 sources so no single source hogs processing order
    raw_candidates: List[Dict[str, Any]] = []
    max_bucket_len = max((len(b) for b in source_buckets), default=0)
    for rank in range(max_bucket_len):
        for bucket in source_buckets:
            if rank < len(bucket):
                raw_candidates.append(bucket[rank])

    def _norm_tokens(text: str) -> set:
        cleaned_t = re.sub(r"[^\u4e00-\u9fffA-Za-z0-9]+", " ", (text or "").lower())
        cjk_bi = {cleaned_t[i:i+2] for i in range(len(cleaned_t) - 1) if re.match(r"^[\u4e00-\u9fff]{2}$", cleaned_t[i:i+2])}
        words = {w for w in cleaned_t.split() if len(w) >= 3 and re.match(r"^[a-z0-9]+$", w)}
        return cjk_bi | words

    def _is_media_duplicate(new_item: Dict[str, Any], existing_pool: Dict[str, Dict[str, Any]]) -> Optional[str]:
        n_venue = re.sub(r"[\s·・\-()（）]+", "", (new_item.get("venue_name") or "").lower())
        n_title_clean = re.sub(r"[\s·・\-()（）]+", "", (new_item.get("title") or "").lower())
        n_tokens = _norm_tokens(f"{new_item.get('venue_name') or ''} {new_item.get('title') or ''}")
        n_dist = new_item.get("district") or ""
        n_limited = bool(new_item.get("is_limited"))
        for eid, ex in existing_pool.items():
            ex_venue = re.sub(r"[\s·・\-()（）]+", "", (ex.get("venue_name") or "").lower())
            # Cross-district exact/substring venue match (catches AI wrong-district duplicates like 愉景新城炑八!)
            if n_venue and ex_venue and len(n_venue) >= 4 and (
                n_venue == ex_venue
                or (len(n_venue) >= 5 and n_venue in ex_venue)
                or (len(ex_venue) >= 5 and ex_venue in n_venue)
                or (len(ex_venue) >= 5 and ex_venue in n_title_clean)
            ):
                if not n_limited or (ex.get("is_limited") == n_limited and ex.get("end_date") == new_item.get("end_date")):
                    return eid
            # Token overlap check (same district >= 0.60, cross-district >= 0.72)
            if len(n_tokens) >= 4:
                ex_tokens = _norm_tokens(f"{ex.get('venue_name') or ''} {ex.get('title') or ''}")
                if ex_tokens:
                    inter = len(n_tokens & ex_tokens)
                    overlap = inter / min(len(n_tokens), len(ex_tokens))
                    threshold = 0.60 if (n_dist and ex.get("district") == n_dist) else 0.72
                    if overlap >= threshold:
                        return eid
        return None

    deduped: List[Dict[str, Any]] = []
    seen_titles = set()
    for c in raw_candidates:
        k = c["raw_title"].lower()
        if k in seen_titles or is_political_content(c["raw_title"]):
            continue
        seen_titles.add(k)
        deduped.append(c)

    # No artificial 25-item daily cap: process ALL fresh candidates (each source already capped at 6-7 latest)
    to_process: List[Tuple[int, Dict[str, Any], Dict[str, Any]]] = []

    for cand in deduped:
        item_id = make_id("live", cand["raw_title"])
        if item_id in prev_items:
            existing = prev_items[item_id]
            if not (existing.get("end_date") and existing["end_date"] < TODAY_STR):
                dup_eg = _is_media_duplicate(existing, final_items)
                if not dup_eg:
                    existing["_missing_runs"] = 0
                    final_items[item_id] = existing
                elif str(dup_eg).startswith("eg-") and not final_items[dup_eg].get("is_jumpin_gym") and not is_valid_photo_url(final_items[dup_eg].get("image_url")):
                    ex_img = existing.get("image_url")
                    if is_valid_photo_url(ex_img) and verify_image_asset(ex_img, allow_alpha_png=True):
                        final_items[dup_eg]["image_url"] = ex_img
                        photo_cache[dup_eg] = ex_img
                        TELEMETRY["photos_borrowed"] += 1
                continue

        page_info = inspect_activity_page(cand["raw_url"])
        if is_political_content(page_info.get("text", "")[:800]):
            TELEMETRY["political_blocked"] += 1
            continue
        to_process.append((len(to_process), cand, page_info))

    # Process in batches of 5 across rotating AI engines
    BATCH_SIZE = 5
    crawled_added = 0

    for start in range(0, len(to_process), BATCH_SIZE):
        batch = to_process[start : start + BATCH_SIZE]
        cleaned_map = clean_batch_with_ai(batch)

        for idx, cand, page_info in batch:
            cleaned = cleaned_map.get(idx)
            if not cleaned or not cleaned.get("is_valid"):
                continue

            ai_title = str(cleaned.get("title") or cand["raw_title"])
            ai_summary = str(cleaned.get("summary") or "")
            ai_addr = str(cleaned.get("address") or "")
            if is_political_content(f"{ai_title} {ai_summary}"):
                TELEMETRY["political_blocked"] += 1
                continue
            raw_cats = [c for c in (cleaned.get("categories") or []) if c in VALID_CATEGORIES] or ["playroom"]
            if is_non_activity_news(f"{ai_title} {ai_summary}") or not is_title_likely_activity(ai_title):
                continue
            if is_fast_food_or_membership_promo(ai_title, ai_summary, raw_cats):
                continue
            if is_vague_or_generic_address(ai_addr, ai_title):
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

            cats = [c for c in (cleaned.get("categories") or []) if c in VALID_CATEGORIES] or ["playroom"]

            best_booking_url = page_info.get("official_url") or page_info.get("final_url") or cand["raw_url"]
            contact_raw = {
                "organizer": cleaned.get("organizer"),
                "booking_url": best_booking_url,
                "phone": cleaned.get("phone"),
                "whatsapp": cleaned.get("whatsapp"),
                "facebook": cleaned.get("facebook"),
                "instagram": cleaned.get("instagram"),
            }
            verified_contact = validate_and_clean_contact(contact_raw, scraped_links=page_info)

            img_url = None
            if is_valid_photo_url(page_info.get("image_url")):
                img_url = page_info["image_url"]
            elif is_valid_photo_url(cand.get("rss_image")) and verify_image_asset(cand.get("rss_image"), allow_alpha_png=True):
                img_url = cand["rss_image"]

            p_text = str(cleaned.get("price_text") or "詳見報導內容")
            p_type, p_min = sanitize_price_fields(cleaned.get("price_type"), cleaned.get("price_min"), p_text)
            is_lim = bool(cleaned.get("is_limited", True))
            item_id = make_id("live", cand["raw_title"])
            new_entry = {
                "id": item_id,
                "venue_name": venue_name,
                "title": str(cleaned.get("title") or cand["raw_title"])[:45],
                "categories": cats[:2],
                "indoor_outdoor": cleaned.get("indoor_outdoor") if cleaned.get("indoor_outdoor") in ("indoor", "outdoor", "both") else "indoor",
                "price_type": p_type,
                "price_min": p_min,
                "price_text": p_text,
                "district": district,
                "address": address,
                "transport_tip": cleaned.get("transport_tip"),
                "lat": lat,
                "lng": lng,
                "opening_hours": str(cleaned.get("opening_hours") or "詳見內文介紹"),
                "age_groups": [a for a in (cleaned.get("age_groups") or ["3-6", "6+"]) if a in ("0-2", "3-6", "6+")] or ["3-6", "6+"],
                "age_text": str(cleaned.get("age_text") or "親子適合"),
                "is_limited": is_lim,
                "permanent_settled": (not is_lim),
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

            # Cross-media deduplication + Automatic Photo Borrowing for photo-less evergreen venues!
            dup_id = _is_media_duplicate(new_entry, final_items)
            if dup_id:
                ex = final_items[dup_id]
                cand_photo = new_entry.get("image_url")
                if not is_valid_photo_url(ex.get("image_url")) and is_valid_photo_url(cand_photo):
                    if str(dup_id).startswith("eg-") and not ex.get("is_jumpin_gym"):
                        if verify_image_asset(cand_photo, allow_alpha_png=True):
                            ex["image_url"] = cand_photo
                            photo_cache[dup_id] = cand_photo
                            TELEMETRY["photos_borrowed"] += 1
                    elif str(dup_id).startswith("live-"):
                        final_items[dup_id] = new_entry
                continue

            final_items[item_id] = new_entry
            crawled_added += 1

    # 3) Dual-Track Retention:
    #    - Permanent venues discovered via RSS (is_limited == False): NEVER expire due to rolling off RSS!
    #    - Limited-time events (is_limited == True): expire immediately after end_date, or after 21 days / 3 missing runs.
    cutoff_21d = (NOW_HKT - timedelta(days=21)).strftime("%Y-%m-%d")
    for pid, pit in prev_items.items():
        if pid in final_items:
            continue
        if pit.get("end_date") and pit["end_date"] < TODAY_STR:
            TELEMETRY["expired_removed"] += 1
            continue

        is_permanent = (pit.get("is_limited") is False) or bool(pit.get("permanent_settled"))
        if is_permanent:
            # Skip if already matched to a newly curated evergreen venue (but borrow its real photo if needed!)
            dup_perm = _is_media_duplicate(pit, final_items)
            if dup_perm:
                if str(dup_perm).startswith("eg-") and not final_items[dup_perm].get("is_jumpin_gym") and not is_valid_photo_url(final_items[dup_perm].get("image_url")):
                    p_img = pit.get("image_url")
                    if is_valid_photo_url(p_img) and verify_image_asset(p_img, allow_alpha_png=True):
                        final_items[dup_perm]["image_url"] = p_img
                        photo_cache[dup_perm] = p_img
                        TELEMETRY["photos_borrowed"] += 1
                continue
            pit["permanent_settled"] = True
            final_items[pid] = pit
            continue

        # Limited-time track strict expiry
        created_at = str(pit.get("created_at") or "")
        if not pit.get("end_date") and created_at and created_at < cutoff_21d:
            TELEMETRY["expired_removed"] += 1
            continue
        missing = int(pit.get("_missing_runs", 0)) + 1
        if missing >= 3:
            TELEMETRY["expired_removed"] += 1
            continue
        if _is_media_duplicate(pit, final_items):
            continue
        pit["_missing_runs"] = missing
        final_items[pid] = pit

    # 4) Free Layer-2 Google News Closure Radar for permanent venues
    radar_alerts, radar_report = run_closure_radar(final_items)
    seen_alert_ids = {a["venue_id"] for a in closure_alerts}
    for ra in radar_alerts:
        if ra["venue_id"] not in seen_alert_ids:
            closure_alerts.append(ra)
            seen_alert_ids.add(ra["venue_id"])
    source_reports.append(radar_report)

    save_json_cache(GEOCODE_CACHE_FILE, geo_cache)
    save_json_cache(PHOTO_CACHE_FILE, photo_cache)

    # Sort: items WITH real photos & newest live events first so the top of the page always looks stunning!
    sorted_items = sorted(
        final_items.values(),
        key=lambda x: (
            1 if is_valid_photo_url(x.get("image_url")) else 0,
            1 if str(x.get("id", "")).startswith("live-") else 0,
            x.get("created_at") or "",
            x.get("id") or "",
        ),
        reverse=True,
    )

    ACTIVITIES_FILE.write_text(
        json.dumps({"updated_at": NOW_HKT.isoformat(timespec="seconds"), "items": sorted_items}, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )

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
        "photos_borrowed": TELEMETRY["photos_borrowed"],
        "ai_pipeline": {
            "active_provider": " + ".join(
                n["name"] for n in TELEMETRY["ai_nodes"].values() if n.get("ok_count", 0) > 0
            ) or TELEMETRY["active_ai_provider"],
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
        "closure_alerts": closure_alerts,
        "sources": source_reports,
    }
    STATUS_FILE.write_text(json.dumps(status_payload, ensure_ascii=False, indent=2), encoding="utf-8")

    # Print clear summary for GitHub Actions console log
    print(f"[R! Play] Active: {len(sorted_items)} | Live new: {crawled_added} | Photos: {TELEMETRY['photos_resolved']} (borrowed: {TELEMETRY['photos_borrowed']}) | Political blocked: {TELEMETRY['political_blocked']}")
    for k, node in TELEMETRY["ai_nodes"].items():
        print(f"  - AI [{k}]: status={node['status']} ok={node['ok_count']} latency={node['latency_ms']}ms err={node['error']}")


if __name__ == "__main__":
    main()
