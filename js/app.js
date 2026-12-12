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
    { id: 'restaurant', label: '親子餐廳', emoji: '🍽️', color: '#EA580C' },
    { id: 'farm', label: '親子農莊', emoji: '🐐', color: '#16A34A' },
    { id: 'bbq', label: '特色BBQ', emoji: '🔥', color: '#EA580C' },
    { id: 'fishing', label: '親子魚排', emoji: '🎣', color: '#0284C7' },
    { id: 'deals', label: '商場優惠', emoji: '🏷️', color: '#E11D48' },
    { id: 'park', label: '戶外公園', emoji: '🌳', color: '#0D9488' },
    { id: 'exhibition', label: '展覽博物', emoji: '🏛️', color: '#4F46E5' }
  ];

  // Fallback data ONLY used when user double-clicks index.html via file:// protocol
  const LOCAL_FILE_FALLBACK_ACTIVITIES = {"updated_at": "2026-12-12T20:20:00+08:00", "items": [{"id": "eg-tai-tong-ecopark", "venue_name": "大棠有機生態園", "title": "元朗大棠有機生態園：親親草泥馬山羊 + 親子燒烤場", "categories": ["farm", "bbq"], "indoor_outdoor": "outdoor", "price_type": "paid", "price_min": 90, "price_text": "HK$90 起（入場+套票）", "district": "元朗區", "address": "元朗大棠山道 11 號", "transport_tip": "港鐵朗屏站轉乘 K66 巴士・園內設大型收費停車場", "lat": 22.4193, "lng": 114.0185, "opening_hours": "每日 09:00 - 18:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "元朗老牌大型親子農莊，可以近距離餵羊仔同草泥馬、坐牛牛車、任玩繩網陣，仲有戶外燒烤場同季節限定摘士多啤梨。", "source_name": "香港親子農莊名單", "source_url": "https://ttlv.hk/", "contact": {"organizer": "大棠有機生態園", "booking_url": "https://ttlv.hk/", "phone": "2470 2201", "whatsapp": null, "facebook": "https://www.facebook.com/TaiTongOrganicEcoPark/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-butterfly-valley", "venue_name": "蝶豆花園", "title": "大埔蝶豆花園：澳洲羊駝親親體驗 + 天鵝湖觀光船", "categories": ["farm", "diy"], "indoor_outdoor": "outdoor", "price_type": "paid", "price_min": 150, "price_text": "小童 HK$150 / 成人 HK$200 起", "district": "大埔區", "address": "大埔鳳園路 8 號", "transport_tip": "港鐵大埔墟站乘 20P 專線小巴至田心村落車・設收費車位", "lat": 22.4631, "lng": 114.1795, "opening_hours": "每日 10:00 - 18:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "大埔人氣打卡親子農莊，主打零距離餵飼澳洲草泥馬、踩天鵝腳踏船、玩充氣彈床同手工蝶豆花特飲 DIY。", "source_name": "香港親子農莊名單", "source_url": "https://butterfly-valley.com/", "contact": {"organizer": "蝶豆花園 Butterfly Valley", "booking_url": "https://butterfly-valley.com/", "phone": "6583 5111", "whatsapp": "85265835111", "facebook": "https://www.facebook.com/butterflyvalleyhk/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-pineapple-land", "venue_name": "有機薈低碳農莊 菠蘿園", "title": "錦田有機薈低碳農莊（菠蘿園）：草泥馬互動 + 菠蘿包烘焙", "categories": ["farm", "cooking"], "indoor_outdoor": "outdoor", "price_type": "paid", "price_min": 150, "price_text": "HK$150 起（含草泥馬飼料/套票）", "district": "元朗區", "address": "元朗錦田四排石村", "transport_tip": "港鐵錦上路站 A 出口步行 3 分鐘即達・交通最方便農莊", "lat": 22.4357, "lng": 114.0638, "opening_hours": "每日 10:00 - 18:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "全港最就腳嘅親子農莊！錦上路站行 3 分鐘就到，有澳洲羊駝互動區、網繩沙池、菠蘿主題打卡位同親子菠蘿包 DIY 班。", "source_name": "香港親子農莊名單", "source_url": "https://www.gogreenlife.com.hk/", "contact": {"organizer": "有機薈低碳農莊（菠蘿園）", "booking_url": "https://www.gogreenlife.com.hk/", "phone": "5579 2178", "whatsapp": "85255792178", "facebook": "https://www.facebook.com/gogreenlife.hk/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-bunny-wonderland", "venue_name": "小白兔音樂農莊", "title": "元朗小白兔音樂農莊：10萬呎大草地 + 28種放電設施 + 餵兔仔", "categories": ["farm", "bbq"], "indoor_outdoor": "outdoor", "price_type": "paid", "price_min": 80, "price_text": "HK$80 起（設套票及 BBQ 套餐）", "district": "元朗區", "address": "元朗八鄉橫台山永寧里 1 號", "transport_tip": "港鐵錦上路站轉乘的士約 8 分鐘・場外設泊車位", "lat": 22.4375, "lng": 114.0888, "opening_hours": "週二至五 11:00 - 18:00；週末及公眾假期 10:30 - 18:00（週一休息）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "佔地逾十萬呎大草地，設有繩網陣、海盜船滑梯、木製鞦韆、彈床、小動物餵飼區（兔仔、盾臂龜）及戶外 BBQ 場。", "source_name": "香港親子農莊名單", "source_url": "https://www.facebook.com/bunnywonderlandhk/", "contact": {"organizer": "小白兔音樂農莊 Bunny Wonderland", "booking_url": "https://www.facebook.com/bunnywonderlandhk/", "phone": "5546 1226", "whatsapp": "85255461226", "facebook": "https://www.facebook.com/bunnywonderlandhk/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-long-ping-strawberry", "venue_name": "朗屏士多啤梨葡萄園", "title": "元朗朗屏士多啤梨葡萄園：免費入場即摘日本士多啤梨 + 餵羊", "categories": ["farm"], "indoor_outdoor": "outdoor", "price_type": "free", "price_min": 0, "price_text": "免費入場（採摘按磅計費）", "district": "元朗區", "address": "元朗大棠路大棠村（牌坊後面球場側）", "transport_tip": "港鐵朗屏站轉乘 K66 巴士至大棠山道落車步行 5 分鐘", "lat": 22.4239, "lng": 114.0226, "opening_hours": "每日 08:00 - 18:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "免入場費人氣果園！冬季可以親手摘多款日本品種士多啤梨，春夏有提子同車厘茄，場內仲可以餵山羊仔。", "source_name": "香港親子農莊名單", "source_url": "https://www.yl.hk/lpsb/", "contact": {"organizer": "朗屏士多啤梨葡萄園", "booking_url": "https://www.yl.hk/lpsb/", "phone": "9251 8926", "whatsapp": "85292518926", "facebook": "https://www.facebook.com/lpsb.hk/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-kadoorie-farm", "venue_name": "嘉道理農場暨植物園", "title": "大埔嘉道理農場暨植物園：親親野生動物 + 山間自然探索", "categories": ["farm", "park"], "indoor_outdoor": "outdoor", "price_type": "paid", "price_min": 25, "price_text": "小童 HK$25 / 成人 HK$50（4歲以下免費）", "district": "大埔區", "address": "大埔林錦公路", "transport_tip": "港鐵大埔墟站或太和站乘 64K 巴士直達門外", "lat": 22.4329, "lng": 114.1173, "opening_hours": "每日 09:30 - 17:00（16:00 停止入場）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "超高性價比自然教育農莊！可以近距離睇豬仔、猛禽、爬行動物同紅鶴，仲可搭園內觀光巴士上山睇大帽山風景。", "source_name": "香港親子農莊名單", "source_url": "https://www.kfbg.org/tc/", "contact": {"organizer": "嘉道理農場暨植物園", "booking_url": "https://www.kfbg.org/tc/", "phone": "2483 7200", "whatsapp": null, "facebook": "https://www.facebook.com/kadooriefarmandbotanicgarden/", "instagram": "kadooriefarm"}, "created_at": "2026-12-12"}, {"id": "eg-tsw-green-world", "venue_name": "天水圍綠田園", "title": "天水圍綠田園：免費入場滑草場 + 水上單車 + 撈金魚", "categories": ["farm", "bbq"], "indoor_outdoor": "outdoor", "price_type": "free", "price_min": 0, "price_text": "免費入場（各項遊戲逐項收費）", "district": "元朗區", "address": "天水圍沙江圍側（近天水圍公園）", "transport_tip": "港鐵天水圍站轉乘的士約 6 分鐘・設免費泊車位", "lat": 22.4648, "lng": 113.9942, "opening_hours": "每日 10:00 - 18:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "超受歡迎免費入場親子農莊！必玩刺激大滑草場、水上滾筒、撈金魚、兒童電動車、餵羊仔同即場 BBQ 燒烤。", "source_name": "香港親子農莊名單", "source_url": "https://www.yl.hk/gw/", "contact": {"organizer": "天水圍綠田園", "booking_url": "https://www.yl.hk/gw/", "phone": "2472 6848", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-sai-yuen-cheung-chau", "venue_name": "長洲西園", "title": "長洲西園農莊：觀星露營體驗 + 羊咩咩餵飼 + 樹頂走廊", "categories": ["farm", "playroom"], "indoor_outdoor": "outdoor", "price_type": "paid", "price_min": 40, "price_text": "日間入場 HK$40 起（活動另計）", "district": "離島區", "address": "長洲西灣 DD CC Lot 12 西園", "transport_tip": "中環 5 號碼頭搭船至長洲，再步行約 20 分鐘或轉街渡往西灣", "lat": 22.2012, "lng": 114.0189, "opening_hours": "每日 09:30 - 18:00", "age_groups": ["3-6", "6+"], "age_text": "3歲或以上", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "佔地 11 英畝嘅離島歷奇農莊，設有非洲鼓工作坊、樹頂走廊、弓防箭、原野手工製作同親近羊咩咩，亦設特色 Glamping。", "source_name": "香港親子農莊名單", "source_url": "https://www.saiyuen.com/", "contact": {"organizer": "西園 Saiyuen", "booking_url": "https://www.saiyuen.com/", "phone": "2981 1010", "whatsapp": "85252216000", "facebook": "https://www.facebook.com/saiyuenfarm/", "instagram": "saiyuenfarm"}, "created_at": "2026-12-12"}, {"id": "eg-lions-nature-edu", "venue_name": "獅子會自然教育中心", "title": "西貢獅子會自然教育中心：免費戶外農田 + 昆蟲館 + 貝殼館", "categories": ["farm", "exhibition"], "indoor_outdoor": "both", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "西貢區", "address": "西貢蕉坑獅子會自然教育中心", "transport_tip": "港鐵彩虹站乘 92 巴士或 1A 小巴至北港站落車即達・設少量免費泊車", "lat": 22.3712, "lng": 114.2623, "opening_hours": "週一、三至日 09:30 - 17:00（週二休館）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "漁護署免費自然教育基地！有齊昆蟲館、貝殼館、漁館、地質公園遊客中心同大片戶外有機農田與荷花池，假日親子好去處。", "source_name": "漁護署 AFCD", "source_url": "https://www.afcd.gov.hk/tc_chi/country/cou_vis/cou_vis_cou/cou_vis_cou_lne/cou_vis_cou_lne.html", "contact": {"organizer": "漁農自然護理署｜獅子會自然教育中心", "booking_url": "https://www.afcd.gov.hk/tc_chi/country/cou_vis/cou_vis_cou/cou_vis_cou_lne/cou_vis_cou_lne.html", "phone": "2792 2234", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-tai-po-old-farmer", "venue_name": "老農夫有機農場", "title": "大埔林村老農夫有機農場：時令採摘士多啤梨 + 親子農耕體驗", "categories": ["farm"], "indoor_outdoor": "outdoor", "price_type": "free", "price_min": 0, "price_text": "免費入場（採摘按磅收費）", "district": "大埔區", "address": "大埔林村大陽輋村", "transport_tip": "港鐵太和站乘 64K 巴士至林村落車步行約 8 分鐘", "lat": 22.4567, "lng": 114.1422, "opening_hours": "每日 09:00 - 17:30（建議先致電查詢收成）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "純樸地道嘅有機家庭農場，免入場費就可以帶小朋友認識時令農作物、落田摘士多啤梨同有機蔬菜，順路仲可以去林村許願樹。", "source_name": "香港親子農莊名單", "source_url": "https://www.facebook.com/oldfarmerorganicfarm/", "contact": {"organizer": "老農夫有機農場", "booking_url": "https://www.facebook.com/oldfarmerorganicfarm/", "phone": "9282 1031", "whatsapp": "85292821031", "facebook": "https://www.facebook.com/oldfarmerorganicfarm/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-lamma-fisherfolk", "venue_name": "南丫島漁民文化村", "title": "南丫島漁民文化村：海上大魚排體驗 + 無鈎釣魚 + 撈魚仔", "categories": ["fishing", "exhibition"], "indoor_outdoor": "outdoor", "price_type": "paid", "price_min": 80, "price_text": "小童 HK$80 / 成人 HK$100 起", "district": "離島區", "address": "南丫島索罟灣海面魚排（索罟灣碼頭轉接駁艇）", "transport_tip": "中環 4 號碼頭乘渡輪往索罟灣（約 35 分鐘），碼頭轉 2 分鐘接駁艇", "lat": 22.2055, "lng": 114.1322, "opening_hours": "週三至日及公眾假期 10:15 - 17:30（需預約）", "age_groups": ["3-6", "6+"], "age_text": "3歲或以上", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "全港最具規模嘅海上漁民文化魚排！小朋友可以體驗傳統無鈎釣大魚、繩網撈海星、參觀古董漁船同起魚網，安全又好玩。", "source_name": "香港親子魚排精選", "source_url": "https://www.lfv.com.hk/", "contact": {"organizer": "南丫島漁民文化村", "booking_url": "https://www.lfv.com.hk/", "phone": "2982 8585", "whatsapp": null, "facebook": "https://www.facebook.com/LammaFisherfolksVillage/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-kau-sai-wan-raft", "venue_name": "滘西灣休閒垂釣樂園", "title": "西貢滘西灣休閒垂釣樂園魚排：新手親子釣魚 + 海上歎 BBQ", "categories": ["fishing", "bbq"], "indoor_outdoor": "outdoor", "price_type": "paid", "price_min": 150, "price_text": "HK$150 起（包來回駁艇及基本釣具）", "district": "西貢區", "address": "西貢滘西灣海面魚排（西貢公眾碼頭集合登船）", "transport_tip": "西貢市中心海濱公眾碼頭乘魚排接駁船約 15 分鐘（需致電預約）", "lat": 22.3698, "lng": 114.3082, "opening_hours": "週一、二、四至日 09:00 - 18:00（需提前預約）", "age_groups": ["3-6", "6+"], "age_text": "4歲或以上", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "西貢超人氣大型休閒魚排！環境企理設有遮蔭棚同洗手間，啱晒零經驗家長帶小朋友試手絲釣魚，仲可以加訂海上 BBQ。", "source_name": "香港親子魚排精選", "source_url": "https://www.facebook.com/kausaiwanfishing/", "contact": {"organizer": "滘西灣休閒垂釣樂園", "booking_url": "https://www.facebook.com/kausaiwanfishing/", "phone": "2792 3000", "whatsapp": null, "facebook": "https://www.facebook.com/kausaiwanfishing/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-yung-shue-o-raft", "venue_name": "榕樹澳魚排", "title": "西貢榕樹澳休閒魚排（魚樂會 / Private Corner）：平靜內灣親子釣魚", "categories": ["fishing", "bbq"], "indoor_outdoor": "outdoor", "price_type": "paid", "price_min": 160, "price_text": "HK$160 起（需預約駁艇）", "district": "西貢區", "address": "西貢企嶺下海榕樹澳魚排區（榕樹澳碼頭乘艇）", "transport_tip": "港鐵烏溪沙站轉乘的士約 12 分鐘到榕樹澳碼頭，再搭魚排駁艇 5 分鐘", "lat": 22.4265, "lng": 114.2876, "opening_hours": "每日 09:00 - 18:00（必須致電預約船隻接載）", "age_groups": ["3-6", "6+"], "age_text": "4歲或以上", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "位於企嶺下內灣，海面風平浪靜唔易暈船浪！適合一家大細包場或散客上排釣魚、餵魚、划獨木舟同海上燒烤。", "source_name": "西貢本地持牌魚排", "source_url": null, "contact": {"organizer": "榕樹澳休閒垂釣魚排區", "booking_url": null, "phone": "9151 2907", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-sam-mun-tsai-raft", "venue_name": "三門仔魚排", "title": "大埔三門仔鹽田仔休閒魚排：5分鐘快艇出海釣魚 + 睇白鷺", "categories": ["fishing"], "indoor_outdoor": "outdoor", "price_type": "paid", "price_min": 120, "price_text": "HK$120 起（包來回快艇）", "district": "大埔區", "address": "大埔三門仔聯益公眾碼頭對開鹽田仔（東）魚排區", "transport_tip": "港鐵大埔墟站乘 20K 小巴或 74K 巴士直達三門仔總站", "lat": 22.4548, "lng": 114.2118, "opening_hours": "每日 08:30 - 18:00（需提前致電持牌魚排預約）", "age_groups": ["3-6", "6+"], "age_text": "4歲或以上", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "大埔最方便去嘅漁村魚排！喺三門仔碼頭坐 5 分鐘快艇即到，吐露港海面平靜，可以帶細路釣泥鯭、細鱗，順道參觀大埔地質教育中心。", "source_name": "大埔三門仔持牌魚排", "source_url": null, "contact": {"organizer": "大埔三門仔持牌休閒魚排", "booking_url": null, "phone": "6603 2486", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-aberdeen-sampan", "venue_name": "香港仔漁人碼頭 曬家艇", "title": "香港仔避風塘傳統漁港體驗：坐開篷曬家艇 + 參觀住家艇博物館", "categories": ["fishing", "exhibition"], "indoor_outdoor": "outdoor", "price_type": "paid", "price_min": 120, "price_text": "小童 HK$120 / 成人 HK$180 起", "district": "南區", "address": "香港仔海濱公園碼頭 6 號梯台", "transport_tip": "港鐵利東站 A1 出口搭街渡過對岸，或香港仔巴士總站步行 4 分鐘", "lat": 22.2468, "lng": 114.1553, "opening_hours": "每日 10:00 - 17:30（設固定班次）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "帶小朋友認識最地道老香港漁民歷史！坐復古曬家艇穿梭香港仔避風塘睇漁船、船廠，再登上全港唯一住家艇博物館打卡。", "source_name": "香港漁港文化體驗", "source_url": "https://www.aberdeen1773.com/", "contact": {"organizer": "香港仔漁港文化 Aberdeen 1773", "booking_url": "https://www.aberdeen1773.com/", "phone": "2555 2177", "whatsapp": "85255052177", "facebook": "https://www.facebook.com/aberdeen1773/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-whitehead-bbq", "venue_name": "白石燒烤", "title": "馬鞍山白石燒烤 Whitehead BBQ：海景獨立屋 + 巨型親子充氣彈床", "categories": ["bbq", "playroom"], "indoor_outdoor": "both", "price_type": "paid", "price_min": 160, "price_text": "5人套餐約 HK$888 起（設冷氣獨立屋）", "district": "沙田區", "address": "馬鞍山白石第 1950 號", "transport_tip": "港鐵烏溪沙站轉乘免費穿梭巴士或的士 5 分鐘・設大型停車場", "lat": 22.4337, "lng": 114.2427, "opening_hours": "週一至五 13:00 - 23:00；週末及假期 10:00 - 24:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "香港人氣最強親子海景 BBQ 場！週末設有大型充氣滑梯彈床同草地俾小朋友狂放電，怕熱仲可以租有冷氣嘅海景獨立 BBQ 屋。", "source_name": "香港特色BBQ名單", "source_url": "https://whiteheadbbq.hk/", "contact": {"organizer": "白石燒烤 Whitehead BBQ", "booking_url": "https://whiteheadbbq.hk/", "phone": "2744 8188", "whatsapp": null, "facebook": "https://www.facebook.com/whiteheadbbq/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-kamtin-country-club", "venue_name": "錦田鄉村俱樂部", "title": "元朗錦田鄉村俱樂部：任食港式 BBQ + 免費入場餵羊仔 + 碰碰車", "categories": ["bbq", "farm"], "indoor_outdoor": "outdoor", "price_type": "paid", "price_min": 138, "price_text": "免費入園（BBQ 小童約 HK$138 / 成人 HK$188 起）", "district": "元朗區", "address": "元朗錦田水尾村 230 號", "transport_tip": "港鐵錦上路站轉乘 601 小巴或的士 5 分鐘・設大型收費停車場", "lat": 22.4487, "lng": 114.0617, "opening_hours": "每日 10:00 - 18:00（BBQ 至 21:00）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "元朗超老牌親子放電勝地！免入場費，有大片草地俾細路玩風箏、充氣彈床、兒童車、餵兔仔山羊，仲有遮雨棚 BBQ 區。", "source_name": "香港特色BBQ名單", "source_url": "https://www.yl.hk/ktcc/", "contact": {"organizer": "錦田鄉村俱樂部", "booking_url": "https://www.yl.hk/ktcc/", "phone": "2442 0909", "whatsapp": null, "facebook": "https://www.facebook.com/ktcc.hk/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-tai-mei-tuk-bbq", "venue_name": "大尾篤麥師傅燒烤場", "title": "大埔大尾篤汀角海景任食 BBQ + 龍尾灘玩沙踩單車", "categories": ["bbq", "park"], "indoor_outdoor": "outdoor", "price_type": "paid", "price_min": 140, "price_text": "小童 HK$140 起 / 成人 HK$200 起（任食）", "district": "大埔區", "address": "大埔汀角路汀角村 17-29 號", "transport_tip": "港鐵大埔墟站乘 75K 巴士或 20C 小巴・附近設多個泊車場", "lat": 22.4718, "lng": 114.2361, "opening_hours": "每日 11:00 - 22:00", "age_groups": ["3-6", "6+"], "age_text": "3歲或以上", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "大尾篤人氣港式任食親子燒烤場！旁邊就係龍尾人工沙灘同單車徑，朝早帶小朋友踩單車去船灣淡水湖主壩，下午歎任食 BBQ。", "source_name": "香港特色BBQ名單", "source_url": "https://www.facebook.com/TaiMeiTukBBQKing/", "contact": {"organizer": "大尾篤燒烤王 / 麥師傅燒烤場", "booking_url": "https://www.facebook.com/TaiMeiTukBBQKing/", "phone": "2662 6222", "whatsapp": null, "facebook": "https://www.facebook.com/TaiMeiTukBBQKing/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-siu-lam-bbq", "venue_name": "小欖燒烤樂園", "title": "屯門小欖燒烤樂園：無敵海景任食 BBQ + 兒童沙灘放電", "categories": ["bbq"], "indoor_outdoor": "outdoor", "price_type": "paid", "price_min": 130, "price_text": "小童 HK$130 起 / 成人 HK$188 起", "district": "屯門區", "address": "屯門青山公路小欖段 DD384 LOT253", "transport_tip": "荃灣或屯門乘 52X / 53 / 61M 巴士至小欖新村落車・設收費車位", "lat": 22.3649, "lng": 114.0152, "opening_hours": "週一至五 14:00 - 23:00；週末及假期 13:00 - 24:00", "age_groups": ["3-6", "6+"], "age_text": "3歲或以上", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "坐擁 180 度屯門海岸日落海景！場地超闊落設過百個爐位同兒童滑梯遊樂區，旁邊就落到海灘堆沙，一家大細聚會最啱。", "source_name": "香港特色BBQ名單", "source_url": "https://www.facebook.com/bbqbeach/", "contact": {"organizer": "小欖燒烤樂園", "booking_url": "https://www.facebook.com/bbqbeach/", "phone": "2459 9928", "whatsapp": null, "facebook": "https://www.facebook.com/bbqbeach/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-lung-kwu-tan-bbq", "venue_name": "龍鼓灘海邊BBQ", "title": "屯門龍鼓灘海邊 BBQ：日落海景燒烤 + 免費兒童波波池滑梯區", "categories": ["bbq", "playroom"], "indoor_outdoor": "both", "price_type": "paid", "price_min": 138, "price_text": "小童 HK$138 / 成人 HK$198 起", "district": "屯門區", "address": "屯門龍鼓灘村 136 地段", "transport_tip": "港鐵屯門站乘 K52 港鐵巴士至龍鼓灘總站即達・設免費泊車", "lat": 22.3879, "lng": 113.9221, "opening_hours": "週二至五 14:00 - 23:00；週末及假期 12:00 - 23:00（週一休）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "全港最出名睇日落嘅親子 BBQ 場！場內設有專為小朋友而設嘅免費兒童遊樂區、波波池同冷氣廂房，大人燒嘢食唔使怕細路悶。", "source_name": "香港特色BBQ名單", "source_url": "https://www.facebook.com/lungkwutanbbq/", "contact": {"organizer": "龍鼓灘海邊 BBQ", "booking_url": "https://www.facebook.com/lungkwutanbbq/", "phone": "2613 8129", "whatsapp": null, "facebook": "https://www.facebook.com/lungkwutanbbq/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-lake-egret-bbq", "venue_name": "白鷺湖互動中心", "title": "大埔白鷺湖互動中心：歐陸湖畔景致 + 水上單車 + 親子草地", "categories": ["bbq", "park"], "indoor_outdoor": "outdoor", "price_type": "paid", "price_min": 120, "price_text": "水上單車及場內活動約 HK$120 起", "district": "大埔區", "address": "大埔紅林路 2 號", "transport_tip": "港鐵大埔墟站乘的士約 6 分鐘・設訪客停車場", "lat": 22.4355, "lng": 114.1887, "opening_hours": "每日 10:00 - 19:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "絕美歐陸湖畔打卡點！可以踩天鵝水上單車遊白鷺湖、欣賞自然生態同喺湖邊餐廳歎親子下午茶，週末氣氛極寫意。", "source_name": "香港特色BBQ名單", "source_url": "https://www.facebook.com/LakeEgretNaturePark/", "contact": {"organizer": "白鷺湖互動中心", "booking_url": "https://www.facebook.com/LakeEgretNaturePark/", "phone": "2657 6657", "whatsapp": null, "facebook": "https://www.facebook.com/LakeEgretNaturePark/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-dpark-tsuen-wan", "venue_name": "D·PARK 愉景新城", "title": "荃灣 D·PARK 愉景新城：全港最大室內親子商場 + 免費鯨魚花園", "categories": ["playroom", "deals"], "indoor_outdoor": "indoor", "price_type": "free", "price_min": 0, "price_text": "商場設施免費（付費室內場另計）", "district": "荃灣區", "address": "荃灣青山公路荃灣段 398 號", "transport_tip": "港鐵荃灣站 A3 出口經有蓋天橋步行 5 分鐘・商場設大型停車場", "lat": 22.3765, "lng": 114.1118, "opening_hours": "每日 10:00 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "香港落雨天第一首選親子商場！場內設有多個免費遊樂設施、室內大型冒險樂園及多元智能兒童館，經常有週末親子商場優惠。", "source_name": "香港親子商場名單", "source_url": "https://www.dpark.com.hk/", "contact": {"organizer": "D·PARK 愉景新城", "booking_url": "https://www.dpark.com.hk/", "phone": "2940 2822", "whatsapp": null, "facebook": "https://www.facebook.com/dparkhk/", "instagram": "dparkhk"}, "created_at": "2026-12-12"}, {"id": "eg-snoopy-world-shatin", "venue_name": "史諾比開心世界 新城市廣場", "title": "沙田新城市廣場：免費史諾比開心世界 + Play Park 室內親子體驗層", "categories": ["playroom", "deals"], "indoor_outdoor": "both", "price_type": "free", "price_min": 0, "price_text": "史諾比公園免費（Play Park 工作坊另計）", "district": "沙田區", "address": "沙田正街 18 號新城市廣場一期 3 樓平台及 UB 層", "transport_tip": "港鐵沙田站 A 出口直達・商場設多層停車場", "lat": 22.3818, "lng": 114.1886, "opening_hours": "每日 11:00 - 19:00（商場至 22:00）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "沙田必去親子地標！三樓平台免費玩史諾比獨木舟、平衡木及恐龍公園，樓下 Play Park 集齊室內遊樂場、繪畫班同烘焙體驗。", "source_name": "香港親子商場名單", "source_url": "https://www.newtownplaza.com.hk/", "contact": {"organizer": "新城市廣場 New Town Plaza", "booking_url": "https://www.newtownplaza.com.hk/", "phone": "2684 9175", "whatsapp": null, "facebook": "https://www.facebook.com/newtownplaza/", "instagram": "newtownplazahk"}, "created_at": "2026-12-12"}, {"id": "eg-legoland-hk", "venue_name": "香港樂高探索中心", "title": "尖沙咀 K11 MUSEA 香港樂高探索中心：全室內 LEGO 機動遊戲 + 迷你香港", "categories": ["playroom", "diy"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 240, "price_text": "HK$240 起（3歲以下免費）", "district": "油尖旺區", "address": "尖沙咀梳士巴利道 18 號 K11 MUSEA B1 層 B131-133 號舖", "transport_tip": "港鐵尖東站 J 出口直達・商場設停車場", "lat": 22.2943, "lng": 114.1743, "opening_hours": "每日 10:00 - 19:00（週末至 20:00）", "age_groups": ["3-6", "6+"], "age_text": "3-10歲", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "全室內冷氣樂高主題樂園！設有 10 個互動區，包括過百萬粒積木砌成嘅迷你香港、4D 動感影院、古堡歷險射擊車同模型拼砌學堂。", "source_name": "香港室內樂園名單", "source_url": "https://www.legolanddiscoverycentre.com/hong-kong/", "contact": {"organizer": "香港樂高探索中心", "booking_url": "https://www.legolanddiscoverycentre.com/hong-kong/", "phone": null, "whatsapp": null, "facebook": "https://www.facebook.com/ldchongkong/", "instagram": "ldchongkong"}, "created_at": "2026-12-12"}, {"id": "eg-donut-playhouse", "venue_name": "Donut Playhouse K11 MUSEA", "title": "尖沙咀 K11 MUSEA Donut Playhouse：巨型三層室內人物造型滑梯", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 140, "price_text": "HK$140 起（一大一小）", "district": "油尖旺區", "address": "尖沙咀梳士巴利道 18 號 K11 MUSEA B2 層", "transport_tip": "港鐵尖東站 J 出口直達", "lat": 22.2944, "lng": 114.1745, "opening_hours": "每日 11:00 - 19:30", "age_groups": ["0-2", "3-6"], "age_text": "1-7歲", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "由丹麥團隊設計嘅巨型室內滑梯放電場，貫穿商場三層，小朋友可以由高空滑梯直落 B2 波波池同互動遊戲區，視覺超震撼。", "source_name": "香港室內樂園名單", "source_url": "https://www.k11musea.com/", "contact": {"organizer": "Donut Playhouse", "booking_url": "https://www.k11musea.com/", "phone": "3892 3890", "whatsapp": null, "facebook": "https://www.facebook.com/K11MUSEA/", "instagram": "k11musea"}, "created_at": "2026-12-12"}, {"id": "eg-noahs-ark", "venue_name": "香港挪亞方舟", "title": "馬灣挪亞方舟主題公園：珍愛地球館 + 夢想星球光影互動 + DIY 熊仔", "categories": ["playroom", "diy", "exhibition"], "indoor_outdoor": "both", "price_type": "paid", "price_min": 158, "price_text": "小童 HK$158 / 成人 HK$198", "district": "荃灣區", "address": "新界馬灣珀欣路 33 號", "transport_tip": "港鐵青衣站或葵芳站乘專線巴士 NR330 / NR332 直達，或中環 2 號碼頭搭船", "lat": 22.3484, "lng": 114.0616, "opening_hours": "每日 10:00 - 18:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "馬灣海邊大型親子主題公園！有齊光影互動「夢想星球」、動物雕塑花園、消防員/飛機師職業體驗同人氣親手縫製毛公仔工作坊。", "source_name": "香港主題樂園名單", "source_url": "https://www.noahsark.com.hk/", "contact": {"organizer": "香港挪亞方舟", "booking_url": "https://www.noahsark.com.hk/", "phone": "3411 8888", "whatsapp": null, "facebook": "https://www.facebook.com/noahsarkhk/", "instagram": "noahsarkhk"}, "created_at": "2026-12-12"}, {"id": "eg-wetland-park", "venue_name": "香港濕地公園", "title": "天水圍香港濕地公園：室內沼澤歷奇放電區 + 睇鱷魚貝貝及觀鳥", "categories": ["playroom", "park", "exhibition"], "indoor_outdoor": "both", "price_type": "paid", "price_min": 15, "price_text": "小童 HK$15 / 成人 HK$30（3歲以下免費）", "district": "元朗區", "address": "天水圍濕地公園路", "transport_tip": "港鐵天水圍站轉輕鐵 705/706 至濕地公園站步行 5 分鐘・設停車場", "lat": 22.4694, "lng": 114.0063, "opening_hours": "週一、三至日 10:00 - 17:00（週二休館）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "性價比無敵！只係 $15 就可以玩足全日：室內有大型「沼澤歷奇」免費攀爬遊樂場同互動展覽，戶外行浮橋睇彈塗魚、招潮蟹同鱷魚貝貝。", "source_name": "漁護署 AFCD", "source_url": "https://www.wetlandpark.gov.hk/tc", "contact": {"organizer": "漁護署｜香港濕地公園", "booking_url": "https://www.wetlandpark.gov.hk/tc", "phone": "3152 2666", "whatsapp": null, "facebook": "https://www.facebook.com/hongkongwetlandpark/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-airside-kaitak", "venue_name": "AIRSIDE 啟德", "title": "啟德 AIRSIDE 商場：週末親子市集 + 室內滑浪體驗 + 空中農莊", "categories": ["playroom", "deals"], "indoor_outdoor": "indoor", "price_type": "free", "price_min": 0, "price_text": "免費入場（特定工作坊及體驗另計）", "district": "九龍城區", "address": "九龍啟德協調道 2 號", "transport_tip": "港鐵啟德站 C 出口直達・商場設有蓋停車場", "lat": 22.3316, "lng": 114.1981, "opening_hours": "每日 10:00 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "啟德超人氣新地標！商場極寬敞啱推 BB 車，有大型室內兒童樂園、寵物友善露天花園、不定期免費主題展覽及親子餐飲優惠。", "source_name": "香港親子商場名單", "source_url": "https://www.airside.com.hk/", "contact": {"organizer": "AIRSIDE", "booking_url": "https://www.airside.com.hk/", "phone": "2117 2368", "whatsapp": null, "facebook": "https://www.facebook.com/AIRSIDEHK/", "instagram": "airsidehk"}, "created_at": "2026-12-12"}, {"id": "eg-the-mills", "venue_name": "南豐紗廠 The Mills", "title": "荃灣南豐紗廠 The Mills：週末手作工作坊 + 繪本館 + 免費紡織展", "categories": ["diy", "art", "cooking"], "indoor_outdoor": "indoor", "price_type": "free", "price_min": 0, "price_text": "免費入場（各小店工作坊約 HK$150 起）", "district": "荃灣區", "address": "荃灣白田壩街 45 號", "transport_tip": "港鐵荃灣站 A3 出口步行 10 分鐘，或荃灣西站轉免費穿梭巴士", "lat": 22.3752, "lng": 114.1095, "opening_hours": "每日 10:00 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "由舊紗廠活化而成嘅超人氣親子文創地標！集齊大量本地獨立小店搞 DIY 編織、陶藝、烘焙班，仲有天台公園同寵物友善空間。", "source_name": "香港文創工作坊地標", "source_url": "https://www.themills.com.hk/", "contact": {"organizer": "南豐紗廠 The Mills", "booking_url": "https://www.themills.com.hk/", "phone": "3979 2300", "whatsapp": null, "facebook": "https://www.facebook.com/themillshk/", "instagram": "themills_hk"}, "created_at": "2026-12-12"}, {"id": "eg-pmq-central", "venue_name": "PMQ 元創方", "title": "中環 PMQ 元創方：本地獨立畫室 + 兒童烹飪 + 陶藝 DIY 集中地", "categories": ["diy", "art", "cooking"], "indoor_outdoor": "both", "price_type": "free", "price_min": 0, "price_text": "免費參觀（獨立工作室體驗約 HK$180 起）", "district": "中西區", "address": "中環鴨巴甸街 35 號", "transport_tip": "港鐵上環站 E2 或中環站 C 出口步行約 8 分鐘", "lat": 22.2835, "lng": 114.1518, "opening_hours": "每日 07:00 - 23:00（商戶多為 12:00 - 19:00）", "age_groups": ["3-6", "6+"], "age_text": "3歲或以上", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "香港最多小型獨立設計工作室嘅地方！場內有兒童烹飪學校、流體畫室、皮革同手工皂坊，中庭每個週末仲經常舉行免費親子市集。", "source_name": "香港文創工作坊地標", "source_url": "https://www.pmq.org.hk/", "contact": {"organizer": "PMQ 元創方", "booking_url": "https://www.pmq.org.hk/", "phone": "2870 2335", "whatsapp": null, "facebook": "https://www.facebook.com/PMQHK/", "instagram": "pmqhkdesign"}, "created_at": "2026-12-12"}, {"id": "eg-tai-kwun", "venue_name": "大館 Tai Kwun", "title": "中環大館：免費古蹟尋寶遊戲 + 週末親子藝術表演及工作坊", "categories": ["exhibition", "art"], "indoor_outdoor": "both", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "中西區", "address": "中環荷李活道 10 號", "transport_tip": "港鐵中環站 D1 出口沿中環半山扶手電梯直達", "lat": 22.2814, "lng": 114.1541, "opening_hours": "每日 08:00 - 23:00（展館 11:00 - 19:00）", "age_groups": ["3-6", "6+"], "age_text": "3歲或以上", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "舊中區警署古蹟群，可以免費參觀舊監獄倉同互動故事室，逢週末檢閱廣場經常舉辦免費魔術、雜耍或親子音樂表演。", "source_name": "香港文創工作坊地標", "source_url": "https://www.taikwun.hk/zh/", "contact": {"organizer": "大館 Tai Kwun", "booking_url": "https://www.taikwun.hk/zh/", "phone": "3559 2600", "whatsapp": null, "facebook": "https://www.facebook.com/taikwun.hk/", "instagram": "taikwun.hk"}, "created_at": "2026-12-12"}, {"id": "eg-d2-place-market", "venue_name": "D2 Place", "title": "荔枝角 D2 Place：週末全室內文創手作市集 + DIY 體驗坊", "categories": ["diy", "deals"], "indoor_outdoor": "indoor", "price_type": "free", "price_min": 0, "price_text": "市集免費入場（現場 DIY 另計）", "district": "深水埗區", "address": "九龍荔枝角長義街 9 號 D2 Place 一期及二期", "transport_tip": "港鐵荔枝角站 D2 出口步行 1 分鐘即達", "lat": 22.3364, "lng": 114.1481, "opening_hours": "週末市集一般為 13:00 - 20:00", "age_groups": ["3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "全港最密舉辦室內週末市集嘅商場！每星期有唔同主題，雲集本地獨立手作攤檔、親子繪畫攤位同限時商場優惠，落雨都照行。", "source_name": "香港文創工作坊地標", "source_url": "https://www.d2place.com/", "contact": {"organizer": "D2 Place", "booking_url": "https://www.d2place.com/", "phone": "3620 3098", "whatsapp": null, "facebook": "https://www.facebook.com/D2Place/", "instagram": "d2place"}, "created_at": "2026-12-12"}, {"id": "eg-central-market", "venue_name": "中環街市", "title": "中環街市：懷舊親子市集 + 週末繪畫手作工作坊", "categories": ["diy", "deals"], "indoor_outdoor": "indoor", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "中西區", "address": "中環皇后大道中 93 號", "transport_tip": "港鐵中環站 C 出口或香港站 E 出口經天橋直達", "lat": 22.2845, "lng": 114.1551, "opening_hours": "每日 10:00 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "活化三級歷史建築，全室內冷氣，中庭每週末經常舉行親子繪本共讀、兒童 DIY 工作坊同懷舊小食市集，交通極方便。", "source_name": "香港文創工作坊地標", "source_url": "https://www.centralmarket.hk/", "contact": {"organizer": "中環街市 Central Market", "booking_url": "https://www.centralmarket.hk/", "phone": "3618 8668", "whatsapp": null, "facebook": "https://www.facebook.com/CentralMarketHK/", "instagram": "centralmarkethk"}, "created_at": "2026-12-12"}, {"id": "eg-jti-culture-park", "venue_name": "饒宗頤文化館", "title": "美孚饒宗頤文化館：免費古蹟花園 + 週末手作市集及親子工作坊", "categories": ["diy", "park", "exhibition"], "indoor_outdoor": "both", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "深水埗區", "address": "九龍美孚青山道 800 號", "transport_tip": "港鐵美孚站 B 出口步行約 8 分鐘", "lat": 22.3379, "lng": 114.1404, "opening_hours": "每日 08:00 - 22:00（展館 10:00 - 18:00）", "age_groups": ["3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "鬧市中嘅紅磚瓦頂秘境！免費睇荷花池同文化展館，週末常與本地市集團體合辦親子手工藝工作坊同市集。", "source_name": "香港文創工作坊地標", "source_url": "https://www.jtia.hk/", "contact": {"organizer": "饒宗頤文化館", "booking_url": "https://www.jtia.hk/", "phone": "2100 2828", "whatsapp": null, "facebook": "https://www.facebook.com/JaoTsungIAcademy/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-tuen-mun-park", "venue_name": "屯門公園共融遊樂場", "title": "屯門公園共融遊樂場：免費大型攀爬塔 + 玩沙池 + 免費爬蟲館", "categories": ["park"], "indoor_outdoor": "outdoor", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "屯門區", "address": "屯門鄉事會路屯門公園", "transport_tip": "港鐵屯門站 B 出口步行 3 分鐘・鄰近 V city 停車場", "lat": 22.3924, "lng": 113.9736, "opening_hours": "遊樂場 07:00 - 23:00；爬蟲館 09:00 - 18:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "全港最具代表性免費共融遊樂場！劃分南北兩大主題區，設有大型攀爬塔、玩沙玩水區、彈床及全免費室內爬蟲館。", "source_name": "康文署 LCSD", "source_url": "https://www.lcsd.gov.hk/tc/parks/tmp/index.html", "contact": {"organizer": "康文署｜屯門公園", "booking_url": "https://www.lcsd.gov.hk/tc/parks/tmp/index.html", "phone": "2451 1144", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-jordan-valley-park", "venue_name": "佐敦谷公園", "title": "觀塘佐敦谷公園：兩大片免費野餐草地 + 迷宮花園 + 遙控車場", "categories": ["park"], "indoor_outdoor": "outdoor", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "觀塘區", "address": "九龍觀塘新清水灣道 71 號", "transport_tip": "港鐵彩虹站 B 出口乘小巴 54S・園內設收費停車場", "lat": 22.3304, "lng": 114.2216, "opening_hours": "每日 05:00 - 23:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "九龍東人氣最高嘅免費大草地公園！適合搭小帳幕野餐、玩吹泡泡、探索灌木迷宮花園同睇國際級遙控模型車比賽。", "source_name": "康文署 LCSD", "source_url": "https://www.lcsd.gov.hk/tc/parks/jvp/index.html", "contact": {"organizer": "康文署｜佐敦谷公園", "booking_url": "https://www.lcsd.gov.hk/tc/parks/jvp/index.html", "phone": "2342 2241", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-westk-art-park", "venue_name": "西九藝術公園", "title": "西九文化區藝術公園：維港海景大草地野餐 + 免費踩滑板車單車", "categories": ["park", "exhibition"], "indoor_outdoor": "outdoor", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "油尖旺區", "address": "西九龍博物館道西九藝術公園", "transport_tip": "港鐵九龍站 E4/E5 出口步行 10 分鐘・設藝術公園停車場", "lat": 22.301, "lng": 114.1567, "opening_hours": "每日 06:00 - 23:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "坐擁維港無敵日落海景！大片平坦草地超啱親子野餐同踩滑板車，旁邊有智能單車租借及 M+ 博物館免費公眾空間。", "source_name": "西九文化區", "source_url": "https://www.westk.hk/", "contact": {"organizer": "西九文化區管理局", "booking_url": "https://www.westk.hk/", "phone": "2200 0217", "whatsapp": null, "facebook": "https://www.facebook.com/westkowloon/", "instagram": "westk.hk"}, "created_at": "2026-12-12"}, {"id": "eg-cha-kwo-ling-promenade", "venue_name": "茶果嶺海濱公園", "title": "觀塘茶果嶺海濱公園：免費 5 大主題共融遊樂場 + 8米高樹屋滑梯", "categories": ["park"], "indoor_outdoor": "outdoor", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "觀塘區", "address": "九龍觀塘偉業街（觀塘海濱花園旁）", "transport_tip": "港鐵觀塘站 B1 出口步行約 10 分鐘", "lat": 22.3065, "lng": 114.2219, "opening_hours": "每日 07:00 - 23:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "近年最新最正嘅免費大型海濱遊樂場！以「海濱、林木、自然」為主題，設 8 米高大樹屋滑梯、巨型繩網、嬉水區同維港草地。", "source_name": "康文署 LCSD", "source_url": "https://www.lcsd.gov.hk/", "contact": {"organizer": "康文署｜茶果嶺海濱公園", "booking_url": "https://www.lcsd.gov.hk/", "phone": "2343 6123", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-hk-park-playground", "venue_name": "香港公園兒童遊樂場", "title": "金鐘香港公園：免費6層平台兒童遊樂場 + 尤德觀鳥園 + 溫室", "categories": ["park"], "indoor_outdoor": "outdoor", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "中西區", "address": "中環紅棉路 19 號香港公園", "transport_tip": "港鐵金鐘站 C1 出口經太古廣場步行 5 分鐘", "lat": 22.2772, "lng": 114.1613, "opening_hours": "公園 06:00 - 23:00；觀鳥園及溫室 09:00 - 17:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "港島區必去免費親子放電勝地！依山而建 6 層平台遊樂場有超長旋轉滑梯同沙池，順路免費入巨型觀鳥園近距離睇過百種雀鳥。", "source_name": "康文署 LCSD", "source_url": "https://www.lcsd.gov.hk/tc/parks/hkp/index.html", "contact": {"organizer": "康文署｜香港公園", "booking_url": "https://www.lcsd.gov.hk/tc/parks/hkp/index.html", "phone": "2521 5041", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-taipo-waterfront-park", "venue_name": "大埔海濱公園", "title": "大埔海濱公園：免費放風箏草地 + 昆蟲屋 + 登回歸紀念塔睇海景", "categories": ["park"], "indoor_outdoor": "outdoor", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "大埔區", "address": "大埔大發街大埔海濱公園", "transport_tip": "港鐵大埔墟站乘 K17 巴士或 72A/73 巴士・園外設公眾停車場", "lat": 22.4494, "lng": 114.1818, "opening_hours": "公園全日開放；昆蟲屋及紀念塔 08:00 - 19:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "全港面積最大免費公園！設有專區放風箏、免費室內昆蟲屋、大型草地、海濱單車徑及兒童遊樂場，行足大半日都唔悶。", "source_name": "康文署 LCSD", "source_url": "https://www.lcsd.gov.hk/tc/parks/tpwp/index.html", "contact": {"organizer": "康文署｜大埔海濱公園", "booking_url": "https://www.lcsd.gov.hk/tc/parks/tpwp/index.html", "phone": "2664 2107", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-ma-on-shan-park", "venue_name": "馬鞍山公園", "title": "馬鞍山公園：免費海景迷宮遊樂場 + 採礦歷史展區", "categories": ["park"], "indoor_outdoor": "outdoor", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "沙田區", "address": "馬鞍山鞍駿街 12 號", "transport_tip": "港鐵馬鞍山站 A 出口步行 6 分鐘", "lat": 22.4265, "lng": 114.2292, "opening_hours": "每日 06:30 - 23:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "望住吐露港同八仙嶺海景嘅免費公園！有大片野餐草坪、兒童迷宮遊樂場、攀爬架，旁邊就係馬鞍山海濱長廊單車徑。", "source_name": "康文署 LCSD", "source_url": "https://www.lcsd.gov.hk/tc/parks/mosp/index.html", "contact": {"organizer": "康文署｜馬鞍山公園", "booking_url": "https://www.lcsd.gov.hk/tc/parks/mosp/index.html", "phone": "2643 5320", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-tsuen-wan-park", "venue_name": "荃灣公園兒童遊樂場", "title": "荃灣公園：免費海洋主題共融遊樂場 + 人工湖觀景台", "categories": ["park"], "indoor_outdoor": "outdoor", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "荃灣區", "address": "荃灣永順街 59 號", "transport_tip": "港鐵荃灣西站 D 出口步行 3 分鐘・鄰近如心廣場停車場", "lat": 22.3677, "lng": 114.1139, "opening_hours": "每日 06:30 - 23:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "鄰近荃灣西站海濱嘅超大型免費遊樂場！以海洋為主題，設有帆船攀爬架、多條滑梯、鞦韆區，玩完可以直接去隔離商場食飯。", "source_name": "康文署 LCSD", "source_url": "https://www.lcsd.gov.hk/tc/parks/twp/index.html", "contact": {"organizer": "康文署｜荃灣公園", "booking_url": "https://www.lcsd.gov.hk/tc/parks/twp/index.html", "phone": "2408 3261", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-hk-heritage-museum", "venue_name": "香港文化博物館", "title": "沙田香港文化博物館：兒童探知館免費室內冷氣放電", "categories": ["exhibition", "playroom"], "indoor_outdoor": "indoor", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "沙田區", "address": "沙田文林路 1 號", "transport_tip": "港鐵車公廟站 A 出口步行 5 分鐘・館外設公眾停車場", "lat": 22.3771, "lng": 114.1856, "opening_hours": "週一、三至五 10:00 - 18:00；週末 10:00 - 19:00（週二休館）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "2-10歲", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "全室內冷氣免費放電皇牌！兒童探知館設有米埔濕地互動區、考古掘沙池、懷舊香江童玩展覽，落雨天最穩陣。", "source_name": "康文署 LCSD", "source_url": "https://www.heritagemuseum.gov.hk/", "contact": {"organizer": "康文署｜香港文化博物館", "booking_url": "https://www.heritagemuseum.gov.hk/", "phone": "2180 8188", "whatsapp": null, "facebook": "https://www.facebook.com/hkheritagemuseum/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-hk-science-museum", "venue_name": "香港科學館", "title": "尖沙咀香港科學館：三樓兒童天地 + 巨型能量穿梭機互動展", "categories": ["exhibition", "playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 20, "price_text": "成人 HK$20（4歲以下免費・週三免費）", "district": "油尖旺區", "address": "尖沙咀東部科學館道 2 號", "transport_tip": "港鐵紅磡站 D1 或尖東站 P2 出口步行 10 分鐘", "lat": 22.3011, "lng": 114.1776, "opening_hours": "週一至三、五 10:00 - 19:00；週末 10:00 - 21:00（週四休館）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "樓高四層嘅室內親子放電聖地！三樓兒童天地設小小工程師、圓球過山車同雲朵機，逾 500 件互動展品百玩不厭。", "source_name": "康文署 LCSD", "source_url": "https://hk.science.museum/", "contact": {"organizer": "康文署｜香港科學館", "booking_url": "https://hk.science.museum/", "phone": "2732 3232", "whatsapp": null, "facebook": "https://www.facebook.com/hksciencemuseum/", "instagram": "hksciencemuseum"}, "created_at": "2026-12-12"}, {"id": "eg-hk-space-museum", "venue_name": "香港太空館", "title": "尖沙咀香港太空館：宇宙展覽廳 + 天象廳巨幕立體球幕電影", "categories": ["exhibition"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 10, "price_text": "展廳 HK$10（4歲以下免費・週三免費）", "district": "油尖旺區", "address": "尖沙咀梳士巴利道 10 號", "transport_tip": "港鐵尖東站 J 出口步行 3 分鐘", "lat": 22.2941, "lng": 114.1718, "opening_hours": "週一、三至五 13:00 - 21:00；週末 10:00 - 21:00（週二休館）", "age_groups": ["3-6", "6+"], "age_text": "3歲或以上", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "小朋友愛上太空必去！館內有模擬失重太空站、月球漫步互動遊戲，仲可以一家大細入天象廳睇 360 度圓頂天象電影。", "source_name": "康文署 LCSD", "source_url": "https://hk.space.museum/", "contact": {"organizer": "康文署｜香港太空館", "booking_url": "https://hk.space.museum/", "phone": "2721 0226", "whatsapp": null, "facebook": "https://www.facebook.com/hkspacem/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-hk-railway-museum", "venue_name": "香港鐵路博物館", "title": "大埔香港鐵路博物館：免費登車參觀復古蒸汽火車頭及歷史車廂", "categories": ["exhibition", "park"], "indoor_outdoor": "both", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "大埔區", "address": "大埔大埔墟崇德街 13 號", "transport_tip": "港鐵大埔墟站 A2 出口步行約 10 分鐘", "lat": 22.4475, "lng": 114.1645, "opening_hours": "週一、三至日 10:00 - 18:00（週二休館）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "鐵路迷小朋友天堂！免費參觀 1913 年舊大埔墟火車站、親身走入 6 卡不同年代嘅歷史火車車廂同舊式蒸汽火車頭影相。", "source_name": "康文署 LCSD", "source_url": "https://www.heritagemuseum.gov.hk/tc/web/hm/museums/railway.html", "contact": {"organizer": "康文署｜香港鐵路博物館", "booking_url": "https://www.heritagemuseum.gov.hk/tc/web/hm/museums/railway.html", "phone": "2653 3455", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-hk-maritime-museum", "venue_name": "香港海事博物館", "title": "中環香港海事博物館：模擬貨櫃船駕駛室體驗做小小船長", "categories": ["exhibition", "playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 15, "price_text": "小童 HK$15 / 成人 HK$30", "district": "中西區", "address": "中環八號碼頭", "transport_tip": "港鐵香港站 A2 出口步行約 8 分鐘至中環碼頭", "lat": 22.2866, "lng": 114.1613, "opening_hours": "週一至五 09:30 - 17:30；週末及假期 10:00 - 19:00", "age_groups": ["3-6", "6+"], "age_text": "3歲或以上", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "位於中環碼頭海傍！最受小朋友歡迎係「船舶模擬駕駛室」，可以親手揸舵喺維港模擬開大船，仲有大型清代靖海全圖動畫牆。", "source_name": "香港博物館名單", "source_url": "https://www.hkmaritimemuseum.org/", "contact": {"organizer": "香港海事博物館", "booking_url": "https://www.hkmaritimemuseum.org/", "phone": "3713 2500", "whatsapp": null, "facebook": "https://www.facebook.com/HKMaritimeMuseum/", "instagram": "hkmaritimemuseum"}, "created_at": "2026-12-12"}, {"id": "eg-kai-tak-station-square", "venue_name": "啟德車站廣場", "title": "啟德車站廣場及大道公園：免費大型草地 + 10米高城堡滑梯遊樂場", "categories": ["park"], "indoor_outdoor": "outdoor", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "九龍城區", "address": "九龍啟德沐安街啟德車站廣場", "transport_tip": "港鐵啟德站 A 出口直達", "lat": 22.3302, "lng": 114.1994, "opening_hours": "每日 24 小時開放", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "啟德港鐵站一出即到嘅免費大草坪！旁邊啟德大道公園有特色飛機主題及城堡滑梯，行完仲可以去 AIRSIDE 或雙子匯歎冷氣。", "source_name": "康文署 LCSD", "source_url": "https://www.lcsd.gov.hk/", "contact": {"organizer": "康文署｜啟德車站廣場", "booking_url": "https://www.lcsd.gov.hk/", "phone": "2711 0541", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-victoria-park", "venue_name": "維多利亞公園", "title": "銅鑼灣維多利亞公園：免費大型兒童遊樂場 + 模型船池 + 草坪", "categories": ["park"], "indoor_outdoor": "outdoor", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "灣仔區", "address": "銅鑼灣興發街 1 號", "transport_tip": "港鐵銅鑼灣站 E 出口或天后站 A2 出口步行 3 分鐘", "lat": 22.2825, "lng": 114.189, "opening_hours": "每日 24 小時開放", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "港島最大免費公園！內設四個唔同主題嘅免費兒童遊樂場、中央大草坪同小朋友最鍾意睇嘅遙控模型船水池。", "source_name": "康文署 LCSD", "source_url": "https://www.lcsd.gov.hk/tc/parks/vp/index.html", "contact": {"organizer": "康文署｜維多利亞公園", "booking_url": "https://www.lcsd.gov.hk/tc/parks/vp/index.html", "phone": "2890 5824", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-olympian-city", "venue_name": "奧海城 Olympian City", "title": "大角咀奧海城：週末親子節慶活動 + 室內遊樂場及商場消費優惠", "categories": ["deals", "playroom"], "indoor_outdoor": "indoor", "price_type": "free", "price_min": 0, "price_text": "商場活動多免費（消費換領優惠）", "district": "油尖旺區", "address": "西九龍海庭道 18 號奧海城二期", "transport_tip": "港鐵奧運站 D 出口直達・設大型停車場", "lat": 22.3168, "lng": 114.162, "opening_hours": "每日 10:00 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "九龍西人氣親子商場！中庭幾乎逢大節日都會變身大型主題充氣樂園或親子市集，加上 S+ REWARDS 經常有親子工作坊及餐飲優惠。", "source_name": "香港親子商場名單", "source_url": "https://www.olympiancity.com.hk/", "contact": {"organizer": "奧海城 Olympian City", "booking_url": "https://www.olympiancity.com.hk/", "phone": "2740 4108", "whatsapp": null, "facebook": "https://www.facebook.com/OlympianCity/", "instagram": "olympiancity"}, "created_at": "2026-12-12"}, {"id": "eg-yoho-mall", "venue_name": "YOHO MALL 形點", "title": "元朗 YOHO MALL 形點：免費戶外兒童滑梯公園 + 週末商場親子優惠", "categories": ["deals", "park", "playroom"], "indoor_outdoor": "both", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "元朗區", "address": "元朗朗日路 9 號 YOHO MALL I 園林廣場", "transport_tip": "港鐵元朗站 F / K 出口直達・設大型停車場", "lat": 22.4453, "lng": 114.0357, "opening_hours": "每日 10:00 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "新界西旗艦親子商場！戶外「形點園林」設有免費大型特色滑梯及攀爬區，室內中庭定期舉辦卡通打卡展、工作坊及親子餐飲禮遇。", "source_name": "香港親子商場名單", "source_url": "https://www.yohomall.hk/", "contact": {"organizer": "YOHO MALL 形點", "booking_url": "https://www.yohomall.hk/", "phone": "2554 0023", "whatsapp": null, "facebook": "https://www.facebook.com/YOHOMALLHK/", "instagram": "yohomallhk"}, "created_at": "2026-12-12"}, {"id": "eg-east-point-city", "venue_name": "將軍澳東港城", "title": "將軍澳東港城 & PopCorn：室內親子主題展 + 商場假日消費優惠", "categories": ["deals", "playroom"], "indoor_outdoor": "indoor", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "西貢區", "address": "將軍澳重華路 8 號東港城一樓中庭", "transport_tip": "港鐵坑口站 A1 出口直達・商場設停車場", "lat": 22.3161, "lng": 114.2651, "opening_hours": "每日 10:00 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "將軍澳區親子商場熱點！中庭長期有大型季節限定親子裝置及 DIY 換領攤位，落雨天行街食飯放電一站式搞掂。", "source_name": "香港親子商場名單", "source_url": "https://www.eastpointcity.com.hk/", "contact": {"organizer": "東港城 East Point City", "booking_url": "https://www.eastpointcity.com.hk/", "phone": "2628 7399", "whatsapp": null, "facebook": "https://www.facebook.com/EastPointCity/", "instagram": "eastpointcity"}, "created_at": "2026-12-12"}, {"id": "eg-bakebe-hk", "venue_name": "Bakebe 自助烘焙", "title": "灣仔／尖沙咀 Bakebe：親子自助蛋糕烘焙體驗（附平板教學）", "categories": ["cooking", "diy"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 280, "price_text": "HK$280 起（按蛋糕款式計）", "district": "灣仔區", "address": "灣仔皇后大道東 200 號利東街 G27 號舖", "transport_tip": "港鐵灣仔站 D 出口步行 2 分鐘", "lat": 22.2755, "lng": 114.172, "opening_hours": "每日 11:00 - 21:00", "age_groups": ["3-6", "6+"], "age_text": "3歲或以上", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "人氣粉紅自助烘焙室！跟住平板電腦一步步同小朋友親手整卡通蛋糕或馬卡龍，工具材料全包兼唔使自己洗碗。", "source_name": "香港親子烘焙名單", "source_url": "https://www.bakebe.com/", "contact": {"organizer": "Bakebe 自助烘焙", "booking_url": "https://www.bakebe.com/", "phone": "2117 9622", "whatsapp": null, "facebook": "https://www.facebook.com/bakebehk/", "instagram": "bakebe_hk"}, "created_at": "2026-12-12"}, {"id": "eg-harrys-kitchen", "venue_name": "Harry's Kitchen 哈里小屋 K11 MUSEA", "title": "尖沙咀 K11 MUSEA 哈里小屋：兒童專屬烘焙教室（導師指導）", "categories": ["cooking"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 260, "price_text": "HK$260 起 / 節", "district": "油尖旺區", "address": "尖沙咀梳士巴利道 18 號 K11 MUSEA B2 層 B245A", "transport_tip": "港鐵尖東站 J 出口直達", "lat": 22.2943, "lng": 114.1744, "opening_hours": "每日 11:00 - 19:30（建議預約）", "age_groups": ["3-6", "6+"], "age_text": "3-12歲", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "專為小朋友設計嘅木系烘焙教室，有迷你圍裙同兒童安全廚具，專人帶住整杯子蛋糕、手作曲奇及節日甜品。", "source_name": "香港親子烘焙名單", "source_url": "https://www.facebook.com/harryskitchenhk/", "contact": {"organizer": "Harry's Kitchen 哈里小屋", "booking_url": "https://www.facebook.com/harryskitchenhk/", "phone": "5645 1365", "whatsapp": "85256451365", "facebook": "https://www.facebook.com/harryskitchenhk/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-jccac-shekkipmei", "venue_name": "賽馬會創意藝術中心 JCCAC", "title": "石硤尾 JCCAC 賽馬會創意藝術中心：過百獨立畫室陶藝坊 + 手作市集", "categories": ["art", "diy"], "indoor_outdoor": "indoor", "price_type": "free", "price_min": 0, "price_text": "免費參觀（各工作室體驗另計）", "district": "深水埗區", "address": "九龍石硤尾白田街 30 號", "transport_tip": "港鐵石硤尾站 C 出口步行約 5 分鐘", "lat": 22.3347, "lng": 114.1656, "opening_hours": "每日 10:00 - 22:00", "age_groups": ["3-6", "6+"], "age_text": "3歲或以上", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "九層高舊工廈活化成藝術村！進駐過百間本地獨立陶藝、繪畫、版畫及布藝工作室，假日經常舉辦手作市集及親子工作坊。", "source_name": "香港文創工作坊地標", "source_url": "https://www.jccac.org.hk/", "contact": {"organizer": "賽馬會創意藝術中心 JCCAC", "booking_url": "https://www.jccac.org.hk/", "phone": "2353 1311", "whatsapp": null, "facebook": "https://www.facebook.com/jccacpage/", "instagram": "jccachk"}, "created_at": "2026-12-12"}, {"id": "eg-cattle-depot", "venue_name": "牛棚藝術村", "title": "土瓜灣牛棚藝術村及藝術公園：紅磚古蹟打卡 + 免費草地放電", "categories": ["art", "park"], "indoor_outdoor": "both", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "九龍城區", "address": "九龍土瓜灣馬頭角道 63 號", "transport_tip": "港鐵土瓜灣站 A 出口步行約 8 分鐘", "lat": 22.3208, "lng": 114.1912, "opening_hours": "每日 10:00 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "二級歷史紅磚建築群，進駐本地藝術團體不定期辦免費展覽，旁邊牛棚藝術公園仲有大片平坦草地俾小朋友跑跳影相。", "source_name": "香港文創工作坊地標", "source_url": "https://www.lcsd.gov.hk/", "contact": {"organizer": "牛棚藝術村", "booking_url": null, "phone": null, "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-kamtin-red-brick", "venue_name": "錦田紅磚屋", "title": "元朗錦田紅磚屋跳蚤市場：週末古董尋寶 + 小店陶藝 DIY 工作坊", "categories": ["diy", "deals"], "indoor_outdoor": "both", "price_type": "free", "price_min": 0, "price_text": "免費入場（工作坊約 HK$100 起）", "district": "元朗區", "address": "元朗錦田祠堂村地段（近吉慶圍）", "transport_tip": "港鐵錦上路站 B 出口步行約 8 分鐘・附設收費泊車", "lat": 22.4446, "lng": 114.0631, "opening_hours": "逢星期六、日及公眾假期 10:00 - 20:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "元朗週末必行紅磚市集！有齊過半百特色小店，包括小蠟燭 DIY、手工陶藝、懷舊小食同錦田壁畫村打卡，一家大細行得舒服。", "source_name": "香港文創工作坊地標", "source_url": "https://www.facebook.com/RedBrickHouseKamTin/", "contact": {"organizer": "錦田紅磚屋", "booking_url": "https://www.facebook.com/RedBrickHouseKamTin/", "phone": null, "whatsapp": null, "facebook": "https://www.facebook.com/RedBrickHouseKamTin/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-taipo-arts-centre", "venue_name": "大埔藝術中心", "title": "大埔藝術中心：本地獨立畫室 + 兒童音樂戲劇及手作坊集中地", "categories": ["art", "diy"], "indoor_outdoor": "indoor", "price_type": "free", "price_min": 0, "price_text": "免費參觀（各藝團工作坊收費不同）", "district": "大埔區", "address": "大埔安邦路 12 號", "transport_tip": "港鐵太和站或大埔墟站轉 K12 巴士至大埔超級城落車步行 3 分鐘", "lat": 22.4525, "lng": 114.1704, "opening_hours": "每日 09:00 - 22:00", "age_groups": ["3-6", "6+"], "age_text": "3歲或以上", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "由舊中學活化成大埔親子藝術基地，內有過二十個本地藝團及獨立畫室，週末常有兒童繪本、陶瓷同音樂體驗班。", "source_name": "香港文創工作坊地標", "source_url": "https://www.hkadc.org.hk/", "contact": {"organizer": "大埔藝術中心", "booking_url": "https://www.hkadc.org.hk/", "phone": "2662 6300", "whatsapp": null, "facebook": "https://www.facebook.com/TaiPoArtsCentre/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-kiztopia-shatin", "venue_name": "Kiztopia 新城市廣場", "title": "沙田新城市廣場 Kiztopia：12,000呎新加坡超人氣室內遊樂場", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 158, "price_text": "HK$158 起（一大一小）", "district": "沙田區", "address": "沙田新城市廣場一期 LB 層 Play Park", "transport_tip": "港鐵沙田站 A 出口直達", "lat": 22.3819, "lng": 114.1885, "opening_hours": "每日 10:00 - 20:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "1-12歲", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "全港最人氣大型室內 Playroom 之一！15 大遊樂區包括 4 米高極速滑梯、巨型波波池、職業體驗超市廚房及幼兒感官區。", "source_name": "香港室內樂園名單", "source_url": "https://kiztopia.com.hk/", "contact": {"organizer": "Kiztopia Hong Kong", "booking_url": "https://kiztopia.com.hk/", "phone": "2891 2038", "whatsapp": null, "facebook": "https://www.facebook.com/kiztopiahk/", "instagram": "kiztopiahk"}, "created_at": "2026-12-12"}, {"id": "eg-bouncetopia-airside", "venue_name": "Bouncetopia AIRSIDE", "title": "啟德 AIRSIDE Bouncetopia：8,000呎全室內巨型一體式充氣彈床城堡", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 128, "price_text": "HK$128 起（一大一小）", "district": "九龍城區", "address": "啟德協調道 2 號 AIRSIDE 4 樓 401 & 422 號舖", "transport_tip": "港鐵啟德站 C 出口直達", "lat": 22.3317, "lng": 114.1982, "opening_hours": "每日 10:00 - 20:00", "age_groups": ["3-6", "6+"], "age_text": "2-10歲", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "全港首間 Kiztopia 姊妹充氣彈床室內場！13 座巨型充氣滑梯與障礙賽陣，冷氣環境落雨照樣狂跳放電，夠細路玩到斷電。", "source_name": "香港室內樂園名單", "source_url": "https://kiztopia.com.hk/", "contact": {"organizer": "Bouncetopia by Kiztopia", "booking_url": "https://kiztopia.com.hk/", "phone": "2891 2037", "whatsapp": null, "facebook": "https://www.facebook.com/kiztopiahk/", "instagram": "kiztopiahk"}, "created_at": "2026-12-12"}, {"id": "eg-cube-o-tsuenwan", "venue_name": "浩海立方探游館 Cube O", "title": "荃灣西浩海立方探游館：香港首個商場水母水族館 + 海洋放電遊戲區", "categories": ["exhibition", "playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 138, "price_text": "小童 HK$138 / 成人 HK$168 起", "district": "荃灣區", "address": "荃灣楊屋道 88 號 Plaza 88 8 樓", "transport_tip": "港鐵荃灣西站 D 出口步行約 6 分鐘", "lat": 22.3688, "lng": 114.1157, "opening_hours": "每日 10:30 - 18:00（最後入場 17:00）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "全室內冷氣海洋探索館！設有多個光影水母萬花筒打卡柱、互動海洋投影牆、VR 潛水體驗同小朋友放電遊樂區。", "source_name": "香港室內樂園名單", "source_url": "https://www.cubeodiscovery.com/", "contact": {"organizer": "浩海立方探游館 Cube O", "booking_url": "https://www.cubeodiscovery.com/", "phone": "3897 7388", "whatsapp": null, "facebook": "https://www.facebook.com/CubeODiscoveryPark/", "instagram": "cubeodiscoverypark"}, "created_at": "2026-12-12"}, {"id": "eg-super-sports-park", "venue_name": "Super Sports Park", "title": "奧海城 Super Sports Park：50,000呎全港最大室內運動彈床攀石樂園", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 200, "price_text": "HK$200 起（分早午晚時段）", "district": "油尖旺區", "address": "大角咀海輝道 18 號銀海坊地下 G03 & G05（近奧海城）", "transport_tip": "港鐵奧運站 A2 出口步行約 6 分鐘", "lat": 22.3177, "lng": 114.1578, "opening_hours": "每日 10:00 - 21:00", "age_groups": ["3-6", "6+"], "age_text": "4歲或以上（大人都啱玩）", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "五萬呎室內運動遊樂場！有齊滑索空中飛人、滾軸溜冰場、巨型攀石牆、忍者障礙陣、彈床區同車軚滑梯，大小朋友一齊玩到盡。", "source_name": "香港室內樂園名單", "source_url": "https://supersportspark.com/", "contact": {"organizer": "Super Sports Park", "booking_url": "https://supersportspark.com/", "phone": "3162 2888", "whatsapp": null, "facebook": "https://www.facebook.com/SuperSportsParkHK/", "instagram": "supersportspark"}, "created_at": "2026-12-12"}, {"id": "eg-epicland-db", "venue_name": "EpicLand 歷奇王國", "title": "愉景灣 EpicLand 歷奇王國：全港最高室內彩虹滑梯 + 飛索攀爬放電", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 188, "price_text": "HK$188 起", "district": "離島區", "address": "大嶼山愉景灣愉景北商場地下 G31", "transport_tip": "中環 3 號碼頭搭船往愉景灣轉區內巴士，或港鐵欣澳/東涌站轉巴士", "lat": 22.3049, "lng": 114.0176, "opening_hours": "每日 09:30 - 19:30", "age_groups": ["0-2", "3-6", "6+"], "age_text": "1-12歲", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "佔地 14,000 呎嘅大型室內放電樂園！必玩亞洲最大型室內彩虹極速滑梯、空中飛索、雷射對戰同彈床，玩完順路行愉景灣大白灣沙灘。", "source_name": "香港室內樂園名單", "source_url": "https://www.epiclandhk.com/", "contact": {"organizer": "EpicLand 歷奇王國", "booking_url": "https://www.epiclandhk.com/", "phone": "2441 0098", "whatsapp": null, "facebook": "https://www.facebook.com/epiclandhk/", "instagram": "epiclandhk"}, "created_at": "2026-12-12"}, {"id": "eg-ocean-park", "venue_name": "香港海洋公園", "title": "南區香港海洋公園：熊貓龍鳳胎館 + 水族館 + 威威天地親子機動遊戲", "categories": ["playroom", "exhibition"], "indoor_outdoor": "both", "price_type": "paid", "price_min": 249, "price_text": "小童 HK$249 / 成人 HK$498（常設港人優惠）", "district": "南區", "address": "香港仔黃竹坑道 180 號", "transport_tip": "港鐵海洋公園站 B 出口直達・設收費停車場", "lat": 22.2467, "lng": 114.1757, "opening_hours": "每日 10:00 - 19:00（視乎季節調整）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "香港經典親子地標！必睇大熊貓家族、企鵝雪狐、海洋奇觀大水族館，搭纜車上山玩威威天地兒童機動遊戲，全日節目極豐富。", "source_name": "香港主題樂園名單", "source_url": "https://www.oceanpark.com.hk/tc", "contact": {"organizer": "香港海洋公園", "booking_url": "https://www.oceanpark.com.hk/tc", "phone": "3923 2323", "whatsapp": null, "facebook": "https://www.facebook.com/hkoceanpark/", "instagram": "hkoceanpark"}, "created_at": "2026-12-12"}, {"id": "eg-hk-disneyland", "venue_name": "香港迪士尼樂園", "title": "大嶼山香港迪士尼樂園：魔雪奇緣世界 + 幻想世界親子必玩", "categories": ["playroom"], "indoor_outdoor": "both", "price_type": "paid", "price_min": 475, "price_text": "小童 HK$475 起 / 成人 HK$639 起", "district": "離島區", "address": "大嶼山香港迪士尼樂園度假區", "transport_tip": "港鐵迪士尼站出口步行 5 分鐘・設大型停車場", "lat": 22.3129, "lng": 114.0413, "opening_hours": "一般為 10:00 - 20:30（視乎日子調整）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "小朋友夢想國度！全球首個「魔雪奇緣世界」冰雪小鎮、反斗奇兵大本營、小小世界同壓軸城堡煙花匯演，一家大細必去。", "source_name": "香港主題樂園名單", "source_url": "https://www.hongkongdisneyland.com/zh-hk/", "contact": {"organizer": "香港迪士尼樂園", "booking_url": "https://www.hongkongdisneyland.com/zh-hk/", "phone": "3550 3388", "whatsapp": null, "facebook": "https://www.facebook.com/disneyland.hk/", "instagram": "hkdisneyland"}, "created_at": "2026-12-12"}, {"id": "eg-namco-asobi-park", "venue_name": "NAMCO Asobi Park PLUS PopCorn", "title": "將軍澳 PopCorn NAMCO Asobi Park PLUS：日式動力沙池 + 室內放電場", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 130, "price_text": "HK$130 起（一大一小首60分鐘）", "district": "西貢區", "address": "將軍澳唐賢街 9 號 PopCorn 2 期 1 樓", "transport_tip": "港鐵將軍澳站 C 出口直達", "lat": 22.3077, "lng": 114.2598, "opening_hours": "每日 11:00 - 21:00", "age_groups": ["0-2", "3-6"], "age_text": "6個月-8歲", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "日本人氣連鎖室內親子場！主打模擬海浪投影動力沙池、創意大積木區、扮家家酒小鎮同軟墊攀爬滑梯，環境潔淨企理。", "source_name": "香港室內樂園名單", "source_url": "https://www.namco.com.hk/", "contact": {"organizer": "NAMCO Hong Kong", "booking_url": "https://www.namco.com.hk/", "phone": "2706 7088", "whatsapp": null, "facebook": "https://www.facebook.com/namco.hk/", "instagram": "namco.hk"}, "created_at": "2026-12-12"}, {"id": "eg-happy-garden-farm", "venue_name": "開心花園農莊", "title": "元朗大棠開心花園農莊：四驅車 + 巨型充氣城堡 + 燒烤場", "categories": ["farm", "bbq"], "indoor_outdoor": "outdoor", "price_type": "paid", "price_min": 138, "price_text": "BBQ 及入場套票約 HK$138 起", "district": "元朗區", "address": "元朗大棠山道 24 號（大棠山道牌坊入）", "transport_tip": "港鐵朗屏站轉 K66 巴士・設大型收費停車場", "lat": 22.4209, "lng": 114.0198, "opening_hours": "週五至日及公眾假期 11:00 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "元朗超人氣大型親子燒烤農莊！場內有多座巨型充氣滑梯彈床、兒童越野車、滑草坡同羊咩咩餵飼，燒完嘢食夠細路放電全日。", "source_name": "香港親子農莊名單", "source_url": "https://www.yl.hk/hgf/", "contact": {"organizer": "開心花園農莊", "booking_url": "https://www.yl.hk/hgf/", "phone": "9868 5420", "whatsapp": "85298685420", "facebook": "https://www.facebook.com/HappyGardenFarm/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-448-farm", "venue_name": "農樂營 448農莊", "title": "元朗 448 農莊：退役雙層巴士打卡 + 餵孔雀羊仔 + 魚菜共生體驗", "categories": ["farm"], "indoor_outdoor": "outdoor", "price_type": "paid", "price_min": 80, "price_text": "HK$80 起（設導賞及手工套票）", "district": "元朗區", "address": "元朗欖口村欖堤東路", "transport_tip": "港鐵朗屏站或元朗站轉乘的士約 8 分鐘・場外設車位", "lat": 22.4332, "lng": 114.0158, "opening_hours": "每日 09:30 - 17:30（建議提前預約）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "元朗極具特色嘅親子生態農莊！場內擺放咗真雙層巴士改裝 Cafe、滑梯草坪、親手餵孔雀羊仔同環保魚菜共生導賞。", "source_name": "香港親子農莊名單", "source_url": "https://www.facebook.com/448farm/", "contact": {"organizer": "448 農莊", "booking_url": "https://www.facebook.com/448farm/", "phone": "6684 1448", "whatsapp": "85266841448", "facebook": "https://www.facebook.com/448farm/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-holiday-farm-sheungshui", "venue_name": "上水假日農場", "title": "上水假日農場：自然原木遊樂場 + 滑草場 + 農村石磨豆漿體驗", "categories": ["farm", "diy"], "indoor_outdoor": "outdoor", "price_type": "paid", "price_min": 120, "price_text": "HK$120 起（需預約團體或散客場次）", "district": "北區", "address": "上水大隴坑村 62C", "transport_tip": "港鐵上水站乘的士約 10 分鐘・設停車場", "lat": 22.4908, "lng": 114.1135, "opening_hours": "每日 10:00 - 17:00（需預約）", "age_groups": ["3-6", "6+"], "age_text": "3-12歲", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "北區老牌自然教育農莊！必玩人手原木大鞦韆、滑草車、高空繩網、石磨豆漿、餵山羊同傳統柴火焗麵包，極受學校同親子團歡迎。", "source_name": "香港親子農莊名單", "source_url": "https://www.holidayfarm.hk/", "contact": {"organizer": "上水假日農場", "booking_url": "https://www.holidayfarm.hk/", "phone": "2670 2345", "whatsapp": null, "facebook": "https://www.facebook.com/holidayfarmhk/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-tai-o-boats", "venue_name": "大澳漁村棚屋", "title": "大嶼山大澳漁村：坐特色小艇穿梭棚屋水鄉 + 出海尋找中華白海豚", "categories": ["fishing", "park"], "indoor_outdoor": "outdoor", "price_type": "paid", "price_min": 40, "price_text": "小艇遊棚屋約 HK$40 - $50 / 位", "district": "離島區", "address": "大嶼山大澳永安街及大澳涌行人橋碼頭", "transport_tip": "港鐵東涌站轉乘 11 號新大嶼山巴士直達大澳總站", "lat": 22.2543, "lng": 113.8626, "opening_hours": "每日 10:00 - 17:00（現場即買即上船）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "帶細路體驗東方威尼斯！只需幾十蚊坐小艇穿梭水上棚屋、出海搵中華白海豚，行完漁村仲可以食炭燒雞蛋仔同大魚蛋。", "source_name": "香港漁村體驗精選", "source_url": null, "contact": {"organizer": "大澳水鄉小艇遊", "booking_url": null, "phone": null, "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-nina-park", "venue_name": "如心園木化石公園", "title": "荃灣如心園木化石公園：全港首個免費木化石主題戶外公園 + 室內體驗館", "categories": ["park", "exhibition"], "indoor_outdoor": "both", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "荃灣區", "address": "荃灣楊屋道 8 號（如心廣場旁）", "transport_tip": "港鐵荃灣西站 C3 出口步行 3 分鐘", "lat": 22.3687, "lng": 114.1132, "opening_hours": "戶外公園 10:00 - 22:00；木化石體驗館 10:00 - 18:00（週一休館）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "免費睇逾百件過百萬年歷史巨型木化石！室內兩層高互動體驗館有大量光影投影、觸摸真化石區同環保放電遊戲，落雨都啱去。", "source_name": "香港免費好去處名單", "source_url": "https://www.ninapark.org/tc", "contact": {"organizer": "如心園 Nina Park", "booking_url": "https://www.ninapark.org/tc", "phone": "2111 5333", "whatsapp": null, "facebook": "https://www.facebook.com/NinaParkHK/", "instagram": "ninaparkhk"}, "created_at": "2026-12-12"}, {"id": "eg-wanchai-harbourchill", "venue_name": "灣仔海濱長廊 水上運動及康樂主題區", "title": "灣仔海濱長廊：懷舊退役東鐵烏蠅頭車廂打卡 + 維港踩鴨仔船", "categories": ["park", "playroom"], "indoor_outdoor": "outdoor", "price_type": "free", "price_min": 0, "price_text": "海濱及車廂免費（踩鴨仔船另計）", "district": "灣仔區", "address": "灣仔鴻興道海濱長廊（近灣仔碼頭）", "transport_tip": "港鐵會展站 A2 出口步行約 5 分鐘", "lat": 22.283, "lng": 114.1786, "opening_hours": "海濱全日開放；車廂展區 10:00 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "港島區最正海濱放電位！可以免費走入退役東鐵「烏蠅頭」火車車廂影相、喺無欄杆海濱堤階吹海風，同預約踩維港腳踏鴨仔船。", "source_name": "海濱事務委員會", "source_url": "https://www.hfc.org.hk/", "contact": {"organizer": "灣仔海濱長廊 HarbourChill", "booking_url": "https://www.hfc.org.hk/", "phone": null, "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-fireboat-alexander", "venue_name": "葛量洪號滅火輪展覽館", "title": "鰂魚涌公園葛量洪號滅火輪展覽館：免費登巨型退役消防船做小小消防員", "categories": ["exhibition", "park"], "indoor_outdoor": "both", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "東區", "address": "鰂魚涌公園海濱（近太古城）", "transport_tip": "港鐵太古站 E1 出口步行約 8 分鐘", "lat": 22.2889, "lng": 114.2179, "opening_hours": "週一、三至日 10:00 - 18:00（週二休館）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "消防車迷小朋友必去！免費登上 500 噸真退役滅火輪參觀船長駕駛室、巨型水炮同船員宿舍，旁邊仲有鰂魚涌海濱公園遊樂場。", "source_name": "康文署 LCSD", "source_url": "https://hk.history.museum/tc/web/mh/about-us/fireboat-alexander-grantham-exhibition-gallery.html", "contact": {"organizer": "康文署｜葛量洪號滅火輪展覽館", "booking_url": "https://hk.history.museum/tc/web/mh/about-us/fireboat-alexander-grantham-exhibition-gallery.html", "phone": "2367 7821", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-hk-zoo-botanical", "venue_name": "香港動植物公園", "title": "中環香港動植物公園：全免費市區動物園睇紅鶴、狐猴、婆羅洲猩猩", "categories": ["park", "farm"], "indoor_outdoor": "outdoor", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "中西區", "address": "香港中環雅賓利道", "transport_tip": "港鐵中環站 D2 出口步行約 12 分鐘，或乘 12/12M 巴士直達", "lat": 22.2783, "lng": 114.1558, "opening_hours": "哺乳類及爬行類區 08:00 - 17:00；公園至 19:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "全港最抵睇動物嘅免費公園！可以近距離睇美洲紅鶴、婆羅洲猩猩、環尾狐猴、盾臂龜同雀鳥，園內仲有兒童遊樂場同噴水池。", "source_name": "康文署 LCSD", "source_url": "https://www.hkzbg.gov.hk/tc/index.html", "contact": {"organizer": "康文署｜香港動植物公園", "booking_url": "https://www.hkzbg.gov.hk/tc/index.html", "phone": "2530 0154", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-city-gallery-central", "venue_name": "展城館 City Gallery", "title": "中環展城館：免費全室內巨型香港立體城市模型 + 互動規劃遊戲", "categories": ["exhibition"], "indoor_outdoor": "indoor", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "中西區", "address": "中環愛丁堡廣場 3 號（香港大會堂旁）", "transport_tip": "港鐵中環站 K 出口步行 6 分鐘", "lat": 22.2824, "lng": 114.1614, "opening_hours": "週一、三、四 10:00 - 18:00；週五至日 10:00 - 19:00（週二休館）", "age_groups": ["3-6", "6+"], "age_text": "3歲或以上", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "冷氣勁足嘅免費室內寶藏展館！樓高五層有巨型香港城市燈光模型、互動建築拼圖屏幕同天際線影院，落雨天零消費放電一流。", "source_name": "規劃署展城館", "source_url": "https://www.citygallery.gov.hk/tc/", "contact": {"organizer": "展城館 City Gallery", "booking_url": "https://www.citygallery.gov.hk/tc/", "phone": "3102 1242", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-zero-carbon-park", "venue_name": "建造業零碳天地", "title": "九龍灣零碳天地：免費都市草地花園 + 室內環保互動體驗館", "categories": ["park", "exhibition"], "indoor_outdoor": "both", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "觀塘區", "address": "九龍灣常悅道 8 號", "transport_tip": "港鐵九龍灣站 A 出口經德福廣場步行約 8 分鐘", "lat": 22.322, "lng": 114.2102, "opening_hours": "戶外花園 07:00 - 20:00；室內展館 09:00 - 19:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "九龍灣商廈群中嘅免費綠洲！戶外有開揚草地同原生林區，室內有免費環保科學互動遊戲，假日經常聯同本地團體辦親子工作坊。", "source_name": "建造業零碳天地", "source_url": "https://zcp.cic.hk/chi/home", "contact": {"organizer": "建造業零碳天地", "booking_url": "https://zcp.cic.hk/chi/home", "phone": "2100 9800", "whatsapp": null, "facebook": "https://www.facebook.com/CICZeroCarbonPark/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-velodrome-park-tko", "venue_name": "香港單車館公園", "title": "將軍澳香港單車館公園：超大免費草坪野餐 + 攀石牆 + 兒童單車遊樂場", "categories": ["park"], "indoor_outdoor": "outdoor", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "西貢區", "address": "將軍澳寶康路 105-107 號", "transport_tip": "港鐵坑口站 B2 出口或將軍澳站 A1 出口步行約 6 分鐘", "lat": 22.313, "lng": 114.262, "opening_hours": "公園全日開放；室內單車館兒童遊戲室 07:00 - 23:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "將軍澳區頭號親子免費公園！有大片野餐草坪、人工湖、極限運動場、兒童共融遊樂場，旁邊單車館內仲有免費冷氣兒童遊戲室。", "source_name": "康文署 LCSD", "source_url": "https://www.lcsd.gov.hk/tc/parks/hkvp/index.html", "contact": {"organizer": "康文署｜香港單車館公園", "booking_url": "https://www.lcsd.gov.hk/tc/parks/hkvp/index.html", "phone": "2878 8622", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-yuenlong-park", "venue_name": "元朗公園 百鳥塔", "title": "元朗公園百鳥塔：免費登 7 層紅色寶塔賞景 + 百鳥觀鳥園 + 瀑布花園", "categories": ["park"], "indoor_outdoor": "outdoor", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "元朗區", "address": "元朗公園北路 1 號", "transport_tip": "輕鐵水邊圍站步行 4 分鐘・園外設公眾咪錶車位", "lat": 22.4414, "lng": 114.0188, "opening_hours": "公園全日開放；百鳥塔 08:00 - 18:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "元朗區經典免費親子公園！底層係開放式百鳥園可以免費近距離睇過百隻熱帶雀鳥，行上 7 層高紅色百鳥塔仲可以俯瞰成個元朗。", "source_name": "康文署 LCSD", "source_url": "https://www.lcsd.gov.hk/tc/parks/ylp/index.html", "contact": {"organizer": "康文署｜元朗公園", "booking_url": "https://www.lcsd.gov.hk/tc/parks/ylp/index.html", "phone": "2473 6511", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-golden-beach", "venue_name": "屯門黃金泳灘", "title": "屯門黃金泳灘 + 黃金海岸商場：免費水清沙幼堆沙 + 週末海濱手作市集", "categories": ["park", "deals"], "indoor_outdoor": "outdoor", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "屯門區", "address": "屯門青山公路青山灣段 1 號", "transport_tip": "港鐵屯門站轉乘 K51/K53 巴士直達・黃金海岸商場設大型停車場", "lat": 22.3712, "lng": 113.9922, "opening_hours": "泳灘全日開放（救生員服務視乎泳季）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "全港最受親子歡迎人工泳灘之一！沙質幼細兼配套極齊（沖身室、海邊親子餐廳），隔離黃金海岸商場每週末常有特色市集同兒童工作坊。", "source_name": "香港海濱放電名單", "source_url": "https://www.goldcoastpiazza.com.hk/", "contact": {"organizer": "黃金海岸商場及泳灘", "booking_url": "https://www.goldcoastpiazza.com.hk/", "phone": "2452 6566", "whatsapp": null, "facebook": "https://www.facebook.com/GoldCoastPiazza/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-harbour-city-kidX", "venue_name": "海港城 海運大廈 KidX", "title": "尖沙咀海港城海運大廈地下 KidX：全港最大兒童玩具專層 + 免費維港打卡展", "categories": ["deals", "playroom"], "indoor_outdoor": "indoor", "price_type": "free", "price_min": 0, "price_text": "免費入場（商場定期推親子消費優惠）", "district": "油尖旺區", "address": "尖沙咀廣東道 3-27 號海港城海運大廈地下", "transport_tip": "港鐵尖沙咀站 A1 出口步行 6 分鐘，或中環搭天星小輪即達", "lat": 22.2952, "lng": 114.1678, "opening_hours": "每日 10:00 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "帶細路去尖沙咀必行！海運大廈地下雲集全港最大玩具反斗城及數十間親子童裝店，露天廣場全年不斷更換免費巨型卡通打卡裝置。", "source_name": "香港親子商場名單", "source_url": "https://www.harbourcity.com.hk/tc/", "contact": {"organizer": "海港城 Harbour City", "booking_url": "https://www.harbourcity.com.hk/tc/", "phone": "2118 8666", "whatsapp": null, "facebook": "https://www.facebook.com/HarbourCity/", "instagram": "harbourcity"}, "created_at": "2026-12-12"}, {"id": "eg-the-wai-taiwai", "venue_name": "圍方 The Wai", "title": "大圍圍方 The Wai：室內大型單車停車場 + 週末親子音樂工作坊及商場優惠", "categories": ["deals", "playroom"], "indoor_outdoor": "indoor", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "沙田區", "address": "沙田大圍車公廟路 18 號", "transport_tip": "港鐵大圍站 B 出口直達・設大型停車場及單車泊位", "lat": 22.3728, "lng": 114.1786, "opening_hours": "每日 10:00 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "大圍站上蓋超方便親子新商場！設 5 萬呎戶外綠化空間、室內兒童遊樂設施同多間親子餐廳，落完單車徑過嚟歎冷氣食飯最夾。", "source_name": "香港親子商場名單", "source_url": "https://www.thewaimall.com/tc/", "contact": {"organizer": "圍方 The Wai", "booking_url": "https://www.thewaimall.com/tc/", "phone": "2567 9766", "whatsapp": null, "facebook": "https://www.facebook.com/TheWaiHK/", "instagram": "thewaihk"}, "created_at": "2026-12-12"}, {"id": "eg-cityplaza-taikoo", "venue_name": "太古城中心", "title": "太古城中心：太古城冰上皇宮溜冰場 + 節日大型免費卡通展覽優惠", "categories": ["deals", "playroom"], "indoor_outdoor": "indoor", "price_type": "free", "price_min": 0, "price_text": "展覽免費（溜冰場門票約 HK$85 起）", "district": "東區", "address": "香港太古城道 18 號", "transport_tip": "港鐵太古站 D2 出口直達・設大型停車場", "lat": 22.2862, "lng": 114.2175, "opening_hours": "每日 10:00 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "港島東旗艦親子商場！有真雪溜冰場可以租可愛企鵝助滑器俾小朋友初體驗溜冰，二樓中橋經常有免費卡通打卡展同商場換領著數。", "source_name": "香港親子商場名單", "source_url": "https://www.cityplaza.com/zh-hk", "contact": {"organizer": "太古城中心 Cityplaza", "booking_url": "https://www.cityplaza.com/zh-hk", "phone": "2568 8665", "whatsapp": null, "facebook": "https://www.facebook.com/cityplazahk/", "instagram": "cityplazahk"}, "created_at": "2026-12-12"}, {"id": "eg-rest-origami-kaitak", "venue_name": "紙飛機親子餐廳 Origami Kids Cafe", "title": "啟德郵輪碼頭紙飛機親子餐廳：無敵海景 + 戶外草地踩車 + 室內木系遊樂場", "categories": ["restaurant", "playroom"], "indoor_outdoor": "both", "price_type": "paid", "price_min": 138, "price_text": "小童入場連餐飲低消約 HK$138 起", "district": "九龍城區", "address": "九龍灣承豐道 33 號啟德郵輪碼頭 B 區北面平台 N305 號舖", "transport_tip": "港鐵九龍灣站轉乘 86 號專線小巴直達郵輪碼頭・設大型停車場", "lat": 22.3071, "lng": 114.2128, "opening_hours": "每日 10:30 - 20:30（建議提前網上預約時段）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "0-8歲", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "全港最人氣海景木系親子餐廳！室內設夢幻木製廚房、沙池同滑梯，出面就係萬呎郵輪碼頭空中花園草地，供應少油少味精中式及兒童餐。", "source_name": "香港親子餐廳名單", "source_url": "https://www.origamikidscafe.com/", "contact": {"organizer": "Origami Kids Cafe 紙飛機親子餐廳", "booking_url": "https://www.origamikidscafe.com/", "phone": "6063 7470", "whatsapp": "85260637470", "facebook": "https://www.facebook.com/origamikidscafe/", "instagram": "origamikidscafe"}, "created_at": "2026-12-12"}, {"id": "eg-rest-mrtree-lck", "venue_name": "大樹先生的家 Mr. Tree 荔枝角", "title": "荔枝角 D2 Place 大樹先生的家：人氣巨型波波池 + 樹屋滑梯親子餐廳", "categories": ["restaurant", "playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 120, "price_text": "大人低消 HK$120 / 小童清潔費 HK$59 起", "district": "深水埗區", "address": "荔枝角長順街 15 號 D2 Place 二期 1 樓", "transport_tip": "港鐵荔枝角站 D2 出口步行 2 分鐘", "lat": 22.3366, "lng": 114.1476, "opening_hours": "每日 12:00 - 21:00（分三段場次，建議預約）", "age_groups": ["0-2", "3-6"], "age_text": "0-6歲", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "台灣過江龍經典親子餐廳！設有定時消毒大波波池、0-24 個月專屬幼兒爬行區、扮家家酒廚房及水池，大人可以安心歎西餐睇實小朋友玩。", "source_name": "香港親子餐廳名單", "source_url": "https://www.facebook.com/Mr.Tree38HK/", "contact": {"organizer": "大樹先生的家 Mr. Tree", "booking_url": "https://www.facebook.com/Mr.Tree38HK/", "phone": "3184 0033", "whatsapp": null, "facebook": "https://www.facebook.com/Mr.Tree38HK/", "instagram": "mrtree38hk"}, "created_at": "2026-12-12"}, {"id": "eg-rest-jello-mellow", "venue_name": "Jello & Mellow 鰂魚涌", "title": "鰂魚涌 Jello & Mellow：5,700呎北歐風親子餐廳 + 互動廚房滑梯波波池", "categories": ["restaurant", "playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 150, "price_text": "人均低消約 HK$150 起（按場次收費）", "district": "東區", "address": "鰂魚涌英皇道 1001 號 1001 King's Road 9 樓", "transport_tip": "港鐵太古站 B 出口或鰂魚涌站 A 出口步行約 5 分鐘", "lat": 22.2856, "lng": 114.2131, "opening_hours": "每日 10:00 - 20:30（建議提前預約）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "0-8歲", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "港島東超靚打卡北歐系親子餐廳！空間極闊落，設有粉彩色波波池、感官互動牆、主題滑梯及專屬兒童烘焙角，食物質素高兼啱辦生日會。", "source_name": "香港親子餐廳名單", "source_url": "https://www.jelloandmellow.com/", "contact": {"organizer": "Jello & Mellow", "booking_url": "https://www.jelloandmellow.com/", "phone": "5111 4895", "whatsapp": "85251114895", "facebook": "https://www.facebook.com/jelloandmellowhk/", "instagram": "jelloandmellowhk"}, "created_at": "2026-12-12"}, {"id": "eg-rest-meokbang-kwuntong", "venue_name": "炑八韓烤親子餐廳 觀塘", "title": "觀塘炑八韓烤親子餐廳：邊食韓國燒肉邊玩波波池、小廚房及玩具車", "categories": ["restaurant", "playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 160, "price_text": "成人低消約 HK$160 起（設兒童套餐）", "district": "觀塘區", "address": "九龍觀塘鴻圖道 90 號 2 樓", "transport_tip": "港鐵觀塘站 B2 出口步行約 6 分鐘", "lat": 22.3095, "lng": 114.2252, "opening_hours": "每日 11:30 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "爸媽想歎韓燒又怕細路坐唔定首選！餐廳內設大型兒童遊樂區，有波波池、滑梯、迷你廚房、化妝枱同韓服打卡，大人終於可以慢慢燒肉。", "source_name": "香港親子餐廳名單", "source_url": "https://www.facebook.com/meokbangkidzone/", "contact": {"organizer": "炑八韓烤親子餐廳", "booking_url": "https://www.facebook.com/meokbangkidzone/", "phone": "2326 2220", "whatsapp": null, "facebook": "https://www.facebook.com/meokbangkidzone/", "instagram": "meokbangkidzone"}, "created_at": "2026-12-12"}, {"id": "eg-rest-meokbang-dpark", "venue_name": "炑八韓烤親子餐廳 愉景新城", "title": "荃灣 D·PARK 愉景新城炑八韓烤親子餐廳：商場直達韓燒 + 兒童放電角", "categories": ["restaurant", "playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 160, "price_text": "人均約 HK$160 起（設可愛兒童餐）", "district": "荃灣區", "address": "荃灣青山公路荃灣段 398 號愉景新城 1 樓 1009A 號舖", "transport_tip": "港鐵荃灣站 A3 出口步行 5 分鐘・商場設停車場", "lat": 22.3765, "lng": 114.1119, "opening_hours": "每日 11:30 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "位於愉景新城親子商場內，食完韓燒即場有兒童波波池同玩具區俾細路放電，仲有超可愛卡通造型兒童飯團套餐，一站式解決食同玩。", "source_name": "香港親子餐廳名單", "source_url": "https://www.facebook.com/meokbangkidzone/", "contact": {"organizer": "炑八韓烤親子餐廳", "booking_url": "https://www.facebook.com/meokbangkidzone/", "phone": "2362 9380", "whatsapp": null, "facebook": "https://www.facebook.com/meokbangkidzone/", "instagram": "meokbangkidzone"}, "created_at": "2026-12-12"}, {"id": "eg-rest-one-small-step", "venue_name": "One Small Step 灣仔合和商場", "title": "灣仔合和商場 One Small Step：全港首間專為 0-4 歲嬰幼兒設計北歐親子餐廳", "categories": ["restaurant", "playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 150, "price_text": "按時段及餐飲套票約 HK$150 起", "district": "灣仔區", "address": "灣仔皇后大道東 183 號合和商場 6 樓 612 號舖", "transport_tip": "港鐵灣仔站 D 出口步行約 5 分鐘", "lat": 22.2747, "lng": 114.1717, "opening_hours": "每日 10:00 - 20:00（建議預約）", "age_groups": ["0-2", "3-6"], "age_text": "0-4歲嬰幼兒首選", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "專為學行同幼兒設計嘅夢幻北歐親子 Cafe！全場軟墊安全防護、無大細路橫衝直撞，提供健康 BB 輔食餐單，新手爸媽湊 B 聚會最安心。", "source_name": "香港親子餐廳名單", "source_url": "https://www.instagram.com/onesmallstep.hk/", "contact": {"organizer": "One Small Step", "booking_url": null, "phone": "6931 1731", "whatsapp": "85269311731", "facebook": null, "instagram": "onesmallstep.hk"}, "created_at": "2026-12-12"}, {"id": "eg-rest-qtime-cafe", "venue_name": "Q Time Café 鰂魚涌", "title": "鰂魚涌 Q Time Café 親子餐廳：滑梯波波池 + 繪本館 + 兒童 DIY Pizza", "categories": ["restaurant", "cooking"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 140, "price_text": "每人一份套餐為低消（約 HK$140 起）", "district": "東區", "address": "鰂魚涌英皇道 1001 號 12 樓 01 室", "transport_tip": "港鐵太古站 B 出口或鰂魚涌站 A 出口步行約 5 分鐘", "lat": 22.2856, "lng": 114.2132, "opening_hours": "每日 10:30 - 20:30（建議提前訂座）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "0-8歲", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "港島東高性價比親子餐廳！內設兒童遊樂區、小型圖書館，除咗大人西餐同嬰兒 BB 餐，仲可以點「Kids DIY Pizza」俾小朋友自己落手整薄餅。", "source_name": "香港親子餐廳名單", "source_url": null, "contact": {"organizer": "Q Time Café 親子餐廳", "booking_url": null, "phone": "2383 3322", "whatsapp": "85290926580", "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-rest-cafe-med-megabox", "venue_name": "熊小館 Cafe MED MegaBox", "title": "九龍灣 MegaBox 熊小館 Cafe MED：超可愛熊仔兒童餐 + 免費兒童繪本角", "categories": ["restaurant"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 98, "price_text": "兒童套餐約 HK$88 起 / 成人主菜約 HK$138 起", "district": "觀塘區", "address": "九龍灣宏照道 38 號企業廣場五期 MegaBox 11 樓", "transport_tip": "港鐵九龍灣站乘免費穿梭巴士直達 MegaBox・設大型停車場", "lat": 22.3198, "lng": 114.2088, "opening_hours": "每日 11:30 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "九龍灣極受家長歡迎嘅熊仔主題西餐廳！座位寬敞極啱推 BB 車，免費借閱兒童繪本，必叫熊仔造型漢堡同甜品，食完仲可以行 MegaBox 玩具反斗城。", "source_name": "香港親子餐廳名單", "source_url": null, "contact": {"organizer": "熊小館 Cafe MED", "booking_url": null, "phone": "3421 2213", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-rest-senye-chaiwan", "venue_name": "森野荟 柴灣", "title": "柴灣森野荟：8,000呎日式古風山景親子餐廳 + 室內攀岩 + 手工區波波池", "categories": ["restaurant", "playroom", "diy"], "indoor_outdoor": "both", "price_type": "paid", "price_min": 150, "price_text": "入場連餐飲約 HK$150 起（建議網上預約）", "district": "東區", "address": "柴灣利眾街富城工業大廈 B 座 1 樓 B1", "transport_tip": "港鐵柴灣站 C 出口步行約 5 分鐘", "lat": 22.2654, "lng": 114.2367, "opening_hours": "每日 10:30 - 20:30（建議提前預約）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "1-10歲", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "佔地 8,000 呎兼背靠柴灣公園山景庭院！日式木系裝潢配有兒童圖書館、手工創作區、室內攀岩牆同波波池，打卡同放電兩不誤。", "source_name": "香港親子餐廳名單", "source_url": null, "contact": {"organizer": "森野荟", "booking_url": null, "phone": "5956 8969", "whatsapp": "85259568969", "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-rest-mro-csw", "venue_name": "Mr.O Restaurant 長沙灣廣場", "title": "長沙灣廣場 Mr.O 親子西餐廳：專設兒童餐 + 親子 DIY Pizza 蛋糕體驗", "categories": ["restaurant", "cooking"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 110, "price_text": "人均約 HK$110 起（DIY 套票另計）", "district": "深水埗區", "address": "長沙灣長沙灣道 833 號長沙灣廣場 3 樓 301 號舖", "transport_tip": "港鐵荔枝角站 A 出口直達長沙灣廣場", "lat": 22.3372, "lng": 114.1486, "opening_hours": "每日 11:30 - 21:30", "age_groups": ["3-6", "6+"], "age_text": "3歲或以上", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "地鐵站上蓋極就腳親子西餐廳！小朋友除咗食豐富兒童餐，仲可以喺座位落手整 DIY 薄餅、蛋糕或節日薑餅屋，有得食又有得玩。", "source_name": "香港親子餐廳名單", "source_url": null, "contact": {"organizer": "Mr.O Restaurant", "booking_url": null, "phone": "9861 8812", "whatsapp": "85298618812", "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-rest-shentang-tm", "venue_name": "神燈會館 屯門市廣場", "title": "屯門市廣場神燈會館：特大兒童 Play Corner（滑梯波波池 + 模擬超市）", "categories": ["restaurant", "playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 120, "price_text": "餐廳正常消費（設兒童遊樂區）", "district": "屯門區", "address": "屯門屯順街 1 號屯門市廣場 1 期 3 樓 3230 號舖", "transport_tip": "港鐵屯門站 B 出口步行 5 分鐘・商場設大型停車場", "lat": 22.3929, "lng": 113.9765, "opening_hours": "每日 11:30 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "屯門區家長必收寶藏餐廳！場內特別劃出寬敞兒童 Play Corner，有齊模擬超市廚房、滑梯同波波池，一家大細食中菜點心完全唔使趕頭趕命。", "source_name": "香港親子餐廳名單", "source_url": null, "contact": {"organizer": "神燈會館 屯門市廣場店", "booking_url": null, "phone": null, "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-rest-salted-pig", "venue_name": "The Salted Pig MegaBox", "title": "九龍灣 MegaBox The Salted Pig 豬門店：週末親子友善西餐 + 兒童餐優惠", "categories": ["restaurant", "deals"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 140, "price_text": "兒童餐 HK$78（週末滿額常享免費兒童餐優惠）", "district": "觀塘區", "address": "九龍灣宏照道 38 號企業廣場五期 MegaBox 11 樓 12 號舖", "transport_tip": "港鐵九龍灣站免費穿梭巴士直達・設大型停車場", "lat": 22.3199, "lng": 114.2089, "opening_hours": "每日 11:30 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "超受家庭客歡迎嘅高質西餐廳！卡座闊落舒服，兒童餐包主菜、薯條、蔬菜、果汁同雪糕，逢週末堂食滿額仲經常免費送兒童餐一份。", "source_name": "香港親子餐廳名單", "source_url": "https://www.thesaltedpig.com.hk/", "contact": {"organizer": "The Salted Pig", "booking_url": "https://www.thesaltedpig.com.hk/", "phone": "2770 2702", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-rest-subtle-island", "venue_name": "Subtle Island 旺角", "title": "旺角 Subtle Island 沙灘主題親子餐廳：全室內人造幼白沙灘玩沙食飯", "categories": ["restaurant"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 130, "price_text": "人均約 HK$130 起", "district": "油尖旺區", "address": "旺角西洋菜南街 51 號友誠商業中心 4 樓", "transport_tip": "港鐵旺角站 E2 出口步行 2 分鐘", "lat": 22.3175, "lng": 114.1704, "opening_hours": "每日 12:00 - 22:00", "age_groups": ["3-6", "6+"], "age_text": "3歲或以上", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "旺角鬧市中嘅室內沙灘泳池主題 Cafe！唔使怕曬唔使怕落雨，小朋友喺冷氣環境赤腳踩人造白沙堆城堡，打卡感爆燈。", "source_name": "香港親子餐廳名單", "source_url": null, "contact": {"organizer": "Subtle Island", "booking_url": null, "phone": "5348 1417", "whatsapp": "85253481417", "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-rest-feast-east", "venue_name": "FEAST 香港東隅酒店", "title": "太古香港東隅酒店 FEAST：高質親子半自助餐 + 寬敞家庭聚餐空間", "categories": ["restaurant"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 250, "price_text": "半自助餐約 HK$250 起（設小童價）", "district": "東區", "address": "鰂魚涌太古城道 29 號香港東隅 1 樓", "transport_tip": "港鐵太古站 D1 出口步行 2 分鐘即達", "lat": 22.2856, "lng": 114.2165, "opening_hours": "每日 12:00 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "港島東口碑極高嘅家庭友善酒店半自助餐！環境開揚樓底高，既有小朋友至愛甜品雪糕吧，大人又可以歎高質主菜，慶祝生日節日一流。", "source_name": "香港親子餐廳名單", "source_url": "https://www.easthotels.com/tc/hongkong/restaurants-and-bars/feast/", "contact": {"organizer": "香港東隅 FEAST", "booking_url": "https://www.easthotels.com/tc/hongkong/restaurants-and-bars/feast/", "phone": "3968 3777", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-ph-big-things", "venue_name": "The Big Things Playground 南豐紗廠", "title": "荃灣南豐紗廠 The Big Things：18大芬蘭自然木系主題室內 Playhouse", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 160, "price_text": "HK$160 起（一大一小）", "district": "荃灣區", "address": "荃灣白田壩街 45 號南豐紗廠 2 樓 205-207 號舖", "transport_tip": "港鐵荃灣站 A3 出口步行 10 分鐘，或荃灣西站轉免費穿梭巴士", "lat": 22.3752, "lng": 114.1095, "opening_hours": "每日 10:00 - 18:30", "age_groups": ["0-2", "3-6", "6+"], "age_text": "1-8歲", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "由芬蘭頂尖團隊設計嘅大自然主題室內 Playhouse！18 個遊戲區全用天然松木建造，包括巨型火山滑梯、賽車場同互動投影遊戲，乾淨有品味。", "source_name": "香港 Playhouse 名單", "source_url": "https://www.thebigthings.com/", "contact": {"organizer": "The Big Things Playground", "booking_url": "https://www.thebigthings.com/", "phone": "6292 1808", "whatsapp": "85262921808", "facebook": "https://www.facebook.com/thebigthingshk/", "instagram": "thebigthingshk"}, "created_at": "2026-12-12"}, {"id": "eg-ph-sooper-yoo", "venue_name": "Sooper Yoo 西寶城", "title": "堅尼地城西寶城 Sooper Yoo：10,000呎高科技感官互動大型 Playhouse", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 250, "price_text": "HK$250 起（一大一小 2 小時）", "district": "中西區", "address": "香港堅尼地城卑路乍街 8 號西寶城 1 樓", "transport_tip": "港鐵香港大學站 C2 出口直達西寶城", "lat": 22.2862, "lng": 114.1352, "opening_hours": "每日 10:00 - 19:30（最後入場 17:30）", "age_groups": ["3-6", "6+"], "age_text": "4-12歲", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "港島西旗艦級萬呎 Playhouse！主打體能攀爬迷宮、一級方程式單車賽、互動投影跑道同益智光影牆，適合精力爆棚大小朋友徹底放電。", "source_name": "香港 Playhouse 名單", "source_url": "https://www.sooperyoo.com/", "contact": {"organizer": "Sooper Yoo", "booking_url": "https://www.sooperyoo.com/", "phone": null, "whatsapp": null, "facebook": "https://www.facebook.com/sooperyoohk/", "instagram": "sooperyoo"}, "created_at": "2026-12-12"}, {"id": "eg-ph-100fun-lamtin", "venue_name": "100FUN 樂滿紛 啟田商場", "title": "藍田啟田商場 100FUN 樂滿紛：萬呎港式主題室內 Playhouse 任玩波波池", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 140, "price_text": "HK$140 起（一大一小）", "district": "觀塘區", "address": "藍田啟田道 50 號啟田商場 3 樓 328-329 號舖", "transport_tip": "港鐵藍田站 A 出口步行約 5 分鐘", "lat": 22.3084, "lng": 114.2345, "opening_hours": "每日 11:00 - 20:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "1-10歲", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "九龍東超人氣萬呎室內 Playhouse！場內設巨型波波池滑梯、模擬職業小鎮、積木沙池同 AR 互動屏幕，價錢親民兼唔使過海。", "source_name": "香港 Playhouse 名單", "source_url": null, "contact": {"organizer": "100FUN 樂滿紛", "booking_url": null, "phone": null, "whatsapp": null, "facebook": "https://www.facebook.com/100FUNHK/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-ph-ryze-hk", "venue_name": "Ryze Hong Kong 彈床樂園", "title": "鰂魚涌 Ryze Hong Kong：18,000呎全港最大室內極限彈床海綿池樂園", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 130, "price_text": "小童 HK$130 起 / 成人 HK$180 起（1小時）", "district": "東區", "address": "鰂魚涌渣華道 321 號柯達大廈 1 期 3 樓", "transport_tip": "港鐵鰂魚涌站 C 出口步行 3 分鐘", "lat": 22.2908, "lng": 114.2102, "opening_hours": "每日 10:00 - 20:00", "age_groups": ["3-6", "6+"], "age_text": "3歲或以上（設幼兒專區）", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "全港最爽嘅室內大彈床 Playhouse！超過 40 張連體彈床、忍者障礙賽、海綿池、空中飛索同攀石牆，保證小朋友跳 1 個鐘即刻斷電。", "source_name": "香港 Playhouse 名單", "source_url": "https://www.ryzehongkong.com/", "contact": {"organizer": "Ryze Hong Kong", "booking_url": "https://www.ryzehongkong.com/", "phone": "2337 8191", "whatsapp": null, "facebook": "https://www.facebook.com/ryzehongkong/", "instagram": "ryzehongkong"}, "created_at": "2026-12-12"}, {"id": "eg-ph-powerplay-d2", "venue_name": "PowerPlay Arena D2 Place", "title": "荔枝角 D2 Place PowerPlay Arena：室內飄移車 + 巨型夾公仔 + 嘉年華遊樂場", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 80, "price_text": "飄移車及遊戲套票 HK$80 起", "district": "深水埗區", "address": "荔枝角長順街 15 號 D2 Place 二期 2 樓及 3 樓", "transport_tip": "港鐵荔枝角站 D2 出口步行 2 分鐘", "lat": 22.3366, "lng": 114.1476, "opening_hours": "每日 11:30 - 21:30", "age_groups": ["3-6", "6+"], "age_text": "4歲或以上", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "室內電動飄移賽車場！仲有過百部夾公仔機、擲彩虹攤位同派對房，大小朋友同爸爸媽媽一齊落場鬥車超刺激。", "source_name": "香港 Playhouse 名單", "source_url": "https://www.pp-arena.com/", "contact": {"organizer": "PowerPlay Arena", "booking_url": "https://www.pp-arena.com/", "phone": "3165 1628", "whatsapp": null, "facebook": "https://www.facebook.com/PowerPlayArenaHK/", "instagram": "powerplayarena"}, "created_at": "2026-12-12"}, {"id": "eg-ph-triangle-plus", "venue_name": "Triangle Plus 歷險樂園 荃灣", "title": "荃灣 Plaza 88 Triangle Plus：30,000呎全港最大室內歷奇攀爬 Playhouse", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 218, "price_text": "HK$218 起 / 節", "district": "荃灣區", "address": "荃灣楊屋道 88 號 Plaza 88 7 樓全層及 8 樓", "transport_tip": "港鐵荃灣西站 D 出口步行約 6 分鐘", "lat": 22.3688, "lng": 114.1157, "opening_hours": "每日 11:00 - 20:00", "age_groups": ["3-6", "6+"], "age_text": "4歲或以上", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "全港最大室內歷險攀岩 Playhouse！設 6 大挑戰區包括抱石牆、魔鬼滑梯、洞穴探險及繩網陣，有專業教練駐場確保安全。", "source_name": "香港 Playhouse 名單", "source_url": "https://www.triangleplus.com.hk/", "contact": {"organizer": "Triangle Plus", "booking_url": "https://www.triangleplus.com.hk/", "phone": "2682 3288", "whatsapp": null, "facebook": "https://www.facebook.com/triangleplushk/", "instagram": "triangleplushk"}, "created_at": "2026-12-12"}, {"id": "eg-ph-childlike-dpark", "venue_name": "Childlike 童心樂園 愉景新城", "title": "荃灣 D·PARK Childlike 童心樂園：8,000呎 MR 互動投影 + 鴨仔船室內 Playhouse", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 180, "price_text": "HK$180 起（一大一小 2 小時）", "district": "荃灣區", "address": "荃灣青山公路荃灣段 398 號愉景新城 L1 層 1029-1030 號舖", "transport_tip": "港鐵荃灣站 A3 出口步行 5 分鐘", "lat": 22.3765, "lng": 114.1118, "opening_hours": "每日 11:00 - 20:30", "age_groups": ["0-2", "3-6", "6+"], "age_text": "1-10歲", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "荃灣人氣極高嘅室內大型 Playhouse！設 18 個主題區，竟然有室內划鴨仔船、全港少見 MR 互動體驗區、波波池滑梯同幼兒砂池。", "source_name": "香港 Playhouse 名單", "source_url": null, "contact": {"organizer": "Childlike 童心樂園", "booking_url": null, "phone": "5409 8555", "whatsapp": "85254098555", "facebook": "https://www.facebook.com/childlikehk/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-ph-real-expert-cwb", "venue_name": "百田遊園 銅鑼灣皇室堡", "title": "銅鑼灣皇室堡百田遊園：人氣室內 Playhouse 連電動旋轉木馬、波波池滑梯", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 210, "price_text": "一大一小約 HK$210 起（夜場優惠 HK$140 起）", "district": "灣仔區", "address": "銅鑼灣告士打道 311 號皇室堡 13 樓 1301-1305 號舖", "transport_tip": "港鐵銅鑼灣站 E 出口步行 2 分鐘", "lat": 22.2804, "lng": 114.1866, "opening_hours": "每日 10:00 - 21:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "0-10歲", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "香港連鎖人氣 Playhouse！銅鑼灣分店交通極方便，有齊電動設施、波波池滑梯、模擬廚房、育嬰室及輕食區，夜場價錢更抵玩。", "source_name": "香港 Playhouse 名單", "source_url": null, "contact": {"organizer": "百田遊園", "booking_url": null, "phone": "6600 7013", "whatsapp": "85266007013", "facebook": "https://www.facebook.com/realexpertplayhouse/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-ph-real-expert-tm", "venue_name": "百田遊園 屯門愛定商場", "title": "屯門愛定商場百田遊園：新界西大型室內 Playhouse + 電動設施沙池", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 210, "price_text": "一大一小約 HK$210 起（優惠場 HK$140 起）", "district": "屯門區", "address": "屯門鄉事會路 2A 號愛定商場 A 區 3 樓 A301A, 302-304 號舖", "transport_tip": "輕鐵安定站步行 2 分鐘，或港鐵屯門站轉輕鐵", "lat": 22.3886, "lng": 113.9772, "opening_hours": "每日 10:00 - 21:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "0-10歲", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "屯門街坊至愛大型室內 Playhouse！佔地寬敞，有波波池、長滑梯、電動車同角色扮演區，落雨天帶小朋友去玩足半日超輕鬆。", "source_name": "香港 Playhouse 名單", "source_url": null, "contact": {"organizer": "百田遊園 屯門店", "booking_url": null, "phone": "6600 7013", "whatsapp": "85266007013", "facebook": "https://www.facebook.com/realexpertplayhouse/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-ph-nobinobi-yt", "venue_name": "nobi nobi 夢幻樂園 油塘大本型", "title": "油塘大本型 nobi nobi 夢幻樂園：日式親子室內 Playhouse + 波波池彈床", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 130, "price_text": "HK$130 起（一大一小）", "district": "觀塘區", "address": "九龍油塘高超道 38 號大本型 3 樓 301 & 305 號舖", "transport_tip": "港鐵油塘站 A 出口直達大本型商場", "lat": 22.2956, "lng": 114.2381, "opening_hours": "每日 11:00 - 20:30", "age_groups": ["0-2", "3-6", "6+"], "age_text": "1-10歲", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "港鐵站直達嘅日式夢幻室內遊樂場！色彩繽紛，主打大波波池、滑梯、迷你超市及夾公仔機，適合 1–10 歲小朋友放電。", "source_name": "香港 Playhouse 名單", "source_url": null, "contact": {"organizer": "nobi nobi 夢幻樂園", "booking_url": null, "phone": null, "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-ph-monopoly-peak", "venue_name": "香港大富翁夢想世界 山頂廣場", "title": "山頂廣場大富翁夢想世界：全球首間大富翁主題館 + 4D 影院互動遊戲", "categories": ["playroom", "exhibition"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 176, "price_text": "小童 HK$176 起 / 成人 HK$208 起", "district": "中西區", "address": "香港山頂道 118 號山頂廣場 3 樓 301 號舖", "transport_tip": "中環搭山頂纜車或 15 號巴士直達山頂廣場", "lat": 22.2709, "lng": 114.1501, "opening_hours": "每日 10:00 - 20:00", "age_groups": ["3-6", "6+"], "age_text": "3歲或以上", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "搭山頂纜車必配行程！將經典大富翁棋盤 1:1 立體化，設有銀行金庫抓錢機、4D 動感影院、水務局互動遊戲同地契印製體驗。", "source_name": "香港主題樂園名單", "source_url": "https://www.monopolydreams.com/hk/tc/", "contact": {"organizer": "香港大富翁夢想世界", "booking_url": "https://www.monopolydreams.com/hk/tc/", "phone": "5632 9329", "whatsapp": null, "facebook": "https://www.facebook.com/MonopolyDreamsHK/", "instagram": "monopolydreamshk"}, "created_at": "2026-12-12"}, {"id": "eg-jg-taikoo", "is_jumpin_gym": true, "facilities": ["彈跳迷宮", "生日派對", "主題彩虹"], "venue_name": "美國冒險樂園 太古城中心", "title": "美國冒險樂園（太古城中心分店）：彈跳迷宮 · 生日派對 · 主題彩虹", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 50, "price_text": "代幣制（彈跳迷宮/機動遊戲另計）", "district": "東區", "address": "太古城中心第二期 103B 舖", "transport_tip": "港鐵太古站 D2 出口直達", "lat": 22.2862, "lng": 114.2175, "opening_hours": "週一至五 10:30 - 22:00；週末及假期 10:00 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "美國冒險樂園太古城中心分店，全室內冷氣落雨保底放電皇牌！主打 彈跳迷宮 · 生日派對 · 主題彩虹，適合一家大細隨時入場玩擲彩虹、夾公仔同親子機動遊戲。", "source_name": "美國冒險樂園官網", "source_url": "https://www.jumpingym.com/branches", "contact": {"organizer": "美國冒險樂園｜太古城中心分店", "booking_url": "https://www.jumpingym.com/branches", "phone": "2560 0003", "whatsapp": null, "facebook": "https://www.facebook.com/jumpingymusa/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-jg-northpoint", "is_jumpin_gym": true, "facilities": ["擲彩虹", "夾公仔機"], "venue_name": "美國冒險樂園 北角匯二期", "title": "美國冒險樂園（北角匯二期分店）：擲彩虹 · 夾公仔機", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 50, "price_text": "代幣制（會員換代幣即玩）", "district": "東區", "address": "北角匯二期 1 樓 114-115 號舖", "transport_tip": "港鐵北角站 A1 出口步行 2 分鐘", "lat": 22.2925, "lng": 114.2005, "opening_hours": "週一至五 11:00 - 22:00；週末及假期 10:30 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "美國冒險樂園北角匯二期分店，全室內冷氣落雨保底放電皇牌！主打 擲彩虹 · 夾公仔機，適合一家大細隨時入場玩擲彩虹、夾公仔同親子機動遊戲。", "source_name": "美國冒險樂園官網", "source_url": "https://www.jumpingym.com/branches", "contact": {"organizer": "美國冒險樂園｜北角匯二期分店", "booking_url": "https://www.jumpingym.com/branches", "phone": "2730 9618", "whatsapp": null, "facebook": "https://www.facebook.com/jumpingymusa/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-jg-siusaiwan", "is_jumpin_gym": true, "facilities": ["擲彩虹", "親子機動"], "venue_name": "美國冒險樂園 小西灣藍灣廣場", "title": "美國冒險樂園（小西灣藍灣廣場分店）：擲彩虹 · 親子機動", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 50, "price_text": "代幣制（會員換代幣即玩）", "district": "東區", "address": "小西灣藍灣廣場 1 樓 101B 號舖", "transport_tip": "小西灣藍灣半島巴士總站上蓋", "lat": 22.2662, "lng": 114.2504, "opening_hours": "週一至五 11:00 - 22:00；週末及假期 10:00 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "美國冒險樂園小西灣藍灣廣場分店，全室內冷氣落雨保底放電皇牌！主打 擲彩虹 · 親子機動，適合一家大細隨時入場玩擲彩虹、夾公仔同親子機動遊戲。", "source_name": "美國冒險樂園官網", "source_url": "https://www.jumpingym.com/branches", "contact": {"organizer": "美國冒險樂園｜小西灣藍灣廣場分店", "booking_url": "https://www.jumpingym.com/branches", "phone": "2264 1433", "whatsapp": null, "facebook": "https://www.facebook.com/jumpingymusa/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-jg-leepalace", "is_jumpin_gym": true, "facilities": ["擲彩虹", "夾公仔機"], "venue_name": "美國冒險樂園 銅鑼灣利舞臺", "title": "美國冒險樂園（銅鑼灣利舞臺分店）：擲彩虹 · 夾公仔機", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 50, "price_text": "代幣制（會員換代幣即玩）", "district": "灣仔區", "address": "銅鑼灣波斯富街 99 號利舞臺 4 樓", "transport_tip": "港鐵銅鑼灣站 A 出口步行 3 分鐘", "lat": 22.2782, "lng": 114.1833, "opening_hours": "週一至五 11:00 - 22:00；週末及假期 10:30 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "美國冒險樂園銅鑼灣利舞臺分店，全室內冷氣落雨保底放電皇牌！主打 擲彩虹 · 夾公仔機，適合一家大細隨時入場玩擲彩虹、夾公仔同親子機動遊戲。", "source_name": "美國冒險樂園官網", "source_url": "https://www.jumpingym.com/branches", "contact": {"organizer": "美國冒險樂園｜銅鑼灣利舞臺分店", "booking_url": "https://www.jumpingym.com/branches", "phone": "2642 6166", "whatsapp": null, "facebook": "https://www.facebook.com/jumpingymusa/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-jg-islandbeverley", "is_jumpin_gym": true, "facilities": ["夾公仔機", "大型電玩"], "venue_name": "美國冒險樂園 銅鑼灣金百利", "title": "美國冒險樂園（銅鑼灣金百利分店）：夾公仔機 · 大型電玩", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 50, "price_text": "代幣制（會員換代幣即玩）", "district": "灣仔區", "address": "銅鑼灣記利佐治街 1 號金百利地庫 1-2 樓", "transport_tip": "港鐵銅鑼灣站 E 出口即達", "lat": 22.2804, "lng": 114.1852, "opening_hours": "週一至五 12:00 - 23:00；週末 11:30 - 23:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "美國冒險樂園銅鑼灣金百利分店，全室內冷氣落雨保底放電皇牌！主打 夾公仔機 · 大型電玩，適合一家大細隨時入場玩擲彩虹、夾公仔同親子機動遊戲。", "source_name": "美國冒險樂園官網", "source_url": "https://www.jumpingym.com/branches", "contact": {"organizer": "美國冒險樂園｜銅鑼灣金百利分店", "booking_url": "https://www.jumpingym.com/branches", "phone": "3568 1956", "whatsapp": null, "facebook": "https://www.facebook.com/jumpingymusa/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-jg-southside", "is_jumpin_gym": true, "facilities": ["新開分店", "親子放電"], "venue_name": "美國冒險樂園 黃竹坑 THE SOUTHSIDE", "title": "美國冒險樂園（黃竹坑 THE SOUTHSIDE 分店）：新開分店 · 親子放電", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 50, "price_text": "代幣制（會員換代幣即玩）", "district": "南區", "address": "黃竹坑香葉道 11 號 THE SOUTHSIDE 地下 G14-15 號舖", "transport_tip": "港鐵黃竹坑站 B 出口直達", "lat": 22.2484, "lng": 114.1682, "opening_hours": "每日 10:30 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "美國冒險樂園黃竹坑 THE SOUTHSIDE 分店，全室內冷氣落雨保底放電皇牌！主打 新開分店 · 親子放電，適合一家大細隨時入場玩擲彩虹、夾公仔同親子機動遊戲。", "source_name": "美國冒險樂園官網", "source_url": "https://www.jumpingym.com/branches", "contact": {"organizer": "美國冒險樂園｜黃竹坑 THE SOUTHSIDE 分店", "booking_url": "https://www.jumpingym.com/branches", "phone": "2332 1468", "whatsapp": null, "facebook": "https://www.facebook.com/jumpingymusa/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-jg-whampoa", "is_jumpin_gym": true, "facilities": ["彈跳迷宮", "海盜船", "碰碰車", "瘋狂跑車手", "生日派對"], "venue_name": "美國冒險樂園 黃埔花園", "title": "美國冒險樂園（黃埔花園旗艦店）：彈跳迷宮 · 海盜船 · 碰碰車 · 瘋狂跑車手 · 生日派對", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 50, "price_text": "代幣制（彈跳迷宮/機動遊戲另計）", "district": "九龍城區", "address": "紅磡黃埔花園十一期聚寶坊地庫", "transport_tip": "港鐵黃埔站 C1 出口直達", "lat": 22.3046, "lng": 114.1904, "opening_hours": "週一至五 11:00 - 22:00；週末及假期 10:00 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "美國冒險樂園黃埔花園旗艦店，全室內冷氣落雨保底放電皇牌！主打 彈跳迷宮 · 海盜船 · 碰碰車 · 瘋狂跑車手 · 生日派對，適合一家大細隨時入場玩擲彩虹、夾公仔同親子機動遊戲。", "source_name": "美國冒險樂園官網", "source_url": "https://www.jumpingym.com/branches", "contact": {"organizer": "美國冒險樂園｜黃埔花園旗艦店", "booking_url": "https://www.jumpingym.com/branches", "phone": "2362 3855", "whatsapp": null, "facebook": "https://www.facebook.com/jumpingymusa/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-jg-lokfu", "is_jumpin_gym": true, "facilities": ["彈跳迷宮", "生日派對"], "venue_name": "美國冒險樂園 樂富廣場", "title": "美國冒險樂園（樂富廣場分店）：彈跳迷宮 · 生日派對", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 50, "price_text": "代幣制（彈跳迷宮/機動遊戲另計）", "district": "黃大仙區", "address": "橫頭磡聯合道 198 號樂富廣場 3 樓 3203-3208 號舖", "transport_tip": "港鐵樂富站 A 出口直達", "lat": 22.3378, "lng": 114.1872, "opening_hours": "每日 10:00 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "美國冒險樂園樂富廣場分店，全室內冷氣落雨保底放電皇牌！主打 彈跳迷宮 · 生日派對，適合一家大細隨時入場玩擲彩虹、夾公仔同親子機動遊戲。", "source_name": "美國冒險樂園官網", "source_url": "https://www.jumpingym.com/branches", "contact": {"organizer": "美國冒險樂園｜樂富廣場分店", "booking_url": "https://www.jumpingym.com/branches", "phone": "2955 5400", "whatsapp": null, "facebook": "https://www.facebook.com/jumpingymusa/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-jg-airside", "is_jumpin_gym": true, "facilities": ["彈跳迷宮", "生日派對"], "venue_name": "美國冒險樂園 啟德 AIRSIDE", "title": "美國冒險樂園（啟德 AIRSIDE 分店）：彈跳迷宮 · 生日派對", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 50, "price_text": "代幣制（彈跳迷宮/機動遊戲另計）", "district": "九龍城區", "address": "九龍啟德協調道 2 號 AIRSIDE 4 樓 412-415 號舖", "transport_tip": "港鐵啟德站 C 出口直達", "lat": 22.3316, "lng": 114.1981, "opening_hours": "週一至五 11:00 - 22:00；週末及假期 10:00 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "美國冒險樂園啟德 AIRSIDE 分店，全室內冷氣落雨保底放電皇牌！主打 彈跳迷宮 · 生日派對，適合一家大細隨時入場玩擲彩虹、夾公仔同親子機動遊戲。", "source_name": "美國冒險樂園官網", "source_url": "https://www.jumpingym.com/branches", "contact": {"organizer": "美國冒險樂園｜啟德 AIRSIDE 分店", "booking_url": "https://www.jumpingym.com/branches", "phone": "2713 3305", "whatsapp": null, "facebook": "https://www.facebook.com/jumpingymusa/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-jg-kaitak-sport", "is_jumpin_gym": true, "facilities": ["新開分店", "親子遊樂"], "venue_name": "美國冒險樂園 啟德體育園零售館", "title": "美國冒險樂園（啟德體育園零售館分店）：新開分店 · 親子遊樂", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 50, "price_text": "代幣制（會員換代幣即玩）", "district": "九龍城區", "address": "啟德體育園啟德零售館 2 2 樓 M2-202-203 號舖", "transport_tip": "港鐵宋皇臺站或啟德站步行約 8 分鐘", "lat": 22.3237, "lng": 114.1972, "opening_hours": "每日 11:00 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "美國冒險樂園啟德體育園零售館分店，全室內冷氣落雨保底放電皇牌！主打 新開分店 · 親子遊樂，適合一家大細隨時入場玩擲彩虹、夾公仔同親子機動遊戲。", "source_name": "美國冒險樂園官網", "source_url": "https://www.jumpingym.com/branches", "contact": {"organizer": "美國冒險樂園｜啟德體育園零售館分店", "booking_url": "https://www.jumpingym.com/branches", "phone": "3565 6560", "whatsapp": null, "facebook": "https://www.facebook.com/jumpingymusa/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-jg-oceanterminal", "is_jumpin_gym": true, "facilities": ["親子必行", "KidX 鄰近"], "venue_name": "美國冒險樂園 尖沙咀海運大廈", "title": "美國冒險樂園（尖沙咀海運大廈分店）：親子必行 · KidX 鄰近", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 50, "price_text": "代幣制（會員換代幣即玩）", "district": "油尖旺區", "address": "尖沙咀海運大廈地下 OT G11 號舖", "transport_tip": "港鐵尖沙咀站 A1 出口步行 6 分鐘", "lat": 22.2952, "lng": 114.1678, "opening_hours": "每日 10:00 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "美國冒險樂園尖沙咀海運大廈分店，全室內冷氣落雨保底放電皇牌！主打 親子必行 · KidX 鄰近，適合一家大細隨時入場玩擲彩虹、夾公仔同親子機動遊戲。", "source_name": "美國冒險樂園官網", "source_url": "https://www.jumpingym.com/branches", "contact": {"organizer": "美國冒險樂園｜尖沙咀海運大廈分店", "booking_url": "https://www.jumpingym.com/branches", "phone": "2377 9551", "whatsapp": null, "facebook": "https://www.facebook.com/jumpingymusa/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-jg-k11musea", "is_jumpin_gym": true, "facilities": ["商場放電", "夾公仔機"], "venue_name": "美國冒險樂園 尖沙咀 K11 MUSEA", "title": "美國冒險樂園（尖沙咀 K11 MUSEA 分店）：商場放電 · 夾公仔機", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 50, "price_text": "代幣制（會員換代幣即玩）", "district": "油尖旺區", "address": "尖沙咀梳士巴利道 18 號 K11 MUSEA B233 號舖", "transport_tip": "港鐵尖東站 J 出口直達", "lat": 22.2943, "lng": 114.1744, "opening_hours": "週一至五 11:00 - 22:00；週末及假期 10:30 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "美國冒險樂園尖沙咀 K11 MUSEA 分店，全室內冷氣落雨保底放電皇牌！主打 商場放電 · 夾公仔機，適合一家大細隨時入場玩擲彩虹、夾公仔同親子機動遊戲。", "source_name": "美國冒險樂園官網", "source_url": "https://www.jumpingym.com/branches", "contact": {"organizer": "美國冒險樂園｜尖沙咀 K11 MUSEA 分店", "booking_url": "https://www.jumpingym.com/branches", "phone": "3568 5718", "whatsapp": null, "facebook": "https://www.facebook.com/jumpingymusa/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-jg-k11artmall", "is_jumpin_gym": true, "facilities": ["擲彩虹", "夾公仔機"], "venue_name": "美國冒險樂園 尖沙咀 K11 Art Mall", "title": "美國冒險樂園（尖沙咀 K11 Art Mall 分店）：擲彩虹 · 夾公仔機", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 50, "price_text": "代幣制（會員換代幣即玩）", "district": "油尖旺區", "address": "尖沙咀河內道 18 號 K11 Art Mall 1 樓 107 號舖", "transport_tip": "港鐵尖沙咀站 D3 出口直達", "lat": 22.2975, "lng": 114.1737, "opening_hours": "週一至五 11:00 - 22:00；週末及假期 10:30 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "美國冒險樂園尖沙咀 K11 Art Mall 分店，全室內冷氣落雨保底放電皇牌！主打 擲彩虹 · 夾公仔機，適合一家大細隨時入場玩擲彩虹、夾公仔同親子機動遊戲。", "source_name": "美國冒險樂園官網", "source_url": "https://www.jumpingym.com/branches", "contact": {"organizer": "美國冒險樂園｜尖沙咀 K11 Art Mall 分店", "booking_url": "https://www.jumpingym.com/branches", "phone": "3549 8729", "whatsapp": null, "facebook": "https://www.facebook.com/jumpingymusa/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-jg-moko", "is_jumpin_gym": true, "facilities": ["親子放電", "擲彩虹"], "venue_name": "美國冒險樂園 旺角 MOKO 新世紀廣場", "title": "美國冒險樂園（旺角 MOKO 新世紀廣場分店）：親子放電 · 擲彩虹", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 50, "price_text": "代幣制（會員換代幣即玩）", "district": "油尖旺區", "address": "旺角太子道西 193 號 MOKO 新世紀廣場 4 樓 445 號舖", "transport_tip": "港鐵旺角東站 D 出口直達", "lat": 22.3227, "lng": 114.1725, "opening_hours": "週一至五 11:00 - 22:00；週末及假期 10:30 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "美國冒險樂園旺角 MOKO 新世紀廣場分店，全室內冷氣落雨保底放電皇牌！主打 親子放電 · 擲彩虹，適合一家大細隨時入場玩擲彩虹、夾公仔同親子機動遊戲。", "source_name": "美國冒險樂園官網", "source_url": "https://www.jumpingym.com/branches", "contact": {"organizer": "美國冒險樂園｜旺角 MOKO 新世紀廣場分店", "booking_url": "https://www.jumpingym.com/branches", "phone": "2337 4622", "whatsapp": null, "facebook": "https://www.facebook.com/jumpingymusa/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-jg-pioneer", "is_jumpin_gym": true, "facilities": ["擲彩虹", "推銀機"], "venue_name": "美國冒險樂園 旺角始創中心", "title": "美國冒險樂園（旺角始創中心分店）：擲彩虹 · 推銀機", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 50, "price_text": "代幣制（會員換代幣即玩）", "district": "油尖旺區", "address": "旺角彌敦道 750 號始創中心地庫 B01A 號舖", "transport_tip": "港鐵太子站 B2 出口步行 2 分鐘", "lat": 22.3223, "lng": 114.1689, "opening_hours": "週一至五 11:00 - 22:00；週末及假期 10:30 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "美國冒險樂園旺角始創中心分店，全室內冷氣落雨保底放電皇牌！主打 擲彩虹 · 推銀機，適合一家大細隨時入場玩擲彩虹、夾公仔同親子機動遊戲。", "source_name": "美國冒險樂園官網", "source_url": "https://www.jumpingym.com/branches", "contact": {"organizer": "美國冒險樂園｜旺角始創中心分店", "booking_url": "https://www.jumpingym.com/branches", "phone": "2365 7633", "whatsapp": null, "facebook": "https://www.facebook.com/jumpingymusa/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-jg-top-mk", "is_jumpin_gym": true, "facilities": ["夾公仔機", "擲彩虹"], "venue_name": "美國冒險樂園 旺角 T.O.P", "title": "美國冒險樂園（旺角 T.O.P 分店）：夾公仔機 · 擲彩虹", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 50, "price_text": "代幣制（會員換代幣即玩）", "district": "油尖旺區", "address": "旺角彌敦道 700 號 T.O.P MTR 層 M06A, M12-13 號舖", "transport_tip": "港鐵旺角站 B4 出口直達", "lat": 22.3204, "lng": 114.1695, "opening_hours": "週一至五 11:00 - 22:00；週末及假期 10:30 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "美國冒險樂園旺角 T.O.P 分店，全室內冷氣落雨保底放電皇牌！主打 夾公仔機 · 擲彩虹，適合一家大細隨時入場玩擲彩虹、夾公仔同親子機動遊戲。", "source_name": "美國冒險樂園官網", "source_url": "https://www.jumpingym.com/branches", "contact": {"organizer": "美國冒險樂園｜旺角 T.O.P 分店", "booking_url": "https://www.jumpingym.com/branches", "phone": "3956 9875", "whatsapp": null, "facebook": "https://www.facebook.com/jumpingymusa/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-jg-olympian", "is_jumpin_gym": true, "facilities": ["親子商場", "擲彩虹"], "venue_name": "美國冒險樂園 大角咀奧海城二期", "title": "美國冒險樂園（大角咀奧海城二期分店）：親子商場 · 擲彩虹", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 50, "price_text": "代幣制（會員換代幣即玩）", "district": "油尖旺區", "address": "西九龍海庭道 18 號奧海城二期 1 樓 146 F-H 號舖", "transport_tip": "港鐵奧運站 D 出口直達", "lat": 22.3168, "lng": 114.162, "opening_hours": "週一至五 11:00 - 22:00；週末及假期 10:30 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "美國冒險樂園大角咀奧海城二期分店，全室內冷氣落雨保底放電皇牌！主打 親子商場 · 擲彩虹，適合一家大細隨時入場玩擲彩虹、夾公仔同親子機動遊戲。", "source_name": "美國冒險樂園官網", "source_url": "https://www.jumpingym.com/branches", "contact": {"organizer": "美國冒險樂園｜大角咀奧海城二期分店", "booking_url": "https://www.jumpingym.com/branches", "phone": "3520 3387", "whatsapp": null, "facebook": "https://www.facebook.com/jumpingymusa/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-jg-dragoncentre", "is_jumpin_gym": true, "facilities": ["主題彩虹", "禮品機"], "venue_name": "美國冒險樂園 深水埗西九龍中心", "title": "美國冒險樂園（深水埗西九龍中心分店）：主題彩虹 · 禮品機", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 50, "price_text": "代幣制（會員換代幣即玩）", "district": "深水埗區", "address": "深水埗欽州街 37K 號西九龍中心 6 樓 601B 號舖", "transport_tip": "港鐵深水埗站 C1 出口步行 3 分鐘", "lat": 22.3311, "lng": 114.1597, "opening_hours": "週一至五 11:00 - 22:00；週末及假期 10:00 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "美國冒險樂園深水埗西九龍中心分店，全室內冷氣落雨保底放電皇牌！主打 主題彩虹 · 禮品機，適合一家大細隨時入場玩擲彩虹、夾公仔同親子機動遊戲。", "source_name": "美國冒險樂園官網", "source_url": "https://www.jumpingym.com/branches", "contact": {"organizer": "美國冒險樂園｜深水埗西九龍中心分店", "booking_url": "https://www.jumpingym.com/branches", "phone": "2361 6108", "whatsapp": null, "facebook": "https://www.facebook.com/jumpingymusa/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-jg-vwalk", "is_jumpin_gym": true, "facilities": ["地鐵直達", "親子遊樂"], "venue_name": "美國冒險樂園 南昌 V Walk", "title": "美國冒險樂園（南昌 V Walk 分店）：地鐵直達 · 親子遊樂", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 50, "price_text": "代幣制（會員換代幣即玩）", "district": "深水埗區", "address": "深水埗深旺道 28 號 V Walk 2 樓 139a 號舖", "transport_tip": "港鐵南昌站 A2 出口直達", "lat": 22.3271, "lng": 114.1536, "opening_hours": "週一至五 10:30 - 22:00；週末及假期 10:00 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "美國冒險樂園南昌 V Walk 分店，全室內冷氣落雨保底放電皇牌！主打 地鐵直達 · 親子遊樂，適合一家大細隨時入場玩擲彩虹、夾公仔同親子機動遊戲。", "source_name": "美國冒險樂園官網", "source_url": "https://www.jumpingym.com/branches", "contact": {"organizer": "美國冒險樂園｜南昌 V Walk 分店", "booking_url": "https://www.jumpingym.com/branches", "phone": "3956 9635", "whatsapp": null, "facebook": "https://www.facebook.com/jumpingymusa/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-jg-liberteria", "is_jumpin_gym": true, "facilities": ["街坊放電", "擲彩虹"], "venue_name": "美國冒險樂園 荔枝角宇晴滙", "title": "美國冒險樂園（荔枝角宇晴滙分店）：街坊放電 · 擲彩虹", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 50, "price_text": "代幣制（會員換代幣即玩）", "district": "深水埗區", "address": "荔枝角深盛路 9 號宇晴滙商場 2 樓 91-93 號舖", "transport_tip": "港鐵荔枝角站 D3 出口步行 5 分鐘", "lat": 22.334, "lng": 114.1489, "opening_hours": "週一至五 11:00 - 22:00；週末 10:30 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "美國冒險樂園荔枝角宇晴滙分店，全室內冷氣落雨保底放電皇牌！主打 街坊放電 · 擲彩虹，適合一家大細隨時入場玩擲彩虹、夾公仔同親子機動遊戲。", "source_name": "美國冒險樂園官網", "source_url": "https://www.jumpingym.com/branches", "contact": {"organizer": "美國冒險樂園｜荔枝角宇晴滙分店", "booking_url": "https://www.jumpingym.com/branches", "phone": "2267 8973", "whatsapp": null, "facebook": "https://www.facebook.com/jumpingymusa/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-jg-festivalwalk", "is_jumpin_gym": true, "facilities": ["商場放電", "夾公仔機"], "venue_name": "美國冒險樂園 九龍塘又一城", "title": "美國冒險樂園（九龍塘又一城分店）：商場放電 · 夾公仔機", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 50, "price_text": "代幣制（會員換代幣即玩）", "district": "深水埗區", "address": "九龍塘達之路 80 號又一城 L2 層 11 & 13 號舖", "transport_tip": "港鐵九龍塘站 C2 出口直達", "lat": 22.3372, "lng": 114.1745, "opening_hours": "每日 11:00 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "美國冒險樂園九龍塘又一城分店，全室內冷氣落雨保底放電皇牌！主打 商場放電 · 夾公仔機，適合一家大細隨時入場玩擲彩虹、夾公仔同親子機動遊戲。", "source_name": "美國冒險樂園官網", "source_url": "https://www.jumpingym.com/branches", "contact": {"organizer": "美國冒險樂園｜九龍塘又一城分店", "booking_url": "https://www.jumpingym.com/branches", "phone": "2610 4173", "whatsapp": null, "facebook": "https://www.facebook.com/jumpingymusa/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-jg-plazahollywood", "is_jumpin_gym": true, "facilities": ["主題彩虹", "禮品機"], "venue_name": "美國冒險樂園 鑽石山荷里活廣場", "title": "美國冒險樂園（鑽石山荷里活廣場分店）：主題彩虹 · 禮品機", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 50, "price_text": "代幣制（會員換代幣即玩）", "district": "黃大仙區", "address": "鑽石山龍蟠街 3 號荷里活廣場 3 樓 316-317 號舖", "transport_tip": "港鐵鑽石山站 C2 出口直達", "lat": 22.3407, "lng": 114.2022, "opening_hours": "週一至五 10:30 - 22:00；週末及假期 10:00 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "美國冒險樂園鑽石山荷里活廣場分店，全室內冷氣落雨保底放電皇牌！主打 主題彩虹 · 禮品機，適合一家大細隨時入場玩擲彩虹、夾公仔同親子機動遊戲。", "source_name": "美國冒險樂園官網", "source_url": "https://www.jumpingym.com/branches", "contact": {"organizer": "美國冒險樂園｜鑽石山荷里活廣場分店", "booking_url": "https://www.jumpingym.com/branches", "phone": "2955 5200", "whatsapp": null, "facebook": "https://www.facebook.com/jumpingymusa/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-jg-tws", "is_jumpin_gym": true, "facilities": ["街坊放電", "擲彩虹"], "venue_name": "美國冒險樂園 慈雲山中心", "title": "美國冒險樂園（慈雲山中心分店）：街坊放電 · 擲彩虹", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 50, "price_text": "代幣制（會員換代幣即玩）", "district": "黃大仙區", "address": "九龍慈雲山毓華街 23 號慈雲山中心 6 樓 608-610 號舖", "transport_tip": "慈雲山中心小巴/巴士總站", "lat": 22.3482, "lng": 114.2007, "opening_hours": "週一至五 11:00 - 22:00；週末及假期 10:30 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "美國冒險樂園慈雲山中心分店，全室內冷氣落雨保底放電皇牌！主打 街坊放電 · 擲彩虹，適合一家大細隨時入場玩擲彩虹、夾公仔同親子機動遊戲。", "source_name": "美國冒險樂園官網", "source_url": "https://www.jumpingym.com/branches", "contact": {"organizer": "美國冒險樂園｜慈雲山中心分店", "booking_url": "https://www.jumpingym.com/branches", "phone": "2267 7396", "whatsapp": null, "facebook": "https://www.facebook.com/jumpingymusa/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-jg-amoy", "is_jumpin_gym": true, "facilities": ["親子放電", "擲彩虹"], "venue_name": "美國冒險樂園 九龍灣淘大商場", "title": "美國冒險樂園（九龍灣淘大商場分店）：親子放電 · 擲彩虹", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 50, "price_text": "代幣制（會員換代幣即玩）", "district": "觀塘區", "address": "九龍灣牛頭角道 77 號淘大商場三期 1 樓 F205-208 號舖", "transport_tip": "港鐵九龍灣站 B 出口步行 5 分鐘", "lat": 22.3243, "lng": 114.2162, "opening_hours": "週一至五 10:30 - 22:00；週末及假期 10:00 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "美國冒險樂園九龍灣淘大商場分店，全室內冷氣落雨保底放電皇牌！主打 親子放電 · 擲彩虹，適合一家大細隨時入場玩擲彩虹、夾公仔同親子機動遊戲。", "source_name": "美國冒險樂園官網", "source_url": "https://www.jumpingym.com/branches", "contact": {"organizer": "美國冒險樂園｜九龍灣淘大商場分店", "booking_url": "https://www.jumpingym.com/branches", "phone": "2677 3823", "whatsapp": null, "facebook": "https://www.facebook.com/jumpingymusa/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-jg-ym2", "is_jumpin_gym": true, "facilities": ["地鐵附近", "擲彩虹"], "venue_name": "美國冒險樂園 觀塘裕民坊 YM²", "title": "美國冒險樂園（觀塘裕民坊 YM² 分店）：地鐵附近 · 擲彩虹", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 50, "price_text": "代幣制（會員換代幣即玩）", "district": "觀塘區", "address": "觀塘協和街 33 號裕民坊 2 樓 203 號舖", "transport_tip": "港鐵觀塘站 A1 出口步行 3 分鐘", "lat": 22.3137, "lng": 114.2254, "opening_hours": "每日 10:30 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "美國冒險樂園觀塘裕民坊 YM² 分店，全室內冷氣落雨保底放電皇牌！主打 地鐵附近 · 擲彩虹，適合一家大細隨時入場玩擲彩虹、夾公仔同親子機動遊戲。", "source_name": "美國冒險樂園官網", "source_url": "https://www.jumpingym.com/branches", "contact": {"organizer": "美國冒險樂園｜觀塘裕民坊 YM² 分店", "booking_url": "https://www.jumpingym.com/branches", "phone": "2789 4088", "whatsapp": null, "facebook": "https://www.facebook.com/jumpingymusa/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-jg-kaitin", "is_jumpin_gym": true, "facilities": ["鄰近Playhouse", "擲彩虹"], "venue_name": "美國冒險樂園 藍田啟田商場", "title": "美國冒險樂園（藍田啟田商場分店）：鄰近Playhouse · 擲彩虹", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 50, "price_text": "代幣制（會員換代幣即玩）", "district": "觀塘區", "address": "藍田啟田道 50 號啟田商場 L325-327 號舖", "transport_tip": "港鐵藍田站 A 出口步行 5 分鐘", "lat": 22.3084, "lng": 114.2345, "opening_hours": "每日 10:30 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "美國冒險樂園藍田啟田商場分店，全室內冷氣落雨保底放電皇牌！主打 鄰近Playhouse · 擲彩虹，適合一家大細隨時入場玩擲彩虹、夾公仔同親子機動遊戲。", "source_name": "美國冒險樂園官網", "source_url": "https://www.jumpingym.com/branches", "contact": {"organizer": "美國冒險樂園｜藍田啟田商場分店", "booking_url": "https://www.jumpingym.com/branches", "phone": "3521 0006", "whatsapp": null, "facebook": "https://www.facebook.com/jumpingymusa/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-jg-leiyuemun", "is_jumpin_gym": true, "facilities": ["地鐵直達", "擲彩虹"], "venue_name": "美國冒險樂園 油塘鯉魚門廣場", "title": "美國冒險樂園（油塘鯉魚門廣場分店）：地鐵直達 · 擲彩虹", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 50, "price_text": "代幣制（會員換代幣即玩）", "district": "觀塘區", "address": "油塘鯉魚門道 80 號鯉魚門廣場 2 樓 213-218 號舖", "transport_tip": "港鐵油塘站 A1 出口步行 2 分鐘", "lat": 22.2952, "lng": 114.2377, "opening_hours": "週一至五 11:00 - 22:00；週末及假期 10:30 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "美國冒險樂園油塘鯉魚門廣場分店，全室內冷氣落雨保底放電皇牌！主打 地鐵直達 · 擲彩虹，適合一家大細隨時入場玩擲彩虹、夾公仔同親子機動遊戲。", "source_name": "美國冒險樂園官網", "source_url": "https://www.jumpingym.com/branches", "contact": {"organizer": "美國冒險樂園｜油塘鯉魚門廣場分店", "booking_url": "https://www.jumpingym.com/branches", "phone": "2488 5736", "whatsapp": null, "facebook": "https://www.facebook.com/jumpingymusa/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-jg-papillons", "is_jumpin_gym": true, "facilities": ["彈跳迷宮", "瘋狂跑車手", "生日派對"], "venue_name": "美國冒險樂園 將軍澳翩滙坊旗艦", "title": "美國冒險樂園（將軍澳翩滙坊旗艦分店）：彈跳迷宮 · 瘋狂跑車手 · 生日派對", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 50, "price_text": "代幣制（彈跳迷宮/機動遊戲另計）", "district": "西貢區", "address": "將軍澳唐俊街 21 號翩滙坊地庫 Shop 1 & 2", "transport_tip": "港鐵將軍澳站 A2 出口步行 6 分鐘", "lat": 22.3042, "lng": 114.2608, "opening_hours": "週一至五 11:00 - 22:00；週末及假期 10:00 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "美國冒險樂園將軍澳翩滙坊旗艦分店，全室內冷氣落雨保底放電皇牌！主打 彈跳迷宮 · 瘋狂跑車手 · 生日派對，適合一家大細隨時入場玩擲彩虹、夾公仔同親子機動遊戲。", "source_name": "美國冒險樂園官網", "source_url": "https://www.jumpingym.com/branches", "contact": {"organizer": "美國冒險樂園｜將軍澳翩滙坊旗艦分店", "booking_url": "https://www.jumpingym.com/branches", "phone": "2824 1338", "whatsapp": null, "facebook": "https://www.facebook.com/jumpingymusa/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-jg-mcp2", "is_jumpin_gym": true, "facilities": ["地鐵直達", "生日派對"], "venue_name": "美國冒險樂園 將軍澳新都城二期", "title": "美國冒險樂園（將軍澳新都城二期分店）：地鐵直達 · 生日派對", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 50, "price_text": "代幣制（會員換代幣即玩）", "district": "西貢區", "address": "將軍澳欣景路 8 號新都城中心二期 1 樓 1046-47 號舖", "transport_tip": "港鐵寶琳站 A2 出口直達", "lat": 22.3231, "lng": 114.2582, "opening_hours": "週一至五 11:00 - 22:00；週末及假期 10:00 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "美國冒險樂園將軍澳新都城二期分店，全室內冷氣落雨保底放電皇牌！主打 地鐵直達 · 生日派對，適合一家大細隨時入場玩擲彩虹、夾公仔同親子機動遊戲。", "source_name": "美國冒險樂園官網", "source_url": "https://www.jumpingym.com/branches", "contact": {"organizer": "美國冒險樂園｜將軍澳新都城二期分店", "booking_url": "https://www.jumpingym.com/branches", "phone": "2519 3266", "whatsapp": null, "facebook": "https://www.facebook.com/jumpingymusa/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-jg-eastpoint", "is_jumpin_gym": true, "facilities": ["親子商場", "擲彩虹"], "venue_name": "美國冒險樂園 將軍澳東港城", "title": "美國冒險樂園（將軍澳東港城分店）：親子商場 · 擲彩虹", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 50, "price_text": "代幣制（會員換代幣即玩）", "district": "西貢區", "address": "將軍澳重華路 8 號東港城 2 樓 237A-B 號舖", "transport_tip": "港鐵坑口站 A1 出口直達", "lat": 22.3161, "lng": 114.2651, "opening_hours": "週一至五 11:00 - 22:00；週末及假期 10:00 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "美國冒險樂園將軍澳東港城分店，全室內冷氣落雨保底放電皇牌！主打 親子商場 · 擲彩虹，適合一家大細隨時入場玩擲彩虹、夾公仔同親子機動遊戲。", "source_name": "美國冒險樂園官網", "source_url": "https://www.jumpingym.com/branches", "contact": {"organizer": "美國冒險樂園｜將軍澳東港城分店", "booking_url": "https://www.jumpingym.com/branches", "phone": "2387 9170", "whatsapp": null, "facebook": "https://www.facebook.com/jumpingymusa/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-jg-tkoplaza", "is_jumpin_gym": true, "facilities": ["商場放電", "擲彩虹"], "venue_name": "美國冒險樂園 將軍澳廣場", "title": "美國冒險樂園（將軍澳廣場分店）：商場放電 · 擲彩虹", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 50, "price_text": "代幣制（會員換代幣即玩）", "district": "西貢區", "address": "將軍澳唐德街 1 號將軍澳廣場 1 樓 1-082 至 084 號舖", "transport_tip": "港鐵將軍澳站 A2 出口直達", "lat": 22.3091, "lng": 114.2614, "opening_hours": "週一至五 11:00 - 22:00；週末及假期 10:00 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "美國冒險樂園將軍澳廣場分店，全室內冷氣落雨保底放電皇牌！主打 商場放電 · 擲彩虹，適合一家大細隨時入場玩擲彩虹、夾公仔同親子機動遊戲。", "source_name": "美國冒險樂園官網", "source_url": "https://www.jumpingym.com/branches", "contact": {"organizer": "美國冒險樂園｜將軍澳廣場分店", "booking_url": "https://www.jumpingym.com/branches", "phone": "2407 2611", "whatsapp": null, "facebook": "https://www.facebook.com/jumpingymusa/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-jg-metrotown", "is_jumpin_gym": true, "facilities": ["地鐵直達", "擲彩虹"], "venue_name": "美國冒險樂園 調景嶺都會駅", "title": "美國冒險樂園（調景嶺都會駅分店）：地鐵直達 · 擲彩虹", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 50, "price_text": "代幣制（會員換代幣即玩）", "district": "西貢區", "address": "調景嶺景嶺路 8 號都會駅 L2 層 041 號舖", "transport_tip": "港鐵調景嶺站 B 出口直達", "lat": 22.3048, "lng": 114.2528, "opening_hours": "週一至五 11:00 - 22:00；週末及假期 10:00 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "美國冒險樂園調景嶺都會駅分店，全室內冷氣落雨保底放電皇牌！主打 地鐵直達 · 擲彩虹，適合一家大細隨時入場玩擲彩虹、夾公仔同親子機動遊戲。", "source_name": "美國冒險樂園官網", "source_url": "https://www.jumpingym.com/branches", "contact": {"organizer": "美國冒險樂園｜調景嶺都會駅分店", "booking_url": "https://www.jumpingym.com/branches", "phone": "2389 6654", "whatsapp": null, "facebook": "https://www.facebook.com/jumpingymusa/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-jg-yuenlong", "is_jumpin_gym": true, "facilities": ["元朗必去", "擲彩虹", "夾公仔機"], "venue_name": "美國冒險樂園 元朗廣場", "title": "美國冒險樂園（元朗廣場分店）：元朗必去 · 擲彩虹 · 夾公仔機", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 50, "price_text": "代幣制（會員換代幣即玩）", "district": "元朗區", "address": "元朗青山公路 249-251 號元朗廣場 3 樓 349-350 號舖", "transport_tip": "港鐵朗屏站 B2 出口步行 5 分鐘・輕鐵豐年路站即達", "lat": 22.4451, "lng": 114.0243, "opening_hours": "每日 10:00 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "美國冒險樂園元朗廣場分店，全室內冷氣落雨保底放電皇牌！主打 元朗必去 · 擲彩虹 · 夾公仔機，適合一家大細隨時入場玩擲彩虹、夾公仔同親子機動遊戲。", "source_name": "美國冒險樂園官網", "source_url": "https://www.jumpingym.com/branches", "contact": {"organizer": "美國冒險樂園｜元朗廣場分店", "booking_url": "https://www.jumpingym.com/branches", "phone": "2305 5277", "whatsapp": null, "facebook": "https://www.facebook.com/jumpingymusa/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-jg-tsuenwanplaza", "is_jumpin_gym": true, "facilities": ["商場放電", "擲彩虹"], "venue_name": "美國冒險樂園 荃灣廣場", "title": "美國冒險樂園（荃灣廣場分店）：商場放電 · 擲彩虹", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 50, "price_text": "代幣制（會員換代幣即玩）", "district": "荃灣區", "address": "荃灣大壩街 4-30 號荃灣廣場 5 樓 513-516 號舖", "transport_tip": "港鐵荃灣西站 A2 出口步行 4 分鐘", "lat": 22.3711, "lng": 114.1112, "opening_hours": "週一至五 11:00 - 22:00；週末及假期 10:30 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "美國冒險樂園荃灣廣場分店，全室內冷氣落雨保底放電皇牌！主打 商場放電 · 擲彩虹，適合一家大細隨時入場玩擲彩虹、夾公仔同親子機動遊戲。", "source_name": "美國冒險樂園官網", "source_url": "https://www.jumpingym.com/branches", "contact": {"organizer": "美國冒險樂園｜荃灣廣場分店", "booking_url": "https://www.jumpingym.com/branches", "phone": "2492 3118", "whatsapp": null, "facebook": "https://www.facebook.com/jumpingymusa/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-jg-citywalk", "is_jumpin_gym": true, "facilities": ["鄰近如心園", "擲彩虹"], "venue_name": "美國冒險樂園 荃灣荃新天地", "title": "美國冒險樂園（荃灣荃新天地分店）：鄰近如心園 · 擲彩虹", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 50, "price_text": "代幣制（會員換代幣即玩）", "district": "荃灣區", "address": "荃灣楊屋道 1 號荃新天地 1 期 1 樓 127B-D 號舖", "transport_tip": "港鐵荃灣西站 E1 出口步行 8 分鐘", "lat": 22.3702, "lng": 114.1141, "opening_hours": "週一至五 11:00 - 22:00；週末及假期 10:30 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "美國冒險樂園荃灣荃新天地分店，全室內冷氣落雨保底放電皇牌！主打 鄰近如心園 · 擲彩虹，適合一家大細隨時入場玩擲彩虹、夾公仔同親子機動遊戲。", "source_name": "美國冒險樂園官網", "source_url": "https://www.jumpingym.com/branches", "contact": {"organizer": "美國冒險樂園｜荃灣荃新天地分店", "booking_url": "https://www.jumpingym.com/branches", "phone": "2941 0511", "whatsapp": null, "facebook": "https://www.facebook.com/jumpingymusa/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-jg-metroplaza", "is_jumpin_gym": true, "facilities": ["碰碰車", "大型機動"], "venue_name": "美國冒險樂園 葵芳新都會廣場", "title": "美國冒險樂園（葵芳新都會廣場分店）：碰碰車 · 大型機動", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 50, "price_text": "代幣制（會員換代幣即玩）", "district": "葵青區", "address": "葵芳興芳路 223 號新都會廣場 3 樓 339 號舖", "transport_tip": "港鐵葵芳站 D 出口直達", "lat": 22.3574, "lng": 114.1264, "opening_hours": "週一至五 11:00 - 22:00；週末及假期 10:30 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "美國冒險樂園葵芳新都會廣場分店，全室內冷氣落雨保底放電皇牌！主打 碰碰車 · 大型機動，適合一家大細隨時入場玩擲彩虹、夾公仔同親子機動遊戲。", "source_name": "美國冒險樂園官網", "source_url": "https://www.jumpingym.com/branches", "contact": {"organizer": "美國冒險樂園｜葵芳新都會廣場分店", "booking_url": "https://www.jumpingym.com/branches", "phone": "2433 4428", "whatsapp": null, "facebook": "https://www.facebook.com/jumpingymusa/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-jg-newtownplaza", "is_jumpin_gym": true, "facilities": ["沙田放電", "親子商場"], "venue_name": "美國冒險樂園 沙田新城市廣場三期", "title": "美國冒險樂園（沙田新城市廣場三期分店）：沙田放電 · 親子商場", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 50, "price_text": "代幣制（會員換代幣即玩）", "district": "沙田區", "address": "沙田正街 2-8 號新城市廣場三期 1 樓 A119A 號舖", "transport_tip": "港鐵沙田站 A 出口經商場步行 4 分鐘", "lat": 22.3806, "lng": 114.1873, "opening_hours": "每日 10:30 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "美國冒險樂園沙田新城市廣場三期分店，全室內冷氣落雨保底放電皇牌！主打 沙田放電 · 親子商場，適合一家大細隨時入場玩擲彩虹、夾公仔同親子機動遊戲。", "source_name": "美國冒險樂園官網", "source_url": "https://www.jumpingym.com/branches", "contact": {"organizer": "美國冒險樂園｜沙田新城市廣場三期分店", "booking_url": "https://www.jumpingym.com/branches", "phone": "3521 1630", "whatsapp": null, "facebook": "https://www.facebook.com/jumpingymusa/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-jg-thewai", "is_jumpin_gym": true, "facilities": ["新開分店", "地鐵直達"], "venue_name": "美國冒險樂園 大圍圍方 The Wai", "title": "美國冒險樂園（大圍圍方 The Wai 分店）：新開分店 · 地鐵直達", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 50, "price_text": "代幣制（會員換代幣即玩）", "district": "沙田區", "address": "沙田大圍車公廟路 18 號圍方 L5 層", "transport_tip": "港鐵大圍站 B 出口直達", "lat": 22.3728, "lng": 114.1786, "opening_hours": "每日 10:30 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "美國冒險樂園大圍圍方 The Wai 分店，全室內冷氣落雨保底放電皇牌！主打 新開分店 · 地鐵直達，適合一家大細隨時入場玩擲彩虹、夾公仔同親子機動遊戲。", "source_name": "美國冒險樂園官網", "source_url": "https://www.jumpingym.com/branches", "contact": {"organizer": "美國冒險樂園｜大圍圍方 The Wai 分店", "booking_url": "https://www.jumpingym.com/branches", "phone": "3568 2018", "whatsapp": null, "facebook": "https://www.facebook.com/jumpingymusa/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-jg-taipomega", "is_jumpin_gym": true, "facilities": ["大埔必去", "擲彩虹"], "venue_name": "美國冒險樂園 大埔超級城", "title": "美國冒險樂園（大埔超級城分店）：大埔必去 · 擲彩虹", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 50, "price_text": "代幣制（會員換代幣即玩）", "district": "大埔區", "address": "大埔安邦路 8-10 號大埔超級城 B 區 2 樓 287-295 號舖", "transport_tip": "港鐵大埔墟站轉 K12 巴士直達", "lat": 22.4517, "lng": 114.1704, "opening_hours": "週一至五 10:30 - 22:00；週末及假期 10:00 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "美國冒險樂園大埔超級城分店，全室內冷氣落雨保底放電皇牌！主打 大埔必去 · 擲彩虹，適合一家大細隨時入場玩擲彩虹、夾公仔同親子機動遊戲。", "source_name": "美國冒險樂園官網", "source_url": "https://www.jumpingym.com/branches", "contact": {"organizer": "美國冒險樂園｜大埔超級城分店", "booking_url": "https://www.jumpingym.com/branches", "phone": "2664 3136", "whatsapp": null, "facebook": "https://www.facebook.com/jumpingymusa/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-jg-citygate", "is_jumpin_gym": true, "facilities": ["Outlet順路", "親子遊樂"], "venue_name": "美國冒險樂園 東涌東薈城名店倉", "title": "美國冒險樂園（東涌東薈城名店倉分店）：Outlet順路 · 親子遊樂", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 50, "price_text": "代幣制（會員換代幣即玩）", "district": "離島區", "address": "大嶼山東涌達東路 20 號東薈城名店倉", "transport_tip": "港鐵東涌站 C 出口直達", "lat": 22.2896, "lng": 113.9409, "opening_hours": "每日 10:30 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "美國冒險樂園東涌東薈城名店倉分店，全室內冷氣落雨保底放電皇牌！主打 Outlet順路 · 親子遊樂，適合一家大細隨時入場玩擲彩虹、夾公仔同親子機動遊戲。", "source_name": "美國冒險樂園官網", "source_url": "https://www.jumpingym.com/branches", "contact": {"organizer": "美國冒險樂園｜東涌東薈城名店倉分店", "booking_url": "https://www.jumpingym.com/branches", "phone": "2109 2238", "whatsapp": null, "facebook": "https://www.facebook.com/jumpingymusa/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-rest-marina-oceanpark", "venue_name": "海灣餐廳 Marina Kitchen 香港海洋公園萬豪酒店", "title": "黃竹坑海洋公園萬豪酒店海灣餐廳：餐廳內設專屬兒童遊樂區 + 豐富家庭自助餐", "categories": ["restaurant", "playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 328, "price_text": "小童約 HK$248 起 / 成人自助餐約 HK$498 起", "district": "南區", "address": "香港仔黃竹坑道 180 號香港海洋公園萬豪酒店海灣地下", "transport_tip": "港鐵海洋公園站 B 出口步行 2 分鐘", "lat": 22.2478, "lng": 114.1749, "opening_hours": "每日 12:00 - 14:30；18:30 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "全港家長一致激讚嘅親子自助餐廳！場內附設專屬兒童遊樂室同兒童專區甜品吧，大人可以安心歎海鮮，小朋友食飽即刻入去放電。", "source_name": "香港親子餐廳名單", "source_url": "https://www.marriott.com/", "contact": {"organizer": "香港海洋公園萬豪酒店 海灣餐廳", "booking_url": null, "phone": "3555 1700", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-rest-goldcoast-lagoon", "venue_name": "聆沨咖啡廳 Cafe Lagoon 香港黃金海岸酒店", "title": "屯門黃金海岸酒店聆沨咖啡廳：度假風海景親子自助餐 + 戶外兒童遊樂區", "categories": ["restaurant"], "indoor_outdoor": "both", "price_type": "paid", "price_min": 288, "price_text": "小童約 HK$238 起 / 成人約 HK$398 起", "district": "屯門區", "address": "屯門青山公路 1 號香港黃金海岸酒店低層地下", "transport_tip": "屯門轉乘 K51/K53 巴士，或於尖沙咀乘酒店穿梭巴士・設停車場", "lat": 22.3712, "lng": 113.9922, "opening_hours": "每日 12:00 - 14:30；18:30 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "屯門度假感爆燈嘅親子酒店餐廳！除咗炭烤燒烤同兒童最愛雪糕朱古力噴泉，出面就係超大片草地同兒童遊樂設施，仲行去黃金泳灘。", "source_name": "香港親子餐廳名單", "source_url": "https://www.sino-hotels.com/hk/gold-coast/tc/dining/cafe-lagoon", "contact": {"organizer": "香港黃金海岸酒店 聆沨咖啡廳", "booking_url": "https://www.sino-hotels.com/hk/gold-coast/tc/dining/cafe-lagoon", "phone": "2452 8448", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-rest-fullerton-lighthouse", "venue_name": "星耀廳 Lighthouse Café 香港富麗敦海洋公園酒店", "title": "南區富麗敦海洋公園酒店星耀廳：無敵南區海景自助餐（鄰近探險家室內遊樂場）", "categories": ["restaurant"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 328, "price_text": "小童約 HK$268 起 / 成人約 HK$498 起", "district": "南區", "address": "香港仔海洋徑 3 號香港富麗敦海洋公園酒店 1 樓", "transport_tip": "港鐵海洋公園站乘酒店免費穿梭巴士約 5 分鐘", "lat": 22.2389, "lng": 114.1674, "opening_hours": "每日 12:00 - 14:30；18:00 - 21:30", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "落地大玻璃望住無敵海景食自助餐！設有專為小朋友度身訂造嘅低矮兒童取餐區，食完仲可以順路玩樓上 6,400 呎「探險家」室內 Playhouse。", "source_name": "香港親子餐廳名單", "source_url": "https://www.fullertonhotels.com/fullerton-ocean-park-hotel-hong-kong/dining/restaurants-and-bars/lighthouse-cafe", "contact": {"organizer": "香港富麗敦海洋公園酒店 星耀廳", "booking_url": "https://www.fullertonhotels.com/fullerton-ocean-park-hotel-hong-kong/dining/restaurants-and-bars/lighthouse-cafe", "phone": "2166 7466", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-rest-billow-lakeegret", "venue_name": "Billow Bar Seafood Bistro 大埔白鷺湖", "title": "大埔白鷺湖 Billow 湖畔親子西餐廳：小白屋湖景打卡 + 大草地踩水上單車", "categories": ["restaurant"], "indoor_outdoor": "both", "price_type": "paid", "price_min": 168, "price_text": "人均約 HK$168 起（設兒童餐）", "district": "大埔區", "address": "大埔紅林路 2 號白鷺湖互動中心地下 B 號舖", "transport_tip": "港鐵大埔墟站轉的士約 8 分鐘，或乘免費穿梭巴士・設大型停車場", "lat": 22.4357, "lng": 114.1856, "opening_hours": "每日 11:30 - 21:30", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "宛如歐洲湖畔小白屋嘅親子打卡西餐廳！戶外座位闊落啱推 BB 車，食完即刻喺湖邊行草地、踩天鵝水上單車同睇小白鷺。", "source_name": "香港親子餐廳名單", "source_url": null, "contact": {"organizer": "Billow Bar Seafood Bistro", "booking_url": null, "phone": "2657 6628", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-rest-hyatt-shatin", "venue_name": "咖啡廳 Cafe 香港沙田凱悅酒店", "title": "沙田凱悅酒店咖啡廳：人氣家庭自助餐（設兒童食品專區 + 酒店草地放電）", "categories": ["restaurant"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 298, "price_text": "小童半價約 HK$238 起 / 成人約 HK$468 起", "district": "沙田區", "address": "沙田澤祥街 18 號香港沙田凱悅酒店大堂層", "transport_tip": "港鐵大學站 B 出口步行 3 分鐘・設停車場", "lat": 22.4128, "lng": 114.2121, "opening_hours": "每日 12:00 - 14:30；18:00 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "新界東口碑極佳嘅親子自助餐！座位空間大兼推車友善，招牌蘋果批同兒童甜品吧極受歡迎，食完仲可以帶小朋友去酒店戶外花園散步。", "source_name": "香港親子餐廳名單", "source_url": "https://www.hyatt.com/", "contact": {"organizer": "香港沙田凱悅酒店 咖啡廳", "booking_url": null, "phone": "3723 7952", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-rest-crowne-tko", "venue_name": "尚廚 The Chef's Table 將軍澳皇冠假日酒店", "title": "將軍澳皇冠假日酒店尚廚：將軍澳區高性價比親子自助餐 + 兒童美食區", "categories": ["restaurant"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 258, "price_text": "小童約 HK$198 起 / 成人約 HK$368 起", "district": "西貢區", "address": "將軍澳唐德街 3 號香港九龍東皇冠假日酒店 1 樓", "transport_tip": "港鐵將軍澳站 C 出口步行 3 分鐘直達 PopCorn", "lat": 22.3077, "lng": 114.2597, "opening_hours": "每日 12:00 - 14:30；18:30 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "將軍澳區家庭聚餐首選！港鐵上蓋唔怕日曬雨淋，自助餐有小朋友至愛 Häagen-Dazs 雪糕、班戟及生蠔海鮮，週末經常有親子優惠。", "source_name": "香港親子餐廳名單", "source_url": null, "contact": {"organizer": "香港九龍東皇冠假日酒店 尚廚", "booking_url": null, "phone": "3983 0688", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-rest-enchanted-disney", "venue_name": "翠樂庭餐廳 香港迪士尼樂園酒店", "title": "大嶼山迪士尼酒店翠樂庭餐廳：與米奇米妮高飛邊影相邊食童話自助餐", "categories": ["restaurant"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 368, "price_text": "小童約 HK$368 起 / 成人約 HK$588 起", "district": "離島區", "address": "大嶼山香港迪士尼樂園酒店 1 樓", "transport_tip": "港鐵迪士尼站轉乘免費酒店穿梭巴士約 5 分鐘", "lat": 22.3088, "lng": 114.0439, "opening_hours": "每日 07:30 - 11:00；12:00 - 14:30；17:30 - 22:00（建議預約）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "小朋友慶祝生日夢幻天花板！維多利亞花園裝潢，唔使入園都可以同迪士尼朋友逐枱互動打卡，食完仲可以行酒店免費海邊迷宮。", "source_name": "香港親子餐廳名單", "source_url": "https://www.hongkongdisneyland.com/zh-hk/dining/hong-kong-disneyland-hotel/enchanted-garden-restaurant/", "contact": {"organizer": "香港迪士尼樂園酒店 翠樂庭餐廳", "booking_url": "https://www.hongkongdisneyland.com/zh-hk/dining/hong-kong-disneyland-hotel/enchanted-garden-restaurant/", "phone": "3510 6000", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-rest-donut-cafe-k11", "venue_name": "Donut Café K11 MUSEA", "title": "尖沙咀 K11 MUSEA Donut Café：冬甩主題親子輕食餐廳（直連三層高巨型滑梯）", "categories": ["restaurant", "playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 88, "price_text": "輕食套餐及飲品約 HK$88 起", "district": "油尖旺區", "address": "尖沙咀梳士巴利道 18 號 K11 MUSEA B2 層 B248 號舖", "transport_tip": "港鐵尖東站 J 出口直達 K11 MUSEA", "lat": 22.2943, "lng": 114.1743, "opening_hours": "每日 11:00 - 20:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "就喺人氣 Donut Playhouse 出口旁邊！色彩繽紛可愛，提供兒童餐、冬甩及大人精品咖啡，玩完巨型滑梯即刻坐低醫肚休息最方便。", "source_name": "香港親子餐廳名單", "source_url": "https://www.donutandahmee.com/", "contact": {"organizer": "Donut Café", "booking_url": "https://www.donutandahmee.com/", "phone": "2701 8100", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-rest-bigbay-kerry", "venue_name": "大灣咖啡廳 Big Bay Café 香港嘉里酒店", "title": "紅磡香港嘉里酒店大灣咖啡廳：維港海景親子自助餐 + 寬敞海濱草地放電", "categories": ["restaurant"], "indoor_outdoor": "both", "price_type": "paid", "price_min": 298, "price_text": "小童半價起 / 成人自助餐約 HK$488 起", "district": "九龍城區", "address": "九龍紅磡灣紅鸞道 38 號香港嘉里酒店 3 樓", "transport_tip": "港鐵黃埔站 C2 出口步行約 7 分鐘", "lat": 22.3016, "lng": 114.1885, "opening_hours": "每日 12:00 - 14:30；18:00 - 21:30", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "紅磡海旁最開揚親子自助餐！樓底極高空間大，戶外平台對正維港兼連住紅磡海濱長廊，小朋友食完可以即刻喺海旁放電散步。", "source_name": "香港親子餐廳名單", "source_url": null, "contact": {"organizer": "香港嘉里酒店 大灣咖啡廳", "booking_url": null, "phone": "2252 5246", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-rest-pizzaexpress-stanley", "venue_name": "PizzaExpress 赤柱廣場親子海景店", "title": "赤柱廣場 PizzaExpress 海景店：經典兒童 Piccolo 餐 + 門外海盜船免費遊樂場", "categories": ["restaurant"], "indoor_outdoor": "both", "price_type": "paid", "price_min": 98, "price_text": "兒童套餐 HK$98 起（含薄餅/意粉 + 甜品飲品）", "district": "南區", "address": "香港赤柱佳美道 23 號赤柱廣場 2 樓 203 號舖", "transport_tip": "中環乘 6 / 6X / 260 巴士直達赤柱廣場・設停車場", "lat": 22.2188, "lng": 114.2094, "opening_hours": "每日 11:30 - 21:30", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "帶小朋友去赤柱玩必食首選！免費送畫畫填色紙同蠟筆，兒童餐份量足有齊沙律薄餅雪糕，行出兩步就係赤柱廣場海盜船遊樂場同海濱。", "source_name": "香港親子餐廳名單", "source_url": "https://www.pizzaexpress.com.hk/", "contact": {"organizer": "PizzaExpress 赤柱廣場店", "booking_url": "https://www.pizzaexpress.com.hk/", "phone": "2813 1303", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-rest-aubergedb-cafe", "venue_name": "Café bord de Mer 香港愉景灣酒店", "title": "愉景灣酒店海景餐廳 Café bord de Mer：無敵海灘落地窗 + 順路玩 EpicLand", "categories": ["restaurant"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 248, "price_text": "人均約 HK$248 起（設小童價）", "district": "離島區", "address": "香港大嶼山愉景灣海澄湖畔路 88 號香港愉景灣酒店地下", "transport_tip": "欣澳站或東涌站轉 DB03R / DB01R 巴士，或中環搭船至愉景灣", "lat": 22.3065, "lng": 114.0189, "opening_hours": "每日 12:00 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "愉景灣慢活親子一日遊絕配！坐擁無敵大海景同海濱白教堂，設有兒童專屬餐區，食完搭幾分鐘車就去到大白灣沙灘遊樂場或 EpicLand。", "source_name": "香港親子餐廳名單", "source_url": "https://www.aubergediscoverybay.com/tc/dining/cafe-bord-de-mer-lounge", "contact": {"organizer": "香港愉景灣酒店 Café bord de Mer", "booking_url": "https://www.aubergediscoverybay.com/tc/dining/cafe-bord-de-mer-lounge", "phone": "2295 8299", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-rest-momo-shatin", "venue_name": "MoMo Café 香港沙田萬怡酒店", "title": "沙田石門萬怡酒店 MoMo Café：超抵食人氣家庭自助餐（週末設兒童活動角）", "categories": ["restaurant"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 228, "price_text": "小童約 HK$178 起 / 成人約 HK$298 起", "district": "沙田區", "address": "沙田安平街 1 號香港沙田萬怡酒店 2 樓", "transport_tip": "港鐵石門站 C 出口步行約 5 分鐘", "lat": 22.3886, "lng": 114.2059, "opening_hours": "每日 12:00 - 14:30；18:00 - 21:30", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "新界區性價比超高嘅家庭自助餐！常推快閃買一送一，任食生蠔雪糕之餘，座位寬敞且鄰近城門河單車徑，食飽可以踩單車消化。", "source_name": "香港親子餐廳名單", "source_url": null, "contact": {"organizer": "香港沙田萬怡酒店 MoMo Café", "booking_url": null, "phone": "3940 8788", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-rest-farmhouse-northpoint", "venue_name": "The Farmhouse 咖啡廳 北角維港凱悅尚萃", "title": "北角維港凱悅尚萃 The Farmhouse：港島東維港海景親子＋寵物友善自助餐", "categories": ["restaurant"], "indoor_outdoor": "both", "price_type": "paid", "price_min": 268, "price_text": "小童半價約 HK$198 起 / 成人約 HK$398 起", "district": "東區", "address": "北角北角邨里 1 號香港維港凱悅尚萃酒店西座 2 樓", "transport_tip": "港鐵北角站 A1 出口步行 2 分鐘", "lat": 22.2932, "lng": 114.2006, "opening_hours": "每日 12:00 - 14:30；18:00 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "北角匯旁邊交通極方便！室內裝潢明亮溫馨，仲有戶外海景露台位，甜品區選擇極多，食完可以順路落樓下行北角海濱公園。", "source_name": "香港親子餐廳名單", "source_url": null, "contact": {"organizer": "香港維港凱悅尚萃酒店 The Farmhouse", "booking_url": null, "phone": "3896 9896", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-rest-harvest-noahsark", "venue_name": "豐盛閣餐廳 挪亞方舟度假酒店", "title": "馬灣挪亞方舟豐盛閣餐廳：青馬大橋無敵海景親子自助餐 + 東灣泳灘放電", "categories": ["restaurant"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 248, "price_text": "小童約 HK$188 起 / 成人約 HK$348 起", "district": "荃灣區", "address": "新界馬灣珀欣路 33 號挪亞方舟度假酒店地下", "transport_tip": "青衣站轉 NR330 巴士、荃灣轉 NR331 或中環搭船直達馬灣", "lat": 22.3484, "lng": 114.0617, "opening_hours": "每日 12:00 - 14:30；18:00 - 21:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "對正青馬大橋同汀九橋食親子自助餐！鄰近免費馬灣東灣泳灘同挪亞方舟園區，一家大細唔使揸車都可以輕鬆玩足全日。", "source_name": "香港親子餐廳名單", "source_url": "https://www.noahsarkhotel.com.hk/", "contact": {"organizer": "挪亞方舟度假酒店 豐盛閣餐廳", "booking_url": "https://www.noahsarkhotel.com.hk/", "phone": "3411 8836", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-ph-chill-kids-club", "venue_name": "Chill Kids Club 航天城 11 SKIES", "title": "赤鱲角 Chill Kids Club：32,000呎全港超大型機場景室內 Playhouse 18大主題區", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 208, "price_text": "小童 HK$208 起 / 成人 HK$60 起", "district": "離島區", "address": "香港大嶼山香港國際機場航天城東路 6 號 K11 ATELIER 11 SKIES 二座 6 樓", "transport_tip": "東涌站轉乘 S1/S64 或機場快綫博覽館站步行前往・設停車場", "lat": 22.3177, "lng": 113.9416, "opening_hours": "每日 10:00 - 18:30（分場次，建議網上預訂）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "0-12歲", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "佔地 32,000 呎超巨型 Playhouse！落地大玻璃邊玩邊睇飛機升降，設拱形巨型滑梯波波池、賽車場、充氣彈床、沙池同幼兒專區。", "source_name": "香港 Playhouse 名單", "source_url": "https://www.chillkidsclub.com/", "contact": {"organizer": "Chill Kids Club", "booking_url": "https://www.chillkidsclub.com/", "phone": null, "whatsapp": null, "facebook": "https://www.facebook.com/chillkidsclubhk/", "instagram": "chillkidsclub"}, "created_at": "2026-12-12"}, {"id": "eg-ph-kiztopia-hopewell", "venue_name": "Kiztopia 灣仔合和商場旗艦店", "title": "灣仔合和商場 Kiztopia 旗艦店：17,000呎港島最大新加坡室內 Playhouse 18大遊樂區", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 158, "price_text": "一大一小 HK$158 起（60/120分鐘門票）", "district": "灣仔區", "address": "灣仔皇后大道東 183 號合和商場 6 樓 613-615 號舖", "transport_tip": "港鐵灣仔站 D 出口步行約 5 分鐘", "lat": 22.2747, "lng": 114.1717, "opening_hours": "每日 10:00 - 20:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "1-12歲", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "港島區超搶手萬七呎旗艦級 Playhouse！極速魔鬼滑梯、職業體驗城、超巨型波波池、障礙攀爬區應有盡有，仲可順路食隔離 One Small Step。", "source_name": "香港 Playhouse 名單", "source_url": "https://kiztopia.com.hk/", "contact": {"organizer": "Kiztopia Hong Kong", "booking_url": "https://kiztopia.com.hk/", "phone": null, "whatsapp": null, "facebook": "https://www.facebook.com/kiztopiahk/", "instagram": "kiztopiahk"}, "created_at": "2026-12-12"}, {"id": "eg-ph-bimbo-pp", "venue_name": "Bimbo Concept Children's Residency 太古廣場", "title": "金鐘太古廣場 Bimbo Concept：高顏值歐陸木系 Playhouse（專為 0-6 歲幼兒）", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 250, "price_text": "一大一小約 HK$250 起 / 節", "district": "中西區", "address": "金鐘金鐘道 88 號太古廣場 3705 室（太古廣場一座）", "transport_tip": "港鐵金鐘站 F 出口直達太古廣場", "lat": 22.2774, "lng": 114.1653, "opening_hours": "每日 10:00 - 18:30（需提前網上預約）", "age_groups": ["0-2", "3-6"], "age_text": "0-6歲", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "中環金鐘最靚歐陸木系質感 Playhouse！全場採用歐洲無毒木製玩具、模擬烘焙坊、閱讀角同精緻波波池，人數限流唔擠迫，極啱學行 BB。", "source_name": "香港 Playhouse 名單", "source_url": "https://bimboconcept.com/", "contact": {"organizer": "Bimbo Concept", "booking_url": "https://bimboconcept.com/", "phone": "2682 8751", "whatsapp": null, "facebook": null, "instagram": "bimboconcept"}, "created_at": "2026-12-12"}, {"id": "eg-ph-hkcdm-northpoint", "venue_name": "香港兒童探索博物館 HKCDM", "title": "北角香港兒童探索博物館：全港首間互動兒童博物館 + 4大主題探索遊戲展區", "categories": ["playroom", "exhibition"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 95, "price_text": "成人 HK$95 / 小童 HK$120（1歲以下免費）", "district": "東區", "address": "香港北角馬寶道 28 號華匯中心 1 樓", "transport_tip": "港鐵北角站 A2 出口步行 1 分鐘即達", "lat": 22.2913, "lng": 114.1997, "opening_hours": "週二至日 09:30 - 18:00（分場次，週一休館）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "0-10歲", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "邊玩邊學 STEAM 嘅人氣兒童探索館！設有小小茶樓、水世界實驗區、故事舞台、小工匠創意工作枱及幼兒感官區，落雨天極高質之選。", "source_name": "香港 Playhouse 名單", "source_url": "https://www.childrensdiscoverymuseum.hk/", "contact": {"organizer": "香港兒童探索博物館", "booking_url": "https://www.childrensdiscoverymuseum.hk/", "phone": "2638 7191", "whatsapp": null, "facebook": "https://www.facebook.com/HKCDM/", "instagram": "hkcdm"}, "created_at": "2026-12-12"}, {"id": "eg-ph-e3club-megabox", "venue_name": "E3 Club Playland MegaBox", "title": "九龍灣 MegaBox E3 Club Playland：經典人氣室內 Playhouse + 電動火車波波池", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 140, "price_text": "一大一小約 HK$140 起", "district": "觀塘區", "address": "九龍灣宏照道 38 號企業廣場五期 MegaBox 12 樓 1 號舖", "transport_tip": "港鐵九龍灣站乘免費穿梭巴士直達 MegaBox", "lat": 22.3198, "lng": 114.2088, "opening_hours": "每日 11:00 - 20:30", "age_groups": ["0-2", "3-6", "6+"], "age_text": "1-10歲", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "九龍灣 MegaBox 經典放電勝地！有齊兩層高迷宮滑梯、電動小火車、波波池、跳彈床同超市廚房角色扮演，玩完落一層就有親子餐廳。", "source_name": "香港 Playhouse 名單", "source_url": null, "contact": {"organizer": "E3 Club Playland", "booking_url": null, "phone": "2750 8686", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-ph-wondervalley-csw", "venue_name": "Wonder Valley 兒童室內遊樂場 長沙灣廣場", "title": "長沙灣廣場 Wonder Valley：6,000呎冰雪森林主題 Playhouse + 巨型波波池賽道", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 138, "price_text": "一大一小約 HK$138 起", "district": "深水埗區", "address": "長沙灣長沙灣道 833 號長沙灣廣場 3 樓 312-317 號舖", "transport_tip": "港鐵荔枝角站 A 出口直達長沙灣廣場", "lat": 22.3372, "lng": 114.1486, "opening_hours": "每日 11:00 - 20:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "1-10歲", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "荔枝角站上蓋超高性價比 Playhouse！空間開揚乾淨，設有大波波池、多條長滑梯、旋轉木馬、模擬廚房同滑步車賽道，仲鄰近 Mr.O 親子餐廳。", "source_name": "香港 Playhouse 名單", "source_url": null, "contact": {"organizer": "Wonder Valley", "booking_url": null, "phone": "9888 5311", "whatsapp": "85298885311", "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-ph-explorers-fullerton", "venue_name": "探險家 The Explorers 香港富麗敦海洋公園酒店", "title": "南區富麗敦酒店探險家：6,400呎香港自然生態主題豪華室內 Playhouse", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 180, "price_text": "小童 HK$180 起（設非住客套票）", "district": "南區", "address": "香港仔海洋徑 3 號香港富麗敦海洋公園酒店地下", "transport_tip": "港鐵海洋公園站乘免費穿梭巴士直達酒店", "lat": 22.2389, "lng": 114.1674, "opening_hours": "每日 09:30 - 18:30（分場次）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "1-10歲", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "以香港獨特地貌如米埔濕地、海盜洞、大埔石灘做主題嘅 6,400 呎星級 Playhouse！設計極具美感，設 7 大軟墊探險區，衛生環境頂級。", "source_name": "香港 Playhouse 名單", "source_url": "https://www.fullertonhotels.com/fullerton-ocean-park-hotel-hong-kong/experiences/the-explorers", "contact": {"organizer": "香港富麗敦海洋公園酒店 探險家", "booking_url": "https://www.fullertonhotels.com/fullerton-ocean-park-hotel-hong-kong/experiences/the-explorers", "phone": "2166 7300", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-ph-namco-telford", "venue_name": "NAMCO Sportainment Arena 德福廣場", "title": "九龍灣德福廣場 NAMCO 運動遊樂競技場：9大日本體感運動 + 親子放電樂園", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 80, "price_text": "30分鐘門票 HK$80 起（另設親子套票）", "district": "觀塘區", "address": "九龍灣偉業街 33 號德福廣場 2 期 5 樓 501A 號舖", "transport_tip": "港鐵九龍灣站 A 出口直達德福廣場", "lat": 22.323, "lng": 114.2136, "opening_hours": "每日 11:00 - 21:00", "age_groups": ["3-6", "6+"], "age_text": "4歲或以上", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "日本 BANDAI NAMCO 直營運動遊樂場！結合科技與運動，有激鬥球類遊戲、體感奔跑賽道、巨型充氣障礙同大型夾公仔區，大人細路都玩到出汗。", "source_name": "香港 Playhouse 名單", "source_url": "https://www.namco.com.hk/", "contact": {"organizer": "NAMCO Hong Kong", "booking_url": "https://www.namco.com.hk/", "phone": "2750 8238", "whatsapp": null, "facebook": "https://www.facebook.com/namco.hk/", "instagram": "namco.hk"}, "created_at": "2026-12-12"}, {"id": "eg-ph-namco-langham", "venue_name": "NAMCO 朗豪坊旗艦遊樂場", "title": "旺角朗豪坊 NAMCO 遊樂場：超人氣日式夾公仔 + 親子彩虹機動遊戲區", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 50, "price_text": "電子代幣制（自由增值即玩）", "district": "油尖旺區", "address": "旺角亞皆老街 8 號朗豪坊 9 樓 03-11 號舖", "transport_tip": "港鐵旺角站 C3 出口直達朗豪坊", "lat": 22.3182, "lng": 114.1687, "opening_hours": "每日 11:00 - 22:00", "age_groups": ["3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "旺角最齊景品嘅大型日式室內遊樂場！主打日本正版公仔機、擲彩虹攤位同親子電子遊戲機，落雨行街順便帶小朋友玩最就腳。", "source_name": "香港 Playhouse 名單", "source_url": "https://www.namco.com.hk/", "contact": {"organizer": "NAMCO 朗豪坊店", "booking_url": "https://www.namco.com.hk/", "phone": "2388 0078", "whatsapp": null, "facebook": "https://www.facebook.com/namco.hk/", "instagram": "namco.hk"}, "created_at": "2026-12-12"}, {"id": "eg-ph-namco-tmtplaza", "venue_name": "NAMCO 屯門市廣場店", "title": "屯門市廣場 NAMCO 親子遊樂場：新界西大型日式景品夾公仔 + 親子遊戲機", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 50, "price_text": "電子代幣制（自由增值即玩）", "district": "屯門區", "address": "屯門屯順街 1 號屯門市廣場 1 期 2 樓 2190A 號舖", "transport_tip": "港鐵屯門站 B 出口步行 5 分鐘", "lat": 22.3929, "lng": 113.9765, "opening_hours": "每日 11:00 - 22:00", "age_groups": ["3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "屯門家長帶細路行街必去！空間寬敞多機台，集結海量日本景品夾公仔、掟彩虹同兒童互動機動，落雨或炎熱天一流。", "source_name": "香港 Playhouse 名單", "source_url": "https://www.namco.com.hk/", "contact": {"organizer": "NAMCO 屯門市廣場店", "booking_url": "https://www.namco.com.hk/", "phone": "2441 8108", "whatsapp": null, "facebook": "https://www.facebook.com/namco.hk/", "instagram": "namco.hk"}, "created_at": "2026-12-12"}, {"id": "eg-ph-lohas-rink", "venue_name": "LOHAS Rink 康城溜冰場", "title": "將軍澳 The LOHAS 康城溜冰場：全港最大國際標準室內親子溜冰場（提供企鵝扶手）", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 75, "price_text": "入場費 HK$75 起（含租冰鞋）", "district": "西貢區", "address": "將軍澳康城路 1 號 The LOHAS 康城 2 樓 206-210 號舖", "transport_tip": "港鐵康城站 B 出口直達商場", "lat": 22.2958, "lng": 114.269, "opening_hours": "每日 10:00 - 21:30", "age_groups": ["3-6", "6+"], "age_text": "3歲或以上", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "將軍澳最新最大室內真雪溜冰場！冰面闊落新淨，可以租借可愛企鵝或海豹冰上輔助滑行器，新手小朋友都可以安全體驗溜冰樂趣。", "source_name": "香港室內運動樂園名單", "source_url": "https://www.lohasrink.com.hk/", "contact": {"organizer": "LOHAS Rink 康城溜冰場", "booking_url": "https://www.lohasrink.com.hk/", "phone": "2622 8400", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-ph-cityplaza-ice", "venue_name": "太古城中心冰上皇宮 Ice Palace", "title": "太古城中心冰上皇宮：港島經典大型室內真雪溜冰場 + 親子輔助公仔", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 75, "price_text": "入場費 HK$75 起（含租溜冰鞋）", "district": "東區", "address": "香港太古城太古城道 18 號太古城中心 1 樓", "transport_tip": "港鐵太古站 D2 出口直達太古城中心", "lat": 22.2861, "lng": 114.2175, "opening_hours": "每日 10:00 - 21:30", "age_groups": ["3-6", "6+"], "age_text": "3歲或以上", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "香港幾代人嘅童年回憶！設備翻新後更光猛舒適，有專為小朋友而設嘅推冰企鵝輔助器同周末溜冰體驗班，玩完仲可去隔離冒險樂園。", "source_name": "香港室內運動樂園名單", "source_url": "https://www.icepalace.com.hk/", "contact": {"organizer": "太古城中心冰上皇宮", "booking_url": "https://www.icepalace.com.hk/", "phone": "2844 8688", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-ph-lcsd-tkl", "venue_name": "康文署調景嶺體育館兒童遊戲室", "title": "調景嶺體育館免費室內兒童遊戲室：夢幻「海底世界」軟墊迷宮滑梯", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "free", "price_min": 0, "price_text": "免費入場（按節派籌）", "district": "西貢區", "address": "將軍澳翠嶺路 2 號調景嶺體育館地下", "transport_tip": "港鐵調景嶺站 A2 出口步行 4 分鐘", "lat": 22.3046, "lng": 114.2504, "opening_hours": "每日 08:30 - 21:15（每節 45 分鐘，開節前派籌）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "4-9歲（4歲以下需家長陪同）", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "全港最靚免費公眾室內 Playhouse 之一！成個遊戲室以「海底世界」做主題，全場軟墊、大鯨魚滑梯同爬行隧道，落雨零蚊放電首選。", "source_name": "康文署免費室內兒童遊戲室", "source_url": "https://www.lcsd.gov.hk/tc/facilities/facilitieslist/childrenplayroom.html", "contact": {"organizer": "康樂及文化事務署", "booking_url": "https://www.lcsd.gov.hk/tc/facilities/facilitieslist/childrenplayroom.html", "phone": "2481 5033", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-ph-lcsd-tsingyi", "venue_name": "康文署青衣西南體育館兒童遊戲室", "title": "青衣西南體育館免費室內兒童遊戲室：超人氣「海洋奇緣」主題軟墊遊樂場", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "free", "price_min": 0, "price_text": "免費入場（現場按節派籌）", "district": "葵青區", "address": "新界青衣涌美路 70 號青衣西南體育館 1 樓", "transport_tip": "港鐵青衣站轉乘 249M 巴士或 88A 小巴直達", "lat": 22.3496, "lng": 114.1003, "opening_hours": "每日 09:00 - 21:00（每節 45 分鐘）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "4-9歲（4歲以下需家長陪同）", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "免費版大型室內 Playhouse！佔地超過 3,600 呎，以海洋帆船同海豚為主題，設施新淨乾淨，有雙人滑梯、攀爬網同幼兒爬行軟積木。", "source_name": "康文署免費室內兒童遊戲室", "source_url": "https://www.lcsd.gov.hk/tc/facilities/facilitieslist/childrenplayroom.html", "contact": {"organizer": "康樂及文化事務署", "booking_url": "https://www.lcsd.gov.hk/tc/facilities/facilitieslist/childrenplayroom.html", "phone": "2318 0776", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-ph-lcsd-pingshan", "venue_name": "康文署屏山天水圍體育館兒童遊戲室", "title": "元朗屏山天水圍免費室內兒童遊戲室：超酷「太空歷險」火箭滑梯遊戲室", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "free", "price_min": 0, "price_text": "免費入場（按節派籌）", "district": "元朗區", "address": "元朗天水圍聚星路 1 號屏山天水圍文化康樂大樓地下", "transport_tip": "港鐵天水圍站 E3 出口步行 3 分鐘", "lat": 22.448, "lng": 114.0046, "opening_hours": "每日 08:30 - 21:30（每節 45 分鐘）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "4-9歲（4歲以下需家長陪同）", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "元朗天水圍爸媽必知免費室內寶藏！太空飛船同星球主題設計超吸引，隔離就係靚到打卡級嘅屏山圖書館，文靜加放電一站搞掂。", "source_name": "康文署免費室內兒童遊戲室", "source_url": "https://www.lcsd.gov.hk/tc/facilities/facilitieslist/childrenplayroom.html", "contact": {"organizer": "康樂及文化事務署", "booking_url": "https://www.lcsd.gov.hk/tc/facilities/facilitieslist/childrenplayroom.html", "phone": "2856 2244", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-ph-lcsd-hkpark", "venue_name": "康文署香港公園體育館兒童遊戲室", "title": "中環香港公園免費室內兒童遊戲室：港島核心區冷氣免費放電好去處", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "free", "price_min": 0, "price_text": "免費入場（按節派籌）", "district": "中西區", "address": "香港中環紅棉路 29 號香港公園體育館", "transport_tip": "港鐵金鐘站 C1 出口步行約 6 分鐘", "lat": 22.2768, "lng": 114.161, "opening_hours": "每日 08:30 - 21:15（每節 45 分鐘）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "4-9歲（4歲以下需家長陪同）", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "帶小朋友行香港公園遇上落雨或太熱嘅完美救星！免費冷氣軟墊室內遊戲室，出面就係雀鳥觀鳥園同巨型戶外滑梯，動靜皆宜。", "source_name": "康文署免費室內兒童遊戲室", "source_url": "https://www.lcsd.gov.hk/tc/facilities/facilitieslist/childrenplayroom.html", "contact": {"organizer": "康樂及文化事務署", "booking_url": "https://www.lcsd.gov.hk/tc/facilities/facilitieslist/childrenplayroom.html", "phone": "2521 5072", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-diy-cupnoodles-tst", "venue_name": "合味道紀念館香港 中港城", "title": "尖沙咀中港城合味道紀念館：超人氣 DIY 專屬個人杯麵 + 出前一丁工作坊", "categories": ["diy", "cooking", "exhibition"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 60, "price_text": "我的合味道工作坊 HK$60 / 出前一丁工作坊 HK$120", "district": "油尖旺區", "address": "尖沙咀廣東道 33 號中港城 2 樓 26-35 號舖", "transport_tip": "港鐵尖沙咀站 A1 出口或柯士甸站 F 出口步行約 6 分鐘", "lat": 22.3001, "lng": 114.1674, "opening_hours": "週一、二、四至日 11:15 - 19:15（逢週三休館，建議網上預約）", "age_groups": ["3-6", "6+"], "age_text": "3歲或以上", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "小朋友愛不釋手嘅長青人氣 DIY 館！親手畫杯身、自由配搭湯底同 4 款配料即場封蓋抽氣，仲可以報名搓麵粉整出前一丁，好食又好玩。", "source_name": "香港長青 DIY 工作坊名單", "source_url": "https://www.cupnoodles-museum.com.hk/", "contact": {"organizer": "合味道紀念館香港", "booking_url": "https://www.cupnoodles-museum.com.hk/", "phone": "3406 6600", "whatsapp": null, "facebook": "https://www.facebook.com/cupnoodlesmuseumhk/", "instagram": "cupnoodlesmuseumhk"}, "created_at": "2026-12-12"}, {"id": "eg-cook-keewah-wanchai", "venue_name": "奇華工作坊 Kee Wah Studio 灣仔", "title": "灣仔奇華工作坊：老字號親子傳統烘焙班（熊貓曲奇 / 蛋撻 / 節日餅食 DIY）", "categories": ["cooking", "diy"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 520, "price_text": "親子班（一大一小）約 HK$520 起", "district": "灣仔區", "address": "灣仔皇后大道東 188 號 2 樓", "transport_tip": "港鐵灣仔站 D 出口步行 4 分鐘（鄰近利東街）", "lat": 22.275, "lng": 114.1723, "opening_hours": "按工作坊班次開放（需提前網上報名）", "age_groups": ["3-6", "6+"], "age_text": "4-12歲親子班", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "香港老字號奇華旗艦店樓上嘅人氣親子烘焙教室！導師手把手教整超可愛動物曲奇、迷你老婆餅同節日禮盒，有冷氣又乾淨，仲有圍裙帶走。", "source_name": "香港長青烹飪烘焙名單", "source_url": "https://studio.keewah.com/", "contact": {"organizer": "奇華工作坊 Kee Wah Studio", "booking_url": "https://studio.keewah.com/", "phone": "2343 8106", "whatsapp": null, "facebook": "https://www.facebook.com/keewahstudio/", "instagram": "keewahstudio"}, "created_at": "2026-12-12"}, {"id": "eg-cook-homebaking-d2", "venue_name": "Home.焙小日子 荔枝角 D2 Place", "title": "荔枝角 D2 Place Home.焙小日子：台灣人氣自助烘焙教室（平板教學零失敗整蛋糕）", "categories": ["cooking", "diy"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 280, "price_text": "每份甜品約 HK$280 起（親子同行加位約 HK$90）", "district": "深水埗區", "address": "荔枝角長順街 15 號 D2 Place 二期 3 樓 305 號舖", "transport_tip": "港鐵荔枝角站 D2 出口步行 2 分鐘", "lat": 22.3366, "lng": 114.1476, "opening_hours": "每日 10:00 - 22:00（建議預約）", "age_groups": ["3-6", "6+"], "age_text": "3歲或以上親子同行", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "唔使自己買材料洗碗嘅人氣自助烘焙店！過百款造型蛋糕曲奇選擇，跟住平板步驟影片一步步整，場內職員隨時幫手，新手爸媽都零失敗。", "source_name": "香港長青烹飪烘焙名單", "source_url": "https://www.homebakingday.com/", "contact": {"organizer": "Home.焙小日子 香港店", "booking_url": "https://www.homebakingday.com/", "phone": "3997 3485", "whatsapp": null, "facebook": "https://www.facebook.com/homebakingdayhk/", "instagram": "homebakingdayhk"}, "created_at": "2026-12-12"}, {"id": "eg-cook-byo-cwb", "venue_name": "BYO 自助烘焙 銅鑼灣旗艦店", "title": "銅鑼灣 BYO 自助烘焙：老字號香港自助蛋糕教室（過百款卡通/節日甜品任揀）", "categories": ["cooking", "diy"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 260, "price_text": "每份甜品約 HK$260 起", "district": "灣仔區", "address": "銅鑼灣登龍街 1 號金朝陽中心二期 Midtown 8 樓", "transport_tip": "港鐵銅鑼灣站 A 出口步行 3 分鐘", "lat": 22.2791, "lng": 114.1822, "opening_hours": "每日 10:30 - 22:00（建議提前網上預約）", "age_groups": ["3-6", "6+"], "age_text": "4歲或以上親子同行", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "香港首創自助烘焙老字號之一！用具材料一應俱全，專人負責清洗，父母同小朋友一齊整生日蛋糕或馬卡龍，完成仲有精美禮盒拎返屋企。", "source_name": "香港長青烹飪烘焙名單", "source_url": "https://www.bakeyourownhk.com/", "contact": {"organizer": "Bake Your Own 自助烘焙", "booking_url": "https://www.bakeyourownhk.com/", "phone": "3460 3475", "whatsapp": null, "facebook": "https://www.facebook.com/bakeyourownhk/", "instagram": "bakeyourownhk"}, "created_at": "2026-12-12"}, {"id": "eg-cook-abc-k11", "venue_name": "ABC Cooking Studio K11 Art Mall", "title": "尖沙咀 K11 ABC Cooking Studio：日本正宗 ABC Kids 4-8歲兒童專屬料理烘焙班", "categories": ["cooking"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 320, "price_text": "兒童體驗課約 HK$320 起", "district": "油尖旺區", "address": "尖沙咀河內道 18 號 K11 購物藝術館 1 樓 108-109 號舖", "transport_tip": "港鐵尖沙咀站 D3 出口直達 K11 Art Mall", "lat": 22.2975, "lng": 114.1737, "opening_hours": "每日 10:00 - 22:00（需預約課程）", "age_groups": ["3-6", "6+"], "age_text": "4-8歲專屬 Kids 班", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "日本超人氣廚藝教室！特設 ABC Kids 小童課程，使用安全兒童廚具，由小班導師帶領小朋友獨立完成麵包、甜品或日式料理，極有成功感。", "source_name": "香港長青烹飪烘焙名單", "source_url": "https://abc-cooking.com.hk/", "contact": {"organizer": "ABC Cooking Studio Hong Kong", "booking_url": "https://abc-cooking.com.hk/", "phone": "2336 7022", "whatsapp": null, "facebook": "https://www.facebook.com/abccooking.hk/", "instagram": "abccookingstudio_hk"}, "created_at": "2026-12-12"}, {"id": "eg-art-aura-cwb", "venue_name": "Aura Art 繪畫工作室 銅鑼灣", "title": "銅鑼灣 Aura Art 畫畫工作室：十多年口碑親子 Art Jamming + 塑膠彩/流體畫班", "categories": ["art", "diy"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 220, "price_text": "親子繪畫體驗約 HK$220 起（包畫布顏料）", "district": "灣仔區", "address": "銅鑼灣軒尼詩道 505 號電業城（或銅鑼灣核心地段工作室）", "transport_tip": "港鐵銅鑼灣站 B 出口步行 2 分鐘", "lat": 22.2801, "lng": 114.1837, "opening_hours": "每日 11:00 - 21:00（建議預約）", "age_groups": ["3-6", "6+"], "age_text": "3歲或以上", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "扎根港島十多年嘅長青畫室！環境溫馨唔拘謹，免費借用圍裙同齊全顏料，無論小朋友想自由畫畫、玩流體熊定跟導師學油畫都超適合。", "source_name": "香港長青藝術畫室名單", "source_url": null, "contact": {"organizer": "Aura Art 畫畫工作室", "booking_url": null, "phone": null, "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-diy-pottery-kwuntong", "venue_name": "觀塘老字號拉坯陶藝工作室群", "title": "觀塘工廈親子拉坯陶藝體驗：親手玩泥巴手捏陶杯 + 電動拉坯機創作", "categories": ["diy", "art"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 280, "price_text": "親子體驗班約 HK$280 起（含燒製上釉）", "district": "觀塘區", "address": "九龍觀塘興業街及開源道工廈陶藝創意區", "transport_tip": "港鐵觀塘站 B2 出口步行約 5 分鐘", "lat": 22.3098, "lng": 114.2259, "opening_hours": "每日 11:00 - 20:00（建議提前預約時段）", "age_groups": ["3-6", "6+"], "age_text": "4歲或以上", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "香港最多長青陶藝工作室聚集地！俾小朋友親手觸摸陶泥、學用拉坯機造出獨一無二嘅餐碗或卡通杯，燒好後真係可以日常使用，極具紀念價值。", "source_name": "香港長青 DIY 工作坊名單", "source_url": null, "contact": {"organizer": "觀塘陶藝體驗工作坊", "booking_url": null, "phone": null, "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-bbq-taimeituk-carnival", "venue_name": "大美督嘉年華燒烤場", "title": "大埔大美督嘉年華燒烤場：十多年老字號超大任食 BBQ + 兒童波波池彈床樂園", "categories": ["bbq", "playroom"], "indoor_outdoor": "both", "price_type": "paid", "price_min": 140, "price_text": "小童約 HK$140 起 / 成人任食約 HK$210 起", "district": "大埔區", "address": "大埔汀角路 202 號大美督嘉年華燒烤場", "transport_tip": "港鐵大埔墟站乘 75K 巴士或 20C 小巴直達・設大型停車場", "lat": 22.4713, "lng": 114.2349, "opening_hours": "週二至日 12:00 - 23:00（週一休息，公眾假期照常）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "開咗十幾年依然超人氣嘅親子燒烤老字號！超過 40 萬呎空間兼設大型遮陽棚唔怕落雨，有港式、韓燒及重慶燒，仲有兒童遊樂設施俾細路放電。", "source_name": "香港老字號 BBQ 場名單", "source_url": "https://www.bbqparty.com.hk/", "contact": {"organizer": "大美督嘉年華燒烤", "booking_url": "https://www.bbqparty.com.hk/", "phone": "2664 8707", "whatsapp": "85298026611", "facebook": "https://www.facebook.com/bbqpartyhk/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-bbq-tailam-yl", "venue_name": "元朗大欖燒烤場 TLC BBQ", "title": "元朗大欖燒烤場 TLC BBQ：老牌大型有蓋親子任食燒烤 + 免費兒童遊樂區", "categories": ["bbq"], "indoor_outdoor": "both", "price_type": "paid", "price_min": 130, "price_text": "小童約 HK$130 起 / 成人任食約 HK$198 起", "district": "元朗區", "address": "元朗大欖涌村 385 號地段", "transport_tip": "大欖隧道轉車站或屯門公路轉乘小巴／自駕直達・設大型免費泊車", "lat": 22.3698, "lng": 114.0221, "opening_hours": "每日 13:00 - 23:00（週末 12:00 開放）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "新界西老字號口碑燒烤場！主打有蓋乾淨場地唔怕風吹雨打，食物款式極多新鮮，場內設有草地兒童滑梯同放電區，多家庭聚會一流。", "source_name": "香港老字號 BBQ 場名單", "source_url": null, "contact": {"organizer": "大欖燒烤 TLC BBQ", "booking_url": null, "phone": "2613 1811", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-edu-yakult-taipo", "venue_name": "香港益力多工場免費導賞團", "title": "大埔香港益力多工場：幾代香港人經典免費親子參觀生產線 + 送新鮮益力多", "categories": ["exhibition", "diy"], "indoor_outdoor": "indoor", "price_type": "free", "price_min": 0, "price_text": "免費參觀（需提前網上預約）", "district": "大埔區", "address": "大埔工業邨大富街 16 號香港益力多乳品有限公司", "transport_tip": "港鐵大埔墟站乘 75K 巴士至大埔工業邨步行 5 分鐘", "lat": 22.4578, "lng": 114.1846, "opening_hours": "週一至五指定預約時段（公眾假期休息）", "age_groups": ["3-6", "6+"], "age_text": "4歲或以上", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "陪伴香港小朋友成長嘅經典免費工場導賞團！親眼睇住千萬支益力多極速入樽包裝全過程，聽完益生菌講解仲每人獲贈新鮮冰凍益力多同紀念品。", "source_name": "香港經典親子參觀名單", "source_url": "https://www.yakult.com.hk/", "contact": {"organizer": "香港益力多乳品有限公司", "booking_url": "https://www.yakult.com.hk/", "phone": "2660 2222", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-park-hk-wheel", "venue_name": "香港摩天輪及 AIA Vitality 公園", "title": "中環海濱香港摩天輪：超抵 HK$20 坐冷氣摩天輪 + 旋轉木馬親子放電", "categories": ["park", "playroom"], "indoor_outdoor": "outdoor", "price_type": "paid", "price_min": 20, "price_text": "摩天輪 HK$20（3歲以下免費）/ 公園免費入場", "district": "中西區", "address": "香港中環民光街 33 號香港摩天輪及 AIA Vitality 公園", "transport_tip": "港鐵香港站 A2 出口或中環站 A 出口步行約 8 分鐘", "lat": 22.2855, "lng": 114.1619, "opening_hours": "週一至四 12:00 - 22:00；週五至日及假期 11:00 - 23:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "全港最抵玩嘅維港親子地標！只需 $20 就可以一家大細坐足三圈冷氣車廂睇維港景色，落嚟仲有夢幻雙層旋轉木馬同海濱草地吹風。", "source_name": "香港經典親子地標名單", "source_url": "https://hkow.hk/", "contact": {"organizer": "香港摩天輪", "booking_url": "https://hkow.hk/", "phone": "2339 0777", "whatsapp": null, "facebook": "https://www.facebook.com/hkowofficial/", "instagram": "hkowofficial"}, "created_at": "2026-12-12"}, {"id": "eg-park-ngongping360", "venue_name": "昂坪 360 纜車及昂坪市集", "title": "大嶼山昂坪 360 親子纜車之旅：全景水晶車廂俯瞰機場大海 + 昂坪市集睇大佛", "categories": ["park", "playroom"], "indoor_outdoor": "both", "price_type": "paid", "price_min": 135, "price_text": "小童來回 HK$135 起 / 成人 HK$270 起", "district": "離島區", "address": "大嶼山東涌達東路 11 號昂坪 360 東涌纜車站", "transport_tip": "港鐵東涌站 B 出口步行 2 分鐘即達纜車站", "lat": 22.2896, "lng": 113.9383, "opening_hours": "每日 10:00 - 18:00（週末及假期 09:00 開放）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "小朋友極興奮嘅 25 分鐘空中纜車體驗！水晶車廂透明車底睇盡山海與飛機升降，去到昂坪市集影相食豆腐花，體力夠仲可以順路坐車入大澳。", "source_name": "香港經典親子地標名單", "source_url": "https://www.np360.com.hk/", "contact": {"organizer": "昂坪 360", "booking_url": "https://www.np360.com.hk/", "phone": "3666 0606", "whatsapp": null, "facebook": "https://www.facebook.com/np360/", "instagram": "np360hk"}, "created_at": "2026-12-12"}]};
  const LOCAL_FILE_FALLBACK_STATUS = {"system_mode": "STEP_1_DEMO_DATA", "last_run_hkt": "2026-12-12 05:17:24 HKT", "next_run_hkt": "2026-12-13 05:17:00 HKT", "duration_sec": 38.4, "ai_pipeline": {"active_provider": "Google AI Studio (Gemini 2.5 Flash)", "status": "ok", "fallback_triggered": false, "fallback_chain": [{"name": "Google AI Studio", "role": "主力", "status": "ok", "latency_ms": 840}, {"name": "Groq (Llama 3.3)", "role": "第一後備", "status": "standby", "latency_ms": null}, {"name": "Cloudflare Workers AI", "role": "第二後備", "status": "standby", "latency_ms": null}], "items_cleaned": 14, "geocoded_ok": 14, "geocoder": "香港地政總署 ALS API"}, "sources": [{"name": "康文署 LCSD / DATA.GOV.HK", "type": "官方開放數據", "status": "ok", "fetched": 3, "message": "HTTP 200 OK"}, {"name": "art-mate / Eventbrite HK", "type": "小型工作室票務", "status": "ok", "fetched": 3, "message": "HTTP 200 OK"}, {"name": "PMQ / 南豐紗廠 / 西九", "type": "文創地標官網", "status": "ok", "fetched": 3, "message": "HTTP 200 OK"}, {"name": "Holimood / 01空間 / Klook", "type": "農莊與室內場", "status": "ok", "fetched": 3, "message": "HTTP 200 OK"}, {"name": "Timable / Google News RSS", "type": "親子媒體補漏", "status": "warn", "fetched": 2, "message": "Step 1 模擬資料模式（待接駁 Step 2 真實爬蟲）"}]};

  // LocalStorage Keys (100% Client-Side, No Login Required)
  const LS_KEYS = {
    FAVS: 'rplay_favorites_v1',
    VISITED: 'rplay_visited_v1',
    PLAN: 'rplay_weekend_plan_v1',
    REPORTS: 'rplay_user_reports_v1',
    GH_PAT: 'rplay_gh_pat_v1',
    THEME: 'rplay_theme_v1',
    SFX: 'rplay_sfx_v1'
  };

  const GH_CONFIG = {
    owner: 'royleung313-create',
    repo: 'r-play',
    workflow: 'daily-crawl.yml',
    branch: 'main'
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
    theme: 'park',       // default: park (樂園) | simple (簡約)
    sfxEnabled: false,   // lightweight Web Audio micro-SFX
    jumpinMode: false,   // Option A: expanded 美國冒險樂園 branch explorer

    filters: {
      category: 'all',
      openOnly: false,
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


  // ---------- Lightweight Web Audio Micro-SFX (0KB, Zero MP3) ----------
  const SoundEngine = (() => {
    let ctx = null;

    function getCtx() {
      if (!state.sfxEnabled) return null;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!ctx) ctx = new AudioCtx();
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      return ctx;
    }

    function playTone(freq, duration, type = 'sine', gainPeak = 0.08, delaySec = 0) {
      const c = getCtx();
      if (!c) return;
      try {
        const now = c.currentTime + delaySec;
        const osc = c.createOscillator();
        const gain = c.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
        osc.connect(gain);
        gain.connect(c.destination);
        osc.start(now);
        osc.stop(now + duration + 0.02);
      } catch (e) {}
    }

    return {
      pop() {
        playTone(580, 0.08, 'sine', 0.07, 0);
        playTone(760, 0.06, 'sine', 0.04, 0.03);
      },
      chime() {
        playTone(523.25, 0.14, 'triangle', 0.09, 0);    // C5
        playTone(783.99, 0.18, 'triangle', 0.09, 0.07); // G5
      },
      dice() {
        const notes = [440, 523.25, 659.25, 587.33, 880];
        notes.forEach((f, idx) => {
          playTone(f, idx === 4 ? 0.22 : 0.07, 'triangle', idx === 4 ? 0.1 : 0.06, idx * 0.055);
        });
      },
      fanfare() {
        playTone(523.25, 0.14, 'triangle', 0.08, 0);     // C5
        playTone(659.25, 0.14, 'triangle', 0.08, 0.08);  // E5
        playTone(783.99, 0.22, 'triangle', 0.09, 0.16);  // G5
      }
    };
  })();

  function burstConfetti(anchorEl) {
    if (state.theme !== 'park') return;
    const colors = ['#FF595E', '#FFCA3A', '#8AC926', '#1982C4', '#A855F7', '#FB923C'];
    let cx = window.innerWidth / 2;
    let cy = window.innerHeight * 0.35;
    if (anchorEl && anchorEl.getBoundingClientRect) {
      const rect = anchorEl.getBoundingClientRect();
      cx = rect.left + rect.width / 2;
      cy = rect.top + rect.height / 2;
    }
    for (let i = 0; i < 14; i++) {
      const p = document.createElement('span');
      p.className = 'confetti-piece';
      const angle = (Math.PI * 2 * i) / 14 + (Math.random() - 0.5) * 0.4;
      const dist = 36 + Math.random() * 58;
      p.style.left = `${cx}px`;
      p.style.top = `${cy}px`;
      p.style.background = colors[i % colors.length];
      p.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
      p.style.setProperty('--dy', `${Math.sin(angle) * dist - 14}px`);
      p.style.setProperty('--rot', `${Math.round((Math.random() - 0.5) * 320)}deg`);
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 820);
    }
  }

  function applyThemeAndSfxUi() {
    const isPark = state.theme === 'park';
    document.body.classList.toggle('theme-park', isPark);

    const iconEl = $('#themeToggleIcon');
    const textEl = $('#themeToggleText');
    if (iconEl) iconEl.textContent = isPark ? '🎡' : '✨';
    if (textEl) textEl.textContent = isPark ? '樂園' : '簡約';

    document.querySelectorAll('.popover-theme-opt').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.setTheme === state.theme);
    });

    const sfxIcon = $('#sfxToggleIcon');
    const sfxPill = $('#sfxTogglePill');
    if (sfxIcon) sfxIcon.textContent = state.sfxEnabled ? '🔊' : '🔇';
    if (sfxPill) sfxPill.classList.toggle('on', state.sfxEnabled);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', isPark ? '#FFF9EE' : '#FFFFFF');
    }
  }

  function loadThemeAndSfx() {
    try {
      const savedTheme = localStorage.getItem(LS_KEYS.THEME);
      if (savedTheme === 'park' || savedTheme === 'simple') {
        state.theme = savedTheme;
      }
      const savedSfx = localStorage.getItem(LS_KEYS.SFX);
      if (savedSfx === '1') state.sfxEnabled = true;
      else if (savedSfx === '0') state.sfxEnabled = false;
      else state.sfxEnabled = state.theme === 'park';
    } catch (e) {}
    applyThemeAndSfxUi();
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

  // ---------- Real-Time HKT Opening Hours Evaluator ----------
  function getNowHKTParts() {
    const now = new Date();
    const hkt = new Date(now.getTime() + (8 * 60 + now.getTimezoneOffset()) * 60000);
    return {
      day: hkt.getDay(), // 0=Sun, 1=Mon, ..., 6=Sat
      minutes: hkt.getHours() * 60 + hkt.getMinutes()
    };
  }

  function parseDaySetFromSegment(seg) {
    // Check explicit rest day in parentheses inside this segment, e.g. （週二休館）
    const dayMap = { '日': 0, '一': 1, '二': 2, '三': 3, '四': 4, '五': 5, '六': 6 };
    const closedDays = new Set();
    const restMatch = seg.match(/[（(][^）)]*?週([一二三四五六日])休[^）)]*[）)]/);
    if (restMatch) {
      closedDays.add(dayMap[restMatch[1]]);
    }

    // Remove parenthetical notes before checking active days
    const clean = seg.replace(/[（(][^）)]*[）)]/g, '');

    let days = new Set();
    const hasWeekdayRange = /週[一二三四五六日]|星期[一二三四五六日]|週末|平日/.test(clean);

    if (!hasWeekdayRange || /每日|全日|24\s*小時/.test(clean)) {
      days = new Set([0, 1, 2, 3, 4, 5, 6]);
    } else {
      if (/週末/.test(clean)) {
        days.add(0);
        days.add(6);
      }
      if (/平日/.test(clean)) {
        [1, 2, 3, 4, 5].forEach((d) => days.add(d));
      }

      // Match ranges like 週一至五, 週三至日, 三至日, 四至日, 二至五
      const rangeRe = /(?:週|星期|、)?([一二三四五六日])至([一二三四五六日])/g;
      let rm;
      while ((rm = rangeRe.exec(clean)) !== null) {
        const start = dayMap[rm[1]];
        const end = dayMap[rm[2]];
        let cur = start;
        for (let step = 0; step < 7; step++) {
          days.add(cur);
          if (cur === end) break;
          cur = (cur + 1) % 7;
        }
      }

      // Match explicit listed days like 週一、三、四 or 逢星期六、日
      const listPrefixRe = /(?:週|星期)([一二三四五六日](?:、[一二三四五六日])*)/g;
      let lm;
      while ((lm = listPrefixRe.exec(clean)) !== null) {
        lm[1].split('、').forEach((ch) => {
          if (dayMap[ch] !== undefined) days.add(dayMap[ch]);
        });
      }
    }

    closedDays.forEach((d) => days.delete(d));
    return { days, closedDays };
  }

  function evaluateOpenStatus(hoursText) {
    if (!hoursText || typeof hoursText !== 'string') {
      return { state: 'unknown', isOpen: false, label: null, minutesLeft: null };
    }
    const text = hoursText.trim();
    if (!text || /詳見/.test(text)) {
      return { state: 'unknown', isOpen: false, label: null, minutesLeft: null };
    }

    const { day, minutes } = getNowHKTParts();

    // Global rest-day notice at end of string if whole venue is closed (e.g. "（週二休館）" on single venue)
    const segments = text.split(/[；;]/).map((s) => s.trim()).filter(Boolean);

    // Check if the LAST segment has a rest-day note that applies to the whole venue (when segments are weekday/weekend splits of same venue)
    const globalRestDays = new Set();
    const dayMap = { '日': 0, '一': 1, '二': 2, '三': 3, '四': 4, '五': 5, '六': 6 };
    const isMultiFacility = segments.length > 1 && /公園|泳灘|海濱|遊樂場|爬蟲館|昆蟲|百鳥塔|展館|體驗館|車廂|商場/.test(segments[0]);

    if (!isMultiFacility) {
      const mRest = text.match(/[（(][^）)]*?週([一二三四五六日])休[^）)]*[）)]/);
      if (mRest) globalRestDays.add(dayMap[mRest[1]]);
    }

    if (globalRestDays.has(day)) {
      return { state: 'closed', isOpen: false, label: '🔴 今日休館', minutesLeft: 0 };
    }

    let matchedTodayAnyRule = false;
    let bestOpenMinutesLeft = -1;
    let sawExplicitTime = false;

    for (const seg of segments) {
      // Check 24h / Full-day open facility (e.g. "公園全日開放" or "每日 24 小時開放")
      if (/24\s*小時|全日開放/.test(seg)) {
        const { days } = parseDaySetFromSegment(seg);
        if (days.has(day)) {
          return { state: 'open', isOpen: true, label: '🟢 全日開放', minutesLeft: 9999 };
        }
      }

      // Match HH:MM - HH:MM inside segment (ignore parenthetical secondary note like 16:00 停止入場)
      const mainPart = seg.replace(/[（(][^）)]*[）)]/g, '');
      const timeMatch = mainPart.match(/(\d{1,2}):(\d{2})\s*[-–~至]\s*(\d{1,2}):(\d{2})/);
      // Also handle "公園至 19:00"
      const untilMatch = !timeMatch ? mainPart.match(/至\s*(\d{1,2}):(\d{2})/) : null;

      if (!timeMatch && !untilMatch) continue;
      sawExplicitTime = true;

      const { days } = parseDaySetFromSegment(seg);
      if (!days.has(day)) continue;
      matchedTodayAnyRule = true;

      let startMin = 0;
      let endMin = 1440;
      if (timeMatch) {
        startMin = parseInt(timeMatch[1], 10) * 60 + parseInt(timeMatch[2], 10);
        endMin = parseInt(timeMatch[3], 10) * 60 + parseInt(timeMatch[4], 10);
      } else if (untilMatch) {
        startMin = 7 * 60;
        endMin = parseInt(untilMatch[1], 10) * 60 + parseInt(untilMatch[2], 10);
      }

      if (minutes >= startMin && minutes < endMin) {
        const left = endMin - minutes;
        if (left > bestOpenMinutesLeft) bestOpenMinutesLeft = left;
      }
    }

    if (bestOpenMinutesLeft > 0) {
      if (bestOpenMinutesLeft <= 60) {
        return {
          state: 'closing_soon',
          isOpen: true,
          label: `🟠 剩 ${bestOpenMinutesLeft} 分鐘關門`,
          minutesLeft: bestOpenMinutesLeft
        };
      }
      return { state: 'open', isOpen: true, label: '🟢 營業中', minutesLeft: bestOpenMinutesLeft };
    }

    if (sawExplicitTime) {
      return {
        state: 'closed',
        isOpen: false,
        label: matchedTodayAnyRule ? '🔴 休息中' : '🔴 今日休息',
        minutesLeft: 0
      };
    }

    return { state: 'unknown', isOpen: false, label: null, minutesLeft: null };
  }

  function renderOpenStatusBadge(openStatus) {
    if (!openStatus || !openStatus.label) return '';
    const cls =
      openStatus.state === 'open'
        ? 'open-badge-open'
        : openStatus.state === 'closing_soon'
        ? 'open-badge-soon'
        : 'open-badge-closed';
    return `<span class="open-badge ${cls}">${escapeHtml(openStatus.label)}</span>`;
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


  function isItemFree(item) {
    if (!item) return false;
    const rawText = String(item.price_text || '');
    // Ignore parenthetical secondary notes like （溜冰場門票約 HK$85 起） or （4歲以下免費）
    const mainText = rawText.replace(/[（(][^）)]*[）)]/g, '').trim();
    const hasFeeInMain =
      /(?:HK\$|\$|港幣)\s*[1-9]\d*/i.test(mainText) ||
      /[1-9]\d*\s*元/.test(mainText);
    const hasFreeInMain = /免費|免入場|免門票/.test(mainText);

    // If main price explicitly states a fee without saying free (e.g. "HK$180 起", "HK$50 兩小時"), NEVER treat as free!
    if (hasFeeInMain && !hasFreeInMain) return false;
    return item.price_type === 'free';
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
    if (item && item.is_jumpin_gym) return './assets/covers/jumpin_1.svg';
    const firstCat = (item.categories && item.categories[0]) || 'playroom';
    const seed = String(item.id || item.title || '0');
    let hash = 0;
    for (let i = 0; i < seed.length; i++) {
      hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
    }
    const variant = (hash % 2) + 1; // 1 or 2
    return `./assets/covers/${firstCat}_${variant}.svg`;
  }


  // Frontend real-time photo quality guard: instantly swaps tiny icons (e.g. close.png ✕) or distorted strips to SVG cover
  window.__rplayGuardImg = function (imgEl, fallbackSrc) {
    if (!imgEl || !fallbackSrc) return;
    const src = imgEl.currentSrc || imgEl.src || '';
    if (!/^https?:\/\//i.test(src)) return;
    const w = imgEl.naturalWidth || 0;
    const h = imgEl.naturalHeight || 0;
    const ratio = h > 0 ? w / h : 0;
    if (w < 220 || h < 140 || ratio > 3.6 || ratio < 0.35) {
      imgEl.onload = null;
      imgEl.onerror = null;
      imgEl.src = fallbackSrc;
    }
  };

  function getSafeImageUrl(item) {
    const fallback = getFallbackCover(item);
    const raw = item.image_url;
    if (!raw || typeof raw !== 'string') return fallback;
    const low = raw.toLowerCase();
    // Never show Google News G icon or generic google placeholder logos
    if (
      low.includes('googleusercontent.com') ||
      low.includes('news.google.') ||
      low.includes('gstatic.com') ||
      low.includes('google.com/images')
    ) {
      return fallback;
    }
    return raw;
  }

  function getCleanVenueQuery(item) {
    // Use exact venue_name first so Google Maps opens the exact real place & reviews!
    if (item.venue_name && item.venue_name.trim()) {
      return `${item.venue_name.trim()} ${item.district || ''} 香港`.trim();
    }
    if (item.address && !item.address.includes('詳見')) {
      return `${item.address.trim()} 香港`;
    }
    // Strip promotional prefix/suffix from title as last resort
    const cleanedTitle = (item.title || '')
      .replace(/^【[^】]+】/, '')
      .split(/[：:｜|]/)[0]
      .trim();
    return `${cleanedTitle} ${item.district || ''} 香港`.trim();
  }

  function getGoogleMapsNavUrl(item) {
    if (item.lat && item.lng) {
      return `https://www.google.com/maps/dir/?api=1&destination=${item.lat},${item.lng}`;
    }
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(getCleanVenueQuery(item))}`;
  }

  function getGoogleReviewUrl(item) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(getCleanVenueQuery(item))}`;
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

    const isExplicitJumpinSearch = /冒險樂園|jumpin|彈跳迷宮/.test(q);

    const result = state.activeItems
      .map((item) => {
        const distKm =
          state.userLocation && item.lat && item.lng
            ? haversineKm(state.userLocation.lat, state.userLocation.lng, item.lat, item.lng)
            : null;
        const openStatus = evaluateOpenStatus(item.opening_hours);
        return { ...item, _distKm: distKm, _openStatus: openStatus };
      })
      .filter((item) => {
        // Option A: In Jumpin Gym Mode show ONLY Jumpin Gym branches; in normal mode hide them unless explicitly searched!
        if (state.jumpinMode) {
          if (!item.is_jumpin_gym) return false;
        } else {
          if (item.is_jumpin_gym && !isExplicitJumpinSearch) return false;
          if (f.category !== 'all' && !(item.categories || []).includes(f.category)) return false;
        }
        if (f.openOnly && !item._openStatus.isOpen) return false;
        if (f.indoorOnly && item.indoor_outdoor !== 'indoor' && item.indoor_outdoor !== 'both') return false;
        if (f.freeOnly && !isItemFree(item)) return false;
        if (f.limitedOnly && !item.is_limited) return false;
        if (f.age !== 'all' && !(item.age_groups || []).includes(f.age)) return false;
        if (f.district !== 'all' && item.district !== f.district) return false;
        if (q) {
          const haystack = [
            item.title,
            item.venue_name,
            item.district,
            item.address,
            item.summary,
            item.transport_tip,
            item.price_text,
            ...(item.facilities || []),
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
        const pa = isItemFree(a) ? 0 : (a.price_min > 0 ? a.price_min : 99999);
        const pb = isItemFree(b) ? 0 : (b.price_min > 0 ? b.price_min : 99999);
        return pa - pb;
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
      f.openOnly ||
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
    const isFree = isItemFree(item);
    const fallbackSrc = getFallbackCover(item);

    return `
      <article class="activity-card" data-id="${escapeHtml(item.id)}">
        <div class="card-thumb-wrap">
          <img
            src="${escapeHtml(getSafeImageUrl(item))}"
            alt="${escapeHtml(item.title)}"
            class="card-thumb"
            loading="lazy"
            referrerpolicy="no-referrer"
            onload="window.__rplayGuardImg(this,'${fallbackSrc}');"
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
              ${renderOpenStatusBadge(item._openStatus || evaluateOpenStatus(item.opening_hours))}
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


  function buildJumpinSummaryCardHtml() {
    const f = state.filters;
    if (state.jumpinMode) return '';
    if (f.category !== 'all' && f.category !== 'playroom') return '';
    if (f.freeOnly || f.limitedOnly || f.query.trim() !== '') return '';

    const branches = state.activeItems
      .filter((it) => it.is_jumpin_gym && (f.district === 'all' || it.district === f.district))
      .map((it) => ({
        ...it,
        _distKm:
          state.userLocation && it.lat && it.lng
            ? haversineKm(state.userLocation.lat, state.userLocation.lng, it.lat, it.lng)
            : null,
        _openStatus: evaluateOpenStatus(it.opening_hours)
      }));

    if (branches.length === 0) return '';

    const openCount = branches.filter((b) => b._openStatus.isOpen).length;
    let nearestLine = '';
    if (state.userLocation) {
      const sorted = [...branches].sort((a, b) => (a._distKm ?? 9999) - (b._distKm ?? 9999));
      const nearest = sorted[0];
      if (nearest && nearest._distKm != null) {
        nearestLine = `<div class="jumpin-std-nearest">最近你：${escapeHtml(nearest.venue_name.replace('美國冒險樂園 ', ''))}（約 ${formatDistance(nearest._distKm)}）</div>`;
      }
    }

    const titleText =
      f.district !== 'all'
        ? `美國冒險樂園（${f.district} ${branches.length} 間分店）`
        : `美國冒險樂園（全港 ${branches.length} 間分店）`;
    const subMeta =
      f.district !== 'all'
        ? `📍 ${f.district}各商場分店・親子遊樂・擲彩虹`
        : `📍 全港 18 區分店・彈跳迷宮・親子遊樂`;

    return `
      <article class="jumpin-std-card" id="openJumpinModeCard" role="button" tabindex="0">
        <div class="jumpin-std-thumb">
          <img src="./assets/covers/jumpin_carousel.svg" alt="美國冒險樂園" loading="lazy" />
        </div>
        <div class="jumpin-std-body">
          <div class="jumpin-std-tags">
            <span class="open-badge open-badge-open">🟢 ${openCount} 間營業中</span>
            <span class="tag-pill tag-indoor">室內</span>
            <span class="tag-pill cat-playroom">🎪 親子遊戲</span>
          </div>
          <h3 class="jumpin-std-title">${escapeHtml(titleText)}</h3>
          <div class="jumpin-std-meta">${subMeta}</div>
          ${nearestLine}
          <div class="jumpin-std-action-row">
            <span class="jumpin-std-expand-pill">展開全部分店 →</span>
          </div>
        </div>
      </article>
    `;
  }

  function renderJumpinBanners() {
    const totalBranches = state.activeItems.filter((it) => it.is_jumpin_gym).length;
    const bannerHtml = `
      <div class="jumpin-banner-info">
        <div class="jumpin-banner-title">🎠 美國冒險樂園專區（全港 ${totalBranches} 間分店）</div>
        <div class="jumpin-banner-sub">支援按地區、🟢營業中及附近距離即時搵最近分店</div>
      </div>
      <button type="button" class="jumpin-exit-btn" data-exit-jumpin="1">← 返回全部</button>
    `;

    ['jumpinModeBannerList', 'jumpinModeBannerMap'].forEach((id) => {
      const el = $(`#${id}`);
      if (!el) return;
      if (state.jumpinMode) {
        el.innerHTML = bannerHtml;
        el.classList.remove('hidden');
      } else {
        el.classList.add('hidden');
      }
    });

    const mapJgBtn = $('#mapJumpinBtn');
    const mapJgCount = $('#mapJumpinCount');
    if (mapJgCount) mapJgCount.textContent = String(totalBranches);
    if (mapJgBtn) {
      mapJgBtn.classList.toggle('hidden', state.jumpinMode || totalBranches === 0);
    }
  }

  function enterJumpinMode() {
    state.jumpinMode = true;
    SoundEngine.fanfare();
    renderJumpinBanners();
    renderCurrentTab();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast('🎠 已展開全港美國冒險樂園分店');
  }

  function exitJumpinMode() {
    if (!state.jumpinMode) return;
    state.jumpinMode = false;
    SoundEngine.pop();
    renderJumpinBanners();
    renderCurrentTab();
  }

  function renderListView() {
    renderJumpinBanners();
    const items = getFilteredItems();
    const sortNames = {
      distance: state.userLocation ? '按距離最近' : '推薦排序',
      price_asc: '價錢由低至高',
      newest: '最新上架',
      ending_soon: '即將結束'
    };

    $('#resultCountText').textContent = state.jumpinMode
      ? `找到 ${items.length} 間美國冒險樂園分店（${sortNames[state.filters.sort]}）`
      : `找到 ${items.length} 個親子活動（${sortNames[state.filters.sort]}）`;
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
      const jumpinCard = buildJumpinSummaryCardHtml();
      // Place Option A Jumpin Gym summary card cleanly at top when in 親子遊戲, or after the first 2 featured cards on 全部!
      if (jumpinCard && state.filters.category === 'playroom') {
        listEl.innerHTML = jumpinCard + items.map(createActivityCardHtml).join('');
      } else if (jumpinCard && items.length > 2) {
        const cards = items.map(createActivityCardHtml);
        cards.splice(2, 0, jumpinCard);
        listEl.innerHTML = cards.join('');
      } else {
        listEl.innerHTML = jumpinCard + items.map(createActivityCardHtml).join('');
      }
      const openJgBtn = $('#openJumpinModeCard');
      if (openJgBtn) {
        openJgBtn.addEventListener('click', enterJumpinMode);
      }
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
    const isFree = isItemFree(item);

    card.innerHTML = `
      <div class="map-preview-top">
        <img
          src="${escapeHtml(getSafeImageUrl(item))}"
          alt="${escapeHtml(item.title)}"
          class="map-preview-img"
          referrerpolicy="no-referrer"
          onload="window.__rplayGuardImg(this,'${fallbackSrc}');"
            onerror="this.onerror=null;this.src='${fallbackSrc}';"
        />
        <div class="map-preview-info">
          <div class="map-preview-title-row">
            <h4 class="map-preview-title">${escapeHtml(item.title)}</h4>
            <button type="button" class="map-preview-close" id="closeMapPreviewBtn">✕</button>
          </div>
          <div class="card-badges" style="margin-bottom:4px;">
            ${renderOpenStatusBadge(item._openStatus || evaluateOpenStatus(item.opening_hours))}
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

  // ---------- GPS Geolocation (Toggleable On/Off) ----------
  function clearUserLocation() {
    state.userLocation = null;
    $('#gpsDot').classList.remove('active');
    $('#gpsHeaderBtn').classList.remove('active');
    $('#gpsHeaderText').textContent = '定位';
    if (state.map && state.userMarker) {
      state.map.removeLayer(state.userMarker);
      state.userMarker = null;
    }
    showToast('已關閉附近定位');
    renderCurrentTab();
  }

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
        $('#gpsHeaderBtn').classList.add('active');
        $('#gpsHeaderText').textContent = '已定位 ✕';
        showToast('📍 已更新位置（再按一下可關閉定位）');
        renderCurrentTab();
        if (state.map) {
          drawUserLocationOnMap();
          if (centerMap) {
            state.map.setView([state.userLocation.lat, state.userLocation.lng], 13, { animate: true });
          }
        }
      },
      () => {
        $('#gpsDot').classList.remove('active');
        $('#gpsHeaderBtn').classList.remove('active');
        $('#gpsHeaderText').textContent = '定位';
        showToast('未能取得定位權限，可喺「篩選」手動揀 18 區');
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  }

  // ---------- Activity Detail Modal ----------
  const NEWS_MEDIA_DOMAINS = [
    'hket.com', 'hk01.com', 'sundaykiss.com', 'weekendhk.com', 'etnet.com.hk',
    'ulifestyle.com.hk', 'ohpama.com', 'stheadline.com', 'mingpao.com',
    'am730.com.hk', 'orientalsunday.hk', 'gotrip.hk', 'news.google.com',
    'yahoo.com', 'timable.com', 'bastillepost.com', 'orangenews.hk', 'skypost.hk'
  ];

  const NEWS_MEDIA_NAMES = [
    '經濟日報', 'HKET', 'TOPick', 'HK01', '香港01', 'Sunday Kiss', '新假期',
    '經濟通', 'etnet', 'U Lifestyle', 'Oh!爸媽', '星島', '明報', 'am730', 'Yahoo', '東方新地'
  ];

  function isNewsMediaUrl(url) {
    if (!url) return false;
    const low = url.toLowerCase();
    return NEWS_MEDIA_DOMAINS.some((d) => low.includes(d));
  }

  function isMediaPublisherName(name) {
    if (!name) return false;
    return NEWS_MEDIA_NAMES.some((n) => name.includes(n));
  }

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

    const rawOrganizer = (contact.organizer || '').trim();
    const showOrganizer = rawOrganizer && !isMediaPublisherName(rawOrganizer) ? rawOrganizer : null;

    // Only use explicit booking_url or non-empty source_url
    const rawBookingUrl = contact.booking_url || item.source_url || '';
    const bookingUrl = isSafeHttpUrl(rawBookingUrl) ? rawBookingUrl : '';
    const bookingIsNews = isNewsMediaUrl(bookingUrl);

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

    const organizerLine = showOrganizer
      ? `<div class="detail-info-row"><span class="detail-info-icon">🏢</span><span><strong>主辦/商戶：</strong>${escapeHtml(showOrganizer)}</span></div>`
      : '';

    const phoneInfoLine = phoneHref
      ? `<div class="detail-info-row"><span class="detail-info-icon">📞</span><span><strong>查詢電話：</strong><a href="${phoneHref}" style="color:#E52521;font-weight:700;text-decoration:none;">${escapeHtml(contact.phone)}</a></span></div>`
      : '';

    // Decide primary CTA button cleanly:
    // Case 1: Official booking/website link -> Red "立即報名 / 官網詳情" or "前往官方頁面"
    // Case 2: No website, has phone (e.g. fish rafts) -> Red "📞 致電預約 / 查詢"
    // Case 3: Media article link -> Dark slate "📰 查看媒體報導 / 活動介紹" (honest, zero confusion!)
    let primaryBtnHtml = '';
    let phoneUsedAsPrimary = false;

    if (bookingUrl && !bookingIsNews) {
      const lbl = isItemFree(item) ? '🌐 前往官方頁面 / 活動詳情' : '🎟️ 立即報名 / 官網詳情';
      primaryBtnHtml = `<a href="${escapeHtml(bookingUrl)}" target="_blank" rel="noopener" class="btn-book-primary">${lbl}</a>`;
    } else if (!bookingUrl && phoneHref) {
      phoneUsedAsPrimary = true;
      primaryBtnHtml = `<a href="${phoneHref}" class="btn-book-phone-primary"><span>📞</span> 致電預約 / 查詢（${escapeHtml(contact.phone)}）</a>`;
    } else if (bookingUrl && bookingIsNews) {
      primaryBtnHtml = `<a href="${escapeHtml(bookingUrl)}" target="_blank" rel="noopener" class="btn-book-article"><span>📰</span> 查看媒體報導 / 活動介紹</a>`;
    }

    // Secondary contact buttons (only verified/valid channels)
    const channelBtns = [];
    if (merchantWaUrl) {
      channelBtns.push(`<a href="${merchantWaUrl}" target="_blank" rel="noopener" class="contact-chip-btn chip-wa-merchant"><span>💬</span> WhatsApp 商家</a>`);
    }
    if (phoneHref && !phoneUsedAsPrimary) {
      channelBtns.push(`<a href="${phoneHref}" class="contact-chip-btn chip-phone"><span>📞</span> 致電查詢</a>`);
    }
    if (fbUrl) {
      channelBtns.push(`<a href="${escapeHtml(fbUrl)}" target="_blank" rel="noopener" class="contact-chip-btn chip-fb"><span>📘</span> Facebook</a>`);
    }
    if (igUrl) {
      channelBtns.push(`<a href="${escapeHtml(igUrl)}" target="_blank" rel="noopener" class="contact-chip-btn chip-ig"><span>📸</span> Instagram</a>`);
    }

    const hasContactBox = Boolean(primaryBtnHtml || channelBtns.length);
    const contactHeaderTitle = bookingIsNews && !phoneHref && !merchantWaUrl && !fbUrl && !igUrl
      ? '📰 活動報導與詳情'
      : '📩 預約報名 / 聯絡商家';
    const contactHeaderRight = showOrganizer
      ? `<span class="contact-organizer-name">${escapeHtml(showOrganizer)}</span>`
      : (bookingIsNews ? `<span class="media-notice-pill">新聞媒體介紹</span>` : '');

    $('#detailModalBody').innerHTML = `
      <img
        src="${escapeHtml(getSafeImageUrl(item))}"
        alt="${escapeHtml(item.title)}"
        class="detail-hero"
        referrerpolicy="no-referrer"
        onload="window.__rplayGuardImg(this,'${fallbackSrc}');"
            onerror="this.onerror=null;this.src='${fallbackSrc}';"
      />
      <div class="detail-inner">
        <div class="card-badges" style="margin-bottom:8px;">
          ${renderOpenStatusBadge(evaluateOpenStatus(item.opening_hours))}
          ${buildIndoorBadge(item.indoor_outdoor)}
          ${catsHtml}
          <span class="badge badge-age">適合 ${escapeHtml(item.age_text || '全齡')}</span>
        </div>
        <h2 class="detail-title">${escapeHtml(item.title)}</h2>
        <div class="price-tag ${isItemFree(item) ? 'free' : ''}" style="font-size:17px;">
          ${escapeHtml(item.price_text)}
        </div>

        <div class="detail-info-grid">
          ${organizerLine}
          <div class="detail-info-row"><span class="detail-info-icon">📍</span><span><strong>地址：</strong>${escapeHtml(item.district)} · ${escapeHtml(item.address)}</span></div>
          <div class="detail-info-row"><span class="detail-info-icon">🚇</span><span><strong>交通/泊車：</strong>${escapeHtml(item.transport_tip || '建議用 Google Maps 查閱最新路線')}</span></div>
          <div class="detail-info-row"><span class="detail-info-icon">🕒</span><span><strong>時間：</strong>${escapeHtml(item.opening_hours)}</span></div>
          ${phoneInfoLine}
          ${dateLine}
        </div>

        <p class="detail-summary">${escapeHtml(item.summary)}</p>

        ${hasContactBox ? `
          <div class="contact-box">
            <div class="contact-box-header">
              <span class="contact-box-title">${contactHeaderTitle}</span>
              ${contactHeaderRight}
            </div>
            ${primaryBtnHtml}
            ${channelBtns.length ? `<div class="contact-channels-row">${channelBtns.join('')}</div>` : ''}
          </div>
        ` : ''}

        <!-- NAVIGATION & REVIEWS -->
        <div class="detail-section-label">前往地點與評價</div>
        <div class="detail-action-row">
          <a href="${getGoogleMapsNavUrl(item)}" target="_blank" rel="noopener" class="detail-action-btn btn-gmap-outline">
            <span>📍</span> Google Maps 導航
          </a>
          <a href="${getGoogleReviewUrl(item)}" target="_blank" rel="noopener" class="detail-action-btn btn-greview">
            <span>⭐</span> Google看地點/評分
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
          <span>資料來源：${isSafeHttpUrl(item.source_url) ? `<a href="${escapeHtml(item.source_url)}" target="_blank" rel="noopener" style="color:#52525B;">${escapeHtml(item.source_name)}</a>` : escapeHtml(item.source_name || 'R! Play')}</span>
          <button type="button" class="report-btn" id="detailReportBtn">回報資料有誤 / 已結業</button>
        </div>
      </div>
    `;

    $('#detailModalBackdrop').classList.remove('hidden');

    $('#detailFavBtn').addEventListener('click', () => {
      toggleFavorite(item.id, $('#detailFavBtn'));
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
        bookingUrl ? `🔗 詳情：${bookingUrl}` : '',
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
  function toggleFavorite(id, anchorEl = null) {
    if (state.favorites.has(id)) {
      state.favorites.delete(id);
      SoundEngine.pop();
      showToast('已取消收藏');
    } else {
      state.favorites.add(id);
      SoundEngine.chime();
      burstConfetti(anchorEl);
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

  // ---------- Hidden Admin Monitor (Stealth 3-Tap OR 1.5s Long-Press) ----------
  let logoTapCount = 0;
  let logoTapTimer = null;
  let crawlPollTimer = null;
  let crawlUiState = {
    busy: false,
    message: '',
    showTokenForm: false
  };

  function handleLogoTap() {
    logoTapCount++;
    clearTimeout(logoTapTimer);

    if (logoTapCount >= 3) {
      logoTapCount = 0;
      openAdminMonitor();
      return;
    }

    // Intentionally do nothing on 1-2 taps so the logo stays completely stealth
    logoTapTimer = setTimeout(() => {
      logoTapCount = 0;
    }, 1500);
  }

  function getSavedGhPat() {
    try {
      return (localStorage.getItem(LS_KEYS.GH_PAT) || '').trim();
    } catch (e) {
      return '';
    }
  }

  function setSavedGhPat(token) {
    try {
      if (token) localStorage.setItem(LS_KEYS.GH_PAT, token.trim());
      else localStorage.removeItem(LS_KEYS.GH_PAT);
    } catch (e) {}
  }

  function stopCrawlPolling() {
    if (crawlPollTimer) {
      clearInterval(crawlPollTimer);
      crawlPollTimer = null;
    }
  }

  function updateAdminCrawlStatusUi(msgHtml, busy) {
    crawlUiState.message = msgHtml;
    if (typeof busy === 'boolean') crawlUiState.busy = busy;
    const logEl = $('#adminCrawlLog');
    if (logEl) {
      logEl.innerHTML = msgHtml;
      logEl.classList.toggle('hidden', !msgHtml);
    }
    const btn = $('#adminTriggerCrawlBtn');
    if (btn) {
      btn.disabled = crawlUiState.busy;
      btn.innerHTML = crawlUiState.busy ? '⏳ 爬蟲執行中...' : '🚀 一鍵立即重爬';
    }
  }

  async function refreshLiveDataFromServer(silent = false) {
    await loadData();
    renderCurrentTab();
    if (!$('#adminModalBackdrop').classList.contains('hidden')) {
      openAdminMonitor();
    }
    if (!silent) showToast('🔄 已重新載入最新活動資料');
  }

  async function triggerGitHubCrawl() {
    const token = getSavedGhPat();
    if (!token) {
      crawlUiState.showTokenForm = true;
      openAdminMonitor();
      showToast('請先輸入本機 GitHub Token');
      return;
    }

    stopCrawlPolling();
    const triggerTimeMs = Date.now();
    updateAdminCrawlStatusUi('🚀 正在向 GitHub Actions 發送重爬指令...', true);

    try {
      const dispatchUrl = `https://api.github.com/repos/${GH_CONFIG.owner}/${GH_CONFIG.repo}/actions/workflows/${GH_CONFIG.workflow}/dispatches`;
      const res = await fetch(dispatchUrl, {
        method: 'POST',
        headers: {
          Accept: 'application/vnd.github+json',
          Authorization: `Bearer ${token}`,
          'X-GitHub-Api-Version': '2022-11-28',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ ref: GH_CONFIG.branch })
      });

      if (res.status === 204 || res.ok) {
        updateAdminCrawlStatusUi('✅ 已觸發重爬！GitHub Actions 正在排隊啟動（約需 45–90 秒，可留喺呢頁睇進度或直接關閉）。', true);
        startCrawlStatusPolling(token, triggerTimeMs);
      } else if (res.status === 401 || res.status === 403) {
        updateAdminCrawlStatusUi(`❌ 權限不足 (HTTP ${res.status})：請確認 Token 未過期，且已勾選 <strong>r-play → Actions: Read and write</strong>。`, false);
      } else {
        const errText = await res.text().catch(() => '');
        updateAdminCrawlStatusUi(`❌ 觸發失敗 (HTTP ${res.status})：${escapeHtml(errText.slice(0, 120))}`, false);
      }
    } catch (err) {
      updateAdminCrawlStatusUi(`❌ 網絡連線錯誤：${escapeHtml(err.message || String(err))}`, false);
    }
  }

  function startCrawlStatusPolling(token, triggerTimeMs) {
    stopCrawlPolling();
    let ticks = 0;

    const checkRun = async () => {
      ticks++;
      if (ticks > 30) {
        stopCrawlPolling();
        updateAdminCrawlStatusUi('⏱️ 監察超時，請按「刷新資料」查看最新結果。', false);
        return;
      }

      try {
        const runsUrl = `https://api.github.com/repos/${GH_CONFIG.owner}/${GH_CONFIG.repo}/actions/workflows/${GH_CONFIG.workflow}/runs?per_page=1&_t=${Date.now()}`;
        const res = await fetch(runsUrl, {
          headers: {
            Accept: 'application/vnd.github+json',
            Authorization: `Bearer ${token}`,
            'X-GitHub-Api-Version': '2022-11-28'
          }
        });
        if (!res.ok) return;
        const data = await res.json();
        const run = (data.workflow_runs || [])[0];
        if (!run) return;

        const createdMs = new Date(run.created_at).getTime();
        if (createdMs < triggerTimeMs - 15000) {
          updateAdminCrawlStatusUi(`⏳ GitHub Actions 正在排隊啟動新任務...（第 ${ticks} 次檢查）`, true);
          return;
        }

        if (run.status === 'queued' || run.status === 'waiting') {
          updateAdminCrawlStatusUi(`⏳ 任務 #${run.run_number} 排隊中...`, true);
        } else if (run.status === 'in_progress') {
          updateAdminCrawlStatusUi(`🕷️ 任務 #${run.run_number} 執行中：正在爬蟲、AI 清洗同更新 JSON...`, true);
        } else if (run.status === 'completed') {
          stopCrawlPolling();
          if (run.conclusion === 'success') {
            updateAdminCrawlStatusUi(`✅ 任務 #${run.run_number} 爬蟲完成！正等待 Cloudflare Pages 自動發佈（約 25 秒後自動刷新）...`, false);
            setTimeout(() => {
              refreshLiveDataFromServer(false);
            }, 25000);
          } else {
            updateAdminCrawlStatusUi(`⚠️ 任務 #${run.run_number} 結束（狀態：${escapeHtml(run.conclusion || 'failed')}），請去 GitHub Actions 查看記錄。`, false);
          }
        }
      } catch (e) {}
    };

    crawlPollTimer = setInterval(checkRun, 8000);
    setTimeout(checkRun, 4500);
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
    const savedPat = getSavedGhPat();
    const showForm = !savedPat || crawlUiState.showTokenForm;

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

    const crawlControlHtml = showForm
      ? `
        <div style="font-size:12px;color:#A1A1AA;line-height:1.5;">
          貼上只限 <code style="color:#FDE047;">r-play</code>（<strong>Actions: Read and write</strong>）嘅 GitHub Token，之後即可喺呢度一按重爬（只存於本機瀏覽器，絕不上傳 GitHub）。
        </div>
        <input
          type="password"
          id="adminGhPatInput"
          class="admin-token-input"
          placeholder="貼上 github_pat_... 或 ghp_..."
          value="${escapeHtml(savedPat)}"
          autocomplete="off"
        />
        <div class="admin-action-row">
          <button type="button" id="adminSavePatBtn" class="admin-crawl-btn">💾 儲存本機金鑰</button>
          ${savedPat ? '<button type="button" id="adminCancelPatBtn" class="admin-sub-btn">取消</button>' : ''}
        </div>
      `
      : `
        <div class="admin-action-row">
          <button type="button" id="adminTriggerCrawlBtn" class="admin-crawl-btn" ${crawlUiState.busy ? 'disabled' : ''}>
            ${crawlUiState.busy ? '⏳ 爬蟲執行中...' : '🚀 一鍵立即重爬'}
          </button>
          <button type="button" id="adminReloadDataBtn" class="admin-sub-btn">🔄 刷新資料</button>
        </div>
        <div id="adminCrawlLog" class="admin-crawl-log ${crawlUiState.message ? '' : 'hidden'}">${crawlUiState.message}</div>
        <div class="admin-tiny-links">
          <span>🔑 本機 Token 已綁定（${escapeHtml(savedPat.slice(0, 8))}•••）</span>
          <span>
            <button type="button" id="adminEditPatBtn" class="admin-link-btn">更換</button>
            ·
            <button type="button" id="adminClearPatBtn" class="admin-link-btn" style="color:#F87171;">清除</button>
          </span>
        </div>
      `;

    $('#adminContent').innerHTML = `
      <div class="admin-card">
        <h4>⚡ 手動控制中心（免開 GitHub）</h4>
        ${crawlControlHtml}
      </div>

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
            <div>
              <div>${escapeHtml(node.name)} <small style="color:#71717A;">(${escapeHtml(node.role)})</small></div>
              ${node.ok_count ? `<div style="font-size:11px;color:#4ADE80;margin-top:2px;">成功清洗 ${node.ok_count} 批</div>` : ''}
              ${node.error ? `<div style="font-size:11px;color:#F87171;margin-top:2px;">提示：${escapeHtml(node.error)}</div>` : ''}
            </div>
            <span style="flex-shrink:0;">${node.latency_ms ? node.latency_ms + 'ms ' : ''}${statusBadge(node.status)}</span>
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
        <h4>🚨 結業偵測雷達（免費官網＋新聞掃描）</h4>
        ${(s.closure_alerts && s.closure_alerts.length)
          ? s.closure_alerts
              .map(
                (al) => `
              <div class="admin-kv" style="flex-direction:column;align-items:flex-start;gap:4px;">
                <div style="font-weight:800;color:#FBBF24;">⚠️ ${escapeHtml(al.venue_name)} <small style="color:#A1A1AA;">(${escapeHtml(al.reason)})</small></div>
                <div style="font-size:11.5px;color:#D4D4D8;">${escapeHtml(al.news_title || '')}</div>
                <div style="display:flex;gap:10px;font-size:11.5px;margin-top:2px;">
                  ${al.news_url ? `<a href="${escapeHtml(al.news_url)}" target="_blank" rel="noopener" style="color:#38BDF8;">查看原文 ↗</a>` : ''}
                  <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(al.venue_name + ' 香港')}" target="_blank" rel="noopener" style="color:#4ADE80;">Google Maps 核實營業狀態 ↗</a>
                </div>
              </div>`
              )
              .join('')
          : '<div style="font-size:12px;color:#4ADE80;">✅ 全部常駐餐廳及場地暫無結業異常</div>'}
      </div>

      <div class="admin-card">
        <h4>🚩 用家回報有誤 / 結業紀錄（本機暫存）</h4>
        ${reportsHtml}
      </div>
    `;

    // Bind admin crawl controls
    const saveBtn = $('#adminSavePatBtn');
    if (saveBtn) {
      saveBtn.addEventListener('click', () => {
        const val = ($('#adminGhPatInput')?.value || '').trim();
        if (!val) {
          showToast('請貼上有效嘅 GitHub Token');
          return;
        }
        setSavedGhPat(val);
        crawlUiState.showTokenForm = false;
        showToast('🔑 已安全儲存於本機裝置');
        openAdminMonitor();
      });
    }

    const cancelBtn = $('#adminCancelPatBtn');
    if (cancelBtn) {
      cancelBtn.addEventListener('click', () => {
        crawlUiState.showTokenForm = false;
        openAdminMonitor();
      });
    }

    const triggerBtn = $('#adminTriggerCrawlBtn');
    if (triggerBtn) {
      triggerBtn.addEventListener('click', triggerGitHubCrawl);
    }

    const reloadBtn = $('#adminReloadDataBtn');
    if (reloadBtn) {
      reloadBtn.addEventListener('click', () => refreshLiveDataFromServer(false));
    }

    const editBtn = $('#adminEditPatBtn');
    if (editBtn) {
      editBtn.addEventListener('click', () => {
        crawlUiState.showTokenForm = true;
        openAdminMonitor();
      });
    }

    const clearBtn = $('#adminClearPatBtn');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        stopCrawlPolling();
        setSavedGhPat('');
        crawlUiState.message = '';
        crawlUiState.busy = false;
        crawlUiState.showTokenForm = true;
        showToast('已清除本機 GitHub Token');
        openAdminMonitor();
      });
    }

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
      renderJumpinBanners();
      initMapIfNeeded();
      renderMapMarkers(getFilteredItems());
    } else if (state.currentView === 'favorites') {
      renderFavoritesView();
    } else if (state.currentView === 'plan') {
      renderPlanView();
    }
  }

  function resetAllFilters() {
    state.jumpinMode = false;
    state.filters = {
      category: 'all',
      openOnly: false,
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
    // Secret Monitor on Top-Left R! Logo: 3 Rapid Taps OR 1.5s Long Press (iPhone friendly!)
    const logoBtn = $('#brandLogoBtn');
    let longPressTimer = null;
    let longPressTriggered = false;

    const startLongPress = () => {
      longPressTriggered = false;
      clearTimeout(longPressTimer);
      longPressTimer = setTimeout(() => {
        longPressTriggered = true;
        openAdminMonitor();
      }, 1500);
    };
    const cancelLongPress = () => {
      clearTimeout(longPressTimer);
    };

    logoBtn.addEventListener('pointerdown', startLongPress);
    logoBtn.addEventListener('pointerup', cancelLongPress);
    logoBtn.addEventListener('pointerleave', cancelLongPress);
    logoBtn.addEventListener('pointercancel', cancelLongPress);
    logoBtn.addEventListener('contextmenu', (e) => e.preventDefault());
    logoBtn.addEventListener('click', (e) => {
      if (longPressTriggered) {
        e.preventDefault();
        longPressTriggered = false;
        return;
      }
      handleLogoTap();
    });
    $('#closeAdminBtn').addEventListener('click', () => $('#adminModalBackdrop').classList.add('hidden'));
    $('#adminModalBackdrop').addEventListener('click', (e) => {
      if (e.target.id === 'adminModalBackdrop') $('#adminModalBackdrop').classList.add('hidden');
    });

    // Appearance Popover (Theme「樂園 / 簡約」+ Micro-SFX Switch)
    const appearanceBtn = $('#appearanceMenuBtn');
    const appearancePopover = $('#appearancePopover');
    const closeAppearancePopover = () => {
      if (!appearancePopover || !appearanceBtn) return;
      appearancePopover.classList.add('hidden');
      appearanceBtn.setAttribute('aria-expanded', 'false');
    };

    if (appearanceBtn && appearancePopover) {
      appearanceBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const willOpen = appearancePopover.classList.contains('hidden');
        appearancePopover.classList.toggle('hidden', !willOpen);
        appearanceBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        SoundEngine.pop();
      });

      document.querySelectorAll('.popover-theme-opt').forEach((btn) => {
        btn.addEventListener('click', () => {
          const nextTheme = btn.dataset.setTheme;
          if (!nextTheme || nextTheme === state.theme) {
            closeAppearancePopover();
            return;
          }
          state.theme = nextTheme;
          try { localStorage.setItem(LS_KEYS.THEME, state.theme); } catch (e) {}
          if (state.theme === 'park' && localStorage.getItem(LS_KEYS.SFX) !== '0') {
            state.sfxEnabled = true;
          }
          applyThemeAndSfxUi();
          closeAppearancePopover();
          if (state.theme === 'park') {
            SoundEngine.fanfare();
            burstConfetti(appearanceBtn);
            showToast('🎡 已切換「樂園」歡樂主題');
          } else {
            SoundEngine.pop();
            showToast('✨ 已切換「簡約」清爽主題');
          }
        });
      });

      const sfxToggleRow = $('#sfxToggleRow');
      if (sfxToggleRow) {
        sfxToggleRow.addEventListener('click', () => {
          state.sfxEnabled = !state.sfxEnabled;
          try { localStorage.setItem(LS_KEYS.SFX, state.sfxEnabled ? '1' : '0'); } catch (e) {}
          applyThemeAndSfxUi();
          if (state.sfxEnabled) {
            SoundEngine.chime();
            showToast('🔊 已開啟輕巧互動音效');
          } else {
            showToast('🔇 已靜音');
          }
        });
      }

      document.addEventListener('click', (e) => {
        if (!e.target.closest('#appearanceMenuWrap')) {
          closeAppearancePopover();
        }
      });
    }

    // Map View Top-Left Quick Jumpin Gym Expand Button
    const mapJumpinBtn = $('#mapJumpinBtn');
    if (mapJumpinBtn) {
      mapJumpinBtn.addEventListener('click', () => {
        enterJumpinMode();
      });
    }

    // Delegated Exit Button for Jumpin Gym Mode Banners (List & Map)
    document.addEventListener('click', (e) => {
      if (e.target.closest('[data-exit-jumpin]')) {
        exitJumpinMode();
      }
    });

    // Random Dice Picker ("今日去邊好？")
    $('#diceBtn').addEventListener('click', () => {
      const items = getFilteredItems();
      if (items.length === 0) {
        showToast('目前篩選條件冇活動可以抽，試下重設篩選！');
        return;
      }
      const picked = items[Math.floor(Math.random() * items.length)];
      SoundEngine.dice();
      burstConfetti($('#diceBtn'));
      showToast(`🎲 今日推介：${picked.title}`);
      openDetailModal(picked.id);
    });

    // GPS Buttons
    $('#gpsHeaderBtn').addEventListener('click', () => {
      if (state.userLocation) {
        clearUserLocation();
      } else {
        locateUser(state.currentView === 'map');
      }
    });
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
      state.jumpinMode = false;
      state.filters.category = btn.dataset.cat;
      SoundEngine.pop();
      renderCategoryStrip();
      renderCurrentTab();
    });

    // Quick Filter Pills
    $$('.quick-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.quick;
        if (key === 'open') state.filters.openOnly = !state.filters.openOnly;
        if (key === 'indoor') state.filters.indoorOnly = !state.filters.indoorOnly;
        if (key === 'free') state.filters.freeOnly = !state.filters.freeOnly;
        if (key === 'limited') state.filters.limitedOnly = !state.filters.limitedOnly;
        btn.classList.toggle('active');
        SoundEngine.pop();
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
          toggleFavorite(favBtn.dataset.id, favBtn);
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
    loadThemeAndSfx();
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