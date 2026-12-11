import type { TopicLang } from './topics';

type Detail = {
  about: string;
  background: string;
  walk: string;
  caption: string;
  question: string;
  answer: string;
};

type SouthDetail = {
  photo: string;
  source?: string;
  copy: Record<TopicLang, Detail>;
};

const media = 'https://static.wixstatic.com/media';
export const southeastPlan = 'https://www.puertoprincesatourism.com/_files/ugd/3668db_31558baedb484e898e1bd7efb719f797.pdf#page=72';

export const southDetails: Record<string, SouthDetail> = {
  'iwahig-firefly-watching': {
    photo: `${media}/e2def3_e62ec832ca59470f822638deafad2744~mv2.jpg`,
    source: 'https://www.puertoprincesatourism.com/iwahig-river',
    copy: {
      en: {
        about: 'The Iwahig Community Ecotourism Association runs the river trip from the Km 20 ferry area. Ask the association about the evening boat, the check-in point and conditions on the river.',
        background: 'The city tourism office records Iwahig as a community ecotourism project and a PATA Gold Award recipient. The ferry area is the built edge of the visit: boats leave the landing for a river corridor where mangrove branches hang over the water. From the boat, watch the darker side of the canopy for the first flashes.',
        walk: 'Arrive before dark if you want a photograph of the landing. Walk from the road drop-off to the registration area and continue to the boarding point only when called. Arrange the ride back with your driver before stepping onto the boat.',
        caption: 'The mangrove-lined Iwahig River in daylight',
        question: 'Is the Baywalk waterfront the boat departure point?',
        answer: 'For this trip, head to the Km 20 ferry area in Barangay Iwahig. Ask a tour seller to confirm that landing if the package advertises only “Puerto Princesa fireflies.”',
      },
      fil: {
        about: 'Ang Iwahig Community Ecotourism Association ang namamahala sa biyaheng bangka mula sa tawiran sa Km 20. Sa samahan itanong ang sakay sa gabi, lugar ng pagpaparehistro at lagay ng ilog.',
        background: 'Kinikilala ng tanggapan ng turismo ng lungsod ang Iwahig bilang proyektong pangturismo ng komunidad at tumanggap ito ng PATA Gold Award. Mula sa pantalan, pumapasok ang bangka sa bahaging nakalaylay ang mga sanga ng bakawan sa ibabaw ng tubig. Doon sa madilim na bahagi ng mga puno hanapin ang unang kislap.',
        walk: 'Dumating bago dumilim kung gusto mong kunan ng larawan ang pantalan. Mula sa babaan sa kalsada, lumakad hanggang sa pagpaparehistro at maghintay na tawagin bago lumapit sa sakayan. Ayusin ang sundo bago sumakay.',
        caption: 'Mga bakawan sa Ilog Iwahig sa liwanag ng araw',
        question: 'Sa Baywalk ba ang sakayan ng bangka?',
        answer: 'Sa tawiran sa Km 20 ng Barangay Iwahig ang sakayan ng biyaheng ito. Kung “Puerto Princesa fireflies” lamang ang nakasulat sa alok, itanong sa nagbebenta kung ito ang pantalan.',
      },
      zh: {
        about: '伊瓦希格社区生态旅游协会负责从南部国道 20 公里处渡口出发的观萤船程。夜船班次、报到位置和当晚河况，可直接向协会查询。',
        background: '普林塞萨港市旅游部门将伊瓦希格列为社区生态旅游项目，并记载它获得亚太旅游协会金奖。渡口是这段游览的人工设施，船离开登船点后便进入红树林覆盖的河段。观察时把视线移到枝叶较暗的那一侧，更容易发现第一阵微光。',
        walk: '想拍渡口，可在天黑前到达。从公路下车点走到登记处，等工作人员叫号再走向登船点。上船前和司机约好返程接车位置。',
        caption: '白天的伊瓦希格河与两岸红树林',
        question: '看萤火虫的船从市区海湾步道出发吗？',
        answer: '这条船程从伊瓦希格村 20 公里处渡口出发。购买只写「普林塞萨港观萤」的行程时，请先和运营方确认船从哪个码头开。',
      },
    },
  },
  'sta-lucia-hot-spring': {
    photo: `${media}/e2def3_f123724dac944c79a0068fcfa7baeb3a~mv2.jpg`,
    copy: {
      en: {
        about: 'The Puerto Princesa city government operates this hot spring and nature park. Ask staff about pool access and hut use, and check with the city tourism office before driving out.',
        background: 'The city tourism inventory lists Santa Lucia as an established attraction of its southeast circuit. The swimming area was built around the natural spring: water gathers in a shallow collection pool and is piped to roofed bathing pools. Look for the difference between the collection area and the pools intended for soaking.',
        walk: 'Start at the reception point and follow the lawn edge to the pool shelters. From the dry side, look across the low dividers and pitched roofs before choosing a pool that staff have opened for bathing. Arrange your driver’s pickup at the entrance if continuing to the coast.',
        caption: 'Roofed soaking pools at Sta. Lucia Hot Spring',
        question: 'Can someone visit without using a pool?',
        answer: 'The tourism guide describes lawns, benches and huts beside the pools. Ask the attendant which areas are open and whether a hut is charged separately.',
      },
      fil: {
        about: 'Pamahalaang Lungsod ng Puerto Princesa ang nagpapatakbo ng bukal at liwasang ito. Itanong sa tagapangasiwa ang paggamit ng paliguan at kubol, at makipag-ugnayan muna sa tanggapan ng turismo bago bumiyahe.',
        background: 'Nasa talaan na ng mga pasyalan sa timog-silangan ng lungsod ang Santa Lucia. Itinayo ang paliguan sa paligid ng likas na bukal: naiipon muna ang tubig sa mababaw na tipunan at dumadaloy sa tubo patungo sa mga paliguang may bubong. Tingnan kung alin ang tipunan at alin ang para sa pagbababad.',
        walk: 'Mula sa pasukan, sundan ang gilid ng damuhan papunta sa mga bubong ng paliguan. Sa tuyong bahagi, pagmasdan ang mabababang pagitan ng mga paliguan bago pumili ng bukas para sa bisita. Kung tutuloy sa baybayin, sa pasukan ka magpasundo.',
        caption: 'Mga paliguang may bubong sa mainit na bukal ng Sta. Lucia',
        question: 'May mapapahingahan ba ang hindi maliligo?',
        answer: 'May damuhan, mga upuan at kubol sa tabi ng mga paliguan ayon sa gabay ng lungsod. Itanong sa tagapangasiwa kung alin ang bukas at kung may hiwalay na bayad sa kubol.',
      },
      zh: {
        about: 'Santa Lucia 温泉与自然公园由普林塞萨港市政府运营。当天哪些池开放、凉亭如何使用，可到场问工作人员，长途出发前也可先联系市旅游部门。',
        background: '市旅游规划把 Santa Lucia 列为东南游览线已有的景点。这里的浴池围绕天然泉眼建设，泉水先汇入较浅的集水池，再引到有顶棚的泡浴池。参观时可以看看集水区和游人下水区的布局区别。',
        walk: '从接待处沿草地边走到浴池顶棚。在干燥一侧观察斜顶和相邻浴池之间的矮隔墙，再按工作人员指引选择开放的池子。继续往海岸走的话，可约司机在入口接车。',
        caption: 'Santa Lucia 温泉带顶棚的泡浴池',
        question: '同行的人不泡温泉，可以在哪里等？',
        answer: '市旅游资料列出浴池旁的草地、长椅和凉亭。到场可问工作人员哪些区域开放，以及凉亭是否另收费。',
      },
    },
  },
  'inagawan-beach': {
    photo: `${media}/e2def3_49a2803c12ce407e8a33172b2071b002~mv2.jpg`,
    copy: {
      en: {
        about: 'Inagawan Beach is in Barangay Inagawan, within Puerto Princesa City. The city’s southeast tourism plan identifies the barangay as a visitor service center. Ask locally which beach approach is open to visitors and follow the signs at that entrance.',
        background: 'The city tourism inventory lists Inagawan separately from Kamuning on its southeast circuit. The grove of coconut palms is the reference point on land, with a shallow-looking shoreline beyond. Look along the edge where sand meets the grove. Give cottages and occupied lots space when choosing where to stop.',
        walk: 'From the barangay road, use the locally indicated beach access. Turn along the coconut frontage only where there is a clear strip of dry sand, then return by the same approach. For a photo, use the trees at the edge as foreground and keep the coast running across the frame.',
        caption: 'Looking along Inagawan Beach from the tree line',
        question: 'Should I use the same access as Kamuning Beach?',
        answer: 'Use the Inagawan entrance for this stop. The city inventory lists the beaches separately, and the Kamuning approach runs through its own barangay.',
      },
      fil: {
        about: 'Nasa Barangay Inagawan, Lungsod ng Puerto Princesa, ang dalampasigang ito. Kabilang ang barangay sa mga sentrong nagbibigay-serbisyo sa bisita ayon sa plano ng lungsod. Itanong sa barangay kung aling pasukan ang bukas at sundin ang mga paskil doon.',
        background: 'Magkahiwalay ang Inagawan at Kamuning sa talaan ng mga dalampasigan sa timog-silangan ng lungsod. Palatandaan mula sa lupa ang hanay ng mga niyog sa likod ng dalampasigan. Tingnan ang pagitan ng buhangin at niyugan at lumayo sa mga kubol at lupang ginagamit ng iba.',
        walk: 'Mula sa kalsada ng barangay, gamitin ang itinurong pasukan. Maglakad sa tabi ng niyugan kung may malinaw na tuyong buhangin at bumalik sa dinaanang pasukan. Sa pagkuha ng larawan, isama ang mga puno sa unahan at ang kahabaan ng baybayin sa likod.',
        caption: 'Tanaw ang dalampasigan ng Inagawan mula sa hanay ng mga puno',
        question: 'Iisa ba ang pasukan nito at ng dalampasigan ng Kamuning?',
        answer: 'Gamitin ang pasukan sa Inagawan. Magkahiwalay ang dalawang dalampasigan sa talaan ng lungsod, at nasa sarili nitong barangay ang daan sa Kamuning.',
      },
      zh: {
        about: '伊纳加万海滩位于普林塞萨港市伊纳加万村。市东南线旅游规划将该村列为游客服务点。来访时向村内咨询当天开放的海滩通道，并按所用入口的告示通行。',
        background: '市旅游规划在东南游览线上分别列出伊纳加万和卡穆宁两处海滩。伊纳加万岸上的明显标志是椰林。最值得观察的是沙面与椰林交接的一线，经过有人使用的凉亭和地块时留出空间。',
        walk: '从村道沿当地指示进入海滩，在椰林前方有连续干沙的位置沿岸走一段，再从同一通道返回。拍照可把岸边树干放在前景，横向收入海岸。',
        caption: '从树荫沿岸望向伊纳加万海滩',
        question: '去伊纳加万和卡穆宁，需要从同一个入口下海滩吗？',
        answer: '来伊纳加万，请走伊纳加万村的当日开放通道。市旅游资料把两处海滩分开列出，卡穆宁有自己所属村落的进岸路线。',
      },
    },
  },
  'kamuning-beach': {
    photo: `${media}/e2def3_2d042ddd4999458dbd6150f12c82f6f2~mv2.jpg`,
    copy: {
      en: {
        about: 'Kamuning Beach is in Barangay Kamuning, Puerto Princesa City. Check with the barangay for the beach approach and ask the attendant at the entrance you use about access or cottage charges.',
        background: 'Kamuning was mapped in the city’s 2018–2027 tourism plan as a separate southeast-coast beach. The wide view is the main feature: a strip of sand and coconut trees follows the coastline. The aerial photograph shows how the vegetation sits behind the beach. At ground level, look along the waterline to see the same curve.',
        walk: 'Leave South National Highway for the Kamuning approach and agree on pickup at the road end. Walk a short out-and-back on firm, exposed sand and use the approach as your turnaround reference. If taking the evening boat, leave enough time to head north to Iwahig.',
        caption: 'Aerial view of Kamuning Beach and its coastal tree belt',
        question: 'Can I visit both beaches and still catch the Iwahig boat?',
        answer: 'Use Kamuning as a short second stop only if the operator’s check-in time leaves enough room for the drive back. Choose one beach when the evening booking is the priority.',
      },
      fil: {
        about: 'Nasa Barangay Kamuning, Lungsod ng Puerto Princesa, ang dalampasigang ito. Sa barangay itanong ang daan at sa tagapangasiwa ng pasukang gagamitin ang anumang bayad sa pagdaan o kubol.',
        background: 'Nakatukoy ang Kamuning bilang hiwalay na dalampasigan sa plano ng turismo ng lungsod para sa 2018–2027. Ang pangunahing tanawin ay ang mahabang guhit ng buhangin at mga niyog sa baybayin. Sa larawan mula sa itaas, makikita ang mga puno sa likod ng buhangin. Sa lupa, makikita ang parehong kurba mula sa gilid ng tubig.',
        walk: 'Mula sa South National Highway, lumiko papunta sa Kamuning at magtakda ng sundo sa dulo ng daan. Maglakad nang maikli sa bahaging matigas at lantad ang buhangin at bumalik sa pasukan. Kung sasakay ng bangka sa gabi, maglaan ng oras sa biyaheng pahilaga sa Iwahig.',
        caption: 'Tanaw mula sa itaas ang dalampasigan ng Kamuning at hanay ng mga puno',
        question: 'Makakadaan ba sa dalawang dalampasigan bago sumakay sa Iwahig?',
        answer: 'Gawing maikling ikalawang hinto ang Kamuning kung may sapat na oras pabalik bago ang takdang pagpaparehistro. Pumili ng isang dalampasigan kung mas mahalaga ang sakay sa gabi.',
      },
      zh: {
        about: '卡穆宁海滩位于普林塞萨港市卡穆宁村。海滩道路可向村内查询，进入后按所用通道的告示通行，停车和凉亭等费用可向该入口的现场管理人员询问。',
        background: '市政府《2018–2027 年旅游总体规划》将卡穆宁标作东南岸的独立海滩。主要看点是沙滩与椰林沿海岸延伸的轮廓。航拍中能看见沙带后方的林带，走到岸边则可沿水线观察同一段海岸的弧度。',
        walk: '从南部国道转入卡穆宁海滩通道，提前约在道路尽头接车。在坚实外露的沙地上短走一段，再原路返回。晚上要去伊瓦希格搭船的话，提前留够向北折返的车程。',
        caption: '卡穆宁海滩与岸后林带的实景航拍',
        question: '两个海滩都逛完，能赶上伊瓦希格的船吗？',
        answer: '以船方给出的报到时间倒推车程，有余量再把卡穆宁作为第二个短停点。如果晚上已订船且时间较紧，白天选一处海滩即可。',
      },
    },
  },
};

export const southDetailLabels = {
  en: { about: 'About and management', background: 'Background and what to look for', walk: 'Walking and arrival tips', map: 'Google Maps' },
  fil: { about: 'Tungkol sa lugar at tagapamahala', background: 'Pinagmulan at mga mapapansin', walk: 'Paglalakad at pagdating', map: 'Google Maps' },
  zh: { about: '关于景点与管理主体', background: '历史背景与观察重点', walk: '现场步行与到达建议', map: 'Google 地图' },
};
