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
    { id: 'fishing', label: '親子魚排', emoji: '🎣', color: '#0284C7' },
    { id: 'deals', label: '商場優惠', emoji: '🏷️', color: '#E11D48' },
    { id: 'park', label: '戶外公園', emoji: '🌳', color: '#0D9488' },
    { id: 'exhibition', label: '展覽博物', emoji: '🏛️', color: '#4F46E5' }
  ];

  // Fallback data ONLY used when user double-clicks index.html via file:// protocol
  const LOCAL_FILE_FALLBACK_ACTIVITIES = {"updated_at": "2026-12-12T12:50:00+08:00", "items": [{"id": "eg-tai-tong-ecopark", "venue_name": "大棠有機生態園", "title": "元朗大棠有機生態園：親親草泥馬山羊 + 親子燒烤場", "categories": ["farm", "bbq"], "indoor_outdoor": "outdoor", "price_type": "paid", "price_min": 90, "price_text": "HK$90 起（入場+套票）", "district": "元朗區", "address": "元朗大棠山道 11 號", "transport_tip": "港鐵朗屏站轉乘 K66 巴士・園內設大型收費停車場", "lat": 22.4193, "lng": 114.0185, "opening_hours": "每日 09:00 - 18:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "元朗老牌大型親子農莊，可以近距離餵羊仔同草泥馬、坐牛牛車、任玩繩網陣，仲有戶外燒烤場同季節限定摘士多啤梨。", "source_name": "香港親子農莊名單", "source_url": "https://ttlv.hk/", "contact": {"organizer": "大棠有機生態園", "booking_url": "https://ttlv.hk/", "phone": "2470 2201", "whatsapp": null, "facebook": "https://www.facebook.com/TaiTongOrganicEcoPark/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-butterfly-valley", "venue_name": "蝶豆花園", "title": "大埔蝶豆花園：澳洲羊駝親親體驗 + 天鵝湖觀光船", "categories": ["farm", "diy"], "indoor_outdoor": "outdoor", "price_type": "paid", "price_min": 150, "price_text": "小童 HK$150 / 成人 HK$200 起", "district": "大埔區", "address": "大埔鳳園路 8 號", "transport_tip": "港鐵大埔墟站乘 20P 專線小巴至田心村落車・設收費車位", "lat": 22.4631, "lng": 114.1795, "opening_hours": "每日 10:00 - 18:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "大埔人氣打卡親子農莊，主打零距離餵飼澳洲草泥馬、踩天鵝腳踏船、玩充氣彈床同手工蝶豆花特飲 DIY。", "source_name": "香港親子農莊名單", "source_url": "https://butterfly-valley.com/", "contact": {"organizer": "蝶豆花園 Butterfly Valley", "booking_url": "https://butterfly-valley.com/", "phone": "6583 5111", "whatsapp": "85265835111", "facebook": "https://www.facebook.com/butterflyvalleyhk/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-pineapple-land", "venue_name": "有機薈低碳農莊 菠蘿園", "title": "錦田有機薈低碳農莊（菠蘿園）：草泥馬互動 + 菠蘿包烘焙", "categories": ["farm", "cooking"], "indoor_outdoor": "outdoor", "price_type": "paid", "price_min": 150, "price_text": "HK$150 起（含草泥馬飼料/套票）", "district": "元朗區", "address": "元朗錦田四排石村", "transport_tip": "港鐵錦上路站 A 出口步行 3 分鐘即達・交通最方便農莊", "lat": 22.4357, "lng": 114.0638, "opening_hours": "每日 10:00 - 18:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "全港最就腳嘅親子農莊！錦上路站行 3 分鐘就到，有澳洲羊駝互動區、網繩沙池、菠蘿主題打卡位同親子菠蘿包 DIY 班。", "source_name": "香港親子農莊名單", "source_url": "https://www.gogreenlife.com.hk/", "contact": {"organizer": "有機薈低碳農莊（菠蘿園）", "booking_url": "https://www.gogreenlife.com.hk/", "phone": "5579 2178", "whatsapp": "85255792178", "facebook": "https://www.facebook.com/gogreenlife.hk/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-bunny-wonderland", "venue_name": "小白兔音樂農莊", "title": "元朗小白兔音樂農莊：10萬呎大草地 + 28種放電設施 + 餵兔仔", "categories": ["farm", "bbq"], "indoor_outdoor": "outdoor", "price_type": "paid", "price_min": 80, "price_text": "HK$80 起（設套票及 BBQ 套餐）", "district": "元朗區", "address": "元朗八鄉橫台山永寧里 1 號", "transport_tip": "港鐵錦上路站轉乘的士約 8 分鐘・場外設泊車位", "lat": 22.4375, "lng": 114.0888, "opening_hours": "週二至五 11:00 - 18:00；週末及公眾假期 10:30 - 18:00（週一休息）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "佔地逾十萬呎大草地，設有繩網陣、海盜船滑梯、木製鞦韆、彈床、小動物餵飼區（兔仔、盾臂龜）及戶外 BBQ 場。", "source_name": "香港親子農莊名單", "source_url": "https://www.facebook.com/bunnywonderlandhk/", "contact": {"organizer": "小白兔音樂農莊 Bunny Wonderland", "booking_url": "https://www.facebook.com/bunnywonderlandhk/", "phone": "5546 1226", "whatsapp": "85255461226", "facebook": "https://www.facebook.com/bunnywonderlandhk/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-long-ping-strawberry", "venue_name": "朗屏士多啤梨葡萄園", "title": "元朗朗屏士多啤梨葡萄園：免費入場即摘日本士多啤梨 + 餵羊", "categories": ["farm"], "indoor_outdoor": "outdoor", "price_type": "free", "price_min": 0, "price_text": "免費入場（採摘按磅計費）", "district": "元朗區", "address": "元朗大棠路大棠村（牌坊後面球場側）", "transport_tip": "港鐵朗屏站轉乘 K66 巴士至大棠山道落車步行 5 分鐘", "lat": 22.4239, "lng": 114.0226, "opening_hours": "每日 08:00 - 18:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "免入場費人氣果園！冬季可以親手摘多款日本品種士多啤梨，春夏有提子同車厘茄，場內仲可以餵山羊仔。", "source_name": "香港親子農莊名單", "source_url": "https://www.yl.hk/lpsb/", "contact": {"organizer": "朗屏士多啤梨葡萄園", "booking_url": "https://www.yl.hk/lpsb/", "phone": "9251 8926", "whatsapp": "85292518926", "facebook": "https://www.facebook.com/lpsb.hk/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-kadoorie-farm", "venue_name": "嘉道理農場暨植物園", "title": "大埔嘉道理農場暨植物園：親親野生動物 + 山間自然探索", "categories": ["farm", "park"], "indoor_outdoor": "outdoor", "price_type": "paid", "price_min": 25, "price_text": "小童 HK$25 / 成人 HK$50（4歲以下免費）", "district": "大埔區", "address": "大埔林錦公路", "transport_tip": "港鐵大埔墟站或太和站乘 64K 巴士直達門外", "lat": 22.4329, "lng": 114.1173, "opening_hours": "每日 09:30 - 17:00（16:00 停止入場）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "超高性價比自然教育農莊！可以近距離睇豬仔、猛禽、爬行動物同紅鶴，仲可搭園內觀光巴士上山睇大帽山風景。", "source_name": "香港親子農莊名單", "source_url": "https://www.kfbg.org/tc/", "contact": {"organizer": "嘉道理農場暨植物園", "booking_url": "https://www.kfbg.org/tc/", "phone": "2483 7200", "whatsapp": null, "facebook": "https://www.facebook.com/kadooriefarmandbotanicgarden/", "instagram": "kadooriefarm"}, "created_at": "2026-12-12"}, {"id": "eg-tsw-green-world", "venue_name": "天水圍綠田園", "title": "天水圍綠田園：免費入場滑草場 + 水上單車 + 撈金魚", "categories": ["farm", "bbq"], "indoor_outdoor": "outdoor", "price_type": "free", "price_min": 0, "price_text": "免費入場（各項遊戲逐項收費）", "district": "元朗區", "address": "天水圍沙江圍側（近天水圍公園）", "transport_tip": "港鐵天水圍站轉乘的士約 6 分鐘・設免費泊車位", "lat": 22.4648, "lng": 113.9942, "opening_hours": "每日 10:00 - 18:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "超受歡迎免費入場親子農莊！必玩刺激大滑草場、水上滾筒、撈金魚、兒童電動車、餵羊仔同即場 BBQ 燒烤。", "source_name": "香港親子農莊名單", "source_url": "https://www.yl.hk/gw/", "contact": {"organizer": "天水圍綠田園", "booking_url": "https://www.yl.hk/gw/", "phone": "2472 6848", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-sai-yuen-cheung-chau", "venue_name": "長洲西園", "title": "長洲西園農莊：觀星露營體驗 + 羊咩咩餵飼 + 樹頂走廊", "categories": ["farm", "playroom"], "indoor_outdoor": "outdoor", "price_type": "paid", "price_min": 40, "price_text": "日間入場 HK$40 起（活動另計）", "district": "離島區", "address": "長洲西灣 DD CC Lot 12 西園", "transport_tip": "中環 5 號碼頭搭船至長洲，再步行約 20 分鐘或轉街渡往西灣", "lat": 22.2012, "lng": 114.0189, "opening_hours": "每日 09:30 - 18:00", "age_groups": ["3-6", "6+"], "age_text": "3歲或以上", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "佔地 11 英畝嘅離島歷奇農莊，設有非洲鼓工作坊、樹頂走廊、弓防箭、原野手工製作同親近羊咩咩，亦設特色 Glamping。", "source_name": "香港親子農莊名單", "source_url": "https://www.saiyuen.com/", "contact": {"organizer": "西園 Saiyuen", "booking_url": "https://www.saiyuen.com/", "phone": "2981 1010", "whatsapp": "85252216000", "facebook": "https://www.facebook.com/saiyuenfarm/", "instagram": "saiyuenfarm"}, "created_at": "2026-12-12"}, {"id": "eg-lions-nature-edu", "venue_name": "獅子會自然教育中心", "title": "西貢獅子會自然教育中心：免費戶外農田 + 昆蟲館 + 貝殼館", "categories": ["farm", "exhibition"], "indoor_outdoor": "both", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "西貢區", "address": "西貢蕉坑獅子會自然教育中心", "transport_tip": "港鐵彩虹站乘 92 巴士或 1A 小巴至北港站落車即達・設少量免費泊車", "lat": 22.3712, "lng": 114.2623, "opening_hours": "週一、三至日 09:30 - 17:00（週二休館）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "漁護署免費自然教育基地！有齊昆蟲館、貝殼館、漁館、地質公園遊客中心同大片戶外有機農田與荷花池，假日親子好去處。", "source_name": "漁護署 AFCD", "source_url": "https://www.afcd.gov.hk/tc_chi/country/cou_vis/cou_vis_cou/cou_vis_cou_lne/cou_vis_cou_lne.html", "contact": {"organizer": "漁農自然護理署｜獅子會自然教育中心", "booking_url": "https://www.afcd.gov.hk/tc_chi/country/cou_vis/cou_vis_cou/cou_vis_cou_lne/cou_vis_cou_lne.html", "phone": "2792 2234", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-tai-po-old-farmer", "venue_name": "老農夫有機農場", "title": "大埔林村老農夫有機農場：時令採摘士多啤梨 + 親子農耕體驗", "categories": ["farm"], "indoor_outdoor": "outdoor", "price_type": "free", "price_min": 0, "price_text": "免費入場（採摘按磅收費）", "district": "大埔區", "address": "大埔林村大陽輋村", "transport_tip": "港鐵太和站乘 64K 巴士至林村落車步行約 8 分鐘", "lat": 22.4567, "lng": 114.1422, "opening_hours": "每日 09:00 - 17:30（建議先致電查詢收成）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "純樸地道嘅有機家庭農場，免入場費就可以帶小朋友認識時令農作物、落田摘士多啤梨同有機蔬菜，順路仲可以去林村許願樹。", "source_name": "香港親子農莊名單", "source_url": "https://www.facebook.com/oldfarmerorganicfarm/", "contact": {"organizer": "老農夫有機農場", "booking_url": "https://www.facebook.com/oldfarmerorganicfarm/", "phone": "9282 1031", "whatsapp": "85292821031", "facebook": "https://www.facebook.com/oldfarmerorganicfarm/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-lamma-fisherfolk", "venue_name": "南丫島漁民文化村", "title": "南丫島漁民文化村：海上大魚排體驗 + 無鈎釣魚 + 撈魚仔", "categories": ["fishing", "exhibition"], "indoor_outdoor": "outdoor", "price_type": "paid", "price_min": 80, "price_text": "小童 HK$80 / 成人 HK$100 起", "district": "離島區", "address": "南丫島索罟灣海面魚排（索罟灣碼頭轉接駁艇）", "transport_tip": "中環 4 號碼頭乘渡輪往索罟灣（約 35 分鐘），碼頭轉 2 分鐘接駁艇", "lat": 22.2055, "lng": 114.1322, "opening_hours": "週三至日及公眾假期 10:15 - 17:30（需預約）", "age_groups": ["3-6", "6+"], "age_text": "3歲或以上", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "全港最具規模嘅海上漁民文化魚排！小朋友可以體驗傳統無鈎釣大魚、繩網撈海星、參觀古董漁船同起魚網，安全又好玩。", "source_name": "香港親子魚排精選", "source_url": "https://www.lfv.com.hk/", "contact": {"organizer": "南丫島漁民文化村", "booking_url": "https://www.lfv.com.hk/", "phone": "2982 8585", "whatsapp": null, "facebook": "https://www.facebook.com/LammaFisherfolksVillage/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-kau-sai-wan-raft", "venue_name": "滘西灣休閒垂釣樂園", "title": "西貢滘西灣休閒垂釣樂園魚排：新手親子釣魚 + 海上歎 BBQ", "categories": ["fishing", "bbq"], "indoor_outdoor": "outdoor", "price_type": "paid", "price_min": 150, "price_text": "HK$150 起（包來回駁艇及基本釣具）", "district": "西貢區", "address": "西貢滘西灣海面魚排（西貢公眾碼頭集合登船）", "transport_tip": "西貢市中心海濱公眾碼頭乘魚排接駁船約 15 分鐘（需致電預約）", "lat": 22.3698, "lng": 114.3082, "opening_hours": "週一、二、四至日 09:00 - 18:00（需提前預約）", "age_groups": ["3-6", "6+"], "age_text": "4歲或以上", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "西貢超人氣大型休閒魚排！環境企理設有遮蔭棚同洗手間，啱晒零經驗家長帶小朋友試手絲釣魚，仲可以加訂海上 BBQ。", "source_name": "香港親子魚排精選", "source_url": "https://www.facebook.com/kausaiwanfishing/", "contact": {"organizer": "滘西灣休閒垂釣樂園", "booking_url": "https://www.facebook.com/kausaiwanfishing/", "phone": "2792 3000", "whatsapp": null, "facebook": "https://www.facebook.com/kausaiwanfishing/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-yung-shue-o-raft", "venue_name": "榕樹澳魚排", "title": "西貢榕樹澳休閒魚排（魚樂會 / Private Corner）：平靜內灣親子釣魚", "categories": ["fishing", "bbq"], "indoor_outdoor": "outdoor", "price_type": "paid", "price_min": 160, "price_text": "HK$160 起（需預約駁艇）", "district": "西貢區", "address": "西貢企嶺下海榕樹澳魚排區（榕樹澳碼頭乘艇）", "transport_tip": "港鐵烏溪沙站轉乘的士約 12 分鐘到榕樹澳碼頭，再搭魚排駁艇 5 分鐘", "lat": 22.4265, "lng": 114.2876, "opening_hours": "每日 09:00 - 18:00（必須致電預約船隻接載）", "age_groups": ["3-6", "6+"], "age_text": "4歲或以上", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "位於企嶺下內灣，海面風平浪靜唔易暈船浪！適合一家大細包場或散客上排釣魚、餵魚、划獨木舟同海上燒烤。", "source_name": "西貢本地持牌魚排", "source_url": null, "contact": {"organizer": "榕樹澳休閒垂釣魚排區", "booking_url": null, "phone": "9151 2907", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-sam-mun-tsai-raft", "venue_name": "三門仔魚排", "title": "大埔三門仔鹽田仔休閒魚排：5分鐘快艇出海釣魚 + 睇白鷺", "categories": ["fishing"], "indoor_outdoor": "outdoor", "price_type": "paid", "price_min": 120, "price_text": "HK$120 起（包來回快艇）", "district": "大埔區", "address": "大埔三門仔聯益公眾碼頭對開鹽田仔（東）魚排區", "transport_tip": "港鐵大埔墟站乘 20K 小巴或 74K 巴士直達三門仔總站", "lat": 22.4548, "lng": 114.2118, "opening_hours": "每日 08:30 - 18:00（需提前致電持牌魚排預約）", "age_groups": ["3-6", "6+"], "age_text": "4歲或以上", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "大埔最方便去嘅漁村魚排！喺三門仔碼頭坐 5 分鐘快艇即到，吐露港海面平靜，可以帶細路釣泥鯭、細鱗，順道參觀大埔地質教育中心。", "source_name": "大埔三門仔持牌魚排", "source_url": null, "contact": {"organizer": "大埔三門仔持牌休閒魚排", "booking_url": null, "phone": "6603 2486", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-aberdeen-sampan", "venue_name": "香港仔漁人碼頭 曬家艇", "title": "香港仔避風塘傳統漁港體驗：坐開篷曬家艇 + 參觀住家艇博物館", "categories": ["fishing", "exhibition"], "indoor_outdoor": "outdoor", "price_type": "paid", "price_min": 120, "price_text": "小童 HK$120 / 成人 HK$180 起", "district": "南區", "address": "香港仔海濱公園碼頭 6 號梯台", "transport_tip": "港鐵利東站 A1 出口搭街渡過對岸，或香港仔巴士總站步行 4 分鐘", "lat": 22.2468, "lng": 114.1553, "opening_hours": "每日 10:00 - 17:30（設固定班次）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "帶小朋友認識最地道老香港漁民歷史！坐復古曬家艇穿梭香港仔避風塘睇漁船、船廠，再登上全港唯一住家艇博物館打卡。", "source_name": "香港漁港文化體驗", "source_url": "https://www.aberdeen1773.com/", "contact": {"organizer": "香港仔漁港文化 Aberdeen 1773", "booking_url": "https://www.aberdeen1773.com/", "phone": "2555 2177", "whatsapp": "85255052177", "facebook": "https://www.facebook.com/aberdeen1773/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-whitehead-bbq", "venue_name": "白石燒烤", "title": "馬鞍山白石燒烤 Whitehead BBQ：海景獨立屋 + 巨型親子充氣彈床", "categories": ["bbq", "playroom"], "indoor_outdoor": "both", "price_type": "paid", "price_min": 160, "price_text": "5人套餐約 HK$888 起（設冷氣獨立屋）", "district": "沙田區", "address": "馬鞍山白石第 1950 號", "transport_tip": "港鐵烏溪沙站轉乘免費穿梭巴士或的士 5 分鐘・設大型停車場", "lat": 22.4337, "lng": 114.2427, "opening_hours": "週一至五 13:00 - 23:00；週末及假期 10:00 - 24:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "香港人氣最強親子海景 BBQ 場！週末設有大型充氣滑梯彈床同草地俾小朋友狂放電，怕熱仲可以租有冷氣嘅海景獨立 BBQ 屋。", "source_name": "香港特色BBQ名單", "source_url": "https://whiteheadbbq.hk/", "contact": {"organizer": "白石燒烤 Whitehead BBQ", "booking_url": "https://whiteheadbbq.hk/", "phone": "2744 8188", "whatsapp": null, "facebook": "https://www.facebook.com/whiteheadbbq/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-kamtin-country-club", "venue_name": "錦田鄉村俱樂部", "title": "元朗錦田鄉村俱樂部：任食港式 BBQ + 免費入場餵羊仔 + 碰碰車", "categories": ["bbq", "farm"], "indoor_outdoor": "outdoor", "price_type": "paid", "price_min": 138, "price_text": "免費入園（BBQ 小童約 HK$138 / 成人 HK$188 起）", "district": "元朗區", "address": "元朗錦田水尾村 230 號", "transport_tip": "港鐵錦上路站轉乘 601 小巴或的士 5 分鐘・設大型收費停車場", "lat": 22.4487, "lng": 114.0617, "opening_hours": "每日 10:00 - 18:00（BBQ 至 21:00）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "元朗超老牌親子放電勝地！免入場費，有大片草地俾細路玩風箏、充氣彈床、兒童車、餵兔仔山羊，仲有遮雨棚 BBQ 區。", "source_name": "香港特色BBQ名單", "source_url": "https://www.yl.hk/ktcc/", "contact": {"organizer": "錦田鄉村俱樂部", "booking_url": "https://www.yl.hk/ktcc/", "phone": "2442 0909", "whatsapp": null, "facebook": "https://www.facebook.com/ktcc.hk/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-tai-mei-tuk-bbq", "venue_name": "大尾篤麥師傅燒烤場", "title": "大埔大尾篤汀角海景任食 BBQ + 龍尾灘玩沙踩單車", "categories": ["bbq", "park"], "indoor_outdoor": "outdoor", "price_type": "paid", "price_min": 140, "price_text": "小童 HK$140 起 / 成人 HK$200 起（任食）", "district": "大埔區", "address": "大埔汀角路汀角村 17-29 號", "transport_tip": "港鐵大埔墟站乘 75K 巴士或 20C 小巴・附近設多個泊車場", "lat": 22.4718, "lng": 114.2361, "opening_hours": "每日 11:00 - 22:00", "age_groups": ["3-6", "6+"], "age_text": "3歲或以上", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "大尾篤人氣港式任食親子燒烤場！旁邊就係龍尾人工沙灘同單車徑，朝早帶小朋友踩單車去船灣淡水湖主壩，下午歎任食 BBQ。", "source_name": "香港特色BBQ名單", "source_url": "https://www.facebook.com/TaiMeiTukBBQKing/", "contact": {"organizer": "大尾篤燒烤王 / 麥師傅燒烤場", "booking_url": "https://www.facebook.com/TaiMeiTukBBQKing/", "phone": "2662 6222", "whatsapp": null, "facebook": "https://www.facebook.com/TaiMeiTukBBQKing/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-siu-lam-bbq", "venue_name": "小欖燒烤樂園", "title": "屯門小欖燒烤樂園：無敵海景任食 BBQ + 兒童沙灘放電", "categories": ["bbq"], "indoor_outdoor": "outdoor", "price_type": "paid", "price_min": 130, "price_text": "小童 HK$130 起 / 成人 HK$188 起", "district": "屯門區", "address": "屯門青山公路小欖段 DD384 LOT253", "transport_tip": "荃灣或屯門乘 52X / 53 / 61M 巴士至小欖新村落車・設收費車位", "lat": 22.3649, "lng": 114.0152, "opening_hours": "週一至五 14:00 - 23:00；週末及假期 13:00 - 24:00", "age_groups": ["3-6", "6+"], "age_text": "3歲或以上", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "坐擁 180 度屯門海岸日落海景！場地超闊落設過百個爐位同兒童滑梯遊樂區，旁邊就落到海灘堆沙，一家大細聚會最啱。", "source_name": "香港特色BBQ名單", "source_url": "https://www.facebook.com/bbqbeach/", "contact": {"organizer": "小欖燒烤樂園", "booking_url": "https://www.facebook.com/bbqbeach/", "phone": "2459 9928", "whatsapp": null, "facebook": "https://www.facebook.com/bbqbeach/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-lung-kwu-tan-bbq", "venue_name": "龍鼓灘海邊BBQ", "title": "屯門龍鼓灘海邊 BBQ：日落海景燒烤 + 免費兒童波波池滑梯區", "categories": ["bbq", "playroom"], "indoor_outdoor": "both", "price_type": "paid", "price_min": 138, "price_text": "小童 HK$138 / 成人 HK$198 起", "district": "屯門區", "address": "屯門龍鼓灘村 136 地段", "transport_tip": "港鐵屯門站乘 K52 港鐵巴士至龍鼓灘總站即達・設免費泊車", "lat": 22.3879, "lng": 113.9221, "opening_hours": "週二至五 14:00 - 23:00；週末及假期 12:00 - 23:00（週一休）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "全港最出名睇日落嘅親子 BBQ 場！場內設有專為小朋友而設嘅免費兒童遊樂區、波波池同冷氣廂房，大人燒嘢食唔使怕細路悶。", "source_name": "香港特色BBQ名單", "source_url": "https://www.facebook.com/lungkwutanbbq/", "contact": {"organizer": "龍鼓灘海邊 BBQ", "booking_url": "https://www.facebook.com/lungkwutanbbq/", "phone": "2613 8129", "whatsapp": null, "facebook": "https://www.facebook.com/lungkwutanbbq/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-lake-egret-bbq", "venue_name": "白鷺湖互動中心", "title": "大埔白鷺湖互動中心：歐陸湖畔景致 + 水上單車 + 親子草地", "categories": ["bbq", "park"], "indoor_outdoor": "outdoor", "price_type": "paid", "price_min": 120, "price_text": "水上單車及場內活動約 HK$120 起", "district": "大埔區", "address": "大埔紅林路 2 號", "transport_tip": "港鐵大埔墟站乘的士約 6 分鐘・設訪客停車場", "lat": 22.4355, "lng": 114.1887, "opening_hours": "每日 10:00 - 19:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "絕美歐陸湖畔打卡點！可以踩天鵝水上單車遊白鷺湖、欣賞自然生態同喺湖邊餐廳歎親子下午茶，週末氣氛極寫意。", "source_name": "香港特色BBQ名單", "source_url": "https://www.facebook.com/LakeEgretNaturePark/", "contact": {"organizer": "白鷺湖互動中心", "booking_url": "https://www.facebook.com/LakeEgretNaturePark/", "phone": "2657 6657", "whatsapp": null, "facebook": "https://www.facebook.com/LakeEgretNaturePark/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-dpark-tsuen-wan", "venue_name": "D·PARK 愉景新城", "title": "荃灣 D·PARK 愉景新城：全港最大室內親子商場 + 免費鯨魚花園", "categories": ["playroom", "deals"], "indoor_outdoor": "indoor", "price_type": "free", "price_min": 0, "price_text": "商場設施免費（付費室內場另計）", "district": "荃灣區", "address": "荃灣青山公路荃灣段 398 號", "transport_tip": "港鐵荃灣站 A3 出口經有蓋天橋步行 5 分鐘・商場設大型停車場", "lat": 22.3765, "lng": 114.1118, "opening_hours": "每日 10:00 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "香港落雨天第一首選親子商場！場內設有多個免費遊樂設施、室內大型冒險樂園及多元智能兒童館，經常有週末親子商場優惠。", "source_name": "香港親子商場名單", "source_url": "https://www.dpark.com.hk/", "contact": {"organizer": "D·PARK 愉景新城", "booking_url": "https://www.dpark.com.hk/", "phone": "2940 2822", "whatsapp": null, "facebook": "https://www.facebook.com/dparkhk/", "instagram": "dparkhk"}, "created_at": "2026-12-12"}, {"id": "eg-snoopy-world-shatin", "venue_name": "史諾比開心世界 新城市廣場", "title": "沙田新城市廣場：免費史諾比開心世界 + Play Park 室內親子體驗層", "categories": ["playroom", "deals"], "indoor_outdoor": "both", "price_type": "free", "price_min": 0, "price_text": "史諾比公園免費（Play Park 工作坊另計）", "district": "沙田區", "address": "沙田正街 18 號新城市廣場一期 3 樓平台及 UB 層", "transport_tip": "港鐵沙田站 A 出口直達・商場設多層停車場", "lat": 22.3818, "lng": 114.1886, "opening_hours": "每日 11:00 - 19:00（商場至 22:00）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "沙田必去親子地標！三樓平台免費玩史諾比獨木舟、平衡木及恐龍公園，樓下 Play Park 集齊室內遊樂場、繪畫班同烘焙體驗。", "source_name": "香港親子商場名單", "source_url": "https://www.newtownplaza.com.hk/", "contact": {"organizer": "新城市廣場 New Town Plaza", "booking_url": "https://www.newtownplaza.com.hk/", "phone": "2684 9175", "whatsapp": null, "facebook": "https://www.facebook.com/newtownplaza/", "instagram": "newtownplazahk"}, "created_at": "2026-12-12"}, {"id": "eg-legoland-hk", "venue_name": "香港樂高探索中心", "title": "尖沙咀 K11 MUSEA 香港樂高探索中心：全室內 LEGO 機動遊戲 + 迷你香港", "categories": ["playroom", "diy"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 240, "price_text": "HK$240 起（3歲以下免費）", "district": "油尖旺區", "address": "尖沙咀梳士巴利道 18 號 K11 MUSEA B1 層 B131-133 號舖", "transport_tip": "港鐵尖東站 J 出口直達・商場設停車場", "lat": 22.2943, "lng": 114.1743, "opening_hours": "每日 10:00 - 19:00（週末至 20:00）", "age_groups": ["3-6", "6+"], "age_text": "3-10歲", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "全室內冷氣樂高主題樂園！設有 10 個互動區，包括過百萬粒積木砌成嘅迷你香港、4D 動感影院、古堡歷險射擊車同模型拼砌學堂。", "source_name": "香港室內樂園名單", "source_url": "https://www.legolanddiscoverycentre.com/hong-kong/", "contact": {"organizer": "香港樂高探索中心", "booking_url": "https://www.legolanddiscoverycentre.com/hong-kong/", "phone": null, "whatsapp": null, "facebook": "https://www.facebook.com/ldchongkong/", "instagram": "ldchongkong"}, "created_at": "2026-12-12"}, {"id": "eg-donut-playhouse", "venue_name": "Donut Playhouse K11 MUSEA", "title": "尖沙咀 K11 MUSEA Donut Playhouse：巨型三層室內人物造型滑梯", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 140, "price_text": "HK$140 起（一大一小）", "district": "油尖旺區", "address": "尖沙咀梳士巴利道 18 號 K11 MUSEA B2 層", "transport_tip": "港鐵尖東站 J 出口直達", "lat": 22.2944, "lng": 114.1745, "opening_hours": "每日 11:00 - 19:30", "age_groups": ["0-2", "3-6"], "age_text": "1-7歲", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "由丹麥團隊設計嘅巨型室內滑梯放電場，貫穿商場三層，小朋友可以由高空滑梯直落 B2 波波池同互動遊戲區，視覺超震撼。", "source_name": "香港室內樂園名單", "source_url": "https://www.k11musea.com/", "contact": {"organizer": "Donut Playhouse", "booking_url": "https://www.k11musea.com/", "phone": "3892 3890", "whatsapp": null, "facebook": "https://www.facebook.com/K11MUSEA/", "instagram": "k11musea"}, "created_at": "2026-12-12"}, {"id": "eg-noahs-ark", "venue_name": "香港挪亞方舟", "title": "馬灣挪亞方舟主題公園：珍愛地球館 + 夢想星球光影互動 + DIY 熊仔", "categories": ["playroom", "diy", "exhibition"], "indoor_outdoor": "both", "price_type": "paid", "price_min": 158, "price_text": "小童 HK$158 / 成人 HK$198", "district": "荃灣區", "address": "新界馬灣珀欣路 33 號", "transport_tip": "港鐵青衣站或葵芳站乘專線巴士 NR330 / NR332 直達，或中環 2 號碼頭搭船", "lat": 22.3484, "lng": 114.0616, "opening_hours": "每日 10:00 - 18:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "馬灣海邊大型親子主題公園！有齊光影互動「夢想星球」、動物雕塑花園、消防員/飛機師職業體驗同人氣親手縫製毛公仔工作坊。", "source_name": "香港主題樂園名單", "source_url": "https://www.noahsark.com.hk/", "contact": {"organizer": "香港挪亞方舟", "booking_url": "https://www.noahsark.com.hk/", "phone": "3411 8888", "whatsapp": null, "facebook": "https://www.facebook.com/noahsarkhk/", "instagram": "noahsarkhk"}, "created_at": "2026-12-12"}, {"id": "eg-wetland-park", "venue_name": "香港濕地公園", "title": "天水圍香港濕地公園：室內沼澤歷奇放電區 + 睇鱷魚貝貝及觀鳥", "categories": ["playroom", "park", "exhibition"], "indoor_outdoor": "both", "price_type": "paid", "price_min": 15, "price_text": "小童 HK$15 / 成人 HK$30（3歲以下免費）", "district": "元朗區", "address": "天水圍濕地公園路", "transport_tip": "港鐵天水圍站轉輕鐵 705/706 至濕地公園站步行 5 分鐘・設停車場", "lat": 22.4694, "lng": 114.0063, "opening_hours": "週一、三至日 10:00 - 17:00（週二休館）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "性價比無敵！只係 $15 就可以玩足全日：室內有大型「沼澤歷奇」免費攀爬遊樂場同互動展覽，戶外行浮橋睇彈塗魚、招潮蟹同鱷魚貝貝。", "source_name": "漁護署 AFCD", "source_url": "https://www.wetlandpark.gov.hk/tc", "contact": {"organizer": "漁護署｜香港濕地公園", "booking_url": "https://www.wetlandpark.gov.hk/tc", "phone": "3152 2666", "whatsapp": null, "facebook": "https://www.facebook.com/hongkongwetlandpark/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-airside-kaitak", "venue_name": "AIRSIDE 啟德", "title": "啟德 AIRSIDE 商場：週末親子市集 + 室內滑浪體驗 + 空中農莊", "categories": ["playroom", "deals"], "indoor_outdoor": "indoor", "price_type": "free", "price_min": 0, "price_text": "免費入場（特定工作坊及體驗另計）", "district": "九龍城區", "address": "九龍啟德協調道 2 號", "transport_tip": "港鐵啟德站 C 出口直達・商場設有蓋停車場", "lat": 22.3316, "lng": 114.1981, "opening_hours": "每日 10:00 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "啟德超人氣新地標！商場極寬敞啱推 BB 車，有大型室內兒童樂園、寵物友善露天花園、不定期免費主題展覽及親子餐飲優惠。", "source_name": "香港親子商場名單", "source_url": "https://www.airside.com.hk/", "contact": {"organizer": "AIRSIDE", "booking_url": "https://www.airside.com.hk/", "phone": "2117 2368", "whatsapp": null, "facebook": "https://www.facebook.com/AIRSIDEHK/", "instagram": "airsidehk"}, "created_at": "2026-12-12"}, {"id": "eg-the-mills", "venue_name": "南豐紗廠 The Mills", "title": "荃灣南豐紗廠 The Mills：週末手作工作坊 + 繪本館 + 免費紡織展", "categories": ["diy", "art", "cooking"], "indoor_outdoor": "indoor", "price_type": "free", "price_min": 0, "price_text": "免費入場（各小店工作坊約 HK$150 起）", "district": "荃灣區", "address": "荃灣白田壩街 45 號", "transport_tip": "港鐵荃灣站 A3 出口步行 10 分鐘，或荃灣西站轉免費穿梭巴士", "lat": 22.3752, "lng": 114.1095, "opening_hours": "每日 10:00 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "由舊紗廠活化而成嘅超人氣親子文創地標！集齊大量本地獨立小店搞 DIY 編織、陶藝、烘焙班，仲有天台公園同寵物友善空間。", "source_name": "香港文創工作坊地標", "source_url": "https://www.themills.com.hk/", "contact": {"organizer": "南豐紗廠 The Mills", "booking_url": "https://www.themills.com.hk/", "phone": "3979 2300", "whatsapp": null, "facebook": "https://www.facebook.com/themillshk/", "instagram": "themills_hk"}, "created_at": "2026-12-12"}, {"id": "eg-pmq-central", "venue_name": "PMQ 元創方", "title": "中環 PMQ 元創方：本地獨立畫室 + 兒童烹飪 + 陶藝 DIY 集中地", "categories": ["diy", "art", "cooking"], "indoor_outdoor": "both", "price_type": "free", "price_min": 0, "price_text": "免費參觀（獨立工作室體驗約 HK$180 起）", "district": "中西區", "address": "中環鴨巴甸街 35 號", "transport_tip": "港鐵上環站 E2 或中環站 C 出口步行約 8 分鐘", "lat": 22.2835, "lng": 114.1518, "opening_hours": "每日 07:00 - 23:00（商戶多為 12:00 - 19:00）", "age_groups": ["3-6", "6+"], "age_text": "3歲或以上", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "香港最多小型獨立設計工作室嘅地方！場內有兒童烹飪學校、流體畫室、皮革同手工皂坊，中庭每個週末仲經常舉行免費親子市集。", "source_name": "香港文創工作坊地標", "source_url": "https://www.pmq.org.hk/", "contact": {"organizer": "PMQ 元創方", "booking_url": "https://www.pmq.org.hk/", "phone": "2870 2335", "whatsapp": null, "facebook": "https://www.facebook.com/PMQHK/", "instagram": "pmqhkdesign"}, "created_at": "2026-12-12"}, {"id": "eg-tai-kwun", "venue_name": "大館 Tai Kwun", "title": "中環大館：免費古蹟尋寶遊戲 + 週末親子藝術表演及工作坊", "categories": ["exhibition", "art"], "indoor_outdoor": "both", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "中西區", "address": "中環荷李活道 10 號", "transport_tip": "港鐵中環站 D1 出口沿中環半山扶手電梯直達", "lat": 22.2814, "lng": 114.1541, "opening_hours": "每日 08:00 - 23:00（展館 11:00 - 19:00）", "age_groups": ["3-6", "6+"], "age_text": "3歲或以上", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "舊中區警署古蹟群，可以免費參觀舊監獄倉同互動故事室，逢週末檢閱廣場經常舉辦免費魔術、雜耍或親子音樂表演。", "source_name": "香港文創工作坊地標", "source_url": "https://www.taikwun.hk/zh/", "contact": {"organizer": "大館 Tai Kwun", "booking_url": "https://www.taikwun.hk/zh/", "phone": "3559 2600", "whatsapp": null, "facebook": "https://www.facebook.com/taikwun.hk/", "instagram": "taikwun.hk"}, "created_at": "2026-12-12"}, {"id": "eg-d2-place-market", "venue_name": "D2 Place", "title": "荔枝角 D2 Place：週末全室內文創手作市集 + DIY 體驗坊", "categories": ["diy", "deals"], "indoor_outdoor": "indoor", "price_type": "free", "price_min": 0, "price_text": "市集免費入場（現場 DIY 另計）", "district": "深水埗區", "address": "九龍荔枝角長義街 9 號 D2 Place 一期及二期", "transport_tip": "港鐵荔枝角站 D2 出口步行 1 分鐘即達", "lat": 22.3364, "lng": 114.1481, "opening_hours": "週末市集一般為 13:00 - 20:00", "age_groups": ["3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "全港最密舉辦室內週末市集嘅商場！每星期有唔同主題，雲集本地獨立手作攤檔、親子繪畫攤位同限時商場優惠，落雨都照行。", "source_name": "香港文創工作坊地標", "source_url": "https://www.d2place.com/", "contact": {"organizer": "D2 Place", "booking_url": "https://www.d2place.com/", "phone": "3620 3098", "whatsapp": null, "facebook": "https://www.facebook.com/D2Place/", "instagram": "d2place"}, "created_at": "2026-12-12"}, {"id": "eg-central-market", "venue_name": "中環街市", "title": "中環街市：懷舊親子市集 + 週末繪畫手作工作坊", "categories": ["diy", "deals"], "indoor_outdoor": "indoor", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "中西區", "address": "中環皇后大道中 93 號", "transport_tip": "港鐵中環站 C 出口或香港站 E 出口經天橋直達", "lat": 22.2845, "lng": 114.1551, "opening_hours": "每日 10:00 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "活化三級歷史建築，全室內冷氣，中庭每週末經常舉行親子繪本共讀、兒童 DIY 工作坊同懷舊小食市集，交通極方便。", "source_name": "香港文創工作坊地標", "source_url": "https://www.centralmarket.hk/", "contact": {"organizer": "中環街市 Central Market", "booking_url": "https://www.centralmarket.hk/", "phone": "3618 8668", "whatsapp": null, "facebook": "https://www.facebook.com/CentralMarketHK/", "instagram": "centralmarkethk"}, "created_at": "2026-12-12"}, {"id": "eg-jti-culture-park", "venue_name": "饒宗頤文化館", "title": "美孚饒宗頤文化館：免費古蹟花園 + 週末手作市集及親子工作坊", "categories": ["diy", "park", "exhibition"], "indoor_outdoor": "both", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "深水埗區", "address": "九龍美孚青山道 800 號", "transport_tip": "港鐵美孚站 B 出口步行約 8 分鐘", "lat": 22.3379, "lng": 114.1404, "opening_hours": "每日 08:00 - 22:00（展館 10:00 - 18:00）", "age_groups": ["3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "鬧市中嘅紅磚瓦頂秘境！免費睇荷花池同文化展館，週末常與本地市集團體合辦親子手工藝工作坊同市集。", "source_name": "香港文創工作坊地標", "source_url": "https://www.jtia.hk/", "contact": {"organizer": "饒宗頤文化館", "booking_url": "https://www.jtia.hk/", "phone": "2100 2828", "whatsapp": null, "facebook": "https://www.facebook.com/JaoTsungIAcademy/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-tuen-mun-park", "venue_name": "屯門公園共融遊樂場", "title": "屯門公園共融遊樂場：免費大型攀爬塔 + 玩沙池 + 免費爬蟲館", "categories": ["park"], "indoor_outdoor": "outdoor", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "屯門區", "address": "屯門鄉事會路屯門公園", "transport_tip": "港鐵屯門站 B 出口步行 3 分鐘・鄰近 V city 停車場", "lat": 22.3924, "lng": 113.9736, "opening_hours": "遊樂場 07:00 - 23:00；爬蟲館 09:00 - 18:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "全港最具代表性免費共融遊樂場！劃分南北兩大主題區，設有大型攀爬塔、玩沙玩水區、彈床及全免費室內爬蟲館。", "source_name": "康文署 LCSD", "source_url": "https://www.lcsd.gov.hk/tc/parks/tmp/index.html", "contact": {"organizer": "康文署｜屯門公園", "booking_url": "https://www.lcsd.gov.hk/tc/parks/tmp/index.html", "phone": "2451 1144", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-jordan-valley-park", "venue_name": "佐敦谷公園", "title": "觀塘佐敦谷公園：兩大片免費野餐草地 + 迷宮花園 + 遙控車場", "categories": ["park"], "indoor_outdoor": "outdoor", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "觀塘區", "address": "九龍觀塘新清水灣道 71 號", "transport_tip": "港鐵彩虹站 B 出口乘小巴 54S・園內設收費停車場", "lat": 22.3304, "lng": 114.2216, "opening_hours": "每日 05:00 - 23:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "九龍東人氣最高嘅免費大草地公園！適合搭小帳幕野餐、玩吹泡泡、探索灌木迷宮花園同睇國際級遙控模型車比賽。", "source_name": "康文署 LCSD", "source_url": "https://www.lcsd.gov.hk/tc/parks/jvp/index.html", "contact": {"organizer": "康文署｜佐敦谷公園", "booking_url": "https://www.lcsd.gov.hk/tc/parks/jvp/index.html", "phone": "2342 2241", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-westk-art-park", "venue_name": "西九藝術公園", "title": "西九文化區藝術公園：維港海景大草地野餐 + 免費踩滑板車單車", "categories": ["park", "exhibition"], "indoor_outdoor": "outdoor", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "油尖旺區", "address": "西九龍博物館道西九藝術公園", "transport_tip": "港鐵九龍站 E4/E5 出口步行 10 分鐘・設藝術公園停車場", "lat": 22.301, "lng": 114.1567, "opening_hours": "每日 06:00 - 23:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "坐擁維港無敵日落海景！大片平坦草地超啱親子野餐同踩滑板車，旁邊有智能單車租借及 M+ 博物館免費公眾空間。", "source_name": "西九文化區", "source_url": "https://www.westk.hk/", "contact": {"organizer": "西九文化區管理局", "booking_url": "https://www.westk.hk/", "phone": "2200 0217", "whatsapp": null, "facebook": "https://www.facebook.com/westkowloon/", "instagram": "westk.hk"}, "created_at": "2026-12-12"}, {"id": "eg-cha-kwo-ling-promenade", "venue_name": "茶果嶺海濱公園", "title": "觀塘茶果嶺海濱公園：免費 5 大主題共融遊樂場 + 8米高樹屋滑梯", "categories": ["park"], "indoor_outdoor": "outdoor", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "觀塘區", "address": "九龍觀塘偉業街（觀塘海濱花園旁）", "transport_tip": "港鐵觀塘站 B1 出口步行約 10 分鐘", "lat": 22.3065, "lng": 114.2219, "opening_hours": "每日 07:00 - 23:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "近年最新最正嘅免費大型海濱遊樂場！以「海濱、林木、自然」為主題，設 8 米高大樹屋滑梯、巨型繩網、嬉水區同維港草地。", "source_name": "康文署 LCSD", "source_url": "https://www.lcsd.gov.hk/", "contact": {"organizer": "康文署｜茶果嶺海濱公園", "booking_url": "https://www.lcsd.gov.hk/", "phone": "2343 6123", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-hk-park-playground", "venue_name": "香港公園兒童遊樂場", "title": "金鐘香港公園：免費6層平台兒童遊樂場 + 尤德觀鳥園 + 溫室", "categories": ["park"], "indoor_outdoor": "outdoor", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "中西區", "address": "中環紅棉路 19 號香港公園", "transport_tip": "港鐵金鐘站 C1 出口經太古廣場步行 5 分鐘", "lat": 22.2772, "lng": 114.1613, "opening_hours": "公園 06:00 - 23:00；觀鳥園及溫室 09:00 - 17:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "港島區必去免費親子放電勝地！依山而建 6 層平台遊樂場有超長旋轉滑梯同沙池，順路免費入巨型觀鳥園近距離睇過百種雀鳥。", "source_name": "康文署 LCSD", "source_url": "https://www.lcsd.gov.hk/tc/parks/hkp/index.html", "contact": {"organizer": "康文署｜香港公園", "booking_url": "https://www.lcsd.gov.hk/tc/parks/hkp/index.html", "phone": "2521 5041", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-taipo-waterfront-park", "venue_name": "大埔海濱公園", "title": "大埔海濱公園：免費放風箏草地 + 昆蟲屋 + 登回歸紀念塔睇海景", "categories": ["park"], "indoor_outdoor": "outdoor", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "大埔區", "address": "大埔大發街大埔海濱公園", "transport_tip": "港鐵大埔墟站乘 K17 巴士或 72A/73 巴士・園外設公眾停車場", "lat": 22.4494, "lng": 114.1818, "opening_hours": "公園全日開放；昆蟲屋及紀念塔 08:00 - 19:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "全港面積最大免費公園！設有專區放風箏、免費室內昆蟲屋、大型草地、海濱單車徑及兒童遊樂場，行足大半日都唔悶。", "source_name": "康文署 LCSD", "source_url": "https://www.lcsd.gov.hk/tc/parks/tpwp/index.html", "contact": {"organizer": "康文署｜大埔海濱公園", "booking_url": "https://www.lcsd.gov.hk/tc/parks/tpwp/index.html", "phone": "2664 2107", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-ma-on-shan-park", "venue_name": "馬鞍山公園", "title": "馬鞍山公園：免費海景迷宮遊樂場 + 採礦歷史展區", "categories": ["park"], "indoor_outdoor": "outdoor", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "沙田區", "address": "馬鞍山鞍駿街 12 號", "transport_tip": "港鐵馬鞍山站 A 出口步行 6 分鐘", "lat": 22.4265, "lng": 114.2292, "opening_hours": "每日 06:30 - 23:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "望住吐露港同八仙嶺海景嘅免費公園！有大片野餐草坪、兒童迷宮遊樂場、攀爬架，旁邊就係馬鞍山海濱長廊單車徑。", "source_name": "康文署 LCSD", "source_url": "https://www.lcsd.gov.hk/tc/parks/mosp/index.html", "contact": {"organizer": "康文署｜馬鞍山公園", "booking_url": "https://www.lcsd.gov.hk/tc/parks/mosp/index.html", "phone": "2643 5320", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-tsuen-wan-park", "venue_name": "荃灣公園兒童遊樂場", "title": "荃灣公園：免費海洋主題共融遊樂場 + 人工湖觀景台", "categories": ["park"], "indoor_outdoor": "outdoor", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "荃灣區", "address": "荃灣永順街 59 號", "transport_tip": "港鐵荃灣西站 D 出口步行 3 分鐘・鄰近如心廣場停車場", "lat": 22.3677, "lng": 114.1139, "opening_hours": "每日 06:30 - 23:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "鄰近荃灣西站海濱嘅超大型免費遊樂場！以海洋為主題，設有帆船攀爬架、多條滑梯、鞦韆區，玩完可以直接去隔離商場食飯。", "source_name": "康文署 LCSD", "source_url": "https://www.lcsd.gov.hk/tc/parks/twp/index.html", "contact": {"organizer": "康文署｜荃灣公園", "booking_url": "https://www.lcsd.gov.hk/tc/parks/twp/index.html", "phone": "2408 3261", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-hk-heritage-museum", "venue_name": "香港文化博物館", "title": "沙田香港文化博物館：兒童探知館免費室內冷氣放電", "categories": ["exhibition", "playroom"], "indoor_outdoor": "indoor", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "沙田區", "address": "沙田文林路 1 號", "transport_tip": "港鐵車公廟站 A 出口步行 5 分鐘・館外設公眾停車場", "lat": 22.3771, "lng": 114.1856, "opening_hours": "週一、三至五 10:00 - 18:00；週末 10:00 - 19:00（週二休館）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "2-10歲", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "全室內冷氣免費放電皇牌！兒童探知館設有米埔濕地互動區、考古掘沙池、懷舊香江童玩展覽，落雨天最穩陣。", "source_name": "康文署 LCSD", "source_url": "https://www.heritagemuseum.gov.hk/", "contact": {"organizer": "康文署｜香港文化博物館", "booking_url": "https://www.heritagemuseum.gov.hk/", "phone": "2180 8188", "whatsapp": null, "facebook": "https://www.facebook.com/hkheritagemuseum/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-hk-science-museum", "venue_name": "香港科學館", "title": "尖沙咀香港科學館：三樓兒童天地 + 巨型能量穿梭機互動展", "categories": ["exhibition", "playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 20, "price_text": "成人 HK$20（4歲以下免費・週三免費）", "district": "油尖旺區", "address": "尖沙咀東部科學館道 2 號", "transport_tip": "港鐵紅磡站 D1 或尖東站 P2 出口步行 10 分鐘", "lat": 22.3011, "lng": 114.1776, "opening_hours": "週一至三、五 10:00 - 19:00；週末 10:00 - 21:00（週四休館）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "樓高四層嘅室內親子放電聖地！三樓兒童天地設小小工程師、圓球過山車同雲朵機，逾 500 件互動展品百玩不厭。", "source_name": "康文署 LCSD", "source_url": "https://hk.science.museum/", "contact": {"organizer": "康文署｜香港科學館", "booking_url": "https://hk.science.museum/", "phone": "2732 3232", "whatsapp": null, "facebook": "https://www.facebook.com/hksciencemuseum/", "instagram": "hksciencemuseum"}, "created_at": "2026-12-12"}, {"id": "eg-hk-space-museum", "venue_name": "香港太空館", "title": "尖沙咀香港太空館：宇宙展覽廳 + 天象廳巨幕立體球幕電影", "categories": ["exhibition"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 10, "price_text": "展廳 HK$10（4歲以下免費・週三免費）", "district": "油尖旺區", "address": "尖沙咀梳士巴利道 10 號", "transport_tip": "港鐵尖東站 J 出口步行 3 分鐘", "lat": 22.2941, "lng": 114.1718, "opening_hours": "週一、三至五 13:00 - 21:00；週末 10:00 - 21:00（週二休館）", "age_groups": ["3-6", "6+"], "age_text": "3歲或以上", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "小朋友愛上太空必去！館內有模擬失重太空站、月球漫步互動遊戲，仲可以一家大細入天象廳睇 360 度圓頂天象電影。", "source_name": "康文署 LCSD", "source_url": "https://hk.space.museum/", "contact": {"organizer": "康文署｜香港太空館", "booking_url": "https://hk.space.museum/", "phone": "2721 0226", "whatsapp": null, "facebook": "https://www.facebook.com/hkspacem/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-hk-railway-museum", "venue_name": "香港鐵路博物館", "title": "大埔香港鐵路博物館：免費登車參觀復古蒸汽火車頭及歷史車廂", "categories": ["exhibition", "park"], "indoor_outdoor": "both", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "大埔區", "address": "大埔大埔墟崇德街 13 號", "transport_tip": "港鐵大埔墟站 A2 出口步行約 10 分鐘", "lat": 22.4475, "lng": 114.1645, "opening_hours": "週一、三至日 10:00 - 18:00（週二休館）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "鐵路迷小朋友天堂！免費參觀 1913 年舊大埔墟火車站、親身走入 6 卡不同年代嘅歷史火車車廂同舊式蒸汽火車頭影相。", "source_name": "康文署 LCSD", "source_url": "https://www.heritagemuseum.gov.hk/tc/web/hm/museums/railway.html", "contact": {"organizer": "康文署｜香港鐵路博物館", "booking_url": "https://www.heritagemuseum.gov.hk/tc/web/hm/museums/railway.html", "phone": "2653 3455", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-hk-maritime-museum", "venue_name": "香港海事博物館", "title": "中環香港海事博物館：模擬貨櫃船駕駛室體驗做小小船長", "categories": ["exhibition", "playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 15, "price_text": "小童 HK$15 / 成人 HK$30", "district": "中西區", "address": "中環八號碼頭", "transport_tip": "港鐵香港站 A2 出口步行約 8 分鐘至中環碼頭", "lat": 22.2866, "lng": 114.1613, "opening_hours": "週一至五 09:30 - 17:30；週末及假期 10:00 - 19:00", "age_groups": ["3-6", "6+"], "age_text": "3歲或以上", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "位於中環碼頭海傍！最受小朋友歡迎係「船舶模擬駕駛室」，可以親手揸舵喺維港模擬開大船，仲有大型清代靖海全圖動畫牆。", "source_name": "香港博物館名單", "source_url": "https://www.hkmaritimemuseum.org/", "contact": {"organizer": "香港海事博物館", "booking_url": "https://www.hkmaritimemuseum.org/", "phone": "3713 2500", "whatsapp": null, "facebook": "https://www.facebook.com/HKMaritimeMuseum/", "instagram": "hkmaritimemuseum"}, "created_at": "2026-12-12"}, {"id": "eg-kai-tak-station-square", "venue_name": "啟德車站廣場", "title": "啟德車站廣場及大道公園：免費大型草地 + 10米高城堡滑梯遊樂場", "categories": ["park"], "indoor_outdoor": "outdoor", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "九龍城區", "address": "九龍啟德沐安街啟德車站廣場", "transport_tip": "港鐵啟德站 A 出口直達", "lat": 22.3302, "lng": 114.1994, "opening_hours": "每日 24 小時開放", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "啟德港鐵站一出即到嘅免費大草坪！旁邊啟德大道公園有特色飛機主題及城堡滑梯，行完仲可以去 AIRSIDE 或雙子匯歎冷氣。", "source_name": "康文署 LCSD", "source_url": "https://www.lcsd.gov.hk/", "contact": {"organizer": "康文署｜啟德車站廣場", "booking_url": "https://www.lcsd.gov.hk/", "phone": "2711 0541", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-victoria-park", "venue_name": "維多利亞公園", "title": "銅鑼灣維多利亞公園：免費大型兒童遊樂場 + 模型船池 + 草坪", "categories": ["park"], "indoor_outdoor": "outdoor", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "灣仔區", "address": "銅鑼灣興發街 1 號", "transport_tip": "港鐵銅鑼灣站 E 出口或天后站 A2 出口步行 3 分鐘", "lat": 22.2825, "lng": 114.189, "opening_hours": "每日 24 小時開放", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "港島最大免費公園！內設四個唔同主題嘅免費兒童遊樂場、中央大草坪同小朋友最鍾意睇嘅遙控模型船水池。", "source_name": "康文署 LCSD", "source_url": "https://www.lcsd.gov.hk/tc/parks/vp/index.html", "contact": {"organizer": "康文署｜維多利亞公園", "booking_url": "https://www.lcsd.gov.hk/tc/parks/vp/index.html", "phone": "2890 5824", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-olympian-city", "venue_name": "奧海城 Olympian City", "title": "大角咀奧海城：週末親子節慶活動 + 室內遊樂場及商場消費優惠", "categories": ["deals", "playroom"], "indoor_outdoor": "indoor", "price_type": "free", "price_min": 0, "price_text": "商場活動多免費（消費換領優惠）", "district": "油尖旺區", "address": "西九龍海庭道 18 號奧海城二期", "transport_tip": "港鐵奧運站 D 出口直達・設大型停車場", "lat": 22.3168, "lng": 114.162, "opening_hours": "每日 10:00 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "九龍西人氣親子商場！中庭幾乎逢大節日都會變身大型主題充氣樂園或親子市集，加上 S+ REWARDS 經常有親子工作坊及餐飲優惠。", "source_name": "香港親子商場名單", "source_url": "https://www.olympiancity.com.hk/", "contact": {"organizer": "奧海城 Olympian City", "booking_url": "https://www.olympiancity.com.hk/", "phone": "2740 4108", "whatsapp": null, "facebook": "https://www.facebook.com/OlympianCity/", "instagram": "olympiancity"}, "created_at": "2026-12-12"}, {"id": "eg-yoho-mall", "venue_name": "YOHO MALL 形點", "title": "元朗 YOHO MALL 形點：免費戶外兒童滑梯公園 + 週末商場親子優惠", "categories": ["deals", "park", "playroom"], "indoor_outdoor": "both", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "元朗區", "address": "元朗朗日路 9 號 YOHO MALL I 園林廣場", "transport_tip": "港鐵元朗站 F / K 出口直達・設大型停車場", "lat": 22.4453, "lng": 114.0357, "opening_hours": "每日 10:00 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "新界西旗艦親子商場！戶外「形點園林」設有免費大型特色滑梯及攀爬區，室內中庭定期舉辦卡通打卡展、工作坊及親子餐飲禮遇。", "source_name": "香港親子商場名單", "source_url": "https://www.yohomall.hk/", "contact": {"organizer": "YOHO MALL 形點", "booking_url": "https://www.yohomall.hk/", "phone": "2554 0023", "whatsapp": null, "facebook": "https://www.facebook.com/YOHOMALLHK/", "instagram": "yohomallhk"}, "created_at": "2026-12-12"}, {"id": "eg-east-point-city", "venue_name": "將軍澳東港城", "title": "將軍澳東港城 & PopCorn：室內親子主題展 + 商場假日消費優惠", "categories": ["deals", "playroom"], "indoor_outdoor": "indoor", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "西貢區", "address": "將軍澳重華路 8 號東港城一樓中庭", "transport_tip": "港鐵坑口站 A1 出口直達・商場設停車場", "lat": 22.3161, "lng": 114.2651, "opening_hours": "每日 10:00 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "將軍澳區親子商場熱點！中庭長期有大型季節限定親子裝置及 DIY 換領攤位，落雨天行街食飯放電一站式搞掂。", "source_name": "香港親子商場名單", "source_url": "https://www.eastpointcity.com.hk/", "contact": {"organizer": "東港城 East Point City", "booking_url": "https://www.eastpointcity.com.hk/", "phone": "2628 7399", "whatsapp": null, "facebook": "https://www.facebook.com/EastPointCity/", "instagram": "eastpointcity"}, "created_at": "2026-12-12"}, {"id": "eg-bakebe-hk", "venue_name": "Bakebe 自助烘焙", "title": "灣仔／尖沙咀 Bakebe：親子自助蛋糕烘焙體驗（附平板教學）", "categories": ["cooking", "diy"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 280, "price_text": "HK$280 起（按蛋糕款式計）", "district": "灣仔區", "address": "灣仔皇后大道東 200 號利東街 G27 號舖", "transport_tip": "港鐵灣仔站 D 出口步行 2 分鐘", "lat": 22.2755, "lng": 114.172, "opening_hours": "每日 11:00 - 21:00", "age_groups": ["3-6", "6+"], "age_text": "3歲或以上", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "人氣粉紅自助烘焙室！跟住平板電腦一步步同小朋友親手整卡通蛋糕或馬卡龍，工具材料全包兼唔使自己洗碗。", "source_name": "香港親子烘焙名單", "source_url": "https://www.bakebe.com/", "contact": {"organizer": "Bakebe 自助烘焙", "booking_url": "https://www.bakebe.com/", "phone": "2117 9622", "whatsapp": null, "facebook": "https://www.facebook.com/bakebehk/", "instagram": "bakebe_hk"}, "created_at": "2026-12-12"}, {"id": "eg-harrys-kitchen", "venue_name": "Harry's Kitchen 哈里小屋 K11 MUSEA", "title": "尖沙咀 K11 MUSEA 哈里小屋：兒童專屬烘焙教室（導師指導）", "categories": ["cooking"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 260, "price_text": "HK$260 起 / 節", "district": "油尖旺區", "address": "尖沙咀梳士巴利道 18 號 K11 MUSEA B2 層 B245A", "transport_tip": "港鐵尖東站 J 出口直達", "lat": 22.2943, "lng": 114.1744, "opening_hours": "每日 11:00 - 19:30（建議預約）", "age_groups": ["3-6", "6+"], "age_text": "3-12歲", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "專為小朋友設計嘅木系烘焙教室，有迷你圍裙同兒童安全廚具，專人帶住整杯子蛋糕、手作曲奇及節日甜品。", "source_name": "香港親子烘焙名單", "source_url": "https://www.facebook.com/harryskitchenhk/", "contact": {"organizer": "Harry's Kitchen 哈里小屋", "booking_url": "https://www.facebook.com/harryskitchenhk/", "phone": "5645 1365", "whatsapp": "85256451365", "facebook": "https://www.facebook.com/harryskitchenhk/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-jccac-shekkipmei", "venue_name": "賽馬會創意藝術中心 JCCAC", "title": "石硤尾 JCCAC 賽馬會創意藝術中心：過百獨立畫室陶藝坊 + 手作市集", "categories": ["art", "diy"], "indoor_outdoor": "indoor", "price_type": "free", "price_min": 0, "price_text": "免費參觀（各工作室體驗另計）", "district": "深水埗區", "address": "九龍石硤尾白田街 30 號", "transport_tip": "港鐵石硤尾站 C 出口步行約 5 分鐘", "lat": 22.3347, "lng": 114.1656, "opening_hours": "每日 10:00 - 22:00", "age_groups": ["3-6", "6+"], "age_text": "3歲或以上", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "九層高舊工廈活化成藝術村！進駐過百間本地獨立陶藝、繪畫、版畫及布藝工作室，假日經常舉辦手作市集及親子工作坊。", "source_name": "香港文創工作坊地標", "source_url": "https://www.jccac.org.hk/", "contact": {"organizer": "賽馬會創意藝術中心 JCCAC", "booking_url": "https://www.jccac.org.hk/", "phone": "2353 1311", "whatsapp": null, "facebook": "https://www.facebook.com/jccacpage/", "instagram": "jccachk"}, "created_at": "2026-12-12"}, {"id": "eg-cattle-depot", "venue_name": "牛棚藝術村", "title": "土瓜灣牛棚藝術村及藝術公園：紅磚古蹟打卡 + 免費草地放電", "categories": ["art", "park"], "indoor_outdoor": "both", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "九龍城區", "address": "九龍土瓜灣馬頭角道 63 號", "transport_tip": "港鐵土瓜灣站 A 出口步行約 8 分鐘", "lat": 22.3208, "lng": 114.1912, "opening_hours": "每日 10:00 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "二級歷史紅磚建築群，進駐本地藝術團體不定期辦免費展覽，旁邊牛棚藝術公園仲有大片平坦草地俾小朋友跑跳影相。", "source_name": "香港文創工作坊地標", "source_url": "https://www.lcsd.gov.hk/", "contact": {"organizer": "牛棚藝術村", "booking_url": null, "phone": null, "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-kamtin-red-brick", "venue_name": "錦田紅磚屋", "title": "元朗錦田紅磚屋跳蚤市場：週末古董尋寶 + 小店陶藝 DIY 工作坊", "categories": ["diy", "deals"], "indoor_outdoor": "both", "price_type": "free", "price_min": 0, "price_text": "免費入場（工作坊約 HK$100 起）", "district": "元朗區", "address": "元朗錦田祠堂村地段（近吉慶圍）", "transport_tip": "港鐵錦上路站 B 出口步行約 8 分鐘・附設收費泊車", "lat": 22.4446, "lng": 114.0631, "opening_hours": "逢星期六、日及公眾假期 10:00 - 20:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "元朗週末必行紅磚市集！有齊過半百特色小店，包括小蠟燭 DIY、手工陶藝、懷舊小食同錦田壁畫村打卡，一家大細行得舒服。", "source_name": "香港文創工作坊地標", "source_url": "https://www.facebook.com/RedBrickHouseKamTin/", "contact": {"organizer": "錦田紅磚屋", "booking_url": "https://www.facebook.com/RedBrickHouseKamTin/", "phone": null, "whatsapp": null, "facebook": "https://www.facebook.com/RedBrickHouseKamTin/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-taipo-arts-centre", "venue_name": "大埔藝術中心", "title": "大埔藝術中心：本地獨立畫室 + 兒童音樂戲劇及手作坊集中地", "categories": ["art", "diy"], "indoor_outdoor": "indoor", "price_type": "free", "price_min": 0, "price_text": "免費參觀（各藝團工作坊收費不同）", "district": "大埔區", "address": "大埔安邦路 12 號", "transport_tip": "港鐵太和站或大埔墟站轉 K12 巴士至大埔超級城落車步行 3 分鐘", "lat": 22.4525, "lng": 114.1704, "opening_hours": "每日 09:00 - 22:00", "age_groups": ["3-6", "6+"], "age_text": "3歲或以上", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "由舊中學活化成大埔親子藝術基地，內有過二十個本地藝團及獨立畫室，週末常有兒童繪本、陶瓷同音樂體驗班。", "source_name": "香港文創工作坊地標", "source_url": "https://www.hkadc.org.hk/", "contact": {"organizer": "大埔藝術中心", "booking_url": "https://www.hkadc.org.hk/", "phone": "2662 6300", "whatsapp": null, "facebook": "https://www.facebook.com/TaiPoArtsCentre/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-kiztopia-shatin", "venue_name": "Kiztopia 新城市廣場", "title": "沙田新城市廣場 Kiztopia：12,000呎新加坡超人氣室內遊樂場", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 158, "price_text": "HK$158 起（一大一小）", "district": "沙田區", "address": "沙田新城市廣場一期 LB 層 Play Park", "transport_tip": "港鐵沙田站 A 出口直達", "lat": 22.3819, "lng": 114.1885, "opening_hours": "每日 10:00 - 20:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "1-12歲", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "全港最人氣大型室內 Playroom 之一！15 大遊樂區包括 4 米高極速滑梯、巨型波波池、職業體驗超市廚房及幼兒感官區。", "source_name": "香港室內樂園名單", "source_url": "https://kiztopia.com.hk/", "contact": {"organizer": "Kiztopia Hong Kong", "booking_url": "https://kiztopia.com.hk/", "phone": "2891 2038", "whatsapp": null, "facebook": "https://www.facebook.com/kiztopiahk/", "instagram": "kiztopiahk"}, "created_at": "2026-12-12"}, {"id": "eg-bouncetopia-airside", "venue_name": "Bouncetopia AIRSIDE", "title": "啟德 AIRSIDE Bouncetopia：8,000呎全室內巨型一體式充氣彈床城堡", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 128, "price_text": "HK$128 起（一大一小）", "district": "九龍城區", "address": "啟德協調道 2 號 AIRSIDE 4 樓 401 & 422 號舖", "transport_tip": "港鐵啟德站 C 出口直達", "lat": 22.3317, "lng": 114.1982, "opening_hours": "每日 10:00 - 20:00", "age_groups": ["3-6", "6+"], "age_text": "2-10歲", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "全港首間 Kiztopia 姊妹充氣彈床室內場！13 座巨型充氣滑梯與障礙賽陣，冷氣環境落雨照樣狂跳放電，夠細路玩到斷電。", "source_name": "香港室內樂園名單", "source_url": "https://kiztopia.com.hk/", "contact": {"organizer": "Bouncetopia by Kiztopia", "booking_url": "https://kiztopia.com.hk/", "phone": "2891 2037", "whatsapp": null, "facebook": "https://www.facebook.com/kiztopiahk/", "instagram": "kiztopiahk"}, "created_at": "2026-12-12"}, {"id": "eg-cube-o-tsuenwan", "venue_name": "浩海立方探游館 Cube O", "title": "荃灣西浩海立方探游館：香港首個商場水母水族館 + 海洋放電遊戲區", "categories": ["exhibition", "playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 138, "price_text": "小童 HK$138 / 成人 HK$168 起", "district": "荃灣區", "address": "荃灣楊屋道 88 號 Plaza 88 8 樓", "transport_tip": "港鐵荃灣西站 D 出口步行約 6 分鐘", "lat": 22.3688, "lng": 114.1157, "opening_hours": "每日 10:30 - 18:00（最後入場 17:00）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "全室內冷氣海洋探索館！設有多個光影水母萬花筒打卡柱、互動海洋投影牆、VR 潛水體驗同小朋友放電遊樂區。", "source_name": "香港室內樂園名單", "source_url": "https://www.cubeodiscovery.com/", "contact": {"organizer": "浩海立方探游館 Cube O", "booking_url": "https://www.cubeodiscovery.com/", "phone": "3897 7388", "whatsapp": null, "facebook": "https://www.facebook.com/CubeODiscoveryPark/", "instagram": "cubeodiscoverypark"}, "created_at": "2026-12-12"}, {"id": "eg-super-sports-park", "venue_name": "Super Sports Park", "title": "奧海城 Super Sports Park：50,000呎全港最大室內運動彈床攀石樂園", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 200, "price_text": "HK$200 起（分早午晚時段）", "district": "油尖旺區", "address": "大角咀海輝道 18 號銀海坊地下 G03 & G05（近奧海城）", "transport_tip": "港鐵奧運站 A2 出口步行約 6 分鐘", "lat": 22.3177, "lng": 114.1578, "opening_hours": "每日 10:00 - 21:00", "age_groups": ["3-6", "6+"], "age_text": "4歲或以上（大人都啱玩）", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "五萬呎室內運動遊樂場！有齊滑索空中飛人、滾軸溜冰場、巨型攀石牆、忍者障礙陣、彈床區同車軚滑梯，大小朋友一齊玩到盡。", "source_name": "香港室內樂園名單", "source_url": "https://supersportspark.com/", "contact": {"organizer": "Super Sports Park", "booking_url": "https://supersportspark.com/", "phone": "3162 2888", "whatsapp": null, "facebook": "https://www.facebook.com/SuperSportsParkHK/", "instagram": "supersportspark"}, "created_at": "2026-12-12"}, {"id": "eg-epicland-db", "venue_name": "EpicLand 歷奇王國", "title": "愉景灣 EpicLand 歷奇王國：全港最高室內彩虹滑梯 + 飛索攀爬放電", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 188, "price_text": "HK$188 起", "district": "離島區", "address": "大嶼山愉景灣愉景北商場地下 G31", "transport_tip": "中環 3 號碼頭搭船往愉景灣轉區內巴士，或港鐵欣澳/東涌站轉巴士", "lat": 22.3049, "lng": 114.0176, "opening_hours": "每日 09:30 - 19:30", "age_groups": ["0-2", "3-6", "6+"], "age_text": "1-12歲", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "佔地 14,000 呎嘅大型室內放電樂園！必玩亞洲最大型室內彩虹極速滑梯、空中飛索、雷射對戰同彈床，玩完順路行愉景灣大白灣沙灘。", "source_name": "香港室內樂園名單", "source_url": "https://www.epiclandhk.com/", "contact": {"organizer": "EpicLand 歷奇王國", "booking_url": "https://www.epiclandhk.com/", "phone": "2441 0098", "whatsapp": null, "facebook": "https://www.facebook.com/epiclandhk/", "instagram": "epiclandhk"}, "created_at": "2026-12-12"}, {"id": "eg-ocean-park", "venue_name": "香港海洋公園", "title": "南區香港海洋公園：熊貓龍鳳胎館 + 水族館 + 威威天地親子機動遊戲", "categories": ["playroom", "exhibition"], "indoor_outdoor": "both", "price_type": "paid", "price_min": 249, "price_text": "小童 HK$249 / 成人 HK$498（常設港人優惠）", "district": "南區", "address": "香港仔黃竹坑道 180 號", "transport_tip": "港鐵海洋公園站 B 出口直達・設收費停車場", "lat": 22.2467, "lng": 114.1757, "opening_hours": "每日 10:00 - 19:00（視乎季節調整）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "香港經典親子地標！必睇大熊貓家族、企鵝雪狐、海洋奇觀大水族館，搭纜車上山玩威威天地兒童機動遊戲，全日節目極豐富。", "source_name": "香港主題樂園名單", "source_url": "https://www.oceanpark.com.hk/tc", "contact": {"organizer": "香港海洋公園", "booking_url": "https://www.oceanpark.com.hk/tc", "phone": "3923 2323", "whatsapp": null, "facebook": "https://www.facebook.com/hkoceanpark/", "instagram": "hkoceanpark"}, "created_at": "2026-12-12"}, {"id": "eg-hk-disneyland", "venue_name": "香港迪士尼樂園", "title": "大嶼山香港迪士尼樂園：魔雪奇緣世界 + 幻想世界親子必玩", "categories": ["playroom"], "indoor_outdoor": "both", "price_type": "paid", "price_min": 475, "price_text": "小童 HK$475 起 / 成人 HK$639 起", "district": "離島區", "address": "大嶼山香港迪士尼樂園度假區", "transport_tip": "港鐵迪士尼站出口步行 5 分鐘・設大型停車場", "lat": 22.3129, "lng": 114.0413, "opening_hours": "一般為 10:00 - 20:30（視乎日子調整）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "小朋友夢想國度！全球首個「魔雪奇緣世界」冰雪小鎮、反斗奇兵大本營、小小世界同壓軸城堡煙花匯演，一家大細必去。", "source_name": "香港主題樂園名單", "source_url": "https://www.hongkongdisneyland.com/zh-hk/", "contact": {"organizer": "香港迪士尼樂園", "booking_url": "https://www.hongkongdisneyland.com/zh-hk/", "phone": "3550 3388", "whatsapp": null, "facebook": "https://www.facebook.com/disneyland.hk/", "instagram": "hkdisneyland"}, "created_at": "2026-12-12"}, {"id": "eg-namco-asobi-park", "venue_name": "NAMCO Asobi Park PLUS PopCorn", "title": "將軍澳 PopCorn NAMCO Asobi Park PLUS：日式動力沙池 + 室內放電場", "categories": ["playroom"], "indoor_outdoor": "indoor", "price_type": "paid", "price_min": 130, "price_text": "HK$130 起（一大一小首60分鐘）", "district": "西貢區", "address": "將軍澳唐賢街 9 號 PopCorn 2 期 1 樓", "transport_tip": "港鐵將軍澳站 C 出口直達", "lat": 22.3077, "lng": 114.2598, "opening_hours": "每日 11:00 - 21:00", "age_groups": ["0-2", "3-6"], "age_text": "6個月-8歲", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "日本人氣連鎖室內親子場！主打模擬海浪投影動力沙池、創意大積木區、扮家家酒小鎮同軟墊攀爬滑梯，環境潔淨企理。", "source_name": "香港室內樂園名單", "source_url": "https://www.namco.com.hk/", "contact": {"organizer": "NAMCO Hong Kong", "booking_url": "https://www.namco.com.hk/", "phone": "2706 7088", "whatsapp": null, "facebook": "https://www.facebook.com/namco.hk/", "instagram": "namco.hk"}, "created_at": "2026-12-12"}, {"id": "eg-happy-garden-farm", "venue_name": "開心花園農莊", "title": "元朗大棠開心花園農莊：四驅車 + 巨型充氣城堡 + 燒烤場", "categories": ["farm", "bbq"], "indoor_outdoor": "outdoor", "price_type": "paid", "price_min": 138, "price_text": "BBQ 及入場套票約 HK$138 起", "district": "元朗區", "address": "元朗大棠山道 24 號（大棠山道牌坊入）", "transport_tip": "港鐵朗屏站轉 K66 巴士・設大型收費停車場", "lat": 22.4209, "lng": 114.0198, "opening_hours": "週五至日及公眾假期 11:00 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "元朗超人氣大型親子燒烤農莊！場內有多座巨型充氣滑梯彈床、兒童越野車、滑草坡同羊咩咩餵飼，燒完嘢食夠細路放電全日。", "source_name": "香港親子農莊名單", "source_url": "https://www.yl.hk/hgf/", "contact": {"organizer": "開心花園農莊", "booking_url": "https://www.yl.hk/hgf/", "phone": "9868 5420", "whatsapp": "85298685420", "facebook": "https://www.facebook.com/HappyGardenFarm/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-448-farm", "venue_name": "農樂營 448農莊", "title": "元朗 448 農莊：退役雙層巴士打卡 + 餵孔雀羊仔 + 魚菜共生體驗", "categories": ["farm"], "indoor_outdoor": "outdoor", "price_type": "paid", "price_min": 80, "price_text": "HK$80 起（設導賞及手工套票）", "district": "元朗區", "address": "元朗欖口村欖堤東路", "transport_tip": "港鐵朗屏站或元朗站轉乘的士約 8 分鐘・場外設車位", "lat": 22.4332, "lng": 114.0158, "opening_hours": "每日 09:30 - 17:30（建議提前預約）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "元朗極具特色嘅親子生態農莊！場內擺放咗真雙層巴士改裝 Cafe、滑梯草坪、親手餵孔雀羊仔同環保魚菜共生導賞。", "source_name": "香港親子農莊名單", "source_url": "https://www.facebook.com/448farm/", "contact": {"organizer": "448 農莊", "booking_url": "https://www.facebook.com/448farm/", "phone": "6684 1448", "whatsapp": "85266841448", "facebook": "https://www.facebook.com/448farm/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-holiday-farm-sheungshui", "venue_name": "上水假日農場", "title": "上水假日農場：自然原木遊樂場 + 滑草場 + 農村石磨豆漿體驗", "categories": ["farm", "diy"], "indoor_outdoor": "outdoor", "price_type": "paid", "price_min": 120, "price_text": "HK$120 起（需預約團體或散客場次）", "district": "北區", "address": "上水大隴坑村 62C", "transport_tip": "港鐵上水站乘的士約 10 分鐘・設停車場", "lat": 22.4908, "lng": 114.1135, "opening_hours": "每日 10:00 - 17:00（需預約）", "age_groups": ["3-6", "6+"], "age_text": "3-12歲", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "北區老牌自然教育農莊！必玩人手原木大鞦韆、滑草車、高空繩網、石磨豆漿、餵山羊同傳統柴火焗麵包，極受學校同親子團歡迎。", "source_name": "香港親子農莊名單", "source_url": "https://www.holidayfarm.hk/", "contact": {"organizer": "上水假日農場", "booking_url": "https://www.holidayfarm.hk/", "phone": "2670 2345", "whatsapp": null, "facebook": "https://www.facebook.com/holidayfarmhk/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-tai-o-boats", "venue_name": "大澳漁村棚屋", "title": "大嶼山大澳漁村：坐特色小艇穿梭棚屋水鄉 + 出海尋找中華白海豚", "categories": ["fishing", "park"], "indoor_outdoor": "outdoor", "price_type": "paid", "price_min": 40, "price_text": "小艇遊棚屋約 HK$40 - $50 / 位", "district": "離島區", "address": "大嶼山大澳永安街及大澳涌行人橋碼頭", "transport_tip": "港鐵東涌站轉乘 11 號新大嶼山巴士直達大澳總站", "lat": 22.2543, "lng": 113.8626, "opening_hours": "每日 10:00 - 17:00（現場即買即上船）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "帶細路體驗東方威尼斯！只需幾十蚊坐小艇穿梭水上棚屋、出海搵中華白海豚，行完漁村仲可以食炭燒雞蛋仔同大魚蛋。", "source_name": "香港漁村體驗精選", "source_url": null, "contact": {"organizer": "大澳水鄉小艇遊", "booking_url": null, "phone": null, "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-nina-park", "venue_name": "如心園木化石公園", "title": "荃灣如心園木化石公園：全港首個免費木化石主題戶外公園 + 室內體驗館", "categories": ["park", "exhibition"], "indoor_outdoor": "both", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "荃灣區", "address": "荃灣楊屋道 8 號（如心廣場旁）", "transport_tip": "港鐵荃灣西站 C3 出口步行 3 分鐘", "lat": 22.3687, "lng": 114.1132, "opening_hours": "戶外公園 10:00 - 22:00；木化石體驗館 10:00 - 18:00（週一休館）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "免費睇逾百件過百萬年歷史巨型木化石！室內兩層高互動體驗館有大量光影投影、觸摸真化石區同環保放電遊戲，落雨都啱去。", "source_name": "香港免費好去處名單", "source_url": "https://www.ninapark.org/tc", "contact": {"organizer": "如心園 Nina Park", "booking_url": "https://www.ninapark.org/tc", "phone": "2111 5333", "whatsapp": null, "facebook": "https://www.facebook.com/NinaParkHK/", "instagram": "ninaparkhk"}, "created_at": "2026-12-12"}, {"id": "eg-wanchai-harbourchill", "venue_name": "灣仔海濱長廊 水上運動及康樂主題區", "title": "灣仔海濱長廊：懷舊退役東鐵烏蠅頭車廂打卡 + 維港踩鴨仔船", "categories": ["park", "playroom"], "indoor_outdoor": "outdoor", "price_type": "free", "price_min": 0, "price_text": "海濱及車廂免費（踩鴨仔船另計）", "district": "灣仔區", "address": "灣仔鴻興道海濱長廊（近灣仔碼頭）", "transport_tip": "港鐵會展站 A2 出口步行約 5 分鐘", "lat": 22.283, "lng": 114.1786, "opening_hours": "海濱全日開放；車廂展區 10:00 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "港島區最正海濱放電位！可以免費走入退役東鐵「烏蠅頭」火車車廂影相、喺無欄杆海濱堤階吹海風，同預約踩維港腳踏鴨仔船。", "source_name": "海濱事務委員會", "source_url": "https://www.hfc.org.hk/", "contact": {"organizer": "灣仔海濱長廊 HarbourChill", "booking_url": "https://www.hfc.org.hk/", "phone": null, "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-fireboat-alexander", "venue_name": "葛量洪號滅火輪展覽館", "title": "鰂魚涌公園葛量洪號滅火輪展覽館：免費登巨型退役消防船做小小消防員", "categories": ["exhibition", "park"], "indoor_outdoor": "both", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "東區", "address": "鰂魚涌公園海濱（近太古城）", "transport_tip": "港鐵太古站 E1 出口步行約 8 分鐘", "lat": 22.2889, "lng": 114.2179, "opening_hours": "週一、三至日 10:00 - 18:00（週二休館）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "消防車迷小朋友必去！免費登上 500 噸真退役滅火輪參觀船長駕駛室、巨型水炮同船員宿舍，旁邊仲有鰂魚涌海濱公園遊樂場。", "source_name": "康文署 LCSD", "source_url": "https://hk.history.museum/tc/web/mh/about-us/fireboat-alexander-grantham-exhibition-gallery.html", "contact": {"organizer": "康文署｜葛量洪號滅火輪展覽館", "booking_url": "https://hk.history.museum/tc/web/mh/about-us/fireboat-alexander-grantham-exhibition-gallery.html", "phone": "2367 7821", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-hk-zoo-botanical", "venue_name": "香港動植物公園", "title": "中環香港動植物公園：全免費市區動物園睇紅鶴、狐猴、婆羅洲猩猩", "categories": ["park", "farm"], "indoor_outdoor": "outdoor", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "中西區", "address": "香港中環雅賓利道", "transport_tip": "港鐵中環站 D2 出口步行約 12 分鐘，或乘 12/12M 巴士直達", "lat": 22.2783, "lng": 114.1558, "opening_hours": "哺乳類及爬行類區 08:00 - 17:00；公園至 19:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "全港最抵睇動物嘅免費公園！可以近距離睇美洲紅鶴、婆羅洲猩猩、環尾狐猴、盾臂龜同雀鳥，園內仲有兒童遊樂場同噴水池。", "source_name": "康文署 LCSD", "source_url": "https://www.hkzbg.gov.hk/tc/index.html", "contact": {"organizer": "康文署｜香港動植物公園", "booking_url": "https://www.hkzbg.gov.hk/tc/index.html", "phone": "2530 0154", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-city-gallery-central", "venue_name": "展城館 City Gallery", "title": "中環展城館：免費全室內巨型香港立體城市模型 + 互動規劃遊戲", "categories": ["exhibition"], "indoor_outdoor": "indoor", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "中西區", "address": "中環愛丁堡廣場 3 號（香港大會堂旁）", "transport_tip": "港鐵中環站 K 出口步行 6 分鐘", "lat": 22.2824, "lng": 114.1614, "opening_hours": "週一、三、四 10:00 - 18:00；週五至日 10:00 - 19:00（週二休館）", "age_groups": ["3-6", "6+"], "age_text": "3歲或以上", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "冷氣勁足嘅免費室內寶藏展館！樓高五層有巨型香港城市燈光模型、互動建築拼圖屏幕同天際線影院，落雨天零消費放電一流。", "source_name": "規劃署展城館", "source_url": "https://www.citygallery.gov.hk/tc/", "contact": {"organizer": "展城館 City Gallery", "booking_url": "https://www.citygallery.gov.hk/tc/", "phone": "3102 1242", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-zero-carbon-park", "venue_name": "建造業零碳天地", "title": "九龍灣零碳天地：免費都市草地花園 + 室內環保互動體驗館", "categories": ["park", "exhibition"], "indoor_outdoor": "both", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "觀塘區", "address": "九龍灣常悅道 8 號", "transport_tip": "港鐵九龍灣站 A 出口經德福廣場步行約 8 分鐘", "lat": 22.322, "lng": 114.2102, "opening_hours": "戶外花園 07:00 - 20:00；室內展館 09:00 - 19:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "九龍灣商廈群中嘅免費綠洲！戶外有開揚草地同原生林區，室內有免費環保科學互動遊戲，假日經常聯同本地團體辦親子工作坊。", "source_name": "建造業零碳天地", "source_url": "https://zcp.cic.hk/chi/home", "contact": {"organizer": "建造業零碳天地", "booking_url": "https://zcp.cic.hk/chi/home", "phone": "2100 9800", "whatsapp": null, "facebook": "https://www.facebook.com/CICZeroCarbonPark/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-velodrome-park-tko", "venue_name": "香港單車館公園", "title": "將軍澳香港單車館公園：超大免費草坪野餐 + 攀石牆 + 兒童單車遊樂場", "categories": ["park"], "indoor_outdoor": "outdoor", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "西貢區", "address": "將軍澳寶康路 105-107 號", "transport_tip": "港鐵坑口站 B2 出口或將軍澳站 A1 出口步行約 6 分鐘", "lat": 22.313, "lng": 114.262, "opening_hours": "公園全日開放；室內單車館兒童遊戲室 07:00 - 23:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "將軍澳區頭號親子免費公園！有大片野餐草坪、人工湖、極限運動場、兒童共融遊樂場，旁邊單車館內仲有免費冷氣兒童遊戲室。", "source_name": "康文署 LCSD", "source_url": "https://www.lcsd.gov.hk/tc/parks/hkvp/index.html", "contact": {"organizer": "康文署｜香港單車館公園", "booking_url": "https://www.lcsd.gov.hk/tc/parks/hkvp/index.html", "phone": "2878 8622", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-yuenlong-park", "venue_name": "元朗公園 百鳥塔", "title": "元朗公園百鳥塔：免費登 7 層紅色寶塔賞景 + 百鳥觀鳥園 + 瀑布花園", "categories": ["park"], "indoor_outdoor": "outdoor", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "元朗區", "address": "元朗公園北路 1 號", "transport_tip": "輕鐵水邊圍站步行 4 分鐘・園外設公眾咪錶車位", "lat": 22.4414, "lng": 114.0188, "opening_hours": "公園全日開放；百鳥塔 08:00 - 18:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "元朗區經典免費親子公園！底層係開放式百鳥園可以免費近距離睇過百隻熱帶雀鳥，行上 7 層高紅色百鳥塔仲可以俯瞰成個元朗。", "source_name": "康文署 LCSD", "source_url": "https://www.lcsd.gov.hk/tc/parks/ylp/index.html", "contact": {"organizer": "康文署｜元朗公園", "booking_url": "https://www.lcsd.gov.hk/tc/parks/ylp/index.html", "phone": "2473 6511", "whatsapp": null, "facebook": null, "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-golden-beach", "venue_name": "屯門黃金泳灘", "title": "屯門黃金泳灘 + 黃金海岸商場：免費水清沙幼堆沙 + 週末海濱手作市集", "categories": ["park", "deals"], "indoor_outdoor": "outdoor", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "屯門區", "address": "屯門青山公路青山灣段 1 號", "transport_tip": "港鐵屯門站轉乘 K51/K53 巴士直達・黃金海岸商場設大型停車場", "lat": 22.3712, "lng": 113.9922, "opening_hours": "泳灘全日開放（救生員服務視乎泳季）", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "全港最受親子歡迎人工泳灘之一！沙質幼細兼配套極齊（沖身室、海邊親子餐廳），隔離黃金海岸商場每週末常有特色市集同兒童工作坊。", "source_name": "香港海濱放電名單", "source_url": "https://www.goldcoastpiazza.com.hk/", "contact": {"organizer": "黃金海岸商場及泳灘", "booking_url": "https://www.goldcoastpiazza.com.hk/", "phone": "2452 6566", "whatsapp": null, "facebook": "https://www.facebook.com/GoldCoastPiazza/", "instagram": null}, "created_at": "2026-12-12"}, {"id": "eg-harbour-city-kidX", "venue_name": "海港城 海運大廈 KidX", "title": "尖沙咀海港城海運大廈地下 KidX：全港最大兒童玩具專層 + 免費維港打卡展", "categories": ["deals", "playroom"], "indoor_outdoor": "indoor", "price_type": "free", "price_min": 0, "price_text": "免費入場（商場定期推親子消費優惠）", "district": "油尖旺區", "address": "尖沙咀廣東道 3-27 號海港城海運大廈地下", "transport_tip": "港鐵尖沙咀站 A1 出口步行 6 分鐘，或中環搭天星小輪即達", "lat": 22.2952, "lng": 114.1678, "opening_hours": "每日 10:00 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "帶細路去尖沙咀必行！海運大廈地下雲集全港最大玩具反斗城及數十間親子童裝店，露天廣場全年不斷更換免費巨型卡通打卡裝置。", "source_name": "香港親子商場名單", "source_url": "https://www.harbourcity.com.hk/tc/", "contact": {"organizer": "海港城 Harbour City", "booking_url": "https://www.harbourcity.com.hk/tc/", "phone": "2118 8666", "whatsapp": null, "facebook": "https://www.facebook.com/HarbourCity/", "instagram": "harbourcity"}, "created_at": "2026-12-12"}, {"id": "eg-the-wai-taiwai", "venue_name": "圍方 The Wai", "title": "大圍圍方 The Wai：室內大型單車停車場 + 週末親子音樂工作坊及商場優惠", "categories": ["deals", "playroom"], "indoor_outdoor": "indoor", "price_type": "free", "price_min": 0, "price_text": "免費入場", "district": "沙田區", "address": "沙田大圍車公廟路 18 號", "transport_tip": "港鐵大圍站 B 出口直達・設大型停車場及單車泊位", "lat": 22.3728, "lng": 114.1786, "opening_hours": "每日 10:00 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "大圍站上蓋超方便親子新商場！設 5 萬呎戶外綠化空間、室內兒童遊樂設施同多間親子餐廳，落完單車徑過嚟歎冷氣食飯最夾。", "source_name": "香港親子商場名單", "source_url": "https://www.thewaimall.com/tc/", "contact": {"organizer": "圍方 The Wai", "booking_url": "https://www.thewaimall.com/tc/", "phone": "2567 9766", "whatsapp": null, "facebook": "https://www.facebook.com/TheWaiHK/", "instagram": "thewaihk"}, "created_at": "2026-12-12"}, {"id": "eg-cityplaza-taikoo", "venue_name": "太古城中心", "title": "太古城中心：太古城冰上皇宮溜冰場 + 節日大型免費卡通展覽優惠", "categories": ["deals", "playroom"], "indoor_outdoor": "indoor", "price_type": "free", "price_min": 0, "price_text": "展覽免費（溜冰場門票約 HK$85 起）", "district": "東區", "address": "香港太古城道 18 號", "transport_tip": "港鐵太古站 D2 出口直達・設大型停車場", "lat": 22.2862, "lng": 114.2175, "opening_hours": "每日 10:00 - 22:00", "age_groups": ["0-2", "3-6", "6+"], "age_text": "全齡適合", "is_limited": false, "start_date": null, "end_date": null, "image_url": null, "summary": "港島東旗艦親子商場！有真雪溜冰場可以租可愛企鵝助滑器俾小朋友初體驗溜冰，二樓中橋經常有免費卡通打卡展同商場換領著數。", "source_name": "香港親子商場名單", "source_url": "https://www.cityplaza.com/zh-hk", "contact": {"organizer": "太古城中心 Cityplaza", "booking_url": "https://www.cityplaza.com/zh-hk", "phone": "2568 8665", "whatsapp": null, "facebook": "https://www.facebook.com/cityplazahk/", "instagram": "cityplazahk"}, "created_at": "2026-12-12"}]};
  const LOCAL_FILE_FALLBACK_STATUS = {"system_mode": "STEP_1_DEMO_DATA", "last_run_hkt": "2026-12-12 05:17:24 HKT", "next_run_hkt": "2026-12-13 05:17:00 HKT", "duration_sec": 38.4, "ai_pipeline": {"active_provider": "Google AI Studio (Gemini 2.5 Flash)", "status": "ok", "fallback_triggered": false, "fallback_chain": [{"name": "Google AI Studio", "role": "主力", "status": "ok", "latency_ms": 840}, {"name": "Groq (Llama 3.3)", "role": "第一後備", "status": "standby", "latency_ms": null}, {"name": "Cloudflare Workers AI", "role": "第二後備", "status": "standby", "latency_ms": null}], "items_cleaned": 14, "geocoded_ok": 14, "geocoder": "香港地政總署 ALS API"}, "sources": [{"name": "康文署 LCSD / DATA.GOV.HK", "type": "官方開放數據", "status": "ok", "fetched": 3, "message": "HTTP 200 OK"}, {"name": "art-mate / Eventbrite HK", "type": "小型工作室票務", "status": "ok", "fetched": 3, "message": "HTTP 200 OK"}, {"name": "PMQ / 南豐紗廠 / 西九", "type": "文創地標官網", "status": "ok", "fetched": 3, "message": "HTTP 200 OK"}, {"name": "Holimood / 01空間 / Klook", "type": "農莊與室內場", "status": "ok", "fetched": 3, "message": "HTTP 200 OK"}, {"name": "Timable / Google News RSS", "type": "親子媒體補漏", "status": "warn", "fetched": 2, "message": "Step 1 模擬資料模式（待接駁 Step 2 真實爬蟲）"}]};

  // LocalStorage Keys (100% Client-Side, No Login Required)
  const LS_KEYS = {
    FAVS: 'rplay_favorites_v1',
    VISITED: 'rplay_visited_v1',
    PLAN: 'rplay_weekend_plan_v1',
    REPORTS: 'rplay_user_reports_v1',
    GH_PAT: 'rplay_gh_pat_v1'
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
    const firstCat = (item.categories && item.categories[0]) || 'playroom';
    const seed = String(item.id || item.title || '0');
    let hash = 0;
    for (let i = 0; i < seed.length; i++) {
      hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
    }
    const variant = (hash % 2) + 1; // 1 or 2
    return `./assets/covers/${firstCat}_${variant}.svg`;
  }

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
        if (f.category !== 'all' && !(item.categories || []).includes(f.category)) return false;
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
    const isFree = isItemFree(item);

    card.innerHTML = `
      <div class="map-preview-top">
        <img
          src="${escapeHtml(getSafeImageUrl(item))}"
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
    $('#gpsHeaderText').textContent = '定位附近';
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
        $('#gpsHeaderText').textContent = '定位附近';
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
      state.filters.category = btn.dataset.cat;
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