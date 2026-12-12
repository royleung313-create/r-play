/* =========================================================
   R! Play — Frontend Application Logic (Step 1 v1.1)
   Zero-Backend Static Architecture (GitHub + Cloudflare Pages)
   ========================================================= */

(() => {
  'use strict';

  // Category Definitions (8 Core Hong Kong Parent-Child Categories)
  const CATEGORIES = [
    { id: 'all', label: '全部', emoji: '✨', color: '#E52521' },
    { id: 'diy', label: 'DIY手作', emoji: '🎨', color: '#9333EA' },
    { id: 'cooking', label: '烹飪班', emoji: '🧁', color: '#D97706' },
    { id: 'art', label: '畫畫班', emoji: '🖌️', color: '#DB2777' },
    { id: 'playroom', label: '親子遊戲', emoji: '🎪', color: '#0284C7' },
    { id: 'farm', label: '親子農莊', emoji: '🐐', color: '#16A34A' },
    { id: 'bbq', label: '特色BBQ', emoji: '🔥', color: '#EA580C' },
    { id: 'park', label: '戶外公園', emoji: '🌳', color: '#0D9488' },
    { id: 'exhibition', label: '展覽博物', emoji: '🏛️', color: '#4F46E5' }
  ];

  // Fallback data ONLY used when user double-clicks index.html via file:// protocol
  const LOCAL_FILE_FALLBACK_ACTIVITIES = {"updated_at": "2026-12-12T05:17:00+08:00", "items": [{"id": "rp-001", "title": "元朗錦田陶藝小築：親子手拉坯體驗班", "categories": ["diy", "art"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 260, "price_text": "HK$260 / 一大一小", "district": "元朗區", "address": "元朗錦田水尾村紅磚屋 12 號鋪", "transport_tip": "港鐵錦上路站 B 出口步行 8 分鐘・設免費泊車", "lat": 22.4446, "lng": 114.0631, "opening_hours": "週二至日 10:30 - 18:30", "age_groups": ["3-6", "6+"], "age_text": "3歲或以上", "is_limited": true, "start_date": "2026-12-01", "end_date": "2027-01-31", "image_url": "assets/covers/diy.svg", "summary": "小型獨立陶藝工作室，導師手把手教小朋友體驗拉坯及彩繪，費用已包燒窯及一件成品，雨天放電一流。", "source_name": "art-mate", "source_url": "https://www.art-mate.net/", "created_at": "2026-12-11", "contact": {"organizer": "錦田紅磚屋親子市集／手作工作室", "booking_url": "https://www.art-mate.net/", "phone": null, "whatsapp": null, "facebook": "https://www.facebook.com/RedBrickHouseKamTin/", "instagram": null}}, {"id": "rp-002", "title": "大棠有機生態園：冬季士多啤梨園 + 親親草泥馬", "categories": ["farm", "bbq"], "indoor_outdoor": "outdoor", "price_type": "paid", "price_min": 90, "price_text": "HK$90 起（入場+套票）", "district": "元朗區", "address": "元朗大棠山道 11 號", "transport_tip": "港鐵朗屏站轉乘 K66 巴士・園內設大型收費停車場", "lat": 22.4193, "lng": 114.0185, "opening_hours": "每日 09:00 - 18:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": "assets/covers/farm.svg", "summary": "佔地廣闊嘅老牌親子農莊，可以餵山羊同草泥馬、坐牛牛車、任玩繩網陣，仲有戶外親子燒烤場同季節限定摘士多啤梨。", "source_name": "Holimood", "source_url": "https://holimood.com/", "created_at": "2026-12-10", "contact": {"organizer": "大棠有機生態園", "booking_url": "https://ttlv.hk/", "phone": "2470 2201", "whatsapp": null, "facebook": "https://www.facebook.com/TaiTongOrganicEcoPark/", "instagram": null}}, {"id": "rp-003", "title": "南豐紗廠 The Mills：小小麵包師聖誕曲奇烘焙坊", "categories": ["cooking", "diy"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 220, "price_text": "HK$220 / 親子組", "district": "荃灣區", "address": "荃灣白田壩街 45 號南豐紗廠 2 樓工作坊室", "transport_tip": "港鐵荃灣站 A3 出口步行 10 分鐘・商場設時租泊車", "lat": 22.3752, "lng": 114.1095, "opening_hours": "逢星期六、日 11:00 - 17:30（分時段）", "age_groups": ["3-6", "6+"], "age_text": "3-10歲", "is_limited": true, "start_date": "2026-12-05", "end_date": "2026-12-28", "image_url": "assets/covers/cooking.svg", "summary": "由本地獨立烘焙導師主理，教小朋友由搓麵糰、印模到糖霜裝飾整出聖誕造型牛油曲奇，完成後即場打包帶走。", "source_name": "南豐紗廠官網", "source_url": "https://www.themills.com.hk/", "created_at": "2026-12-12", "contact": {"organizer": "南豐紗廠 The Mills", "booking_url": "https://www.themills.com.hk/", "phone": "3979 2300", "whatsapp": null, "facebook": "https://www.facebook.com/themillshk/", "instagram": "themills_hk"}}, {"id": "rp-004", "title": "沙田香港文化博物館：兒童探知館免費放電", "categories": ["exhibition", "playroom"], "indoor_outdoor": "indoor", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "沙田區", "address": "沙田文林路 1 號香港文化博物館地下", "transport_tip": "港鐵車公廟站 A 出口步行 5 分鐘・館外設公眾咪錶及停車場", "lat": 22.3771, "lng": 114.1856, "opening_hours": "週一、三至五 10:00 - 18:00；週末 10:00 - 19:00（週二休館）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "2-10歲", "is_limited": false, "start_date": null, "end_date": null, "image_url": "assets/covers/exhibition.svg", "summary": "全室內冷氣免費放電必去！設有米埔濕地互動區、香江童玩懷舊玩具展、考古掘沙體驗，落雨天最穩陣。", "source_name": "康文署 LCSD", "source_url": "https://www.heritagemuseum.gov.hk/", "created_at": "2026-12-08", "contact": {"organizer": "康樂及文化事務署｜香港文化博物館", "booking_url": "https://www.heritagemuseum.gov.hk/", "phone": "2180 8188", "whatsapp": null, "facebook": "https://www.facebook.com/hkheritagemuseum/", "instagram": null}}, {"id": "rp-005", "title": "PMQ 元創方：霓虹流體畫與拼貼藝術小畫室", "categories": ["art", "diy"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 180, "price_text": "HK$180 / 位", "district": "中西區", "address": "中環鴨巴甸街 35 號 PMQ 元創方 B 座 S308", "transport_tip": "港鐵上環站 E2 或中環站 C 出口步行 8 分鐘", "lat": 22.2835, "lng": 114.1518, "opening_hours": "週三至日 12:00 - 19:00", "age_groups": ["3-6", "6+"], "age_text": "4-12歲", "is_limited": true, "start_date": "2026-12-01", "end_date": "2027-02-15", "image_url": "assets/covers/art.svg", "summary": "隱身於元創方嘅小型獨立畫室，主打無毒環保顏料流體畫同立體熊創作，零繪畫基礎小朋友都輕鬆畫出靚作品。", "source_name": "PMQ 官網", "source_url": "https://www.pmq.org.hk/", "created_at": "2026-12-11", "contact": {"organizer": "PMQ 元創方", "booking_url": "https://www.pmq.org.hk/", "phone": "2870 2335", "whatsapp": null, "facebook": "https://www.facebook.com/PMQHK/", "instagram": "pmqhkdesign"}}, {"id": "rp-006", "title": "屯門公園共融遊樂場：爬蟲館 + 水景荷花池放電", "categories": ["park"], "indoor_outdoor": "outdoor", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "屯門區", "address": "屯門鄉事會路屯門公園", "transport_tip": "港鐵屯門站 B 出口步行 3 分鐘・鄰近 V city 停車場", "lat": 22.3924, "lng": 113.9736, "opening_hours": "遊樂場 07:00 - 23:00；爬蟲館 09:00 - 18:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": "assets/covers/park.svg", "summary": "全港最具代表性免費共融公園，劃分南北兩大主題區，有大型攀爬塔、玩沙池、音樂敲擊區同免費室內爬蟲館。", "source_name": "康文署 LCSD", "source_url": "https://www.lcsd.gov.hk/", "created_at": "2026-12-05", "contact": {"organizer": "康樂及文化事務署｜屯門公園", "booking_url": "https://www.lcsd.gov.hk/tc/parks/tmp/index.html", "phone": "2451 1144", "whatsapp": null, "facebook": null, "instagram": null}}, {"id": "rp-007", "title": "大埔白鷺湖互動中心：湖畔親子任食 BBQ + 充氣彈床", "categories": ["bbq", "playroom"], "indoor_outdoor": "both", "price_type": "paid", "price_min": 168, "price_text": "小童 HK$168 / 成人 HK$238", "district": "大埔區", "address": "大埔紅林路 2 號白鷺湖互動中心", "transport_tip": "港鐵大埔墟站轉的士 6 分鐘・設免費住客/訪客車位（先到先得）", "lat": 22.4355, "lng": 114.1887, "opening_hours": "週五至日及公眾假期 11:30 - 21:00", "age_groups": ["3-6", "6+"], "age_text": "3歲或以上", "is_limited": false, "start_date": null, "end_date": null, "image_url": "assets/covers/bbq.svg", "summary": "對住靚湖景燒嘢食！場內設有大型遮雨棚唔怕微雨，同場有充氣彈床、水上單車租借，大人歎燒烤細路狂放電。", "source_name": "01空間", "source_url": "https://space.hk01.com/", "created_at": "2026-12-09", "contact": {"organizer": "白鷺湖互動中心 Lake Egret", "booking_url": "https://www.facebook.com/LakeEgretNaturePark/", "phone": "2657 6657", "whatsapp": null, "facebook": "https://www.facebook.com/LakeEgretNaturePark/", "instagram": null}}, {"id": "rp-008", "title": "啟德空中森林親子遊樂場：超大波波池與職業體驗屋", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 150, "price_text": "HK$150 / 一大一小（2小時）", "district": "九龍城區", "address": "啟德協調道 2 號 AIRSIDE 4 樓", "transport_tip": "港鐵啟德站 C 出口直達・商場設有蓋停車場", "lat": 22.3316, "lng": 114.1981, "opening_hours": "每日 10:00 - 20:30", "age_groups": ["0-2", "3-6"], "age_text": "1-8歲", "is_limited": false, "start_date": null, "end_date": null, "image_url": "assets/covers/playroom.svg", "summary": "過萬呎木系自然風室內 Playroom，設 BB 專屬感官爬行區、巨型滑梯波波池、小廚師超市同消防員體驗站，全程有冷氣。", "source_name": "Klook 親子", "source_url": "https://www.klook.com/zh-HK/", "created_at": "2026-12-11", "contact": {"organizer": "AIRSIDE 啟德親子活動空間", "booking_url": "https://www.airside.com.hk/", "phone": "2117 2368", "whatsapp": null, "facebook": "https://www.facebook.com/AIRSIDEHK/", "instagram": "airsidehk"}}, {"id": "rp-009", "title": "西九文化區藝術公園：週末草地親子市集 & 免費繪本角", "categories": ["park", "exhibition"], "indoor_outdoor": "outdoor", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "油尖旺區", "address": "西九龍博物館道西九藝術公園海濱大草坪", "transport_tip": "港鐵九龍站 E4/E5 出口步行 10 分鐘・設藝術公園停車場", "lat": 22.301, "lng": 114.1567, "opening_hours": "週末市集 11:00 - 19:00；公園 06:00 - 23:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": true, "start_date": "2026-12-12", "end_date": "2026-12-20", "image_url": "assets/covers/park.svg", "summary": "維港海景大草地野餐首選！本週末限定設親子手作市集、免費兒童繪本借閱區同街頭泡泡表演，仲可以帶滑板車放電。", "source_name": "西九文化區", "source_url": "https://www.westk.hk/", "created_at": "2026-12-12", "contact": {"organizer": "西九文化區管理局", "booking_url": "https://www.westk.hk/", "phone": "2200 0217", "whatsapp": null, "facebook": "https://www.facebook.com/westkowloon/", "instagram": "westk.hk"}}, {"id": "rp-010", "title": "觀塘小廚神親子工房：手工薄餅 + 意式雪糕班", "categories": ["cooking"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 290, "price_text": "HK$290 / 一大一小", "district": "觀塘區", "address": "觀塘開源道 62 號駱駝漆大廈 2 座 5 樓", "transport_tip": "港鐵觀塘站 B2 出口步行 4 分鐘", "lat": 22.3106, "lng": 114.2256, "opening_hours": "週三至日 10:30 - 19:00（需預約）", "age_groups": ["3-6", "6+"], "age_text": "3-12歲", "is_limited": false, "start_date": null, "end_date": null, "image_url": "assets/covers/cooking.svg", "summary": "人氣工廈獨立烹飪工作室，提供兒童專用圍裙同安全廚具，親手拋薄餅底、鋪料焗製，即焗即食再配一杯自製雪糕。", "source_name": "Eventbrite HK", "source_url": "https://www.eventbrite.hk/", "created_at": "2026-12-07", "contact": {"organizer": "觀塘親子烘焙工作坊（經 Eventbrite HK）", "booking_url": "https://www.eventbrite.hk/d/hong-kong/family/", "phone": null, "whatsapp": null, "facebook": null, "instagram": null}}, {"id": "rp-011", "title": "西貢小清新海景有機農莊：撈金魚 + 手工木窯薄餅", "categories": ["farm", "cooking"], "indoor_outdoor": "outdoor", "price_type": "paid", "price_min": 130, "price_text": "HK$130 起", "district": "西貢區", "address": "西貢大網仔路沙下村側", "transport_tip": "西貢市中心乘小巴 5 分鐘・附設週末泊車位", "lat": 22.3879, "lng": 114.2794, "opening_hours": "週六、日及公眾假期 10:00 - 17:30", "age_groups": ["0-2", "3-6", "6+"], "age_text": "2歲或以上", "is_limited": false, "start_date": null, "end_date": null, "image_url": "assets/covers/farm.svg", "summary": "遠離繁囂嘅小型海邊農莊，小朋友可以體驗落田拔有機蘿蔔、餵兔仔、傳統紙網撈金魚，同埋柴火窯烤薄餅。", "source_name": "Timable", "source_url": "https://timable.com/", "created_at": "2026-12-06", "contact": {"organizer": "西貢親子農莊體驗", "booking_url": "https://timable.com/hk/search?q=%E8%A6%AA%E5%AD%90", "phone": null, "whatsapp": null, "facebook": null, "instagram": null}}, {"id": "rp-012", "title": "尖沙咀香港科學館：極速恐龍與光影科學互動展", "categories": ["exhibition", "playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 20, "price_text": "成人 HK$20（4歲以下免費・週三免費）", "district": "油尖旺區", "address": "尖沙咀東部科學館道 2 號", "transport_tip": "港鐵紅磡站 D1 或尖東站 P2 出口步行 10 分鐘", "lat": 22.3011, "lng": 114.1776, "opening_hours": "週一至三、五 10:00 - 19:00；週末 10:00 - 21:00（週四休館）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": true, "start_date": "2026-11-15", "end_date": "2027-03-15", "image_url": "assets/covers/exhibition.svg", "summary": "樓高四層嘅室內放電聖地！三樓兒童天地最受幼稚園生歡迎，加上期間限定互動科學展覽，性價比極高。", "source_name": "康文署 LCSD", "source_url": "https://hk.science.museum/", "created_at": "2026-12-09", "contact": {"organizer": "康樂及文化事務署｜香港科學館", "booking_url": "https://hk.science.museum/", "phone": "2732 3232", "whatsapp": null, "facebook": "https://www.facebook.com/hksciencemuseum/", "instagram": "hksciencemuseum"}}, {"id": "rp-013", "title": "灣仔合和商場限定：Sensory Play 感官探索小鎮", "categories": ["playroom", "diy"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 140, "price_text": "HK$140 / 節（60分鐘）", "district": "灣仔區", "address": "灣仔皇后大道東 183 號合和商場 3 樓中庭", "transport_tip": "港鐵灣仔站 D 出口步行 4 分鐘・商場設停車場", "lat": 22.2747, "lng": 114.1718, "opening_hours": "每日 10:30 - 19:30", "age_groups": ["0-2", "3-6"], "age_text": "6個月-4歲", "is_limited": true, "start_date": "2026-12-01", "end_date": "2026-12-16", "image_url": "assets/covers/playroom.svg", "summary": "專為嬰幼兒設計嘅期間限定感官遊戲室，設有食用級彩米池、光影積木牆、泡泡探索區，最後數日！", "source_name": "Sunday Kiss", "source_url": "https://www.sundaykiss.com/", "created_at": "2026-12-12", "contact": {"organizer": "合和商場 Hopewell Mall", "booking_url": "https://www.hopewellmall.com/", "phone": "2528 4975", "whatsapp": null, "facebook": "https://www.facebook.com/HopewellMallHK/", "instagram": null}}, {"id": "rp-014-expired", "title": "【測試過期自動隱藏】萬聖節限定南瓜燈工作坊", "categories": ["diy"], "indoor_outdoor": "indoor", "price_type": "free", "price_min": 0, "price_text": "免費", "district": "中西區", "address": "中環皇后大道中 1 號", "transport_tip": "港鐵中環站", "lat": 22.28, "lng": 114.1588, "opening_hours": "10:00 - 18:00", "age_groups": ["3-6"], "age_text": "3-6歲", "is_limited": true, "start_date": "2026-10-15", "end_date": "2026-10-31", "image_url": "assets/covers/diy.svg", "summary": "此筆為測試用過期資料，前端載入時會自動隱藏，並在暗門監察面板顯示「已自動過濾過期活動：1 筆」。", "source_name": "系統測試", "source_url": "https://example.com", "created_at": "2026-10-10", "contact": {"organizer": "系統測試主辦方", "booking_url": "https://example.com", "phone": null, "whatsapp": null, "facebook": null, "instagram": null}}]};
  const LOCAL_FILE_FALLBACK_STATUS = {"system_mode": "STEP_1_DEMO_DATA", "last_run_hkt": "2026-12-12 05:17:24 HKT", "next_run_hkt": "2026-12-13 05:17:00 HKT", "duration_sec": 38.4, "ai_pipeline": {"active_provider": "Google AI Studio (Gemini 2.5 Flash)", "status": "ok", "fallback_triggered": false, "fallback_chain": [{"name": "Google AI Studio", "role": "主力", "status": "ok", "latency_ms": 840}, {"name": "Groq (Llama 3.3)", "role": "第一後備", "status": "standby", "latency_ms": null}, {"name": "Cloudflare Workers AI", "role": "第二後備", "status": "standby", "latency_ms": null}], "items_cleaned": 14, "geocoded_ok": 14, "geocoder": "香港地政總署 ALS API"}, "sources": [{"name": "康文署 LCSD / DATA.GOV.HK", "type": "官方開放數據", "status": "ok", "fetched": 3, "message": "HTTP 200 OK"}, {"name": "art-mate / Eventbrite HK", "type": "小型工作室票務", "status": "ok", "fetched": 3, "message": "HTTP 200 OK"}, {"name": "PMQ / 南豐紗廠 / 西九", "type": "文創地標官網", "status": "ok", "fetched": 3, "message": "HTTP 200 OK"}, {"name": "Holimood / 01空間 / Klook", "type": "農莊與室內場", "status": "ok", "fetched": 3, "message": "HTTP 200 OK"}, {"name": "Timable / Google News RSS", "type": "親子媒體補漏", "status": "warn", "fetched": 2, "message": "Step 1 模擬資料模式（待接駁 Step 2 真實爬蟲）"}]};

  // LocalStorage Keys (100% Client-Side, No Login Required)
  const LS_KEYS = {
    FAVS: 'rplay_favorites_v1',
    VISITED: 'rplay_visited_v1',
    PLAN: 'rplay_weekend_plan_v1',
    REPORTS: 'rplay_user_reports_v1'
  };

  // Application State
  const state = {
    allRawItems: [],
    activeItems: [],
    expiredHiddenCount: 0,
    updatedAt: null,
    statusData: null,

    currentView: 'list', // list | map | favorites | plan
    favSubTab: 'saved',  // saved | visited

    filters: {
      category: 'all',
      indoorOnly: false,
      freeOnly: false,
      limitedOnly: false,
      age: 'all',
      district: 'all',
      sort: 'distance', // distance | price_asc | newest | ending_soon
      query: ''
    },

    userLocation: null, // { lat, lng }
    favorites: new Set(),
    visited: new Set(),
    plan: [], // [{ id, day: 'sat' | 'sun' | 'tbd' }]
    reports: [], // [{ id, title, at }]

    // Map state (HK Lands Department Official Chinese Map)
    map: null,
    mapMarkersLayer: null,
    userMarker: null,
    selectedMapItemId: null
  };

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  // ---------- Utility Helpers ----------
  function loadStorage() {
    try {
      state.favorites = new Set(JSON.parse(localStorage.getItem(LS_KEYS.FAVS) || '[]'));
      state.visited = new Set(JSON.parse(localStorage.getItem(LS_KEYS.VISITED) || '[]'));
      state.plan = JSON.parse(localStorage.getItem(LS_KEYS.PLAN) || '[]');
      state.reports = JSON.parse(localStorage.getItem(LS_KEYS.REPORTS) || '[]');
    } catch (e) {
      console.warn('Storage parse fallback', e);
    }
  }

  function saveStorage() {
    localStorage.setItem(LS_KEYS.FAVS, JSON.stringify([...state.favorites]));
    localStorage.setItem(LS_KEYS.VISITED, JSON.stringify([...state.visited]));
    localStorage.setItem(LS_KEYS.PLAN, JSON.stringify(state.plan));
    localStorage.setItem(LS_KEYS.REPORTS, JSON.stringify(state.reports));
    updateNavBadges();
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2400);
  }

  function escapeHtml(str) {
    if (str == null) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getTodayStrHKT() {
    const now = new Date();
    const hkt = new Date(now.getTime() + (8 * 60 + now.getTimezoneOffset()) * 60000);
    const y = hkt.getFullYear();
    const m = String(hkt.getMonth() + 1).padStart(2, '0');
    const d = String(hkt.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function daysUntil(dateStr) {
    if (!dateStr) return null;
    const today = new Date(getTodayStrHKT() + 'T00:00:00');
    const target = new Date(dateStr + 'T00:00:00');
    return Math.ceil((target - today) / (1000 * 60 * 60 * 24));
  }

  function haversineKm(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const toRad = (deg) => (deg * Math.PI) / 180;
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function formatDistance(km) {
    if (km == null) return null;
    if (km < 1) return `${Math.round(km * 1000)}m`;
    return `${km.toFixed(1)}km`;
  }

  function getCategoryMeta(catId) {
    return CATEGORIES.find((c) => c.id === catId) || CATEGORIES[0];
  }

  function getFallbackCover(item) {
    const firstCat = (item.categories && item.categories[0]) || 'playroom';
    return `./assets/covers/${firstCat}.svg`;
  }

  function getGoogleMapsNavUrl(item) {
    if (item.lat && item.lng) {
      return `https://www.google.com/maps/dir/?api=1&destination=${item.lat},${item.lng}`;
    }
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.title + ' ' + item.address)}`;
  }

  function getGoogleReviewUrl(item) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.title + ' ' + item.district + ' 香港')}`;
  }

  // ---------- Data Loading (with Auto-Hide Expired Logic) ----------
  async function loadData() {
    let actPayload = null;
    let statusPayload = null;

    try {
      const cb = `?t=${Date.now()}`;
      const [actRes, stRes] = await Promise.all([
        fetch(`./data/activities.json${cb}`),
        fetch(`./data/status.json${cb}`)
      ]);
      if (actRes.ok) actPayload = await actRes.json();
      if (stRes.ok) statusPayload = await stRes.json();
    } catch (err) {
      actPayload = LOCAL_FILE_FALLBACK_ACTIVITIES;
      statusPayload = LOCAL_FILE_FALLBACK_STATUS;
    }

    state.updatedAt = actPayload?.updated_at || null;
    state.allRawItems = actPayload?.items || [];
    state.statusData = statusPayload || LOCAL_FILE_FALLBACK_STATUS;

    // Auto-filter expired activities based on HKT date
    const todayStr = getTodayStrHKT();
    const active = [];
    let expiredCount = 0;

    for (const item of state.allRawItems) {
      if (item.end_date && item.end_date < todayStr) {
        expiredCount++;
        continue;
      }
      active.push(item);
    }

    state.activeItems = active;
    state.expiredHiddenCount = expiredCount;
  }

  // ---------- Filtering & Sorting ----------
  function getFilteredItems() {
    const f = state.filters;
    const q = f.query.trim().toLowerCase();

    const result = state.activeItems
      .map((item) => {
        const distKm =
          state.userLocation && item.lat && item.lng
            ? haversineKm(state.userLocation.lat, state.userLocation.lng, item.lat, item.lng)
            : null;
        return { ...item, _distKm: distKm };
      })
      .filter((item) => {
        if (f.category !== 'all' && !(item.categories || []).includes(f.category)) return false;
        if (f.indoorOnly && item.indoor_outdoor !== 'indoor' && item.indoor_outdoor !== 'both') return false;
        if (f.freeOnly && item.price_type !== 'free' && item.price_min !== 0) return false;
        if (f.limitedOnly && !item.is_limited) return false;
        if (f.age !== 'all' && !(item.age_groups || []).includes(f.age)) return false;
        if (f.district !== 'all' && item.district !== f.district) return false;
        if (q) {
          const haystack = [
            item.title,
            item.district,
            item.address,
            item.summary,
            item.transport_tip,
            item.price_text,
            ...(item.categories || []).map((c) => getCategoryMeta(c).label)
          ]
            .join(' ')
            .toLowerCase();
          if (!haystack.includes(q)) return false;
        }
        return true;
      });

    result.sort((a, b) => {
      if (f.sort === 'distance') {
        if (a._distKm != null && b._distKm != null) return a._distKm - b._distKm;
        return (b.created_at || '').localeCompare(a.created_at || '');
      }
      if (f.sort === 'price_asc') {
        return (a.price_min ?? 99999) - (b.price_min ?? 99999);
      }
      if (f.sort === 'newest') {
        return (b.created_at || '').localeCompare(a.created_at || '');
      }
      if (f.sort === 'ending_soon') {
        const da = a.end_date ? daysUntil(a.end_date) : 9999;
        const db = b.end_date ? daysUntil(b.end_date) : 9999;
        return da - db;
      }
      return 0;
    });

    return result;
  }

  function countAdvancedFilters() {
    let count = 0;
    if (state.filters.age !== 'all') count++;
    if (state.filters.district !== 'all') count++;
    if (state.filters.sort !== 'distance') count++;
    return count;
  }

  function hasAnyFilter() {
    const f = state.filters;
    return (
      f.category !== 'all' ||
      f.indoorOnly ||
      f.freeOnly ||
      f.limitedOnly ||
      f.age !== 'all' ||
      f.district !== 'all' ||
      f.query.trim() !== ''
    );
  }

  // ---------- Rendering: Categories & Cards ----------
  function renderCategoryStrip() {
    const strip = $('#categoryStrip');
    strip.innerHTML = CATEGORIES.map((c) => {
      const activeClass = state.filters.category === c.id ? 'active' : '';
      return `
        <button type="button" class="cat-pill cat-${c.id} ${activeClass}" data-cat="${c.id}">
          <span class="cat-emoji">${c.emoji}</span>
          <span>${c.label}</span>
        </button>
      `;
    }).join('');
  }

  function buildIndoorBadge(io) {
    if (io === 'indoor') return `<span class="badge badge-indoor">室內</span>`;
    if (io === 'outdoor') return `<span class="badge badge-outdoor">戶外</span>`;
    return `<span class="badge badge-both">室內外</span>`;
  }

  function buildLimitedBadge(item) {
    if (!item.is_limited) return '';
    const left = daysUntil(item.end_date);
    if (left != null && left >= 0 && left <= 7) {
      return `<span class="card-limited-ribbon">最後 ${left === 0 ? '今日' : left + '日'}</span>`;
    }
    return `<span class="card-limited-ribbon">期間限定</span>`;
  }

  function createActivityCardHtml(item) {
    const isSaved = state.favorites.has(item.id);
    const isVisited = state.visited.has(item.id);
    const mainCat = getCategoryMeta((item.categories && item.categories[0]) || 'playroom');
    const distLabel = formatDistance(item._distKm);
    const isFree = item.price_type === 'free' || item.price_min === 0;
    const fallbackSrc = getFallbackCover(item);

    return `
      <article class="activity-card" data-id="${escapeHtml(item.id)}">
        <div class="card-thumb-wrap">
          <img
            src="${escapeHtml(item.image_url || fallbackSrc)}"
            alt="${escapeHtml(item.title)}"
            class="card-thumb"
            loading="lazy"
            referrerpolicy="no-referrer"
            onerror="this.onerror=null;this.src='${fallbackSrc}';"
          />
          ${buildLimitedBadge(item)}
          ${isVisited ? '<span class="card-visited-stamp">✓ 已去過</span>' : ''}
        </div>
        <div class="card-body">
          <div>
            <div class="card-top-row">
              <h3 class="card-title">${escapeHtml(item.title)}</h3>
              <button
                type="button"
                class="card-heart-btn ${isSaved ? 'saved' : ''}"
                data-action="toggle-fav"
                data-id="${escapeHtml(item.id)}"
                aria-label="收藏活動"
              >${isSaved ? '❤️' : '🤍'}</button>
            </div>
            <div class="card-badges">
              ${buildIndoorBadge(item.indoor_outdoor)}
              <span class="badge badge-cat">${mainCat.emoji} ${mainCat.label}</span>
              <span class="badge badge-age">${escapeHtml(item.age_text || '全齡')}</span>
            </div>
          </div>

          <div>
            <div class="card-meta-line">📍 ${escapeHtml(item.district)} · ${escapeHtml(item.address)}</div>
            <div class="card-meta-line">🕒 ${escapeHtml(item.opening_hours)}</div>
          </div>

          <div class="card-bottom-row">
            <span class="price-tag ${isFree ? 'free' : ''}">${escapeHtml(item.price_text)}</span>
            ${distLabel ? `<span class="distance-tag">距離 ${distLabel}</span>` : ''}
          </div>
        </div>
      </article>
    `;
  }

  function renderListView() {
    const items = getFilteredItems();
    const sortNames = {
      distance: state.userLocation ? '按距離最近' : '推薦排序',
      price_asc: '價錢由低至高',
      newest: '最新上架',
      ending_soon: '即將結束'
    };

    $('#resultCountText').textContent = `找到 ${items.length} 個親子活動（${sortNames[state.filters.sort]}）`;
    $('#resetFiltersBtn').classList.toggle('hidden', !hasAnyFilter());

    const advCount = countAdvancedFilters();
    const badge = $('#activeFilterBadge');
    badge.textContent = advCount;
    badge.classList.toggle('hidden', advCount === 0);

    const listEl = $('#activityList');
    if (items.length === 0) {
      listEl.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-emoji">🎈</div>
          <h3>暫時搵唔到符合條件嘅活動</h3>
          <p>試下放寬篩選條件、清除關鍵字或者轉睇其他分類。</p>
          <button type="button" class="btn-primary" style="padding:10px 22px;" id="emptyResetBtn">顯示全部活動</button>
        </div>
      `;
      const btn = $('#emptyResetBtn');
      if (btn) btn.addEventListener('click', resetAllFilters);
    } else {
      listEl.innerHTML = items.map(createActivityCardHtml).join('');
    }

    if (state.map && state.currentView === 'map') {
      renderMapMarkers(items);
    }
  }

  // ---------- Map View (Leaflet + HK Lands Department Official Free Chinese Map) ----------
  function initMapIfNeeded() {
    if (state.map) {
      setTimeout(() => state.map.invalidateSize(), 80);
      return;
    }

    const mapEl = $('#leafletMap');
    state.map = L.map(mapEl, {
      center: [22.352, 114.135], // Hong Kong center
      zoom: 11,
      zoomControl: false
    });

    // Hong Kong Lands Department Official Free Chinese Basemap + TC Labels (Zero API Key)
    L.tileLayer(
      'https://mapapi.hkmapservice.gov.hk/gs/api/v1.0.0/xyz/basemap/WGS84/{z}/{x}/{y}.png',
      {
        maxZoom: 19,
        attribution: '地圖資料由香港地政總署提供 (Lands Department)'
      }
    ).addTo(state.map);

    L.tileLayer(
      'https://mapapi.hkmapservice.gov.hk/gs/api/v1.0.0/xyz/label/hk/tc/WGS84/{z}/{x}/{y}.png',
      {
        maxZoom: 19
      }
    ).addTo(state.map);

    state.mapMarkersLayer = L.layerGroup().addTo(state.map);

    state.map.on('click', () => {
      hideMapPreview();
    });

    setTimeout(() => state.map.invalidateSize(), 120);
  }

  function renderMapMarkers(items) {
    if (!state.map || !state.mapMarkersLayer) return;
    state.mapMarkersLayer.clearLayers();

    items.forEach((item) => {
      if (!item.lat || !item.lng) return;
      const mainCat = getCategoryMeta((item.categories && item.categories[0]) || 'playroom');

      const icon = L.divIcon({
        className: 'rplay-pin-wrapper',
        html: `<div class="custom-map-pin" style="background:${mainCat.color}"><span class="custom-map-pin-inner">${mainCat.emoji}</span></div>`,
        iconSize: [36, 36],
        iconAnchor: [18, 36]
      });

      const marker = L.marker([item.lat, item.lng], { icon });
      marker.on('click', (e) => {
        L.DomEvent.stopPropagation(e);
        showMapPreview(item);
        state.map.panTo([item.lat, item.lng], { animate: true });
      });
      marker.addTo(state.mapMarkersLayer);
    });

    if (state.userLocation) {
      drawUserLocationOnMap();
    }
  }

  function drawUserLocationOnMap() {
    if (!state.map || !state.userLocation) return;
    if (state.userMarker) {
      state.map.removeLayer(state.userMarker);
    }
    const userIcon = L.divIcon({
      className: 'user-gps-wrap',
      html: '<div class="user-gps-marker"></div>',
      iconSize: [18, 18],
      iconAnchor: [9, 9]
    });
    state.userMarker = L.marker([state.userLocation.lat, state.userLocation.lng], {
      icon: userIcon,
      zIndexOffset: 500
    }).addTo(state.map);
  }

  function showMapPreview(item) {
    state.selectedMapItemId = item.id;
    const card = $('#mapPreviewCard');
    const distLabel = formatDistance(item._distKm);
    const fallbackSrc = getFallbackCover(item);
    const isFree = item.price_type === 'free' || item.price_min === 0;

    card.innerHTML = `
      <div class="map-preview-top">
        <img
          src="${escapeHtml(item.image_url || fallbackSrc)}"
          alt="${escapeHtml(item.title)}"
          class="map-preview-img"
          referrerpolicy="no-referrer"
          onerror="this.onerror=null;this.src='${fallbackSrc}';"
        />
        <div class="map-preview-info">
          <div class="map-preview-title-row">
            <h4 class="map-preview-title">${escapeHtml(item.title)}</h4>
            <button type="button" class="map-preview-close" id="closeMapPreviewBtn">✕</button>
          </div>
          <div class="card-badges" style="margin-bottom:4px;">
            ${buildIndoorBadge(item.indoor_outdoor)}
            <span class="badge badge-age">${escapeHtml(item.district)}</span>
            ${distLabel ? `<span class="distance-tag">距離 ${distLabel}</span>` : ''}
          </div>
          <div class="card-meta-line">🕒 ${escapeHtml(item.opening_hours)}</div>
          <div class="price-tag ${isFree ? 'free' : ''}" style="margin-top:3px;">${escapeHtml(item.price_text)}</div>
        </div>
      </div>
      <div class="map-preview-actions">
        <button type="button" class="btn-outline-sm" id="mapPreviewDetailBtn">睇詳情</button>
        <a href="${getGoogleMapsNavUrl(item)}" target="_blank" rel="noopener" class="btn-gmap-nav">
          <span>📍</span> Google Maps 導航
        </a>
      </div>
    `;

    card.classList.remove('hidden');
    $('#mapLocateBtn').classList.add('lifted');

    $('#closeMapPreviewBtn').addEventListener('click', hideMapPreview);
    $('#mapPreviewDetailBtn').addEventListener('click', () => openDetailModal(item.id));
  }

  function hideMapPreview() {
    state.selectedMapItemId = null;
    $('#mapPreviewCard').classList.add('hidden');
    $('#mapLocateBtn').classList.remove('lifted');
  }

  // ---------- GPS Geolocation ----------
  function locateUser(centerMap = false) {
    if (!navigator.geolocation) {
      showToast('你嘅瀏覽器唔支援定位功能');
      return;
    }
    $('#gpsHeaderText').textContent = '定位中...';
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        state.userLocation = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude
        };
        $('#gpsDot').classList.add('active');
        $('#gpsHeaderText').textContent = '已定位附近';
        showToast('📍 已更新你嘅位置，按距離由近至遠排列');
        renderListView();
        if (state.map) {
          drawUserLocationOnMap();
          if (centerMap) {
            state.map.setView([state.userLocation.lat, state.userLocation.lng], 13, { animate: true });
          }
        }
      },
      () => {
        $('#gpsHeaderText').textContent = '定位附近';
        showToast('未能取得定位權限，可喺「篩選」手動揀 18 區');
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  }

  // ---------- Activity Detail Modal ----------
  function isSafeHttpUrl(url) {
    if (!url || typeof url !== 'string') return false;
    const trimmed = url.trim();
    if (!/^https?:\/\//i.test(trimmed)) return false;
    if (/example\.com|_demo/i.test(trimmed)) return false;
    return true;
  }

  function getMerchantWhatsappUrl(item) {
    const wa = item.contact && item.contact.whatsapp;
    if (!wa) return null;
    const digits = String(wa).replace(/[^0-9]/g, '');
    if (digits.length < 8) return null;
    const prefill = `你好，我喺 R! Play 見到「${item.title}」，想查詢報名同最新詳情。`;
    return `https://wa.me/${digits}?text=${encodeURIComponent(prefill)}`;
  }

  function getPhoneHref(phone) {
    if (!phone) return null;
    const clean = String(phone).replace(/[^0-9+]/g, '');
    return clean.length >= 8 ? `tel:${clean}` : null;
  }

  function getFacebookUrl(fb) {
    if (!fb || typeof fb !== 'string') return null;
    const trimmed = fb.trim();
    if (!trimmed || /_demo|example/i.test(trimmed)) return null;
    if (/^https?:\/\/(www\.|m\.)?(facebook\.com|fb\.com|fb\.me)\//i.test(trimmed)) {
      return trimmed;
    }
    // Plain Facebook page slug
    if (/^[a-zA-Z0-9._-]{3,60}$/.test(trimmed)) {
      return `https://www.facebook.com/${encodeURIComponent(trimmed)}/`;
    }
    return null;
  }

  function getInstagramUrl(ig) {
    if (!ig || typeof ig !== 'string') return null;
    const trimmed = ig.trim();
    if (!trimmed || /_demo|example/i.test(trimmed)) return null;
    if (/^https?:\/\/(www\.)?instagram\.com\//i.test(trimmed)) {
      return trimmed;
    }
    const handle = trimmed.replace(/^@/, '');
    if (/^[a-zA-Z0-9._]{2,30}$/.test(handle)) {
      return `https://www.instagram.com/${encodeURIComponent(handle)}/`;
    }
    return null;
  }

  function openDetailModal(itemId) {
    const item = state.activeItems.find((x) => x.id === itemId);
    if (!item) return;

    const isSaved = state.favorites.has(item.id);
    const isVisited = state.visited.has(item.id);
    const inPlan = state.plan.some((p) => p.id === item.id);
    const fallbackSrc = getFallbackCover(item);
    const contact = item.contact || {};
    const organizer = contact.organizer || item.source_name || '活動主辦方';
    const rawBookingUrl = contact.booking_url || item.source_url || '';
    const bookingUrl = isSafeHttpUrl(rawBookingUrl) ? rawBookingUrl : '';
    const phoneHref = getPhoneHref(contact.phone);
    const merchantWaUrl = getMerchantWhatsappUrl(item);
    const fbUrl = getFacebookUrl(contact.facebook);
    const igUrl = getInstagramUrl(contact.instagram);

    const catsHtml = (item.categories || [])
      .map((c) => {
        const m = getCategoryMeta(c);
        return `<span class="badge badge-cat">${m.emoji} ${m.label}</span>`;
      })
      .join('');

    const dateLine = item.is_limited && item.end_date
      ? `<div class="detail-info-row"><span class="detail-info-icon">⏳</span><span><strong>期間限定：</strong>${escapeHtml(item.start_date || '即日起')} 至 ${escapeHtml(item.end_date)}</span></div>`
      : '';

    const phoneInfoLine = phoneHref
      ? `<div class="detail-info-row"><span class="detail-info-icon">📞</span><span><strong>查詢電話：</strong><a href="${phoneHref}" style="color:#E52521;font-weight:700;text-decoration:none;">${escapeHtml(contact.phone)}</a></span></div>`
      : '';

    // Build dynamic direct contact buttons (only render verified/valid links; hide missing or broken ones)
    const channelBtns = [];
    if (merchantWaUrl) {
      channelBtns.push(`
        <a href="${merchantWaUrl}" target="_blank" rel="noopener" class="contact-chip-btn chip-wa-merchant">
          <span>💬</span> WhatsApp 商家
        </a>
      `);
    }
    if (phoneHref) {
      channelBtns.push(`
        <a href="${phoneHref}" class="contact-chip-btn chip-phone">
          <span>📞</span> 致電查詢
        </a>
      `);
    }
    if (fbUrl) {
      channelBtns.push(`
        <a href="${escapeHtml(fbUrl)}" target="_blank" rel="noopener" class="contact-chip-btn chip-fb">
          <span>📘</span> Facebook
        </a>
      `);
    }
    if (igUrl) {
      channelBtns.push(`
        <a href="${escapeHtml(igUrl)}" target="_blank" rel="noopener" class="contact-chip-btn chip-ig">
          <span>📸</span> Instagram
        </a>
      `);
    }

    const bookingBtnLabel = item.price_type === 'free'
      ? '🌐 前往官方頁面 / 活動詳情'
      : '🎟️ 立即報名 / 官網詳情';

    const hasContactBox = Boolean(bookingUrl || channelBtns.length);

    $('#detailModalBody').innerHTML = `
      <img
        src="${escapeHtml(item.image_url || fallbackSrc)}"
        alt="${escapeHtml(item.title)}"
        class="detail-hero"
        referrerpolicy="no-referrer"
        onerror="this.onerror=null;this.src='${fallbackSrc}';"
      />
      <div class="detail-inner">
        <div class="card-badges" style="margin-bottom:8px;">
          ${buildIndoorBadge(item.indoor_outdoor)}
          ${catsHtml}
          <span class="badge badge-age">適合 ${escapeHtml(item.age_text || '全齡')}</span>
        </div>
        <h2 class="detail-title">${escapeHtml(item.title)}</h2>
        <div class="price-tag ${item.price_type === 'free' ? 'free' : ''}" style="font-size:17px;">
          ${escapeHtml(item.price_text)}
        </div>

        <div class="detail-info-grid">
          <div class="detail-info-row"><span class="detail-info-icon">🏢</span><span><strong>主辦/商戶：</strong>${escapeHtml(organizer)}</span></div>
          <div class="detail-info-row"><span class="detail-info-icon">📍</span><span><strong>地址：</strong>${escapeHtml(item.district)} · ${escapeHtml(item.address)}</span></div>
          <div class="detail-info-row"><span class="detail-info-icon">🚇</span><span><strong>交通/泊車：</strong>${escapeHtml(item.transport_tip || '建議用 Google Maps 查閱最新路線')}</span></div>
          <div class="detail-info-row"><span class="detail-info-icon">🕒</span><span><strong>時間：</strong>${escapeHtml(item.opening_hours)}</span></div>
          ${phoneInfoLine}
          ${dateLine}
        </div>

        <p class="detail-summary">${escapeHtml(item.summary)}</p>

        ${hasContactBox ? `
          <!-- DIRECT MERCHANT CONTACT & BOOKING BOX -->
          <div class="contact-box">
            <div class="contact-box-header">
              <span class="contact-box-title">📩 預約報名 / 聯絡商家</span>
              <span class="contact-organizer-name">${escapeHtml(organizer)}</span>
            </div>
            ${bookingUrl ? `
              <a href="${escapeHtml(bookingUrl)}" target="_blank" rel="noopener" class="btn-book-primary">
                ${bookingBtnLabel}
              </a>
            ` : ''}
            ${channelBtns.length ? `
              <div class="contact-channels-row">
                ${channelBtns.join('')}
              </div>
            ` : ''}
          </div>
        ` : ''}

        <!-- NAVIGATION & REVIEWS -->
        <div class="detail-section-label">前往地點與評價</div>
        <div class="detail-action-row">
          <a href="${getGoogleMapsNavUrl(item)}" target="_blank" rel="noopener" class="detail-action-btn btn-gmap-outline">
            <span>📍</span> Google Maps 導航
          </a>
          <a href="${getGoogleReviewUrl(item)}" target="_blank" rel="noopener" class="detail-action-btn btn-greview">
            <span>⭐</span> 睇 Google 評價
          </a>
        </div>

        <!-- PERSONAL PLANNER & SHARE -->
        <div class="detail-section-label">個人紀錄與分享</div>
        <div class="detail-action-row">
          <button type="button" class="detail-action-btn btn-soft-action ${isSaved ? 'active' : ''}" id="detailFavBtn">
            ${isSaved ? '❤️ 已收藏' : '🤍 加入收藏'}
          </button>
          <button type="button" class="detail-action-btn btn-soft-action ${isVisited ? 'active' : ''}" id="detailVisitedBtn">
            ${isVisited ? '✅ 已去過打卡' : '☑️ 標記已去過'}
          </button>
        </div>

        <div class="detail-action-row">
          <button type="button" class="detail-action-btn btn-soft-action ${inPlan ? 'active' : ''}" id="detailPlanBtn">
            ${inPlan ? '📅 已加入行程' : '📅 加入週末行程'}
          </button>
          <button type="button" class="detail-action-btn btn-soft-action" id="detailWaBtn" style="background:#F0FDF4;color:#15803D;border:1px solid #BBF7D0;">
            📤 分享給親友
          </button>
        </div>

        <div class="detail-footer-meta">
          <span>收錄來源：${isSafeHttpUrl(item.source_url) ? `<a href="${escapeHtml(item.source_url)}" target="_blank" rel="noopener" style="color:#52525B;">${escapeHtml(item.source_name)}</a>` : escapeHtml(item.source_name || 'R! Play')}</span>
          <button type="button" class="report-btn" id="detailReportBtn">回報資料有誤 / 已結業</button>
        </div>
      </div>
    `;

    $('#detailModalBackdrop').classList.remove('hidden');

    $('#detailFavBtn').addEventListener('click', () => {
      toggleFavorite(item.id);
      openDetailModal(item.id);
    });

    $('#detailVisitedBtn').addEventListener('click', () => {
      if (state.visited.has(item.id)) {
        state.visited.delete(item.id);
        showToast('已取消去過標記');
      } else {
        state.visited.add(item.id);
        showToast('✅ 打卡成功！已記錄落你嘅放電簿');
      }
      saveStorage();
      renderCurrentTab();
      openDetailModal(item.id);
    });

    $('#detailPlanBtn').addEventListener('click', () => {
      const exists = state.plan.findIndex((p) => p.id === item.id);
      if (exists >= 0) {
        state.plan.splice(exists, 1);
        showToast('已從週末行程移除');
      } else {
        state.plan.push({ id: item.id, day: 'sat' });
        showToast('📅 已加入「星期六」行程表');
      }
      saveStorage();
      renderCurrentTab();
      openDetailModal(item.id);
    });

    $('#detailWaBtn').addEventListener('click', () => {
      const text = [
        `【R! Play 親子好去處推介】`,
        `🎈 ${item.title}`,
        `💰 價錢：${item.price_text}`,
        `📍 地點：${item.district} · ${item.address}`,
        `🕒 時間：${item.opening_hours}`,
        bookingUrl ? `🎟️ 詳情/報名：${bookingUrl}` : '',
        `🗺️ 導航：${getGoogleMapsNavUrl(item)}`
      ].filter(Boolean).join('\n');
      window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    });

    $('#detailReportBtn').addEventListener('click', () => {
      state.reports.unshift({
        id: item.id,
        title: item.title,
        at: new Date().toLocaleString('zh-HK', { hour12: false })
      });
      saveStorage();
      showToast('已記錄回報！管理員可於暗門面板檢視');
    });
  }

  // ---------- Favorites & Weekend Plan Views ----------
  function toggleFavorite(id) {
    if (state.favorites.has(id)) {
      state.favorites.delete(id);
      showToast('已取消收藏');
    } else {
      state.favorites.add(id);
      showToast('❤️ 已加入本機收藏');
    }
    saveStorage();
    renderCurrentTab();
  }

  function updateNavBadges() {
    const favBadge = $('#navFavBadge');
    favBadge.textContent = state.favorites.size;
    favBadge.classList.toggle('hidden', state.favorites.size === 0);

    const planBadge = $('#navPlanBadge');
    planBadge.textContent = state.plan.length;
    planBadge.classList.toggle('hidden', state.plan.length === 0);

    $('#savedCount').textContent = state.favorites.size;
    $('#visitedCount').textContent = state.visited.size;
  }

  function renderFavoritesView() {
    const targetSet = state.favSubTab === 'saved' ? state.favorites : state.visited;
    const items = state.activeItems.filter((item) => targetSet.has(item.id));
    const el = $('#favoritesList');

    if (items.length === 0) {
      const isSavedTab = state.favSubTab === 'saved';
      el.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-emoji">${isSavedTab ? '🤍' : '✅'}</div>
          <h3>${isSavedTab ? '仲未有收藏任何活動' : '仲未有已去過打卡紀錄'}</h3>
          <p>${isSavedTab ? '見到心水親子活動撳個心心，資料會自動儲喺你手機。' : '去完放電可以喺活動頁撳「標記已去過」，建立專屬親子足跡！'}</p>
        </div>
      `;
      return;
    }
    el.innerHTML = items.map(createActivityCardHtml).join('');
  }

  function renderPlanView() {
    const container = $('#planContainer');
    const validPlan = state.plan
      .map((entry) => ({ ...entry, item: state.activeItems.find((a) => a.id === entry.id) }))
      .filter((x) => x.item);

    if (validPlan.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-emoji">📅</div>
          <h3>週末行程表暫時吉嘅</h3>
          <p>撳入任何活動詳情，揀「加入週末行程」，就可以編排星期六日去邊放電！</p>
        </div>
      `;
      return;
    }

    const groups = [
      { key: 'sat', title: '☀️ 星期六行程' },
      { key: 'sun', title: '🌈 星期日行程' },
      { key: 'tbd', title: '📌 待定後備' }
    ];

    container.innerHTML = groups
      .map((g) => {
        const rows = validPlan.filter((x) => x.day === g.key);
        if (rows.length === 0) return '';
        return `
          <div class="plan-day-group">
            <h3 class="plan-day-title">${g.title}（${rows.length}）</h3>
            ${rows
              .map(
                ({ item, day }) => `
              <div class="plan-item-row">
                <div class="plan-item-info" data-open-detail="${escapeHtml(item.id)}">
                  <div class="plan-item-title">${escapeHtml(item.title)}</div>
                  <div class="plan-item-meta">${escapeHtml(item.district)} · ${escapeHtml(item.price_text)} · ${escapeHtml(item.opening_hours)}</div>
                </div>
                <select class="plan-day-select" data-plan-day="${escapeHtml(item.id)}">
                  <option value="sat" ${day === 'sat' ? 'selected' : ''}>星期六</option>
                  <option value="sun" ${day === 'sun' ? 'selected' : ''}>星期日</option>
                  <option value="tbd" ${day === 'tbd' ? 'selected' : ''}>待定</option>
                </select>
                <button type="button" class="plan-remove-btn" data-plan-remove="${escapeHtml(item.id)}" aria-label="移除">✕</button>
              </div>
            `
              )
              .join('')}
          </div>
        `;
      })
      .join('');
  }

  function sharePlanViaWhatsapp() {
    const validPlan = state.plan
      .map((entry) => ({ ...entry, item: state.activeItems.find((a) => a.id === entry.id) }))
      .filter((x) => x.item);

    if (validPlan.length === 0) {
      showToast('行程表仲未有活動，加咗先分享啦！');
      return;
    }

    const labels = { sat: '【星期六】', sun: '【星期日】', tbd: '【待定】' };
    const lines = ['🎈 R! Play 我哋嘅週末親子行程：', ''];
    ['sat', 'sun', 'tbd'].forEach((dayKey) => {
      const rows = validPlan.filter((x) => x.day === dayKey);
      if (rows.length) {
        lines.push(labels[dayKey]);
        rows.forEach(({ item }, idx) => {
          lines.push(`${idx + 1}. ${item.title} (${item.district}｜${item.price_text})`);
          lines.push(`   📍 ${getGoogleMapsNavUrl(item)}`);
        });
        lines.push('');
      }
    });

    window.open(`https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
  }

  // ---------- Hidden Admin Monitor (3 Rapid Taps on Top-Left R! Logo) ----------
  let logoTapCount = 0;
  let logoTapTimer = null;

  function handleLogoTap() {
    logoTapCount++;
    clearTimeout(logoTapTimer);

    if (logoTapCount >= 3) {
      logoTapCount = 0;
      openAdminMonitor();
      return;
    }

    logoTapTimer = setTimeout(() => {
      if (logoTapCount < 3) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      logoTapCount = 0;
    }, 1500);
  }

  function statusBadge(st) {
    if (st === 'ok') return `<span class="status-pill status-ok">● 正常</span>`;
    if (st === 'warn') return `<span class="status-pill status-warn">● 提示</span>`;
    if (st === 'standby') return `<span class="status-pill status-standby">○ 待命</span>`;
    return `<span class="status-pill status-err">● 異常</span>`;
  }

  function openAdminMonitor() {
    const s = state.statusData || LOCAL_FILE_FALLBACK_STATUS;
    const ai = s.ai_pipeline || {};
    const sources = s.sources || [];

    const reportsHtml =
      state.reports.length === 0
        ? `<div style="color:#71717A;">暫無本機回報紀錄</div>`
        : state.reports
            .slice(0, 8)
            .map(
              (r) => `
          <div class="admin-kv">
            <span>${escapeHtml(r.title)}</span>
            <span style="color:#FACC15;flex-shrink:0;">${escapeHtml(r.at)}</span>
          </div>`
            )
            .join('');

    $('#adminContent').innerHTML = `
      <div class="admin-card">
        <h4>📡 系統排程與資料概覽</h4>
        <div class="admin-kv"><span>運作模式</span><span>${escapeHtml(s.system_mode || 'PRODUCTION')}</span></div>
        <div class="admin-kv"><span>最後自動更新</span><span>${escapeHtml(s.last_run_hkt || 'N/A')}</span></div>
        <div class="admin-kv"><span>下次預計執行</span><span>${escapeHtml(s.next_run_hkt || '每日 05:17 HKT')}</span></div>
        <div class="admin-kv"><span>目前上架活動</span><span style="color:#4ADE80;font-weight:800;">${state.activeItems.length} 筆</span></div>
        <div class="admin-kv"><span>已自動隱藏過期活動</span><span style="color:#FACC15;font-weight:800;">${state.expiredHiddenCount} 筆</span></div>
        <div class="admin-kv"><span>已自動清除失效社交/網址</span><span style="color:#38BDF8;font-weight:800;">${s.dead_links_removed ?? 0} 條</span></div>
      </div>

      <div class="admin-card">
        <h4>🤖 AI 清洗引擎與後備鏈</h4>
        <div class="admin-kv"><span>主力執行引擎</span><span>${escapeHtml(ai.active_provider || 'Gemini')} ${statusBadge(ai.status)}</span></div>
        <div class="admin-kv"><span>地址轉座標</span><span>${escapeHtml(ai.geocoder || '地政總署 ALS')} (${ai.geocoded_ok || 0} 筆)</span></div>
        ${(ai.fallback_chain || [])
          .map(
            (node) => `
          <div class="admin-kv">
            <span>${escapeHtml(node.name)} <small style="color:#71717A;">(${escapeHtml(node.role)})</small></span>
            <span>${node.latency_ms ? node.latency_ms + 'ms ' : ''}${statusBadge(node.status)}</span>
          </div>`
          )
          .join('')}
      </div>

      <div class="admin-card">
        <h4>🕷️ 爬蟲源頭狀態燈號</h4>
        ${sources
          .map(
            (src) => `
          <div class="admin-kv">
            <div>
              <div style="font-weight:700;">${escapeHtml(src.name)}</div>
              <div style="font-size:11.5px;color:#A1A1AA;">${escapeHtml(src.type)} · ${escapeHtml(src.message)}</div>
            </div>
            <div style="text-align:right;flex-shrink:0;">
              ${statusBadge(src.status)}
              <div style="font-size:11px;color:#A1A1AA;margin-top:2px;">+${src.fetched} 筆</div>
            </div>
          </div>`
          )
          .join('')}
      </div>

      <div class="admin-card">
        <h4>🚩 用家回報有誤 / 結業紀錄（本機暫存）</h4>
        ${reportsHtml}
      </div>
    `;

    $('#adminModalBackdrop').classList.remove('hidden');
  }

  // ---------- View Switching ----------
  function switchView(viewName) {
    state.currentView = viewName;
    document.body.classList.toggle('mode-map', viewName === 'map');

    $$('.view-pane').forEach((p) => p.classList.remove('active'));
    $(`#view-${viewName}`).classList.add('active');

    $$('.nav-item').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.nav === viewName);
    });

    const isExplore = viewName === 'list' || viewName === 'map';
    $('#searchContainer').classList.toggle('hidden', !isExplore);
    $('#modeSwitchWrap').classList.toggle('hidden', !isExplore);
    $('#filterBar').classList.toggle('hidden', !isExplore);

    if (isExplore) {
      $$('.mode-tab').forEach((btn) => {
        const active = btn.dataset.view === viewName;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-selected', String(active));
      });
    }

    renderCurrentTab();
  }

  function renderCurrentTab() {
    if (state.currentView === 'list') {
      renderListView();
    } else if (state.currentView === 'map') {
      initMapIfNeeded();
      renderMapMarkers(getFilteredItems());
    } else if (state.currentView === 'favorites') {
      renderFavoritesView();
    } else if (state.currentView === 'plan') {
      renderPlanView();
    }
  }

  function resetAllFilters() {
    state.filters = {
      category: 'all',
      indoorOnly: false,
      freeOnly: false,
      limitedOnly: false,
      age: 'all',
      district: 'all',
      sort: 'distance',
      query: ''
    };
    $('#searchInput').value = '';
    $('#clearSearchBtn').classList.add('hidden');
    $$('.quick-pill').forEach((p) => p.classList.remove('active'));
    syncSheetControls();
    renderCategoryStrip();
    renderCurrentTab();
    showToast('已重設所有篩選條件');
  }

  function syncSheetControls() {
    $$('#sortChoices .choice-chip').forEach((c) => {
      c.classList.toggle('active', c.dataset.sort === state.filters.sort);
    });
    $$('#ageChoices .choice-chip').forEach((c) => {
      c.classList.toggle('active', c.dataset.age === state.filters.age);
    });
    $('#districtSelect').value = state.filters.district;
  }

  // ---------- Event Binding ----------
  function bindEvents() {
    // 3-Tap Secret Monitor on Top-Left R! Logo
    $('#brandLogoBtn').addEventListener('click', handleLogoTap);
    $('#closeAdminBtn').addEventListener('click', () => $('#adminModalBackdrop').classList.add('hidden'));
    $('#adminModalBackdrop').addEventListener('click', (e) => {
      if (e.target.id === 'adminModalBackdrop') $('#adminModalBackdrop').classList.add('hidden');
    });

    // Random Dice Picker ("今日去邊好？")
    $('#diceBtn').addEventListener('click', () => {
      const items = getFilteredItems();
      if (items.length === 0) {
        showToast('目前篩選條件冇活動可以抽，試下重設篩選！');
        return;
      }
      const picked = items[Math.floor(Math.random() * items.length)];
      showToast(`🎲 今日推介：${picked.title}`);
      openDetailModal(picked.id);
    });

    // GPS Buttons
    $('#gpsHeaderBtn').addEventListener('click', () => locateUser(state.currentView === 'map'));
    $('#mapLocateBtn').addEventListener('click', () => locateUser(true));

    // Search Box (instant fuzzy search)
    const searchInput = $('#searchInput');
    const clearBtn = $('#clearSearchBtn');
    searchInput.addEventListener('input', () => {
      state.filters.query = searchInput.value;
      clearBtn.classList.toggle('hidden', searchInput.value.length === 0);
      renderCurrentTab();
    });
    clearBtn.addEventListener('click', () => {
      searchInput.value = '';
      state.filters.query = '';
      clearBtn.classList.add('hidden');
      renderCurrentTab();
    });

    // Mode Switch & Bottom Nav
    $$('.mode-tab').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.dataset.view));
    });
    $$('.nav-item').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.dataset.nav));
    });

    // Category Strip Click (Delegation)
    $('#categoryStrip').addEventListener('click', (e) => {
      const btn = e.target.closest('.cat-pill');
      if (!btn) return;
      state.filters.category = btn.dataset.cat;
      renderCategoryStrip();
      renderCurrentTab();
    });

    // Quick Filter Pills
    $$('.quick-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.quick;
        if (key === 'indoor') state.filters.indoorOnly = !state.filters.indoorOnly;
        if (key === 'free') state.filters.freeOnly = !state.filters.freeOnly;
        if (key === 'limited') state.filters.limitedOnly = !state.filters.limitedOnly;
        btn.classList.toggle('active');
        renderCurrentTab();
      });
    });

    // Reset Filters
    $('#resetFiltersBtn').addEventListener('click', resetAllFilters);

    // Filter/Sort Bottom Sheet
    $('#openFilterSheetBtn').addEventListener('click', () => {
      syncSheetControls();
      $('#filterSheetBackdrop').classList.remove('hidden');
    });

    $$('#sortChoices .choice-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        $$('#sortChoices .choice-chip').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
      });
    });

    $$('#ageChoices .choice-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        $$('#ageChoices .choice-chip').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
      });
    });

    $('#sheetApplyBtn').addEventListener('click', () => {
      const activeSort = $('#sortChoices .choice-chip.active');
      const activeAge = $('#ageChoices .choice-chip.active');
      if (activeSort) state.filters.sort = activeSort.dataset.sort;
      if (activeAge) state.filters.age = activeAge.dataset.age;
      state.filters.district = $('#districtSelect').value;
      $('#filterSheetBackdrop').classList.add('hidden');
      renderCurrentTab();
    });

    $('#sheetResetBtn').addEventListener('click', () => {
      state.filters.sort = 'distance';
      state.filters.age = 'all';
      state.filters.district = 'all';
      syncSheetControls();
    });

    // Close Sheet Backdrops
    $$('[data-close-sheet]').forEach((btn) => {
      btn.addEventListener('click', () => {
        $(`#${btn.dataset.closeSheet}`).classList.add('hidden');
      });
    });
    ['filterSheetBackdrop', 'detailModalBackdrop'].forEach((id) => {
      $(`#${id}`).addEventListener('click', (e) => {
        if (e.target.id === id) $(`#${id}`).classList.add('hidden');
      });
    });

    // Activity Card Clicks (List & Favorites Delegation)
    ['activityList', 'favoritesList'].forEach((containerId) => {
      $(`#${containerId}`).addEventListener('click', (e) => {
        const favBtn = e.target.closest('[data-action="toggle-fav"]');
        if (favBtn) {
          e.stopPropagation();
          toggleFavorite(favBtn.dataset.id);
          return;
        }
        const card = e.target.closest('.activity-card');
        if (card) {
          openDetailModal(card.dataset.id);
        }
      });
    });

    // Favorites Sub-Tabs
    $$('.sub-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        state.favSubTab = tab.dataset.favtab;
        $$('.sub-tab').forEach((t) => t.classList.toggle('active', t.dataset.favtab === state.favSubTab));
        renderFavoritesView();
      });
    });

    // Weekend Plan Interactions
    $('#planContainer').addEventListener('change', (e) => {
      const sel = e.target.closest('[data-plan-day]');
      if (!sel) return;
      const entry = state.plan.find((p) => p.id === sel.dataset.planDay);
      if (entry) {
        entry.day = sel.value;
        saveStorage();
        renderPlanView();
      }
    });

    $('#planContainer').addEventListener('click', (e) => {
      const rm = e.target.closest('[data-plan-remove]');
      if (rm) {
        state.plan = state.plan.filter((p) => p.id !== rm.dataset.planRemove);
        saveStorage();
        renderPlanView();
        showToast('已從行程表移除');
        return;
      }
      const info = e.target.closest('[data-open-detail]');
      if (info) openDetailModal(info.dataset.openDetail);
    });

    $('#sharePlanWhatsappBtn').addEventListener('click', sharePlanViaWhatsapp);
  }

  // ---------- Register Service Worker for Offline PWA ----------
  function registerPWA() {
    if ('serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  // ---------- Bootstrap ----------
  async function init() {
    loadStorage();
    updateNavBadges();
    renderCategoryStrip();
    bindEvents();
    await loadData();
    renderListView();
    registerPWA();
  }

  document.addEventListener('DOMContentLoaded', init);
})();