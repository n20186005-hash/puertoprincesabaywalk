import type { TopicLang } from './topics';

type Copy = [en: string, fil: string, zh: string];
type Stop = { slug: string; name?: Copy; visit: Copy };
type Route = { id: string; color: string; title: Copy; plan: Copy; advice: Copy; stops: Stop[] };
export const routes: Route[] = [
  {
    id: 'heritage', color: '#87412f',
    title: ['Old-town heritage walk', 'Lakad sa lumang bayan', '老城人文步行线'],
    plan: ['2–3 hours · Mendoza Park to the Baywalk · on foot', '2–3 oras · Mendoza Park hanggang Baywalk · lakad', '2–3 小时 · 门多萨公园至海滨步道 · 步行'],
    advice: ['Start by mid-afternoon. Use Rizal Avenue toward the cathedral, give way during services, and check the memorial gate before walking down to dinner on Sandoval Street. No tour booking is needed for this walk.', 'Magsimula sa kalagitnaan ng hapon. Dumaan sa Rizal Avenue, magbigay-daan kapag may misa, at tingnan ang tarangkahan ng memorial bago bumaba para maghapunan sa Sandoval Street. Puwedeng maglakad nang walang tour booking.', '午后从黎刹大道走向教堂。遇到弥撒先给礼拜者让路，并确认纪念园是否开门，再下坡到 Sandoval 街吃晚餐。这条步行线可自行游览。'],
    stops: [
      {slug:'mendoza-park',visit:['Start in mid-afternoon. Spend 15–25 minutes under the acacias in the public square.', 'Magsimula sa kalagitnaan ng hapon. Maglaan ng 15–25 minuto sa ilalim ng mga akasya sa liwasang bayan.', '午后从公共广场出发，在金合欢树荫下停留 15–25 分钟。']},
      {slug:'immaculate-conception-cathedral',visit:['Walk west for about 10–15 minutes. Allow 15–25 minutes for the façade and, if services allow, the interior. The cathedral has free entry.', 'Maglakad pakanluran nang 10–15 minuto. Maglaan ng 15–25 minuto para sa harapan at, kung maaari sa oras ng misa, sa loob. Libre ang pagpasok.', '向西走约 10–15 分钟。留 15–25 分钟看立面，礼拜安排允许时可入内。教堂免费。']},
      {slug:'plaza-cuartel',visit:['Cross to the adjacent memorial in a few minutes. Allow 15–25 minutes for the panels. Check the gate and posted visitor hours.', 'Tumawid sa katabing memorial sa loob ng ilang minuto. Maglaan ng 15–25 minuto para basahin ang mga karatula. Tingnan ang tarangkahan at nakapaskil na oras.', '步行几分钟到相邻的纪念园，留 15–25 分钟阅读展板。以入口公告为准。']},
      {slug:'',name:['City Baywalk Park','Liwasang Baywalk ng Lungsod','普林塞萨港海滨步道公园'],visit:['Walk downhill about 10–15 minutes. Allow 45–75 minutes for the promenade and food stalls just before sunset. Public entry is free.', 'Maglakad pababa nang 10–15 minuto. Maglaan ng 45–75 minuto sa pasyalan at mga puwesto ng pagkain bago lumubog ang araw. Libre ang pagpasok.', '下坡步行约 10–15 分钟。日落前留 45–75 分钟散步、逛小吃摊。公园免费。']},
    ],
  },
  {
    id: 'ecology',color: '#1c6650',
    title: ['Sabang ecology day', 'Kalikasan ng Sabang', '沙邦生态一日线'],
    plan: ['7–9 hours · city to Sabang and back · van, boat and walking', '7–9 na oras · lungsod–Sabang at pabalik · van, bangka at lakad', '7–9 小时 · 市区往返沙邦 · 厢型车、船、步行'],
    advice: ['Reserve the Underground River through the park as soon as your travel date is set. Let the assigned check-in govern the day. Take lunch near the village between boat trips and ask the mangrove cooperative about the tide and last trip before walking over.', 'Magpareserba sa parke para sa Underground River kapag tiyak na ang petsa. Iayon ang araw sa itinakdang oras ng pagdating. Magtanghalian sa nayon at itanong muna sa kooperatiba ang taas ng tubig at huling biyahe bago pumunta.', '出行日期确定后，通过公园预约地下河，按指定报到时间倒排全天。两段船程间在村里午餐，到红树林前先问合作社水位和末班安排。'],
    stops: [
      {slug:'puerto-princesa-underground-river',visit:['Take a van to Sabang in about 1½–2 hours. Allow 2–3 hours from wharf check-in to return, including the roughly 20-minute boat each way and the cave tour. Advance permit required. Aim for the morning.', 'Mag-van papuntang Sabang nang mga 1½–2 oras. Maglaan ng 2–3 oras mula pagrehistro sa pantalan hanggang pagbalik, kasama ang mga 20 minuto sa bangka bawat direksiyon at paglilibot sa kuweba. Kailangan ng permit. Piliin ang umaga.', '乘车约 1.5–2 小时到沙邦。码头报到至返回留 2–3 小时，含单程约 20 分钟的渡船、等候和洞内游览。须事先办许可证，优先选上午。']},
      {slug:'sabang-beach',visit:['On returning to the wharf, walk roughly 5–15 minutes along the village for 20–40 minutes on the beach. Check posted beach access and water conditions.', 'Pagbalik sa pantalan, maglakad sa nayon nang mga 5–15 minuto at maglaan ng 20–40 minuto sa dalampasigan. Tingnan ang mga karatula at lagay ng tubig.', '回码头后沿村道走约 5–15 分钟，留 20–40 分钟在沙滩散步。看现场出入口公告和水况。']},
      {slug:'sabang-mangrove-paddleboat',visit:['Continue toward the river end of the beach, roughly 10–25 minutes on foot depending on where you stop. Allow 45–60 minutes including check-in and pay the community operator. Ask about availability and water level.', 'Magpatuloy sa dulo ng dalampasigan malapit sa ilog, mga 10–25 minutong lakad depende sa pinanggalingan. Maglaan ng 45–60 minuto kasama ang pagrehistro. Magbayad sa samahan at itanong ang bakante at taas ng tubig.', '沿沙滩继续往河口端，视前一站起点走约 10–25 分钟。含登记留 45–60 分钟，由社区运营方收费，先确认名额和水位。']},
    ],
  },
  {
    id:'coast',color:'#1c5b88',
    title:['Honda Bay island circuit','Paglilibot sa mga isla ng Honda Bay','本田湾滨海跳岛线'],
    plan:['5–7 hours · Sta. Lourdes Wharf to the islands and back · van or tricycle, then boat','5–7 oras · pantalan ng Sta. Lourdes, mga isla at pabalik · van o traysikel, saka bangka','5–7 小时 · 圣卢尔德斯码头往返岛屿 · 三轮车或厢型车换船'],
    advice:['Go to the boat desk in the morning. Confirm landing fees, total cost, life jackets and your return time. Ask the crew to shift Luli for the tide or use a shorter circuit. On a no-sail day, choose the heritage walk.', 'Pumunta sa tanggapan ng bangka sa umaga. Linawin ang bayad sa bawat isla, kabuuang gastos, salbabida at oras ng balik. Ipaayos ang Luli ayon sa taas ng tubig o paikliin ang ruta. Kapag kanselado ang paglalayag, maglakad sa lumang bayan.', '上午到船务柜台，确认各岛登陆费、总价、救生衣和返程时间。由船员按潮位调整 Luli 停靠，必要时缩短环线。停航日可改走老城。'],
    stops:[
      {slug:'',name:['Sta. Lourdes Wharf','Pantalan ng Sta. Lourdes','圣卢尔德斯码头'],visit:['Allow about 20–40 minutes from town and 30–60 minutes to arrange an authorized boat and wait for clearance.', 'Maglaan ng 20–40 minuto mula sa lungsod at 30–60 minuto para kumuha ng awtorisadong bangka at maghintay ng pahintulot.', '市区乘车约 20–40 分钟，另留 30–60 分钟办理正规船只和等候放行。']},
      {slug:'starfish-island',visit:['Budget 30–60 minutes by boat and 30–45 minutes ashore. Confirm the landing charge. Keep sea stars in the water.', 'Maglaan ng 30–60 minuto sa bangka at 30–45 minuto sa isla. Linawin ang bayad sa pagdaong. Huwag hanguin ang mga bituin-dagat.', '首段船程预留 30–60 分钟，上岛停 30–45 分钟。确认登陆费，勿将海星拿离水面。']},
      {slug:'luli-island',visit:['Budget 10–30 minutes for the hop and 20–40 minutes ashore if the sandbar is exposed. Confirm the landing charge and tide with the crew.', 'Maglaan ng 10–30 minuto sa bangka at 20–40 minuto sa isla kung litaw ang buhanginan. Itanong sa tripulante ang bayad at taas ng tubig.', '岛间船程预留 10–30 分钟。沙洲露出时停留 20–40 分钟，向船员确认登陆费与潮位。']},
      {slug:'cowrie-island',visit:['Budget 10–30 minutes for the hop and 60–90 minutes for lunch and the beach. Ask what admission covers, then return by boat to the same wharf.', 'Maglaan ng 10–30 minuto sa bangka at 60–90 minuto para sa tanghalian at dalampasigan. Linawin ang kasama sa bayad sa pagpasok bago bumalik sa parehong pantalan.', '船程预留 10–30 分钟，午餐及沙滩留 60–90 分钟。问清入岛费用包含哪些项目，再乘船返回原码头。']},
    ],
  },
  {
    id:'family',color:'#815712',
    title:['Santa Monica with children','Santa Monica kasama ang mga bata','圣莫妮卡亲子线'],
    plan:['3–4 hours · Santa Monica toward the city · short tricycle rides','3–4 na oras · Santa Monica pabalik sa lungsod · maiikling sakay ng traysikel','3–4 小时 · 圣莫妮卡往市区方向 · 短程三轮车'],
    advice:['Ask about demonstrations before leaving town and arrange the tricycle pickup if you need space for a stroller. If the weaving floor is busy, visit the shop briefly and keep the longer park break.', 'Itanong muna ang oras ng mga demonstrasyon. Ayusin ang sundo ng traysikel kung may dalang stroller. Kung abala sa habihan, dumaan saglit sa tindahan at maglaan ng mas mahabang pahinga sa liwasan.', '出发前先问演示时间。带婴儿车可事先约好能载车的三轮车。织工忙时只短逛门店，把休息留给公园。'],
    stops:[
      {slug:'palawan-butterfly-garden',visit:['Ride from town about 20 minutes and go in the morning. Allow 45–60 minutes. Check admission and demonstration times with the desk.', 'Sumakay mula lungsod nang mga 20 minuto at dumating sa umaga. Maglaan ng 45–60 minuto. Itanong sa tanggapan ang bayad at oras ng demonstrasyon.', '市区乘车约 20 分钟，上午到访并留 45–60 分钟。向服务台确认门票和演示时间。']},
      {slug:'binuatan-creations',visit:['Transfer by tricycle, budgeting 5–15 minutes. Allow 20–40 minutes. Ask permission to see the looms or take photos and arrange a group visit directly.', 'Magtraysikel nang mga 5–15 minuto. Maglaan ng 20–40 minuto. Magpaalam bago tumingin sa habihan o kumuha ng litrato at makipag-ugnayan muna kung grupo.', '乘三轮车预留 5–15 分钟，停 20–40 分钟。看织机或拍照先征询同意，团体先联系工坊。']},
      {slug:'balayong-peoples-park',visit:['Allow 10–20 minutes toward town by tricycle and 35–60 minutes in the public park. Look for shade or wait until late afternoon if it is hot. Check posted access for facilities.', 'Maglaan ng 10–20 minuto sa traysikel papuntang lungsod at 35–60 minuto sa liwasan. Humanap ng lilim o maghintay hanggang hapon kung mainit. Tingnan ang nakapaskil na oras ng mga pasilidad.', '乘三轮车往市区预留 10–20 分钟，在公共公园留 35–60 分钟。炎热时选阴凉处或改到傍晚，设施开放看现场公告。']},
    ],
  },
  {
    id:'countryside',color:'#694b80',
    title:['Ulugan Bay and Tagabinet countryside','Kanayunan ng Ulugan Bay at Tagabinet','乌卢甘湾与塔加比内特乡野线'],
    plan:['6–8 hours · city to Buenavista and Tagabinet, then back · car or van','6–8 oras · lungsod, Buenavista, Tagabinet at pabalik · kotse o van','6–8 小时 · 市区往返布埃纳维斯塔及塔加比内特 · 汽车或厢型车'],
    advice:['Arrange a return driver and contact the cave and rock operators before setting out. Choose one strenuous activity if rain is forecast or daylight is short. Keep Buenavista as the lower-effort stop.', 'Mag-ayos ng sasakyan pauwi at kontakin ang mga tagapamahala ng kuweba at bato bago umalis. Pumili ng iisang mabigat na aktibidad kung may banta ng ulan o maikli ang araw. Mas magaan ang hintuan sa Buenavista.', '出发前约好回程司机，并联系洞穴和乌贡岩运营方。遇雨或白昼时间紧时，只选一个体力项目，保留轻松的布埃纳维斯塔观景台。'],
    stops:[
      {slug:'buenavista-viewdeck',visit:['Budget 75–100 minutes from town. Stop for 15–30 minutes in the morning for the view over Ulugan Bay. Contact the cooperative first if you want a meal.', 'Maglaan ng 75–100 minuto mula sa lungsod. Huminto nang 15–30 minuto sa umaga para sa tanawin ng Ulugan Bay. Kontakin muna ang kooperatiba kung kakain doon.', '市区乘车预留 75–100 分钟。上午留 15–30 分钟俯瞰乌卢甘湾。若要用餐，先联系合作社。']},
      {slug:'hundred-caves',visit:['Drive toward Tagabinet, budgeting 10–20 minutes to reach the visitor stop. Allow 60–90 minutes before lunch. Guided entry and a fee apply; confirm openings and suitable footwear.', 'Magmaneho patungong Tagabinet at maglaan ng 10–20 minuto hanggang sa tanggapan. Maglaan ng 60–90 minuto bago tanghalian. May bayad at gabay sa pagpasok; tiyakin ang bukas na oras at angkop na sapatos.', '往塔加比内特乘车预留 10–20 分钟，到访客点后在午饭前留 60–90 分钟。洞穴需付费跟向导，先确认开放和鞋履要求。']},
      {slug:'ugong-rock',visit:['Budget 5–15 minutes by road from Hundred Caves. Allow 60–90 minutes in daylight if climbing. Check the guided route, fees and weather restrictions before committing.', 'Maglaan ng 5–15 minuto sa daan mula sa Hundred Caves, at 60–90 minuto habang maliwanag kung aakyat. Tiyakin muna ang ruta ng gabay, bayad at limitasyon kapag masama ang panahon.', '从百洞乘车预留 5–15 分钟。白天攀登留 60–90 分钟，参加前确认带队路线、费用和天气限制。']},
    ],
  },
];
export function itineraryCopy(lang: TopicLang, text: Copy) {
  return text[lang === 'fil' ? 1 : lang === 'zh' ? 2 : 0];
}
