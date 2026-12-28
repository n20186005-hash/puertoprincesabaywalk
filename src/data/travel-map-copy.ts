import type { TopicLang } from './topics';

export const mapCopy: Record<TopicLang, {
  title: string; description: string; h1: string; intro: string; routeNav: string;
  mapTitle: string; mapCaption: string; regions: string[]; tips: string; tipItems: string[];
  links: string[]; faqTitle: string; faq: [string, string][]; sources: string; entry: string;
}> = {
  en: {
    title: 'Puerto Princesa Travel Map: 5 Routes from the Baywalk',
    description: 'Pick five Puerto Princesa routes for heritage, Sabang, Honda Bay, families and the countryside. Check stops, transfers and bookings before you go.',
    h1: 'Puerto Princesa Travel Map: Five Baywalk Day Plans',
    intro: 'Use the Baywalk as an evening base and choose one circuit for each day. The old town works on foot, Honda Bay and Sabang need separate boat arrangements, and Santa Monica and Tagabinet work best with road transfers. The numbered stops below match the map.',
    routeNav: 'Choose a route',
    mapTitle: 'Five routes around Puerto Princesa',
    mapCaption: 'Schematic, not to scale. The city stops are spread apart for reading. The Honda Bay line is one possible circuit, subject to tide and clearance.',
    regions: ['N', 'Sabang', 'Tagabinet', 'Ulugan Bay', 'Honda Bay', 'City centre', 'Santa Monica'],
    tips: 'Before you go',
    tipItems: [
      'January–April is usually drier on the eastern side of Puerto Princesa. Make city walks early or late, and keep a rainy-day alternative. Check the current forecast and confirm boat clearance before leaving.',
      'A tricycle suits short city hops. Set the fare and pickup point before boarding. Arrange return transport for Tagabinet. Carry small peso notes for stalls and boat desks, and save map pins offline.',
      'Keep your passport, itinerary and reservation copies available offline, and check visa rules for your passport with a Philippine consulate. Bring a plug adapter if you use a different socket type and carry water and sun protection.',
      'Dress respectfully at the cathedral and ask before photographing people or demonstrations. Use a fitted life jacket on boats and follow the crew, beach signs and park staff. In an emergency, call 911.',
    ],
    links: ['Transport guide', 'Weather and tides', 'Rainy-day plans', 'Family guide'],
    faqTitle: 'Frequently asked questions',
    faq: [
      ['Which route fits a two-hour Baywalk visit?', 'Start at the cathedral and Plaza Cuartel and walk down to the Baywalk for sunset. Skip Mendoza Park if you arrive late.'],
      ['Can I visit without renting a car?', 'Yes. Walk the old town, use tricycles for Santa Monica, and take a van to Sabang or a tricycle to Sta. Lourdes Wharf for Honda Bay. Arrange the ride back before starting Tagabinet.'],
      ['Can I combine the Underground River and Honda Bay in one day?', 'Give each its own day. Sabang needs a timed permit and Honda Bay needs boat clearance. Use the Baywalk after either trip if you return before dinner.'],
      ['What should I choose with young children?', 'Choose the Santa Monica circuit and one long park break. If you prefer the islands, ask about life jacket sizes and a short circuit before paying.'],
    ],
    sources: 'Official visitor information',
    entry: 'See the travel map and five day plans',
  },
  fil: {
    title: 'Mapa ng Puerto Princesa: 5 Ruta mula sa Baywalk',
    description: 'Pumili ng limang ruta sa Puerto Princesa: lumang bayan, Sabang, Honda Bay, pamilya at kanayunan. Tingnan ang mga hintuan at paraan ng pagpunta.',
    h1: 'Mapa ng Puerto Princesa: Limang Plano mula sa Baywalk',
    intro: 'Gawing puntahan sa gabi ang Baywalk at pumili ng isang ruta bawat araw. Malalakad ang lumang bayan. Magkaiba ang sakayan ng bangka sa Honda Bay at Sabang, at mas madali ang Santa Monica at Tagabinet kung may sasakyan. Tugma sa mapa ang mga bilang ng hintuan sa ibaba.',
    routeNav: 'Pumili ng ruta',
    mapTitle: 'Limang ruta sa Puerto Princesa',
    mapCaption: 'Gabay na guhit lamang. Pinaluwag ang puwesto ng mga hintuan sa lungsod para madaling basahin. Maaaring magbago ang ruta sa Honda Bay ayon sa tubig at pahintulot sa paglalayag.',
    regions: ['H', 'Sabang', 'Tagabinet', 'Look ng Ulugan', 'Honda Bay', 'Sentro', 'Santa Monica'],
    tips: 'Bago bumiyahe',
    tipItems: [
      'Karaniwang mas tuyo ang Enero–Abril sa silangang bahagi ng Puerto Princesa. Maglakad sa umaga o hapon at maghanda ng plano kung umulan. Tingnan ang taya ng panahon at tiyaking pinapayagan ang paglalayag.',
      'Praktikal ang traysikel sa maiikling biyahe. Pagkasunduan ang pamasahe at lugar ng sundo bago sumakay. Mag-ayos ng sasakyan pauwi mula sa Tagabinet. Magdala ng barya at maliliit na perang papel, at i-save ang mga lokasyon sa mapa.',
      'Magtabi ng kopya ng pasaporte, iskedyul at mga reserbasyon na mabubuksan kahit walang internet. Alamin sa konsulado ng Pilipinas ang tuntunin sa visa para sa hawak mong pasaporte. Magdala ng adaptor kung iba ang plug mo, tubig at panangga sa araw.',
      'Magsuot nang maayos sa katedral at magpaalam bago kunan ng larawan ang mga tao o demonstrasyon. Magsuot ng salbabidang akma sa katawan at sundin ang tripulante, mga karatula at kawani ng parke. Sa emergency, tumawag sa 911.',
    ],
    links: ['Gabay sa pagsakay', 'Panahon at pagtaas ng tubig', 'Mga plano kapag umuulan', 'Gabay para sa pamilya'],
    faqTitle: 'Mga karaniwang tanong',
    faq: [
      ['Aling ruta ang kasya sa dalawang oras sa Baywalk?', 'Magsimula sa katedral at Plaza Cuartel, saka bumaba sa Baywalk bago lumubog ang araw. Kung huli ang dating, laktawan ang Mendoza Park.'],
      ['Puwede bang mamasyal nang hindi umuupa ng kotse?', 'Oo. Lakarin ang lumang bayan, magtraysikel sa Santa Monica, mag-van papuntang Sabang o magtraysikel sa pantalan ng Sta. Lourdes. Ayusin muna ang sundo pabalik mula sa Tagabinet.'],
      ['Puwede bang pagsamahin ang Underground River at Honda Bay sa isang araw?', 'Maglaan ng isang araw sa bawat isa. May takdang oras ang permit sa Sabang at kailangan ng pahintulot sa bangka sa Honda Bay. Dumaan sa Baywalk kung balik ka bago maghapunan.'],
      ['Ano ang magandang piliin kung may maliliit na bata?', 'Piliin ang Santa Monica at maglaan ng mahabang pahinga sa liwasan. Kung nais mag-isla, itanong muna kung may angkop na salbabida at maikling ruta.'],
    ],
    sources: 'Opisyal na impormasyon para sa bisita',
    entry: 'Tingnan ang mapa at limang ruta',
  },
  zh: {
    title: '普林塞萨港旅游地图｜海滨步道出发的 5 条路线',
    description: '按图选普林塞萨港的五条路线：老城、沙邦生态、本田湾跳岛、圣莫妮卡亲子和塔加比内特乡野。出发前查接驳、预约与天气。',
    h1: '普林塞萨港旅游地图：从海滨步道串起五条路线',
    intro: '把海滨步道留给傍晚，每天选一条线路。老城可以徒步，本田湾和沙邦各有自己的乘船点，圣莫妮卡和塔加比内特适合陆路接驳。下方景点编号和示意图一一对应。',
    routeNav: '选择路线',
    mapTitle: '普林塞萨港五线示意图',
    mapCaption: '示意图未按比例绘制，市区点位为便于阅读而拉开。本田湾为一条可能的环线，实际停靠取决于潮位和航行许可。',
    regions: ['北', '沙邦', '塔加比内特', '乌卢甘湾', '本田湾', '老城', '圣莫妮卡'],
    tips: '出发前准备',
    tipItems: [
      '普林塞萨港东侧通常在 1–4 月较干燥。市区步行宜早或晚，备好雨天替代方案。出门前查当前预报，乘船另确认是否放行。',
      '短程用三轮车，上车前谈好车费和接人点。去塔加比内特先约回程车。带小面额比索，用于小摊与船务柜台，把地图点位离线保存。',
      '护照、行程与预约单备好离线副本，签证规则按所持护照向菲律宾领事机构查询。插头规格不同时带转换器，并带饮水和防晒用品。',
      '进教堂穿着得体，拍摄人物或演示前先征得同意。乘船穿好合身救生衣，按工作人员指示和海滩告示行动。紧急情况拨打 911。',
    ],
    links: ['交通指南', '天气与潮汐', '雨天安排', '亲子指南'],
    faqTitle: '常见问题',
    faq: [
      ['只留两小时给海滨步道，怎么走？', '从主教座堂和夸特尔广场开始，再走下坡到海滨步道看日落。到得晚就略过门多萨公园。'],
      ['不租车能走这五条路线吗？', '可以。老城步行，圣莫妮卡坐三轮车，去沙邦坐厢型车，去本田湾则坐到圣卢尔德斯码头。塔加比内特先安排返程车辆。'],
      ['地下河和本田湾可以同一天吗？', '建议分开两天。沙邦地下河有指定报到时段，本田湾出船另等放行。两条路线如能在晚餐前回城，都可接海滨步道。'],
      ['带幼儿选哪条？', '选圣莫妮卡，给公园留一整段休息时间。若更想跳岛，付款前先问有没有合身救生衣和短环线。'],
    ],
    sources: '官方访客资讯',
    entry: '查看旅游地图与五条路线',
  },
};

export const itineraryLinks = ['getting-there', 'tides-weather', 'rainy-day', 'family-guide'];
export const officialLinks = [
  'https://etourism.e.gov.ph/places/puerto-princesa-cathedral',
  'https://ppsrnp.ph/pasyal',
  'https://citytourism.puertoprincesa.ph/honda-bay-tour/',
  'https://citytourism.puertoprincesa.ph/butterfly-garden/',
  'https://citytourism.puertoprincesa.ph/cbst-destinations/',
  'https://citytourism.puertoprincesa.ph/geophysical-and-biophysical-enviroment/',
  'https://ncr.dilg.gov.ph/dilg-leads-nationwide-campaign-for-unified-911-emergency-hotline/',
];
export const officialNames = [
  ['Cathedral visitor information', 'Impormasyon sa katedral', '主教座堂访客资讯'],
  ['Underground River reservations', 'Reserbasyon sa Underground River', '地下河预约'],
  ['Honda Bay boat information', 'Mga bangka sa Honda Bay', '本田湾船务资讯'],
  ['Butterfly garden visitor information', 'Pagbisita sa hardin ng paruparo', '蝴蝶园访客资讯'],
  ['Community-run visitor sites', 'Mga pasyalang pinamamahalaan ng komunidad', '社区运营景点'],
  ['Puerto Princesa climate', 'Klima ng Puerto Princesa', '普林塞萨港气候'],
  ['Philippines emergency hotline', 'Linya para sa emergency sa Pilipinas', '菲律宾紧急求助电话'],
] as const;
