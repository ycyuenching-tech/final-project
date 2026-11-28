// 遊戲版：含每廟小挑戰（答案取自本廟 Excel 資料）
const TEMPLES = [
 {
  "id": "1",
  "name": "香港銅鑼灣天后廟",
  "pano": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_qgsi總照片_1.jpg"
  ],
  "region": "灣仔區",
  "addr": "銅鑼灣天后廟道10號",
  "grade": "法定古蹟",
  "year": "1982年",
  "gods": "供奉天后、包公和財神",
  "bg": "→由戴氏家族興建\n\n→相傳戴氏族人在岸邊拾獲香爐狀紅色石頭，深信為天后所賜，因而立祀供奉\n\n→因漁民上香日眾，遂募資建廟\n\n→古鐘的銘文年份為乾隆十二年（1747年），可知廟宇至少有278年以上歷史",
  "site": "→相傳戴氏族人在銅鑼灣岸邊拾獲一枚香爐狀的紅色石頭，因而立祀供奉。漸漸多了上香的漁民群眾，便在此處興建天后廟",
  "layout": "→兩進式建築，兩側建有偏殿",
  "layoutPhotos": [
   "N/A"
  ],
  "craft": "→前進正脊飾有雙龍戲珠脊飾，兩端飾有博古和鰲魚後\n\n→後進為石灣陶塑瓦脊，脊上人物陶塑以中國傳統戲曲場景為題\n\n→廟內裝飾和對聯採用剪瓷工藝\n\n→現存文物包括古鐘、正門門額「天后古廟」題字及門聯、牌匾、香爐、石獅、石案等",
  "craftPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_1.銅鑼灣天后廟_47-4.jpeg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_1.銅鑼灣天后廟_銅鑼灣天后廟_1_1661396507_3.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_1.銅鑼灣天后廟_47-5.jpeg"
  ],
  "q": "相傳銅鑼灣天后廟的緣起，是戴氏族人在岸邊拾獲了什麼？",
  "opts": [
   "香爐狀的紅色石頭",
   "一尊木造神像",
   "一個古代銅鐘"
  ],
  "a": 0,
  "notes": "資料來源：古物古蹟辦事處AMO https://www.amo.gov.hk/sc/historic-buildings/monuments/hong-kong-island/monuments_15/index.html ；香港旅遊發展局 https://www.discoverhongkong.com/tc/place-to-go/travel.guide-tin-hau-temple-at-causeway-bay.html\n\n圖片來源：古物古蹟辦事處AMO；民政事務總署"
 },
 {
  "id": "2",
  "name": "香港筲箕灣筲箕灣東大街53號天后古廟",
  "pano": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_qgsi總照片_2.jpg"
  ],
  "region": "東區",
  "addr": "筲箕灣東大街53號",
  "grade": "二級歷史建築",
  "year": "2010年",
  "gods": "主祀天后\n\n→配祀黃大仙、關帝、呂祖及觀音等",
  "bg": "→建於同治十二年（1873年）\n\n→1874年甲戌風災中廟宇被摧毀，筲箕灣損失較少，坊眾認為是得到天后娘娘庇佑，於光緒二年（1876年）集資重建\n\n→1946年因附近的英軍亞公岩火藥庫發生爆炸受到波及，繼而進行重修工程，工程於1948年完成",
  "site": "→位於筲箕灣東大街，昔日為漁民聚居之地。漁民和水手參拜天后，祈求風調雨順\n\n→因填海及東大街工程影響，廟宇現被群廈包圍，更略低於附近路面",
  "layout": "→兩進三開間一天井式，入口為前簷廊式，正門左右設鼓台，屋頂屬硬山式",
  "layoutPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_2.筲箕灣天后古廟_筲箕灣天后古廟2.jpg"
  ],
  "craft": "→屋頂正脊有石灣人物陶塑，左右有鰲魚、博古及鳳凰伴襯，中間有寶珠\n\n→正門外的蝦公樑及簷柱均有細緻石刻，樑上置石獅。簷廊設以賞菊、冠上加官、屏開富貴等為題的壁畫\n\n→廟內存放逾百年的古鐘、碑銘、牌匾等歷史文物",
  "craftPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_2.筲箕灣天后古廟_DSC01118cmyk-scaled.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_2.筲箕灣天后古廟_DSC01115-scaled.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_2.筲箕灣天后古廟_DSC01112cmyk-scaled.jpg"
  ],
  "q": "1874 年哪場風災摧毀了筲箕灣天后古廟？坊眾認為筲箕灣損失較少是得到天后庇佑，於 1876 年集資重建。",
  "opts": [
   "甲戌風災",
   "颱風山竹",
   "颱風溫黛"
  ],
  "a": 0,
  "notes": "資料來源：香港旅遊發展局 https://www.discoverhongkong.com/tc/interactive-map/tin-hau-temple-at-shau-kei-wan.html ；康樂及文化事務署LCSD https://www2.lcsd.gov.hk/en/common/pdf/eoi_ymph_app4_tc.pdf ；香港自遊樂在18區 https://www.gohk.gov.hk/chs/spots/spot_detail.php?spot=Tin+Hau+Temple%2C+Shau+Kei+Wan \nhttps://www.ctc.org.hk/temple/%E7%AD%B2%E7%AE%95%E7%81%A3%E5%A4%A9%E5%90%8E%E5%8F%A4%E5%BB%9F/#tab_id=undefined\n\n圖片來源：華人廟宇委員會；Mk2010（wikimedia user）"
 },
 {
  "id": "3",
  "name": "香港仔香港仔大道182號天后廟",
  "pano": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_qgsi總照片_3.jpg"
  ],
  "region": "南區",
  "addr": "香港仔大道182號",
  "grade": "三級歷史建築",
  "year": "2010年",
  "gods": "主祀天后娘娘，配祀財帛星君、觀音、華佗、黃大仙、文昌、土地神、斗姆元君及六十太歲等",
  "bg": "→又稱石排灣天后廟\n\n→由香港仔漁民於清咸豐元年（1851年）集資興建\n\n→據廟內銅鐘及石柱對聯推算，廟宇至少有一百七十年以上歷史\n\n→經1873年（同治十二年）、1898年（光緒二十四年）兩次重修\n\n→1999年華人廟宇委員會拆卸原廟，以未損壞的廟脊及石柱重建（因失去原真性，評級由二級降為三級）",
  "site": "→原址臨近石排灣海岸，天后像面海，以眷顧漁民，符合傳統天后廟背山面海的選址原則\n\n→後因多次填海工程，現已遠離海邊，被繁囂街道包圍",
  "layout": "→兩進三開間一天井式，入口為前簷廊式，正門左右設鼓台。\n\n→正殿外兩旁設偏殿：左偏殿為辦事處，右偏殿為天后寢室。廟內有金柱三對，用以承接屋頂重量。屋頂屬硬山式\n\n→1999年華人廟宇委員會將原廟拆卸，以未損壞的廟脊及石柱重建",
  "layoutPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_3.香港仔天后廟_香港仔天后古廟2.jpg"
  ],
  "craft": "→正殿廟脊有石灣陶塑，以《六國大封相》為題，再飾以寶珠脊剎及一對鰲魚。是南區眾多廟宇中唯一在正脊上出現女將或婦女形象的廟宇\n\n→廟內保存多件清代文物，包括多個清朝鑄造的銅鐘，為漁民出海撈獲而轉送該廟\n\n→廟內天井有造工精細的「龍堵」（青龍）、「虎堵」（白虎）灰塑，還有博古、花瓶（平安）、鹿（福祿）、蝦及蟹（科甲）等吉祥物作陪襯",
  "craftPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_3.香港仔天后廟_DSC_5312-1-scaled.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_3.香港仔天后廟_螢幕截圖 2026-11-25 上午1.15.38.png",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_3.香港仔天后廟_螢幕截圖 2026-11-25 上午1.11.20.png"
  ],
  "q": "香港仔天后廟正殿廟脊的石灣陶塑以哪一齣戲為題？它更是南區唯一在正脊上有女性形象的廟宇。",
  "opts": [
   "《六國大封相》",
   "《封神榜》",
   "《西遊記》"
  ],
  "a": 0,
  "notes": "資料來源：華人廟宇委員會CTC及政府資料（經百度百科引述） https://baike.baidu.com/item/香港仔天后庙/3429061\nhttps://www.ctc.org.hk/temple/%e9%a6%99%e6%b8%af%e4%bb%94%e5%a4%a9%e5%90%8e%e5%8f%a4%e5%bb%9f/\n\n圖片來源：華人廟宇委員會"
 },
 {
  "id": "4",
  "name": "香港石澳石澳村333號天后古廟",
  "pano": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_qgsi總照片_4.jpg"
  ],
  "region": "南區",
  "addr": "石澳村333號",
  "grade": "三級歷史建築",
  "year": "2010年",
  "gods": "主祀天后",
  "bg": "→建於光緒十七年（1891年）\n\n→建廟傳說：相傳石澳曾遇嚴重水災，村民夢中得天后再指示，謂自己會透過一尊木像顯靈，並指示建廟地點。翌日村民在沙灘上找到一尊木像，便決定興建一幢廟宇供奉這尊聖像",
  "site": "→位於石澳村內，相傳與水災傳說有關\n\n→天后娘娘在夢中曾透露廟宇應建於何處，最後這座天后古廟便在現址落成",
  "layout": "→外形長而窄，為兩進式設計，中央部分設有一個天井。",
  "layoutPhotos": [
   "N/A"
  ],
  "craft": "→門額題有「天后古廟」。現存光緒十七年（1891年）匾額",
  "craftPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_4.石澳天后古廟_Shek_O_Tin_Hau_Temple,_wooden_plaque_with_inscriptions_(Hong_Kong).jpg"
  ],
  "q": "石澳天后古廟的建廟傳說：村民夢中得天后再指示後，翌日在哪裡找到顯靈的木像？",
  "opts": [
   "沙灘上",
   "山頂上",
   "村口的井裡"
  ],
  "a": 0,
  "notes": "資料來源：政府評級資料（經百度百科引述） https://baike.baidu.com/item/石澳天后庙/8595123\nhttps://www.aab.gov.hk/filemanager/aab/common/historicbuilding/cn/1215_Appraisal_Chin.pdf\n\n圖片來源：華人廟宇委員會；Mk2010（wikimedia user）"
 },
 {
  "id": "5",
  "name": "九龍油麻地天后古廟及其鄰接建築物",
  "pano": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_qgsi總照片_5.jpg"
  ],
  "region": "油尖旺區",
  "addr": "油麻地廟街近眾坊街（俗稱「榕樹頭」）",
  "grade": "法定古蹟",
  "year": "2020年",
  "gods": "主祀天后，另外供奉觀音、城隍、土地/福德正神",
  "bg": "→最初建於1865年原位於北海街一帶（官涌街市附近），由當地水陸居民興建\n\n→1870年由油麻地居民重修。1874年毀於甲戌風災，1876年遷至榕樹頭現址重建，1878年建成。\n\n→其餘四座鄰接建築（公所、福德祠及兩所書院）於1894年至1920年間分階段落成，早年兼具祭祀、仲裁及教學等多種功能\n\n→廟宇曾先後經華人廟宇委員會和廣華醫院管理，後由東華三院管理\n\n→廟前土地原為漁民曬纜之地",
  "site": "→原址位於海濱（北海街一帶），方便漁民和水上居民祭拜天后\n\n→1874年毀於風災後，1876年遷至榕頭現址重建",
  "layout": "→五座以互通走廊相連的傳統中式建築\n\n→天后古廟居中，左方為觀音樓社壇及書院，右方為城隍廟和福德祠\n\n→天后古廟為兩進三開間清代民間建築，兩進之間設有天井，正面飾有前簷廊，簷廊兩邊各有一個鼓台",
  "layoutPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_5.油麻地天后廟_1460284821594806699.jpg"
  ],
  "craft": "→鼓台的花崗石柱底座雕工精細，廟前現存一對1860年石獅子。廟頂保留1916年製作的石灣陶塑瓦脊\n\n→廟內保存1865年、1875年、1890年及1916年所立廟碑，以及1888年和1897年鑄造的銅鐘\n\n→廟門上方「天后古廟」四字，朱紅大門配金漆匾額。廟內記錄1876年遷建事件的「光緒丙子遷建」石刻金字",
  "craftPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_5.油麻地天后廟_DM126_4.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_5.油麻地天后廟_9082669901594806699.jpg"
  ],
  "q": "油麻地天后古廟 1874 年毀於風災後，遷到哪裡重建？",
  "opts": [
   "榕樹頭",
   "北海街",
   "廟街"
  ],
  "a": 0,
  "notes": "資料來源：古物古蹟辦事處AMO https://www.amo.gov.hk/sc/historic-buildings/monuments/kowloon/monuments_126/index.html ；城市景昔（政府新聞處資料庫） https://www.cityintime.hk/sc/article/yau-ma-tei-tin-hau-temple-ca-1955/ ；百度百科引述華人廟宇委員會及東華三院資料 https://baike.baidu.com/item/油麻地天后庙/803987\nhttps://www.amo.gov.hk/tc/historic-buildings/monuments/kowloon/monuments_126/index.html\n\n圖片來源：陳天權、古物古蹟辦事處"
 },
 {
  "id": "6",
  "name": "九龍土瓜灣下鄉道49號天后古廟",
  "pano": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_qgsi總照片_6.jpg"
  ],
  "region": "九龍城區",
  "addr": "土瓜灣下鄉道49號",
  "grade": "三級歷史建築",
  "year": "2010年",
  "gods": "主祀天后及龍母。其他供奉：觀音、金花夫人、和合二仙、關帝及王母娘娘等",
  "bg": "→由當地客家籍漁民於1885年（清光緒十一年）集資興建\n\n→廟宇本來近海，面朝海心島，後因區內多次填海而變為內陸建築。光緒十四年（1888年）重修；1915年及2005年亦曾重修\n\n→1964年因填海和發展過程，海心廟被拆卸，龍母神像被迎遷至天后古廟繼續供奉。原海心廟牌匾仍存於此廟\n\n→1928年起由華人廟宇委員會管理",
  "site": "→該區客家籍漁民信奉天后，建廟祀奉\n\n→該廟原位於岸邊，隨著區內多次填海而變為內陸建築",
  "layout": "→兩進一天井式磚木建築，硬山式屋頂，正脊為平脊，入口類型為正牆凹入式",
  "layoutPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_6.土瓜灣天后古廟_土瓜灣天后古廟2.jpg"
  ],
  "craft": "→蓋以人字瓦頂，主脊飾有鰲魚、寶珠及\n幾何圖案灰塑\n\n→門額「天后古廟」四字及門聯「天恩廣佈梯航穩　後澤覃敷海島寧」書於光緒年間\n\n→存放一口鑄於1885年（清光緒十一年）的銅鐘、光緒八年（1882年）香爐",
  "craftPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_6.土瓜灣天后古廟_20230317_145934-scaled.jpg"
  ],
  "q": "1964 年海心廟被拆卸後，哪一位神明的神像被迎遷到土瓜灣天后古廟繼續供奉？",
  "opts": [
   "龍母",
   "觀音",
   "金花夫人"
  ],
  "a": 0,
  "notes": "資料來源：華人廟宇委員會CTC https://www.ctc.org.hk/zh-hans?p=8067 ；百度百科引述華人廟宇委員會資料 https://baike.baidu.com/view/3251113.htm\nhttps://www.ctc.org.hk/temple/%e5%9c%9f%e7%93%9c%e7%81%a3%e5%a4%a9%e5%90%8e%e5%8f%a4%e5%bb%9f/\nhttps://www.aab.gov.hk/filemanager/aab/common/historicbuilding/cn/1081_Appraisal_Chin.pdf\n\n圖片來源：華人廟宇委員會"
 },
 {
  "id": "7",
  "name": "九龍深水埗醫局街182號天后廟",
  "pano": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_qgsi總照片_7.jpg"
  ],
  "region": "深水埗區",
  "addr": "深水埗醫局街182號",
  "grade": "三級歷史建築",
  "year": "2010年",
  "gods": "主祀天后，配祀包公、朱立大仙、和合二仙、財帛星君、關帝、觀音、斗姆元君及六十太歲等",
  "bg": "→相傳1867年由錦田鄧氏獻地後建成，原處深水埗西角山山腳海灘；亦有考據指建於光緒二十七年（1901年）\n\n→1912年政府推行「深水埗改善計劃」拆卸廟宇，1913年於現址重建，並同時在廟側興建醫局\n\n→1905年、1915年及1990年曾重修",
  "site": "→深水埗昔日為漁舟聚集之地。漁民相信天后神力可保風調雨順。廟宇面海而建，風水極佳\n\n→後因社區發展，現已被四面林立的大廈包圍",
  "layout": "→兩進三開間一天井布局，硬山式屋頂，正脊為平脊，入口採前簷廊式。正殿在後，左右有偏殿",
  "layoutPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_7.深水埗天后廟_深水埗天后廟2.jpg"
  ],
  "craft": "→正殿保留石灣陶塑屋頂裝飾，並有工藝精緻的蝦公梁構件及檐口板\n\n→中門上留存一對像蘇繡的木屏風。牆體以青磚築砌，支撐人字木結構的綠色琉璃瓦頂\n\n→主脊中央築有「二龍爭珠」陶瓷裝飾，兩端飾幾何圖案灰塑，山牆飾以花卉圖案\n\n→正門為花崗石門框，前方門廊築有一對花崗石柱和鼓台\n\n→正門「天后廟」三字及對聯「百粵著聲靈大道為公錫福自天宏啟宇；八方虔禱祀群生在宥臚歡薄海慶安瀾」，刻於1913年（民國二年）\n\n→廟內存有民國四年（1915年）的銅鐘",
  "craftPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_7.深水埗天后廟_123338450_162148235598437_5311156845043251904_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_7.深水埗天后廟_123478777_162148388931755_8791735149338764327_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_7.深水埗天后廟_123553434_162148412265086_8647769350636542794_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_7.深水埗天后廟_123603942_162148202265107_2827168878195956266_n.jpg"
  ],
  "q": "深水埗天后廟 1913 年於現址重建時，同時在廟側興建了什麼設施？",
  "opts": [
   "醫局",
   "書院",
   "公所"
  ],
  "a": 0,
  "notes": "資料來源：香港自遊樂在18區（政府網站） https://www.gohk.gov.hk/tc/spots/spot_detail.php?spot=Tin+Hau+Temple%2C+Sham+Shui+Po ；百度百科引述華人廟宇委員會資料 https://baike.baidu.com/item/深水埗天后庙/8415316\nhttps://www.ctc.org.hk/temple/%e6%b7%b1%e6%b0%b4%e5%9f%97%e5%a4%a9%e5%90%8e%e5%bb%9f/\nhttps://www.aab.gov.hk/filemanager/aab/common/historicbuilding/cn/864_Appraisal_Chin.pdf\n\n圖片來源：華人廟宇委員會、香港天后廟Tin Hau Temples HK（Facebook專頁）"
 },
 {
  "id": "8",
  "name": "九龍衙前圍村天后宮",
  "pano": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_qgsi總照片_8.jpg"
  ],
  "region": "黃大仙區",
  "addr": "黃大仙區衙前圍村（村內中軸線東端）",
  "grade": "三級歷史建築",
  "year": "2014年",
  "gods": "主祀天后",
  "bg": "→天后宮應於雍正十年（1732年）以前建成——衙前圍自雍正四年（1726年）起每十年舉行一次太平清醮，天后宮為打醮酬神儀式場所\n\n→衙前圍村由吳、陳、李三姓組成，相傳三姓祖先為宋代朝廷命官，宋末隨帝昺南下後聚居建村，元朝（1352年）定名「衙前村」\n\n→清初村莊被棄，1724年居民在原址重建並加建圍牆以禦海盜，改稱「衙前圍村」\n\n→1948年村民曾全面重修天后宮，答謝天后在日佔時期的庇佑",
  "site": "→位於衙前圍村村中央，為村落核心\n\n→衙前圍村為九龍市區現存唯一的原居民圍村。村民以捕魚為業，天后為漁民守護神\n\n→村莊面向新蒲崗，常受海盜滋擾，因而加建圍牆。天后宮為「衙前圍七約」核心",
  "layout": "→廟宇結構簡單，進門便見神像",
  "layoutPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_8.九龍衙前圍村天后宮_螢幕截圖 2026-11-25 下午1.54.43.png"
  ],
  "craft": "→清乾隆二十八年（1763年）建石柱\n\n→大門兩側為木製對聯\n\n→牆楣與樑枋有彩繪壁畫（八仙過海圖）",
  "craftPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_8.九龍衙前圍村天后宮_p1012780.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_8.九龍衙前圍村天后宮_螢幕截圖 2026-11-25 下午1.42.29.png",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_8.九龍衙前圍村天后宮_螢幕截圖 2026-11-25 下午1.42.13.png",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_8.九龍衙前圍村天后宮_nga 2_6 IMG_2909.JPG"
  ],
  "q": "衙前圍村天后宮所在的衙前圍村，是九龍市區現存唯一的什麼？",
  "opts": [
   "原居民圍村",
   "漁村",
   "墟市"
  ],
  "a": 0,
  "notes": "資料來源：百度百科引述古物諮詢委員會資料 https://baike.baidu.com/item/衙前围天后庙/8663022 ；百度百科 https://baike.baidu.com/item/衙前围村/9257444 ；香港科技大學華南研究中心 https://schina-publication.hkust.edu.hk/sites/default/files/pubs/news-028.01.pdf ；市區重建局 https://www.ura.org.hk/tc/news-centre/press-releases/20070914\nhttps://www.aab.gov.hk/filemanager/aab/common/historicbuilding/cn/N174_Appraisal_Chin.pdf\n\n圖片來源：hktemplerundotcom、古物諮詢委員會"
 },
 {
  "id": "9",
  "name": "九龍茶果嶺茶果嶺道天后宮",
  "pano": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_qgsi總照片_9.jpg"
  ],
  "region": "觀塘區",
  "addr": "茶果嶺茶果嶺道（毗鄰茶果嶺村）",
  "grade": "三級歷史建築",
  "year": "2010年",
  "gods": "主祀天后\n\n→同祀：華光先師、金花夫人、觀音、魯班先師、孔子先師、尉遲恭先師、李準及祝融伍丁先師等",
  "bg": "→建於清朝道光年間（1821-1850年），由官府和居民合資興建（另說為林姓家庭所建）\n\n→曾於1891年、1941年、1948、1987年、1999年及2022年進行重修\n\n→舊廟側堂曾作議事地方，亦曾設義教私塾",
  "site": "→原址位於觀塘茜草灣畔（今麗港城一帶）\n\n→1947年因興建亞細亞火油公司油庫，舊廟遭拆卸，1948年於現址重建",
  "layout": "→兩進三開間一天井（主殿）形制，硬山式屋頂，正脊採平脊設計，入口為凹斗式\n\n→屋頂為人字木結構紅瓦頂",
  "layoutPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_9.茶果嶺茶果嶺道天后宮_茶果嶺天后廟2.jpg"
  ],
  "craft": "→外牆以麻石磚砌築，產自四山一帶石礦場牆體以花崗石築砌，據說部分石料取材自舊廟\n\n→正脊裝飾鰲魚、寶珠及二龍爭珠陶瓷；廟內有左青龍、右白虎兩堵彩塑牆壁",
  "craftPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_9.茶果嶺茶果嶺道天后宮_螢幕截圖 2026-11-25 下午6.03.17.png",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_9.茶果嶺茶果嶺道天后宮_螢幕截圖 2026-11-25 下午6.04.28.png",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_9.茶果嶺茶果嶺道天后宮_螢幕截圖 2026-11-25 下午6.04.49.png"
  ],
  "q": "茶果嶺天后宮以麻石磚砌築外牆，據說部分石料取材自哪裡？",
  "opts": [
   "舊廟",
   "獅子山",
   "鯉魚門"
  ],
  "a": 0,
  "notes": "資料來源：百度百科引述華人廟宇委員會及政府評級資料 https://baike.baidu.com/item/茶果岭天后庙/3428832\nhttps://www.aab.gov.hk/filemanager/aab/common/historicbuilding/cn/1164_Appraisal_Chin.pdf\n\n圖片來源：google地圖、華人廟宇委員會"
 },
 {
  "id": "10",
  "name": "九龍觀塘鯉魚門馬環村天后宮",
  "pano": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_qgsi總照片_10.jpg"
  ],
  "region": "觀塘區",
  "addr": "鯉魚門馬環村（海旁）",
  "grade": "三級歷史建築",
  "year": "2010年",
  "gods": "主祀天后\n\n→另供奉關帝",
  "bg": "→建於清乾隆十八年（1753年），由鄭連昌（當時盤踞鯉魚門海域及魔鬼山一帶的海盜）創立\n\n→1953年重修天后宮時，在石窟內發現花崗岩石碑，證實建廟年代\n\n→1953年加建協天宮",
  "site": "→位於鯉魚門海峽以北，依山傍海，建廟於海濱以庇護海上往來者。\n\n→廟後方佈滿奇形怪狀的大石，有些刻上祝福語",
  "layout": "→全名「天后聖母廟」，由天后宮和協天宮兩廟組成，屬兩進一院式臨海建築\n\n→天后宮與一大礁石相連，以一天然石窟為基礎發展而成，石窟內供奉原來的天后神像",
  "layoutPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_10.觀塘鯉魚門馬環村天后宮_IMG_0765.webp"
  ],
  "craft": "→廟內存有乾隆十八年（1753年）所立花崗岩石碑，刻「天后宮　鄭連昌立廟　日後子孫營業　乾隆十八年春立」\n\n→門額「天后宮」，匾額「天后聖母廟」。廟周圍巨石上有題刻，如「澤流海噬」、「海天攬秀」、「壽世保民」、「奇石鐘靈」\n\n→廟內有古鐘，廟外路旁放置多尊古炮。\n\n→綠色琉璃瓦頂，主脊以陶瓷鰲魚與寶珠裝飾",
  "craftPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_10.觀塘鯉魚門馬環村天后宮_ip6_03.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_10.觀塘鯉魚門馬環村天后宮_574711441594715598.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_10.觀塘鯉魚門馬環村天后宮_LYM6H3stone.png"
  ],
  "q": "鯉魚門天后宮證實建廟年代（1753 年）的花崗岩石碑，是 1953 年重修時在哪裡發現的？",
  "opts": [
   "廟後的石窟內",
   "天井地下",
   "門匾後面"
  ],
  "a": 0,
  "notes": "資料來源：香港旅遊事務署 https://www.tourism.gov.hk/LYMProject/tc/ip6.html ；香港旅遊發展局 https://www.discoverhongkong.com/tc/place-to-go/travel.guide-tin-hau-temple-at-lei-yue-mun.html ；香港地方志中心 https://www.hkchronicles.org.hk/\nhttps://www.aab.gov.hk/filemanager/aab/common/historicbuilding/cn/1374_Appraisal_Chin.pdf\n\n圖片來源：潘新華博士、CCIDAHK、CITY IN TIME、陳天權、尋蹤覓蹟"
 },
 {
  "id": "11",
  "name": "新界大埔林村放馬莆天后宮",
  "pano": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_qgsi總照片_11.jpg"
  ],
  "region": "大埔區",
  "addr": "大埔林村放馬莆村（許願樹旁）",
  "grade": "二級歷史建築",
  "year": "2010年",
  "gods": "正殿主奉天后娘娘，兩旁分立千里眼及順風耳神像\n\n→左側觀音殿，右側財神殿\n\n→兩側偏殿：文武殿奉文昌帝君、關聖帝君及義祠（供奉12位護鄉烈士長生祿位）",
  "bg": "→建於清朝乾隆三十三年（1768年）\n\n→據傳林村在1760年代準備建立天后廟時，經費不足而暫停工程。元朗屏山鄧氏鄧占一與妻子龍氏經過此地，捐贈三百兩白銀助建\n\n→曾於道光十五年（1835年）及1967年重修，2012-2014年獲政府資助修復屋頂",
  "site": "→位於新界大埔林村鄉放馬莆，鄰近著名的林村許願樹\n\n→林村等二十四個村落以天后宮為中心組成「六和堂」聯盟\n\n→相傳地名「放馬莆」源自建廟捐資者鄧占一在此放馬喝水。",
  "layout": "→天后宮屬兩進三開間一天井建築，左右兩側分別建有文武殿和龍母殿\n\n→建築風格為客家廣府混合式",
  "layoutPhotos": [
   "N/A"
  ],
  "craft": "→廟內保留有乾隆三十三年（1768年）雲版一塊、乾隆三十六年（1771年）銅鐘一口\n\n→古老的牌匾數塊。簷下壁畫、客家凹斗門、廣府琉璃剪邊瓦當及滴水、博古清水脊等建築裝飾\n\n→花崗石柱和青磚牆體，支撐著人字木結構瓦頂。主脊築有陶瓷寶珠和鰲魚，並飾\n以魚型和幾何圖案灰塑，牆上飾帶及簷口板均飾有花卉、植物和山水等吉祥圖案",
  "craftPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_11.大埔林村放馬莆天后宮_01726f.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_11.大埔林村放馬莆天后宮_120708090_146048067208454_9028689079153022811_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_11.大埔林村放馬莆天后宮_120717091_146048270541767_7145199925722493721_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_11.大埔林村放馬莆天后宮_120706613_146048220541772_8268280866094050665_n.jpg"
  ],
  "q": "林村天后宮建廟經費不足時，哪一家人捐贈三百兩白銀助建？",
  "opts": [
   "元朗屏山鄧氏鄧占一夫婦",
   "錦田鄧氏家族",
   "戴氏家族"
  ],
  "a": 0,
  "notes": "資料來源：文物保護辦事處 https://www.heritage.gov.hk/tc/financial-assistance-for-maintenance-scheme/information-on-applications/2012-2013/tin-hau-temple-lam-tsuen/index.html ；百度百科引述政府資料 https://baike.baidu.com/item/林村天后庙/8670350 ；香港郊野公園及自然護理 https://www.parksandtrails.hk/tc?p=1505\nhttps://www.aab.gov.hk/filemanager/aab/common/historicbuilding/cn/527_Appraisal_Chin.pdf\n\n圖片來源：CCIDAHK、香港天后廟Tin Hau Temples HK（Facebook專頁）"
 },
 {
  "id": "12",
  "name": "新界大埔塔門下圍天后古廟",
  "pano": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_qgsi總照片_12.jpg"
  ],
  "region": "大埔區",
  "addr": "塔門島下圍（大街尾）",
  "grade": "二級歷史建築",
  "year": "2010年",
  "gods": "主奉天后娘娘",
  "bg": "→又稱天后寶樓\n\n→創建於清康熙年間（1662~1721）\n\n→經歷雍正年間、乾隆八年（1743）、嘉慶元年、嘉慶三年、光緒三十三年、1962年、1972年、1976年多次重修\n\n→塔門鄉人很多出洋謀生，大都一帆風順，在海外並未忘記天后娘娘。其後天后古廟要重修，海外鄉人大力捐助經費，除重修古廟外，還加建了天后寶樓門樓",
  "site": "→位於香港塔門島塔門市墟市內大街尾，背山面海\n\n→塔門為海島，漁民出海前祈求天后保佑平安",
  "layout": "→該廟屬兩進一天井建築",
  "layoutPhotos": [
   "N/A"
  ],
  "craft": "→廟門石額刻有「天后古廟」，門旁石聯：「聖恩重萬古，母德播千秋。」（嘉慶元年重修時立）\n\n→牆體以青磚築砌，支撐著人字瓦頂，屋頂飾以粵劇人物、寶珠、鰲魚和幾何圖案等的石灣陶瓷。外部的灰塑、壁畫和簷牆飾帶上的彩畫\n\n→廟內乾隆二年（1737年）洪鐘一口、大劍魚骨一塊、乾隆八年（1743年）《葉徐送產碑》、嘉慶三年重修《天后古廟記》",
  "craftPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_12.大埔塔門下圍天后古廟_119995137_141291694350758_6021819124865812313_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_12.大埔塔門下圍天后古廟_119649054_141291507684110_8065442989860008987_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_12.大埔塔門下圍天后古廟_119846176_141291234350804_2674488513014921370_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_12.大埔塔門下圍天后古廟_119734294_141291207684140_7203416983098946231_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_12.大埔塔門下圍天后古廟_119922471_141291454350782_5737141382376318343_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_12.大埔塔門下圍天后古廟_119458451_141291477684113_3073707279316713432_n.jpg"
  ],
  "q": "塔門天后古廟的另一個名稱是？",
  "opts": [
   "天后寶樓",
   "大廟",
   "北社天后宮"
  ],
  "a": 0,
  "notes": "資料來源：百度百科引述政府資料 https://baike.baidu.com/item/塔门天后宝楼/8694064；\nhttps://www.aab.gov.hk/filemanager/aab/common/historicbuilding/cn/707_Appraisal_Chin.pdf\n\n圖片來源：香港天后廟Tin Hau Temples HK（Facebook專頁）、Minghong（Wikimedia user）"
 },
 {
  "id": "13",
  "name": "新界船灣東平洲沙頭天后宮",
  "pano": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_qgsi總照片_13.jpg"
  ],
  "region": "大埔區",
  "addr": "東平洲沙頭村",
  "grade": "三級歷史建築",
  "year": "2010年",
  "gods": "主奉天后娘娘。旁邊有洪聖和太歲",
  "bg": "→始建於清乾隆三十年（1765年）\n\n→曾於嘉慶三年（1798年）、道光十二年（1832年）及光緒三年（1877年）多次重修。1970年再次重修，最近一次重修於1998年\n\n→由奶頭、沙頭及洲頭三條村的村民合力興建",
  "site": "→位於東平洲島沙頭村東邊大樹下，面臨大鵬灣\n\n→東平洲為香港最東端的島嶼，漁民出海捕魚前在此祈求天后保佑",
  "layout": "→位於平洲島沙頭村東邊大樹下\n\n→初建材質為千層石（頁岩，東平洲特有地質）\n\n→1970年重修後改為三合土結構",
  "layoutPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_13.船灣東平洲沙頭天后宮_123078259_157925966020664_4642263130602153431_n.jpg"
  ],
  "craft": "→乾隆三十年（1765年）仲秋吉旦萬明爐造銅鐘一口，懸掛於廟內右壁\n\n→廟內保存一副五英尺半的19世紀鯨骨。廟外立有道光十五年（1835年）奉禁封船碑。外牆嵌有1970年重修鳴謝銅牌",
  "craftPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_13.船灣東平洲沙頭天后宮_122917266_157926556020605_8968174594441411035_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_13.船灣東平洲沙頭天后宮_122503230_157925676020693_1437491356785571108_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_13.船灣東平洲沙頭天后宮_123072403_157925639354030_8851158797418904922_n.jpg"
  ],
  "q": "東平洲天后宮初建時，用了東平洲特有的哪種石材？",
  "opts": [
   "千層石（頁岩）",
   "花崗岩",
   "大理石"
  ],
  "a": 0,
  "notes": "資料來源：百度百科引述政府資料 https://baike.baidu.com/item/平洲天后宫/8695201；\nhttps://www.aab.gov.hk/filemanager/aab/common/historicbuilding/cn/1022_Appraisal_Chin.pdf\n\n圖片來源：香港天后廟Tin Hau Temples HK（Facebook專頁）"
 },
 {
  "id": "14",
  "name": "新界大埔大埔舊墟天后宮",
  "pano": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_qgsi總照片_14.jpg"
  ],
  "region": "大埔區",
  "addr": "大埔汀角路（大埔舊墟，風水廣場旁）",
  "grade": "三級歷史建築",
  "year": "2010年",
  "gods": "主奉天后娘娘。另奉祀譚公（譚仙）和關帝",
  "bg": "→建於清朝康熙三十年（1691年），為香港歷史最悠久的天后廟之一\n\n→據廟內銅鐘銘文和重修碑記所載，當年有婦人鄧日瑛攜同三子禱求得應後敬送洪鐘，今視該年為建廟年份。推斷由大埔頭鄧族所建。\n\n→1937年、1970年、1986年和2009年進行重修",
  "site": "→建廟當年原處海濱，因歷年填海擴地\n\n→現已位於大埔市中心。地處舊墟，為歷史商貿集散地，廟宇同時擔當社區中心角色",
  "layout": "「一正兩偏」三開間並列格局（主體建築為天后宮正殿。廟旁偏殿分祀有「譚仙宮」及「協天宮」）",
  "layoutPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_14.大埔舊墟天后宮_131431472_194255795721014_3364229320559415912_n.jpg"
  ],
  "craft": "→廟內保存有康熙三十年（1691年）所鑄銅鐘一口（立廟所鑄）\n\n→歷次重修時所題刻的匾聯及碑記，如1970年及1986年的重修碑記",
  "craftPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_14.大埔舊墟天后宮_131409751_194256059054321_154360899131984498_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_14.大埔舊墟天后宮_131074502_194256195720974_8565295847760858289_n.jpg"
  ],
  "q": "大埔舊墟天后宮的銅鐘銘文記載建廟緣起：婦人鄧日瑛帶同幾多個兒子禱求得應？",
  "opts": [
   "三個",
   "兩個",
   "四個"
  ],
  "a": 0,
  "notes": "資料來源：百度百科引述政府資料 https://baike.baidu.com/item/大埔旧墟天后宫/8670792；\nhttps://www.facebook.com/share/p/1D5t7GUSeL/\n\n圖片來源：香港天后廟Tin Hau Temples HK（Facebook專頁）"
 },
 {
  "id": "15",
  "name": "新界荃灣蕙荃路天后宮",
  "pano": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_qgsi總照片_15.jpg"
  ],
  "region": "荃灣區",
  "addr": "荃灣蕙荃路22-26號",
  "grade": "二級歷史建築",
  "year": "2009年",
  "gods": "主奉天后娘娘，另設太歲",
  "bg": "→古稱荃灣廟崗天后宮\n\n→初建於清康熙年間（1662~1721），距今已逾二百七十余年\n\n→由鄉人集資興建，戰前已在天后宮處理鄉中日常事務，調解鄉民糾紛\n\n→1890年荃灣一帶發生瘟疫，村民恭請天后出宮巡遊驅除瘟疫\n\n→1978年因地下鐵路建設遷建；1984年12月12日舉行重修開光大典\n\n→1920 年至 1970 年代，曾改作荃灣公學和慶祝春秋二祭和天后誕等節日",
  "site": "→原址位於荃灣廟崗（古稱荃灣廟崗天后宮），為荃灣鄉民祭祀中心\n\n→後遷建至綠楊新村附近現址",
  "layout": "→三開間的兩進殿宇，中間仍保留天井",
  "layoutPhotos": [
   "N/A"
  ],
  "craft": "→乾隆八年（1743年）銅鐘一個，由信士黎卿上敬送，重一百多斤，至今仍懸掛在廟內\n\n→光緒廿六年（1900年）碑石一塊。門額「天后宮」三字。門聯：「聖德宏深敷海國，母儀敦厚載蒼生。」廟前精美門樓為香港各廟宇所罕見",
  "craftPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_15.荃灣蕙荃路天后宮_148954171_234052485074678_4137704778683983247_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_15.荃灣蕙荃路天后宮_150895131_234052475074679_217488350483399185_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_15.荃灣蕙荃路天后宮_151232852_235415494938377_1878981496018975888_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_15.荃灣蕙荃路天后宮_150631849_234052421741351_6308752862230391869_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_15.荃灣蕙荃路天后宮_149195304_234052155074711_1833525580697479111_n.jpg"
  ],
  "q": "荃灣天后宮 1978 年因為什麼工程而遷建？",
  "opts": [
   "地下鐵路建設",
   "新機場工程",
   "填海工程"
  ],
  "a": 0,
  "notes": "資料來源：百度百科引述政府資料 https://baike.baidu.com/item/荃湾天后宫/8662415 ；文匯報 https://www.wenweipo.com/a/202310/05/AP651dc4b7e4b0fdf828a166d1.html\nhttps://www.aab.gov.hk/filemanager/aab/common/historicbuilding/cn/366_Appraisal_Chin.pdf\n\n圖片來源：香港天后廟Tin Hau Temples HK（Facebook專頁）"
 },
 {
  "id": "16",
  "name": "新界元朗屏山鳳池村天后宮",
  "pano": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_qgsi總照片_16.jpg"
  ],
  "region": "元朗區",
  "addr": "元朗屏山鳳池村",
  "grade": "一級歷史建築",
  "year": "2010年",
  "gods": "主奉天后娘娘。廟內亦供奉金花夫人、黃大仙、天后門宮土地、土地德福公、太歲將軍、財神、鍾馗等眾神位",
  "bg": "→又稱元朗鯉魚山天后宮\n\n→建於康熙二十三年（1684年），並同年鑄洪鐘\n\n→由水邊圍人陳錦雄開村，鳳池村雖然1925年才開村，但天后宮歷史遠早於村落，為「屏山約」的鄉約廟宇",
  "site": "→位於元朗鳳池村\n\n→元朗的媽廟路和媽橫路均以天后娘娘之稱「媽祖」為命名，可見此廟昔日在元朗舉足輕重。",
  "layout": "→正面凹斗式兩進三開間青磚建築",
  "layoutPhotos": [
   "N/A"
  ],
  "craft": "→廟內保存有康熙二十三年（1684年）銅鐘一口，是被評為有古物年份紀錄之中最舊的天后廟\n\n→鳳池村村公所旁社壇裝飾了誇張的牛耳（仿似明朝官員頭上官帽的帽翅），化寶塔頂部有龍形雕飾\n\n→廟聯：「福建浦田居首位，港九新界最靈神」（浦田即莆田）",
  "craftPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_16.元朗屏山鳳池村天后宮_unnamed.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_16.元朗屏山鳳池村天后宮_images.jpeg"
  ],
  "q": "屏山鳳池村天后宮廟聯「福建浦田居首位」的下一句是？",
  "opts": [
   "港九新界最靈神",
   "聖恩重萬古",
   "母德播千秋"
  ],
  "a": 0,
  "notes": "資料來源：百度百科 https://baike.baidu.com/item/凤池天后宫/8673362 ；blog.terewong.com https://blog.terewong.com/archives/16247 ；https://blog.terewong.com/archives/9681/\n\n圖片來源：天行古蹟檔案館"
 },
 {
  "id": "17",
  "name": "新界元朗十八鄉瓦窰頭天后古廟",
  "pano": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_qgsi總照片_17.jpg"
  ],
  "region": "元朗區",
  "addr": "元朗十八鄉瓦窰頭（大樹下）",
  "grade": "二級歷史建築",
  "year": "2010年",
  "gods": "主奉天后娘娘。左側英勇祠奉祀1899年英國租借新界時殉難鄉人之神位。右側文武殿奉祀文武二帝（文昌帝君、關聖帝君）",
  "bg": "→約建於清朝乾隆五十一年（1786年）\n\n→原本由元朗河流上作業的漁民（蛋家）所建，恭奉林默娘\n\n→後來不少客家人南下墾耕開墾，面對錦田鄧氏家族的權力，各村落於天后宮結盟抗衡，由此由漁民的廟宇變成農民的廟宇，並擴建天后廟",
  "site": "→位於十八鄉瓦窰頭（大樹下），因原址旁有一棵巨大榕樹而得名",
  "layout": "→「一正兩偏」三開間並列式格局（正殿居中，左右對稱設偏殿）",
  "layoutPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_17.元朗十八鄉瓦窰頭天后古廟_146677807_229417968871463_8353483976851714007_n.jpg"
  ],
  "craft": "→廟內存有記錄墟市訴訟及判決的石碑\n\n→屋脊裝飾為石灣陶塑，山牆均有灰塑裝飾，簷口配以綠色琉璃「瓦當」（與「滴水」\n\n→大門採用花崗岩門框，刻「天后古廟」四字，上面繪有一幅傳統水墨山水畫。門廊上方採用了嶺南傳統通雕雕出花鳥造型",
  "craftPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_17.元朗十八鄉瓦窰頭天后古廟_146997655_229417812204812_4428728127404269407_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_17.元朗十八鄉瓦窰頭天后古廟_147818460_229418088871451_2846601366245133163_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_17.元朗十八鄉瓦窰頭天后古廟_147836436_229417782204815_1077883912180278913_n.jpg"
  ],
  "q": "十八鄉瓦窰頭天后古廟最初由哪一類人興建？",
  "opts": [
   "在元朗河上作業的漁民",
   "客家農民",
   "錦田鄧氏士紳"
  ],
  "a": 0,
  "notes": "資料來源：香港自遊樂在18區（政府網站） https://www.gohk.gov.hk/tc/spots/spot_detail.php?spot=Tai+Shu+Ha+Tin+Hau+Temple ；blog.terewong.com https://blog.terewong.com/archives/9681/\nhttps://www.aab.gov.hk/filemanager/aab/common/historicbuilding/cn/668_Appraisal_Chin.pdf\n\n圖片來源：香港天后廟Tin Hau Temples HK（Facebook專頁）"
 },
 {
  "id": "18",
  "name": "新界元朗錦田水尾村62號天后古廟",
  "pano": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_qgsi總照片_18.jpg"
  ],
  "region": "元朗區",
  "addr": "元朗錦田水尾村62號",
  "grade": "三級歷史建築",
  "year": "2010年",
  "gods": "主奉天后娘娘",
  "bg": "→約建於 1662-1722 年\n\n→屬錦田鄧氏宗族廟宇，曾於 1936 年重建",
  "site": "→位於新界錦田水尾村，錦田為鄧氏宗族宗族廟宇",
  "layout": "→兩進三間建築\n\n→廟宇原本由三個祠堂組成，1936 年重建後改為兩個祠堂",
  "layoutPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_18.元朗錦田水尾村62號天后古廟_485006163_1040086511474788_3467170546027077406_n.jpg"
  ],
  "craft": "→牆上有吉祥圖案壁畫屋頂脊飾龍鳳戯珠，左右山牆有四幅灰塑裝飾。圖案有祥雲、牡丹和倒轉蝙蝠（福氣）等\n\n→內有清康熙年間造的銅鐘",
  "craftPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_18.元朗錦田水尾村62號天后古廟_482251206_1040086404808132_6775537555687709879_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_18.元朗錦田水尾村62號天后古廟_482237075_1040086471474792_8635044256525499906_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_18.元朗錦田水尾村62號天后古廟_484807561_1040086491474790_275858113441048889_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_18.元朗錦田水尾村62號天后古廟_484324217_1040086214808151_715475741853053311_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_18.元朗錦田水尾村62號天后古廟_484558931_1040086501474789_7025759258020475325_n.jpg"
  ],
  "q": "錦田水尾村天后古廟山牆灰塑有「倒轉蝙蝠」圖案，寓意什麼？",
  "opts": [
   "福氣到來",
   "長生不老",
   "生意興隆"
  ],
  "a": 0,
  "notes": "資料來源：百度百科引述政府資料 https://baike.baidu.com/item/水尾村天后庙/8673275\nhttps://www.aab.gov.hk/filemanager/aab/common/historicbuilding/cn/883_Appraisal_Chin.pdf\n\n圖片來源：香港天后廟Tin Hau Temples HK（Facebook專頁）"
 },
 {
  "id": "19",
  "name": "新界元朗廈村沙江村天后古廟",
  "pano": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_qgsi總照片_19.jpg"
  ],
  "region": "元朗區",
  "addr": "元朗廈村沙江村（后海灣畔）",
  "grade": "三級歷史建築",
  "year": "2010年",
  "gods": "主奉天后娘娘",
  "bg": "→建於17世紀70年代前期（約康熙初年）\n\n→由廈村鄧氏所建。據傳康熙年間，廈村有位善信為感謝天后助他度過一場災難，而出資建造此廟\n\n→1707年第一次大修時安鐘",
  "site": "→位於元朗區廈村鄉的后海灣畔（今流浮山沙江村）\n\n→附近種田、養蚝和捕魚的鄉民及漁民常來參神祈福",
  "layout": "由入口門屋、主祀空間（正廳）及側向附屬空間（偏廳）組成的複合式廟宇",
  "layoutPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_19.元朗廈村沙江村天后古廟_螢幕截圖 2026-11-25 下午10.53.29.png"
  ],
  "craft": "→門額書「天后古廟」。廟內懸有光緒六年（1880年）匾額。對聯：「沙地留古蹟，江海渡慈航。」\n\n→正殿中央高懸的多層立體木構神樓，雕有亭台樓閣、人物故事、祥龍與瑞獸等紋飾\n\n→左右兩側高懸深色木製牌匾",
  "craftPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_19.元朗廈村沙江村天后古廟_470178943_2978341888990658_5977090924001948795_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_19.元朗廈村沙江村天后古廟_1304145681488870377.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_19.元朗廈村沙江村天后古廟_3303391191488870377.jpg"
  ],
  "q": "廈村沙江村天后古廟對聯「沙地留古蹟」的下一句是？",
  "opts": [
   "江海渡慈航",
   "後澤覃敷海島寧",
   "聖恩重萬古"
  ],
  "a": 0,
  "notes": "資料來源：百度百科引述政府資料 https://baike.baidu.com/item/沙江天后庙/8672723\nhttps://www.aab.gov.hk/filemanager/aab/common/historicbuilding/cn/914_Appraisal_Chin.pdf\nhttps://crlhd.xmu.edu.cn/info/1037/4593.htm\n\n圖片來源：terewong 、跑遊元朗、Hulu Culture"
 },
 {
  "id": "20",
  "name": "新界元朗東頭村天后古廟",
  "pano": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_qgsi總照片_20.jpg"
  ],
  "region": "元朗區",
  "addr": "元朗舊墟東頭村",
  "grade": "三級歷史建築",
  "year": "2010年",
  "gods": "主奉天后娘娘，另奉觀音娘娘及守護神哼哈二將",
  "bg": "→由鄧文蔚（錦田鄧氏重要人物）建成，屬錦田鄧氏所有。牌匾上寫著康熙五十一年（1712年）為建廟年份\n\n→天后宮右側的寢室傾塌後，鄧氏曾\n於 2000 年捐款進行翻新",
  "site": "→位於元朗舊墟旁之五和村東頭村\n\n→錦田鄧氏以種植稻米維生，每隔兩年便會到天后宮祭祀，祈求神靈保佑風調雨順",
  "layout": "→兩進式廟宇。前廳為「天后古廟」。後廳為「觀音古廟」",
  "layoutPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_20.元朗東頭村天后古廟_143899805_224323772714216_7303311306592980604_n.jpg"
  ],
  "craft": "→牌匾上寫著「康熙五十一年（1712年）」\n\n→有康熙五十一年（1712）鑄造的銅鐘\n\n→牌匾與門聯採用了陰刻（凹刻）並貼金漆工藝\n\n→屋簷下方、門額之上的橫木繪有紅底彩繪",
  "craftPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_20.元朗東頭村天后古廟_142771579_224323899380870_5529208479525876912_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_20.元朗東頭村天后古廟_144607733_224323956047531_5287422482519587735_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_20.元朗東頭村天后古廟_143016611_224323819380878_1252104483766001235_n.jpg"
  ],
  "q": "東頭村天后古廟前廳是「天后古廟」，後廳是什麼？",
  "opts": [
   "觀音古廟",
   "關帝廟",
   "財神殿"
  ],
  "a": 0,
  "notes": "資料來源：blog.terewong.com https://blog.terewong.com/archives/9681/ ；https://blog.terewong.com/archives/19744/\nhttps://www.aab.gov.hk/filemanager/aab/common/historicbuilding/cn/1143_Appraisal_Chin.pdf\n\n圖片來源：香港天后廟Tin Hau Temples HK（Facebook專頁）"
 },
 {
  "id": "21",
  "name": "新界粉嶺龍躍頭天后宮",
  "pano": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_qgsi總照片_21.jpg"
  ],
  "region": "北區",
  "addr": "粉嶺龍躍頭老村（龍躍頭文物徑）",
  "grade": "法定古蹟",
  "year": "2002年",
  "gods": "主奉天后娘娘",
  "bg": "→始建年份已難稽考\n\n→村中父老相傳鄧族於元代中後期開基立村後不久便建此廟為村中主廟）\n\n→由龍躍頭鄧族興建",
  "site": "→位於新界粉嶺龍躍頭，為龍躍頭圍村群的核心廟\n\n→與一般天后廟不同，它是遠離海岸。",
  "layout": "→傳統兩進三開間式青磚建築，內以天井分隔",
  "layoutPhotos": [
   "N/A"
  ],
  "craft": "→廟宇正面飾有精緻的灰塑及壁畫，皆為吉祥圖案及民間故事\n\n→廟內有兩口分別鑄於康熙三十四年（1695年）及康熙三十九年（1700年）的古鐘，是現存香港廟宇中歷史最悠久的器物之一",
  "craftPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_21.粉嶺龍躍頭天后宮_120323605_144297380716856_3545053072212129792_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_21.粉嶺龍躍頭天后宮_120192371_143431857470075_5436572467476545223_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_21.粉嶺龍躍頭天后宮_DM077_7.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_21.粉嶺龍躍頭天后宮_DM077_6.jpg"
  ],
  "q": "龍躍頭天后宮的選址與一般天后廟最大的不同是什麼？",
  "opts": [
   "遠離海岸",
   "建於島上",
   "建於石窟"
  ],
  "a": 0,
  "notes": "資料來源：古物古蹟辦事處AMO https://www.amo.gov.hk/sc/historic-buildings/monuments/new-territories/ ；百度百科引述政府資料\n\n圖片來源：古物古蹟辦事處、古蹟尋珍-am730、香港天后廟Tin Hau Temples HK（Facebook專頁）"
 },
 {
  "id": "22",
  "name": "新界打鼓嶺坪輋72號天后古廟",
  "pano": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_qgsi總照片_22.jpg"
  ],
  "region": "北區",
  "addr": "打鼓嶺坪輋72號",
  "grade": "三級歷史建築",
  "year": "2010年",
  "gods": "主奉天后娘娘",
  "bg": "→建於清乾隆年間\n\n→由當地鄉民集資興建。連接平源公所及義祠，兼具祭祀和鄉事議事功能",
  "site": "→位於新界北部客家村落",
  "layout": "→三開間兩進設計",
  "layoutPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_22.打鼓嶺坪輋72號天后古廟_images.jpeg"
  ],
  "craft": "→廟內有乾隆二十一年（1756年）銅鐘\n\n→配有綠色琉璃「瓦當」與「滴水」\n\n→牆面有立體浮雕圖案的灰塑\n\n→門廊壁面上繪有傳統設色人物與山水花鳥壁畫",
  "craftPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_22.打鼓嶺坪輋72號天后古廟_469555168_1108284540984797_8676932146653458185_n.jpg"
  ],
  "q": "打鼓嶺坪輋天后古廟內有乾隆二十一年（1756 年）的什麼文物？",
  "opts": [
   "銅鐘",
   "石碑",
   "木匾"
  ],
  "a": 0,
  "notes": "資料來源：古物諮詢委員會AAB https://www.aab.gov.hk/ ；華人廟宇委員會CTC https://www.ctc.org.hk/\nhttps://www.aab.gov.hk/filemanager/aab/common/historicbuilding/cn/600_Appraisal_Chin.pdf\n\n圖片來源：Chong Fat （Wikimedia user）、香港天后廟Tin Hau Temples HK（Facebook專頁）、民政事務總署"
 },
 {
  "id": "23",
  "name": "新界打鼓嶺木湖村天后廟",
  "pano": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_qgsi總照片_23.jpg"
  ],
  "region": "北區",
  "addr": "打鼓嶺木湖村",
  "grade": "三級歷史建築",
  "year": "2010年",
  "gods": "主奉天后娘娘",
  "bg": "約建於1912-1913年，由木湖村鄉民興建",
  "site": "→位於新界打鼓嶺木湖村的客家村落，附近有瓦窰，廟宇建築材料就地取材",
  "layout": "→兩進建築，在左面建有廂房連接",
  "layoutPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_23.打鼓嶺木湖村天后廟_488219999_1053495146800591_7130230096910612287_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_23.打鼓嶺木湖村天后廟_488192074_1053495096800596_4506013474427623298_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_23.打鼓嶺木湖村天后廟_488307770_1053495203467252_2943880479243262491_n.jpg"
  ],
  "craft": "→廟內有民國年間木牌匾\n\n→門額畫有兩幅壁畫，左畫「王初平賞松石」，右畫是「李太白醉酒」的故事",
  "craftPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_23.打鼓嶺木湖村天后廟_488682879_1053495570133882_3059439331980574040_n.jpg"
  ],
  "q": "木湖村天后廟門額有兩幅壁畫：左邊是「王初平賞松石」，右邊畫的是哪個故事？",
  "opts": [
   "八仙過海",
   "李太白醉酒",
   "劉備三顧草廬"
  ],
  "a": 1,
  "notes": "資料來源：古物諮詢委員會AAB https://www.aab.gov.hk/\nhttps://www.aab.gov.hk/filemanager/aab/common/historicbuilding/cn/890_Appraisal_Chin.pdf；香港天后廟Tin Hau Temples HK（Facebook專頁）\n\n圖片來源：香港天后廟Tin Hau Temples HK（Facebook專頁）"
 },
 {
  "id": "24",
  "name": "新界吉澳西澳天后宮",
  "pano": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_qgsi總照片_24.jpg"
  ],
  "region": "北區",
  "addr": "吉澳西澳",
  "grade": "三級歷史建築",
  "year": "2010年",
  "gods": "主奉天后娘娘",
  "bg": "→建於清乾隆二十八年（1763年），由吉澳鄉民及漁民集資興建\n\n→相傳一尊天后神像曾在吉澳對開海面飄浮，附近居民發現後，將神像恭放在伯公廟，待天后宮建成後再移至這裡\n\n→歷經多次重修",
  "site": "→位於香港東北部島嶼的吉澳，漁民聚居，天后廟為島上信仰中心。",
  "layout": "→兩進三開間式廟宇",
  "layoutPhotos": [
   "N/A"
  ],
  "craft": "→屋脊有鯢魚石獅。檐下有光緒六年石灣陶瓷雕塑\n\n→廟內有「乾隆二十八年」（1763）的銅鐘\n\n→原廟門畫有一對外國人樣貌的門神，現廟門已是傳統門神模樣\n\n→神壇雕有傳統故事的木雕，如「八仙過海」",
  "craftPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_24.吉澳西澳天后宮_118478397_134043968408864_6912382934494240739_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_24.吉澳西澳天后宮_118280547_134044245075503_6223314923738270144_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_24.吉澳西澳天后宮_Kat_O_Tin_Hau_Temple.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_24.吉澳西澳天后宮_135112524_207050817774845_8963841518117648156_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_24.吉澳西澳天后宮_118306764_134044098408851_8021665926258902778_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_24.吉澳西澳天后宮_134006757_207049934441600_264025421341668447_n.jpg"
  ],
  "q": "吉澳天后宮的建廟傳說：天后神像曾在哪裡飄浮，被附近居民發現？",
  "opts": [
   "吉澳對開海面",
   "山澗溪流",
   "田邊水塘"
  ],
  "a": 0,
  "notes": "資料來源：古物諮詢委員會AAB https://www.aab.gov.hk/ ；華人廟宇委員會CTC https://www.ctc.org.hk/\nhttps://www.aab.gov.hk/filemanager/aab/common/historicbuilding/cn/974_Appraisal_Chin.pdf\n\n圖片來源：Nhk9 （Wikimedia user）、香港天后廟Tin Hau Temples HK（Facebook專頁）"
 },
 {
  "id": "25",
  "name": "新界西貢佛堂門天后古廟",
  "pano": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_qgsi總照片_25.jpg"
  ],
  "region": "西貢區",
  "addr": "西貢清水灣大坳門路大廟灣",
  "grade": "法定古蹟",
  "year": "2023年",
  "gods": "主奉天后娘娘，其他供奉神祇有金花娘娘、觀音、彌勒佛、關帝、斗姥元君及六十太歲等。",
  "bg": "→建廟年份未能確定，根據廟後刻於咸淳甲戌年（1274年）的石刻記載建廟歷史，故通說建於南宋咸淳年間\n\n→相傳宋代福建林氏族人（與天后林默娘家族同宗）以運鹽為生，出海遇風沉船獲天后打救，遂集資興建天后廟\n\n→道光二十年（1840年）、光緒三年（1877年）、1962年（颱風溫黛吹襲受損後重修）、1990年、2009年及2022年曾進行重修",
  "site": "→臨海而建。佛堂門為古代海上交通要道，廟宇為來往船隻提供精神寄託",
  "layout": "→又稱「大廟」，古廟為兩進三開間一天井，屋頂為硬山式，正脊為平脊，入口類型是前簷廊式，正門左右設鼓台",
  "layoutPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_25.西貢佛堂門天后古廟_西貢佛堂門天后古廟5.jpg"
  ],
  "craft": "→正脊設雙龍戲珠及鰲魚脊飾，左右垂脊前端置貔貅，正門簷口板繪有花草、蝴蝶及「國泰民安」手卷\n\n→前殿木雕彩擋金漆生輝：仙宮在上、眾仙齊集，大海在下、東海龍王及北海太子同場，鳳凰在左右兩側呈鸞鳳和鳴之象\n\n→廟內保存了道光二十年(1840)鑄造的銅鐘",
  "craftPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_25.西貢佛堂門天后古廟_116578261_109904127489515_17731275940847658_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_25.西貢佛堂門天后古廟_128665613_185594126587181_2139703868400719039_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_25.西貢佛堂門天后古廟_116802331_109903930822868_5513558826590854650_n.jpg"
  ],
  "q": "佛堂門天后古廟（大廟）廟後石刻刻於咸淳甲戌年（1274 年），故通說建於哪個朝代？",
  "opts": [
   "南宋",
   "明代",
   "清代"
  ],
  "a": 0,
  "notes": "資料來源：古物古蹟辦事處AMO https://www.amo.gov.hk/sc/historic-buildings/monuments/new-territories/ ；華人廟宇委員會CTC https://www.ctc.org.hk/ ；香港地方志中心 https://www.hkchronicles.org.hk/\nhttps://www.ctc.org.hk/temple/%e5%a4%a7%e5%bb%9f-%e4%bd%9b%e5%a0%82%e9%96%80%e5%a4%a9%e5%90%8e%e5%8f%a4%e5%bb%9f/\nhttps://www.amo.gov.hk/tc/historic-buildings/monuments/new-territories/monuments_133/index.html；香港天后廟Tin Hau Temples HK（Facebook專頁）\n\n圖片來源：香港天后廟Tin Hau Temples HK（Facebook專頁）"
 },
 {
  "id": "26",
  "name": "新界西貢普通道天后古廟及協天大帝廟",
  "pano": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_qgsi總照片_26.jpg"
  ],
  "region": "西貢區",
  "addr": "西貢普通道（西貢墟）",
  "grade": "二級歷史建築",
  "year": "2009年",
  "gods": "主奉天后娘娘及關帝（協天大帝）",
  "bg": "→天后古廟最早建於清代\n\n→1916年重建時將協天宮遷入，形成連體廟宇。1996年重修時換綠色琉璃瓦頂\n\n→兩所廟宇都在 19 世紀初塌毀，村民於 1916 年在現址興建一座新廟",
  "site": "→位於新界西貢普通道。西貢為漁民和農民混居地區，天后廟為社區信仰中心。",
  "layout": "→兩進式建築，與協天宮相連後成五開間建築群",
  "layoutPhotos": [
   "N/A"
  ],
  "craft": "→綠琉璃「瓦當」與「滴水」\n\n→屋頂正脊有石灣陶塑花脊與人物戲曲脊飾\n\n→門洞上方半圓形拱楣及木樑底面繪有傳統設色花鳥與吉祥圖案\n\n→木雕門扇雕刻著花瓶、瓜果花卉等圖紋",
  "craftPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_26.西貢普通道天后古廟及協天大帝廟_126818231_178676813945579_4025183712684257646_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_26.西貢普通道天后古廟及協天大帝廟_126991733_178676317278962_3431917769629987619_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_26.西貢普通道天后古廟及協天大帝廟_126333429_178676427278951_1790582681903506324_n.jpg"
  ],
  "q": "西貢天后古廟 1916 年重建時，哪一座廟遷入相連，形成連體廟宇？",
  "opts": [
   "協天宮（關帝）",
   "觀音樓",
   "福德祠"
  ],
  "a": 0,
  "notes": "資料來源：古物諮詢委員會AAB https://www.aab.gov.hk/ ；華人廟宇委員會CTC https://www.ctc.org.hk/\nhttps://www.aab.gov.hk/filemanager/aab/common/historicbuilding/cn/398_Appraisal_Chin.pdf\n\n圖片來源：香港天后廟Tin Hau Temples HK（Facebook專頁）"
 },
 {
  "id": "27",
  "name": "新界西貢糧船灣天后宮",
  "pano": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_qgsi總照片_27.jpg"
  ],
  "region": "西貢區",
  "addr": "西貢糧船灣",
  "grade": "三級歷史建築",
  "year": "2010年",
  "gods": "主奉天后娘娘，同奉觀音大士、車公、關帝、洪聖、呂祖、保仙爺、文昌、太歲等",
  "bg": "→約建於清乾隆六年（1741年），由糧船灣鄉民及漁民興建\n\n→日佔前曾作漁民子弟學校用途",
  "site": "→位於新界西貢糧船灣沿海村落，漁民聚居之地",
  "layout": "→兩進三間的建築，左右另有偏廳",
  "layoutPhotos": [
   "N/A"
  ],
  "craft": "→綠色琉璃瓦頂，屋脊見二龍戲珠、鰲魚及八仙等陶瓷裝飾\n\n→牆身有栩栩如生展現神仙故事的壁畫，屋內的樑柱、佛像用金箔點綴\n\n→廟內有乾隆六年（1741年）銅鐘、光緒十一年的神枱浮雕及光緒三十二年的龍轎",
  "craftPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_27.西貢糧船灣天后宮_481660157_1028521495964623_1397392559747520031_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_27.西貢糧船灣天后宮_481254007_1028521295964643_7045955216301054627_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_27.西貢糧船灣天后宮_481120358_1028521632631276_2445475854498207112_n.jpg"
  ],
  "q": "日佔之前，糧船灣天后宮曾作什麼用途？",
  "opts": [
   "漁民子弟學校",
   "鄉公所",
   "醫局"
  ],
  "a": 0,
  "notes": "資料來源：古物諮詢委員會AAB https://www.aab.gov.hk/ ；華人廟宇委員會CTC https://www.ctc.org.hk/\nhttps://www.aab.gov.hk/filemanager/aab/common/historicbuilding/cn/617_Appraisal_Chin.pdf；https://www.tkww.hk/epaper/view/newsDetail/1816519292158611456.html；https://www.instagram.com/reel/DddzWc0JhQe/?utm_source=ig_web_copy_link&evlk=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==；香港天后廟Tin Hau Temples HK（Facebook專頁）\n\n-圖片來源：香港聯合國教科文組織世界地質公園、香港天后廟Tin Hau Temples HK（Facebook專頁）"
 },
 {
  "id": "28",
  "name": "新界西貢坑口天后古廟",
  "pano": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_qgsi總照片_28.jpg"
  ],
  "region": "西貢區",
  "addr": "坑口昭信路10號",
  "grade": "三級歷史建築",
  "year": "2010年",
  "gods": "主奉天后娘娘",
  "bg": "→建於清道光二十年（1840年），由坑口鄉民及漁民興建，祈求漁民遠離海難\n\n→廟宇現時的建築式樣乃同治九年重建而成\n\n→至二十世紀初發展成為九龍東與香港島之間的重要轉口貿易中心，天后古廟便是當時的商人所資助興建",
  "site": "→位於新界西貢坑口。坑口為西貢區漁民聚居地",
  "layout": "→兩進三間金頂式建築",
  "layoutPhotos": [
   "N/A"
  ],
  "craft": "→廟內存有道光二十年（1840年）洪鐘\n\n→大門花崗岩門額「天后古廟」及門聯「惟德動天自昔原居坎位，撫我則後至今共仰坤儀」，皆刻於光緒元年（1875）",
  "craftPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_28.西貢坑口天后古廟_469565420_1107387247741193_2014068838795772538_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_28.西貢坑口天后古廟_469345335_1107387377741180_3262118291603712153_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_28.西貢坑口天后古廟_469168235_1107387441074507_5659608104902752121_n.jpg"
  ],
  "q": "坑口天后古廟內存有哪一年鑄造的洪鐘？（即是建廟那年）",
  "opts": [
   "道光二十年（1840 年）",
   "乾隆六年（1741 年）",
   "康熙三十年（1691 年）"
  ],
  "a": 0,
  "notes": "資料來源：古物諮詢委員會AAB https://www.aab.gov.hk/ ；華人廟宇委員會CTC https://www.ctc.org.hk/\nhttps://www.aab.gov.hk/filemanager/aab/common/historicbuilding/cn/1111_Appraisal_Chin.pdf\n\n圖片來源：香港天后廟Tin Hau Temples HK（Facebook專頁）"
 },
 {
  "id": "29",
  "name": "新界荃灣馬灣馬灣市38號天后古廟",
  "pano": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_qgsi總照片_29.jpg"
  ],
  "region": "荃灣區",
  "addr": "馬灣馬灣市38號",
  "grade": "三級歷史建築",
  "year": "2010年",
  "gods": "主奉天后娘娘",
  "bg": "→建於清嘉慶年間（1796-1820年），由馬灣鄉民及漁民興建\n\n→天后廟是島上最早建成的廟宇，廟內有三個製於 1886 年的香爐，及中國海關於 1878 及 1888 年所贈的兩個牌匾，見證馬灣昔日曾設稅關的歷史，以遏止當地猖獗的鴉片走私活動",
  "site": "→鄰近清代汲水門關廠遺址。馬灣為來往珠江口的重要島嶼，漁民和海商聚居",
  "layout": "→兩進式廟宇",
  "layoutPhotos": [
   "N/A"
  ],
  "craft": "→廟內有光緒年間關廠官員捐贈匾額\n\n→配以綠色琉璃瓦頂，屋脊上的鰲魚脊飾精美別致",
  "craftPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_29.荃灣馬灣馬灣市38號天后古廟_Tin-Hau-Temple-1432.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_29.荃灣馬灣馬灣市38號天后古廟_TinHauTemple.png",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_29.荃灣馬灣馬灣市38號天后古廟_TinHauTemple-01.png"
  ],
  "q": "馬灣天后古廟內兩塊牌匾由哪個機關於 1878 及 1888 年所贈，見證馬灣曾設稅關查緝鴉片走私？",
  "opts": [
   "中國海關",
   "華人廟宇委員會",
   "香港政府"
  ],
  "a": 0,
  "notes": "資料來源：古物諮詢委員會AAB https://www.aab.gov.hk/ ；華人廟宇委員會CTC https://www.ctc.org.hk/\nhttps://www.aab.gov.hk/filemanager/aab/common/historicbuilding/cn/1115_Appraisal_Chin.pdf\n\n圖片來源：馬灣公園有限公司"
 },
 {
  "id": "30",
  "name": "長洲中興街(大石口)天后宮",
  "pano": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_qgsi總照片_30.jpg"
  ],
  "region": "離島區",
  "addr": "長洲中興街20至21號",
  "grade": "二級歷史建築",
  "year": "2010年",
  "gods": "主祀天后，另供奉太歲、周公、華光、觀音、金花娘、文昌、紫微星和福德等神像",
  "bg": "→建於清乾隆三十七年（1772年），由當地漁民興建，祈求出海平安\n\n→曾於同治四年（1865）、1952年、1960年、1972年、1987年和2000年重修，2013年廟宇失火，神殿、廟門、橫樑和天花等結構損毀嚴重需大維修，關閉了三年，於2016年再開放",
  "site": "→位於長洲中興街，是漁民聚居的重要島嶼",
  "layout": "→兩進三開間式的廟宇建築，左右各有偏廳",
  "layoutPhotos": [
   "N/A"
  ],
  "craft": "→廟內有乾隆三十七年（1772年）銅鐘\n\n→天后宮屋頂的石灣陶塑花脊甚具觀賞價值\n\n→牆身仿青磚基部花崗岩，門額書「天后宮」，是同治四年重建時刻",
  "craftPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_30.長洲中興街(大石口)天后宮_470185105_1112375520575699_7639847025448904470_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_30.長洲中興街(大石口)天后宮_470163345_1112375377242380_2452844204364096404_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_30.長洲中興街(大石口)天后宮_470210664_1112375420575709_6169831881202558550_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_30.長洲中興街(大石口)天后宮_470191385_1112375530575698_3113719081327240260_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_30.長洲中興街(大石口)天后宮_470137564_1112375607242357_8095107402143707555_n.jpg"
  ],
  "q": "長洲中興街天后宮 2013 年因為什麼事故要關閉三年大維修？",
  "opts": [
   "火災",
   "颱風",
   "水浸"
  ],
  "a": 0,
  "notes": "資料來源：香港自遊樂在18區（政府網站） https://www.gohk.gov.hk/ ；古物諮詢委員會AAB https://www.aab.gov.hk/\nhttps://www.aab.gov.hk/filemanager/aab/common/historicbuilding/cn/527_Appraisal_Chin.pdf\n\n圖片來源：香港天后廟Tin Hau Temples HK（Facebook專頁）"
 },
 {
  "id": "31",
  "name": "長洲長洲灣近北社新村天后古廟",
  "pano": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_qgsi總照片_31.jpg"
  ],
  "region": "離島區",
  "addr": "長洲北社街 25 號",
  "grade": "二級歷史建築",
  "year": "2010年",
  "gods": "主奉天后娘娘，配祀財帛星君、金花娘娘",
  "bg": "→確切創建年份不詳，憑廟內乾隆三十二年（1767年）銅鐘推算建於相近時間，至少有250餘年歷史\n\n→由當地漁民為祈求出海平安而建，是長洲首座神廟\n\n→曾於光緒十五年（1889年）、宣統元年（1909年）、1968年、2003年重修（2006年維修神像）",
  "site": "→位於長洲北社街盡頭山坡（舊日簡稱灣尾廟，六十年代後多改稱北社天后古廟），鄰近長洲灣／北社海旁，服務北社一帶漁民社區\n\n→昔日門前對出為海灣，大灣填海後前方面貌改變",
  "layout": "→兩進三間式傳統廟宇建築，間隔寬敞；後殿中央為「聖母宮殿」，左為金花殿，右為財神殿",
  "layoutPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_31.長洲灣近北社新村天后古廟_469958530_1111590333987551_5414502652000846877_n.jpg"
  ],
  "craft": "→廟脊有同治四年（1865年）石灣美玉店造陶瓷瓦脊，圖案為《說唐全傳》故事\n\n→廟內牆身多有七彩灰塑吉祥圖案，旁邊伴以對聯或詩句\n\n→廟內存清乾隆三十二年（1767年）鑄造的銅鐘一口；門外原有乾隆五十年（1785年）銅鼎",
  "craftPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_31.長洲灣近北社新村天后古廟_470214399_1111590587320859_705491970119286616_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_31.長洲灣近北社新村天后古廟_470024804_1111591273987457_8453767510847458622_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_31.長洲灣近北社新村天后古廟_470088327_1111590593987525_2884784802994932155_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_31.長洲灣近北社新村天后古廟_470222626_1111590577320860_5514699416198000095_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_31.長洲灣近北社新村天后古廟_Pak_She_Tin_Hau_Temple,_bell_(Hong_Kong).jpg"
  ],
  "q": "長洲北社天后古廟的廟脊石灣陶瓷瓦脊以哪部故事為題？",
  "opts": [
   "《說唐全傳》",
   "《六國大封相》",
   "《封神榜》"
  ],
  "a": 0,
  "notes": "資料來源：香港自遊樂在18區（政府網站） https://www.gohk.gov.hk/chs/spots/spot_detail.php?spot=Pak+She+Tin+Hau+Temple%2C+Cheung+Chau ；攜程攻略 https://gs.ctrip.com/html5/you/sight/hongkong38/1676902.html\nhttps://www.aab.gov.hk/filemanager/aab/common/historicbuilding/cn/630_Appraisal_Chin.pdf；https://www.lordwilson-heritagetrust.org.hk/filemanager/archive/project_doc/27-9-58/book.pdf\n\n圖片來源：Chong Fat （Wikimedia user）、Mk2010 （Wikimedia user）、香港天后廟Tin Hau Temples HK（Facebook專頁）"
 },
 {
  "id": "32",
  "name": "大嶼山東涌黃龍坑道天后宮",
  "pano": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_qgsi總照片_32.jpg"
  ],
  "region": "離島區",
  "addr": "東涌黃龍坑道赤鱲角新村",
  "grade": "二級歷史建築",
  "year": "2010年",
  "gods": "主奉天后娘娘",
  "bg": "→建於清道光三年（1823年）\n\n→相傳由深灣村鄉民張九元、張九省（傳說與海盜張保仔財寶有關）籌建，就地取材以島上花崗岩建成\n\n→1960年代曾重修；1991年因新機場工程拆卸，1994年遷至現址重建並重新開光",
  "site": "→原址位於赤鱲角廟灣（島的東北面），臨海而建，石材取自島上石礦場，為漁民和石礦場工人共同守護廟宇\n\n→1990年代初因興建赤鱲角新機場須拆卸，村民把所有麻石刻上編號，於1991年拆件、1994年在東涌黃龍坑道赤鱲角新村現址重組重建",
  "layout": "→小型一進式建築，前庭兩旁各立三支高度不一的石柱，保留原始樣貌",
  "layoutPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_32.大嶼山東涌黃龍坑道天后宮_468207066_1100303728449545_7484871618448750848_n.jpg"
  ],
  "craft": "→全廟以花崗岩石建造，為罕見工藝（全港唯一）；石門框連門軸和門鉸都是石材，開關順滑；門額刻「天后宮」。廟內神像和香爐等亦以石材雕造",
  "craftPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_32.大嶼山東涌黃龍坑道天后宮_468219640_1100303731782878_2607722499056613852_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_32.大嶼山東涌黃龍坑道天后宮_468285086_1100303428449575_2081897129825510298_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_32.大嶼山東涌黃龍坑道天后宮_468159809_1100303495116235_4370361626205850121_n.jpg"
  ],
  "q": "東涌黃龍坑道天后宮以什麼材料建造，是全港唯一？",
  "opts": [
   "花崗岩",
   "青磚",
   "木材"
  ],
  "a": 0,
  "notes": "資料來源：百度百科引述政府資料 https://baike.baidu.com/item/赤立角庙湾天后宫/8694196 ；綠洲Oasistrek https://www.oasistrek.com/tung_chung.php ；百度百科 https://baike.baidu.com/item/赤鱲角新村/12617469\nhttps://www.aab.gov.hk/filemanager/aab/common/historicbuilding/cn/933_Appraisal_Chin.pdf\n\n圖片來源：香港天后廟Tin Hau Temples HK（Facebook專頁）"
 },
 {
  "id": "33",
  "name": "坪洲坪洲永安街69號B天后宮",
  "pano": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_qgsi總照片_33.jpg"
  ],
  "region": "離島區",
  "addr": "坪洲永安街69號B",
  "grade": "二級歷史建築",
  "year": "2010年",
  "gods": "主祀天后，配祀洪聖、財帛星君及值年太歲",
  "bg": "→建於清乾隆五十七年（1792年）\n\n→曾於嘉慶三年（1798年）、光緒三年（1877年）及1998年重修\n\n→相傳海盜張保仔欲劫掠坪洲，因天后顯靈（桅杆／船旗被強風吹斷）遂入廟參拜求得「保家衛國」籤後放棄劫掠，鄉民其後懸掛「海靜波澄」廟聯以紀此事\n\n→廟宇由當地漁民集資興建",
  "site": "→位於坪洲永安街，為島上主要街道",
  "layout": "→兩進一開間（一天井）傳統廟宇，硬山式屋頂，正脊為花脊，入口為正牆凹入式；青磚牆支撐木構瓦頂\n\n→原處海旁，廟前海灣被填為平地後已處內陸",
  "layoutPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_33.坪洲永安街69號B天后宮_render.jpg"
  ],
  "craft": "→門額刻「天后宮」石刻；門旁石聯「地僻煥新猷，幸藉鴻慈通水陸；神靈傳聖蹟，故留廟貌壯山河」\n\n→廟內另存1837年（道光十七年）黃榮美及1896年（光緒二十二年）郭乃安所書對聯\n\n→廟內銅鐘鑄於乾隆五十七年（1792年）\n\n→廟內陳列高逾二人的鯨魚骨（百年前漁民撈獲、已被煙熏黑）及據傳為清代製作的帆船模型，香爐旁有金屬獅子和大炮擺件\n\n→廟外豎立清道光十五年（1835年）「奉禁封船碑」（疍民所立，禁止官吏封用民船擾民）",
  "craftPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_33.坪洲永安街69號B天后宮_481266209_1029456389204467_2761701290351185838_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_33.坪洲永安街69號B天后宮_481138911_1029456122537827_5329292459020431077_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_33.坪洲永安街69號B天后宮_481778451_1029456275871145_6511604783603985950_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_33.坪洲永安街69號B天后宮_481170673_1029456202537819_427745015726540475_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_33.坪洲永安街69號B天后宮_DSC_4646-scaled.jpg"
  ],
  "q": "坪洲天后宮的建廟傳說：哪一位海盜欲劫掠坪洲，因天后顯靈而放棄？",
  "opts": [
   "張保仔",
   "鄭連昌",
   "徐亞保"
  ],
  "a": 0,
  "notes": "資料來源：百度百科引述政府資料 https://baike.baidu.com/item/坪洲天后廟/8424877 ；天行足跡 http://skywalker.autozine.org/Place/1050_Ping_Chau/P2.html\nhttps://www.ctc.org.hk/temple/%e5%9d%aa%e6%b4%b2%e5%a4%a9%e5%90%8e%e5%bb%9f/；https://www.ctc.org.hk/temple/%E5%9D%AA%E6%B4%B2%E5%A4%A9%E5%90%8E%E5%BB%9F/\n\n圖片來源：香港天后廟Tin Hau Temples HK（Facebook專頁）"
 },
 {
  "id": "34",
  "name": "大嶼山大澳新村天后古廟",
  "pano": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_qgsi總照片_34.jpg"
  ],
  "region": "離島區",
  "addr": "大澳新村",
  "grade": "二級歷史建築",
  "year": "2019年",
  "gods": "主祀天后",
  "bg": "→建於清朝（1644年 — 1991年）初年\n\n→古廟曾於清道光十八年（1838年）及光緒二十一年（1895年）重修，1972年大修，其後兩次小型維修；2018年9月至12月大修葺",
  "site": "→位於大澳新村，面向大澳昔日的鹽田和稻田\n\n→天后廟服務當地漁民社區",
  "layout": "→兩進一院式建築，左右設有偏殿",
  "layoutPhotos": [
   "N/A"
  ],
  "craft": "→門廳屋脊飾有光緒十八年（1892）製造的石灣陶瓷店「均玉」燒製的陶塑，以民間故事為題材。是在香港發現現存最歷史悠久的均玉作品\n\n→廟內有康熙五十二年（1712）鑄的洪鐘，推斷此廟已有300多年歷史",
  "craftPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_34.大澳新村天后古廟_117645685_118822133264381_7740247943424243516_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_34.大澳新村天后古廟_117447560_117511630062098_6333000740816295841_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_34.大澳新村天后古廟_117930422_117511953395399_5999183409489107027_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_34.大澳新村天后古廟_117667823_117511773395417_533704866971322622_n.jpg"
  ],
  "q": "大澳新村天后古廟門廳屋脊陶塑，是香港現存最歷史悠久的哪間陶瓷店作品？",
  "opts": [
   "均玉",
   "美玉",
   "文如壁"
  ],
  "a": 0,
  "notes": "資料來源：百度百科引述政府資料 https://baike.baidu.com/item/大澳新村天后廟/8696896；https://www.gohk.gov.hk/tc/spots/spot_detail.php?spot=Tai+O+San+Tsuen+Tin+Hau+Temple；https://www.facebook.com/permalink.php?story_fbid=pfbid02dajkB7j37qiuQnx4n3bAn5wZ7AydTdtF8wtdDcYdgfPXr7AndPAimpUxAS1Hr8qml&id=100064203455494\n\n圖片來源：香港天后廟Tin Hau Temples HK（Facebook專頁）"
 },
 {
  "id": "35",
  "name": "大嶼山大澳吉慶後街天后古廟",
  "pano": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_qgsi總照片_35.jpg"
  ],
  "region": "離島區",
  "addr": "大澳吉慶後街",
  "grade": "三級歷史建築",
  "year": "2010年",
  "gods": "主祀天后",
  "bg": "→建於清乾隆三十七年（1772年）\n\n→2018年曾重修",
  "site": "→位於大澳吉慶後街，與關帝古廟相鄰\n\n→大澳吉慶後街為大澳市區中心主要街道",
  "layout": "→天后古廟與關帝古廟相鄰而建，兩廟相連，面積細小，看似關帝古廟的偏殿。為傳統廟宇建築",
  "layoutPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_35.大澳吉慶後街天后古廟_118484341_134827071663887_7276760434611693546_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_35.大澳吉慶後街天后古廟_118471655_134827224997205_305428673551635137_n.jpg"
  ],
  "craft": "→廟內有一個與建廟同年（1772年）鑄成的鐘\n\n→屋脊側面的立體彩繪浮雕\n\n→簷口前端則配以綠色琉璃「瓦當」與「滴水」\n\n→門廊上方紅底橫枋雕有或塑出立體花鳥與捲草紋樣，並以貼金配綠、紅彩繪突出層次\n\n→門額左右兩側及上方壁面，繪有傳統特色人物與山水花鳥畫作",
  "craftPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_35.大澳吉慶後街天后古廟_118460942_134827281663866_458370007505763214_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_35.大澳吉慶後街天后古廟_118649418_134827148330546_108970546474168515_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_35.大澳吉慶後街天后古廟_118405307_134827164997211_8793940535705919990_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_35.大澳吉慶後街天后古廟_118481546_134827241663870_6181723822410008234_n.jpg"
  ],
  "q": "大澳吉慶後街天后古廟與哪一座廟相鄰而建、兩廟相連？",
  "opts": [
   "關帝古廟",
   "觀音古廟",
   "洪聖古廟"
  ],
  "a": 0,
  "notes": "資料來源：尋蹤覓跡Hong Kong Heritage https://hong-kong-heritage.com/taio3/ ；古物諮詢委員會AAB https://www.aab.gov.hk/tc/historic-buildings/search-for-information-on-individual-buildings/index.html ；香港歷史文物保育 https://www.heritage.gov.hk/tc/financial-assistance-for-maintenance-scheme/information-on-applications/2017-2018/tin-hau-temple/index.html\n\n圖片來源：香港天后廟Tin Hau Temples HK（Facebook專頁）"
 },
 {
  "id": "36",
  "name": "長洲西灣天后宮",
  "pano": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_qgsi總照片_36.jpg"
  ],
  "region": "離島區",
  "addr": "長洲西灣天后廟",
  "grade": "三級歷史建築",
  "year": "2010年",
  "gods": "主祀天后",
  "bg": "→始建於清乾隆三十九年（1774年），由當地漁民興建，祈求天后保佑出海平安和漁獲豐收",
  "site": "→位於長洲西灣，長洲共有四座天后廟",
  "layout": "→兩進一間建築",
  "layoutPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_36.長洲西灣天后宮_140529117_220128273133766_7369832439101845650_n.jpg"
  ],
  "craft": "→兩面別樹一幟的山形牆。屋頂瓦脊飾以精緻的石灣陶塑，以《封神榜》中周文王晉爵的故事為題材\n\n→銅鐘鑄於清乾隆三十九年（1774年），鐘身鑄有紀年銘文",
  "craftPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_36.長洲西灣天后宮_141747843_220128256467101_1300340508811817330_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_36.長洲西灣天后宮_141614860_220128033133790_4615536879005418844_n.jpg"
  ],
  "q": "長洲西灣天后宮屋頂瓦脊的石灣陶塑，以哪部小說的「周文王晉爵」故事為題材？",
  "opts": [
   "《封神榜》",
   "《三國演義》",
   "《水滸傳》"
  ],
  "a": 0,
  "notes": "資料來源：改善碼頭計劃（政府網站） https://www.pierimprovement.gov.hk/tc/Project_Overview/New_Sai_Wan_Pier ；香港旅遊發展局 https://www.discoverhongkong.com/tc/interactive-map/tin-hau-temple-at-sai-wan.html ；百度百科 https://baike.baidu.com/item/西灣天后宮\n\n圖片來源：香港天后廟Tin Hau Temples HK（Facebook專頁）"
 },
 {
  "id": "37",
  "name": "南丫島榕樹灣天后古廟",
  "pano": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_qgsi總照片_37.jpg"
  ],
  "region": "離島區",
  "addr": "南丫島榕樹灣大街45號天后廟",
  "grade": "三級歷史建築",
  "year": "2010年",
  "gods": "主要供奉天后",
  "bg": "→別名「鹽船灣紅香爐廟」\n\n→建於光緒二年（1876年）或更早（古物諮詢委員會確認「建於1876年或以前」）\n\n→南丫島榕樹灣的居民建設了榕樹灣天后廟，服務漁民社區\n\n→曾於1876年、1910年、1964年、1977年重修",
  "site": "→位於南丫島榕樹灣大街",
  "layout": "→為兩進建築\n\n→建築採用中西合璧風格",
  "layoutPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_37.南丫島榕樹灣天后古廟_469384563_1106745041138747_2212578489339810114_n.jpg"
  ],
  "craft": "→門額左右兩側及上方壁面，繪有山水花鳥畫作\n\n→廟門前有一對西式風格的石獅子，橫臥造型，獅口相對，被當地人稱為「旺財獅」\n\n→脊兩側立有一對魚尾朝上的「鰲魚」脊飾\n\n→簷口前端可見綠色琉璃「瓦當」與「滴水」\n\n→正脊下方的長方形牆面有白色底色配雲氣與黃色龍紋的彩繪\n\n→廟內現存古鐘、龍轎等歷史文物",
  "craftPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_37.南丫島榕樹灣天后古廟_469292526_1106745434472041_2930039726126698607_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_37.南丫島榕樹灣天后古廟_469462486_1106745134472071_5738999764867927624_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_37.南丫島榕樹灣天后古廟_469344912_1106745454472039_8543957034728671032_n.jpg"
  ],
  "q": "南丫島榕樹灣天后古廟門前一對「旺財獅」有什麼特別？",
  "opts": [
   "西式風格、橫臥造型",
   "會「轉頭」的機關設計",
   "以石灣陶瓷燒製"
  ],
  "a": 0,
  "notes": "資料來源：百度百科 https://baike.baidu.com/item/天后古廟/4917846\nhttps://www.aab.gov.hk/filemanager/aab/common/historicbuilding/cn/931_Appraisal_Chin.pdf；https://www.discoverhongkong.com/tc/place-to-go/travel.guide-tin-hau-temple-at-yung-shue-wan.html\n\n圖片來源：香港旅遊發展局、香港天后廟Tin Hau Temples HK（Facebook專頁）"
 },
 {
  "id": "38",
  "name": "大嶼山分流分流廟灣天后古廟",
  "pano": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_qgsi總照片_38.jpg"
  ],
  "region": "離島區",
  "addr": "大嶼山分流東灣畔（分流廟灣）",
  "grade": "三級歷史建築",
  "year": "2010年",
  "gods": "主祀天后",
  "bg": "→具體建造年代無考\n\n→有說天后廟原先可能是軍隊的兵營，後因兵營搬走而廟宇香火日盛，善信們便將兵營拆去並擴建而成今日規模\n\n→另相信主要由大澳居民約於清嘉慶二十五年（1820年）前集資興建\n\n→廟內左右兩壁嵌有嘉慶二十五年（1820年）與民國十七年（1928年）重修碑志，1976年再次重修",
  "site": "→位於大嶼山最西南端的分流東灣畔，對出海域為珠江與太平洋水流交匯處\n\n→廟宇建於石砌平台上，位置臨海。屬香港現存少數仍是臨海而立的天后廟",
  "layout": "→屬兩進三開間建築：中央供奉天后神像，右楹為天后床室，左楹為守廟人居所。廟前建有石欄圍護的小型廣場",
  "layoutPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_38.分流廟灣天后古廟_117467232_115323813614213_3201982111461533675_n.jpg"
  ],
  "craft": "→廟門刻有石額「天后古廟」四字。神龕上方懸掛光緒二十四年（1898年）「天后元君」木匾\n\n→廟內左右兩壁分別嵌有嘉慶二十五年（1820年）與民國十七年（1928年）重修碑志，碑題均作「重修汾流天后古廟碑志」\n\n→以青磚牆體承托人字瓦頂。正脊飾有彩塑、鰲魚及寶珠，垂脊則飾有夔龍",
  "craftPhotos": [
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_38.分流廟灣天后古廟_20200921_110524.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_38.分流廟灣天后古廟_117375702_115323760280885_8813496230751576672_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_38.分流廟灣天后古廟_117764158_115323680280893_2036709082035132298_n.jpg",
   "images/_Users_yuenchingwong_Downloads_CUHK_ANT_digital_digital final project_photo_38.分流廟灣天后古廟_117444803_115323416947586_6156650125722496710_n.jpg"
  ],
  "q": "分流天后古廟位於大嶼山哪一端？是香港現存少數仍臨海而立的天后廟。",
  "opts": [
   "最西南端",
   "最東端",
   "最北端"
  ],
  "a": 0,
  "notes": "資料來源：百度百科引述政府資料 https://baike.baidu.com/item/分流天后古廟/8695237 ；玄空斗數學會 http://zewei.com/Fengshui/travel04.htm\nhttps://www.aab.gov.hk/filemanager/aab/common/historicbuilding/cn/1117_Appraisal_Chin.pdf\n\n圖片來源：孤芳集、香港天后廟Tin Hau Temples HK（Facebook專頁）"
 }
];
