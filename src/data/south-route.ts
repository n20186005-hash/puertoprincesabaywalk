import { south } from './nearby-south';
import type { TopicLang } from './topics';

export const southRouteSlug = 'south-coast-itinerary';
const [iwahig, spring, inagawan, kamuning] = south;
export const southRouteStops = [spring, inagawan, kamuning, iwahig];

export const southRouteCopy = {
  en: {
    title: 'Puerto Princesa South Coast Day Trip & Iwahig Fireflies',
    description: 'Plan a day from Puerto Princesa Baywalk to Sta. Lucia Hot Spring and Inagawan or Kamuning Beach, then take an evening firefly boat on the Iwahig River.',
    itinerary: 'One day from the Baywalk',
    times: ['Morning', 'Midday', 'Early afternoon, optional', 'After dark'],
    tips: [
      'Leave Puerto Princesa after breakfast and go straight to the spring. Confirm which pools are open before committing to this stop.',
      'Continue south for lunch and a walk along the coconut-lined shore. If you are relying on a hired driver, agree on the pickup point before walking down to the beach.',
      'Use Kamuning as a short second stop or as an alternative beach. Leave it out if adding the drive would make you rush to the evening check-in.',
      'Drive back north to the Km 20 ferry area. Arrive by the time given by the community operator and confirm where your driver will meet you after the boat.',
    ],
    evening: 'Iwahig firefly watching without the coastal drive',
    eveningBody: 'Start at Baywalk in the late afternoon, book a round-trip ride to the Iwahig landing and confirm the evening boat with the community association. Allow time to register before boarding. Tours departing from the city waterfront or another river use different meeting points.',
    planning: 'Transport and timing',
    planningBody: 'For the full route, arrange a driver who can cover the coastal stops and the after-dark pickup. Carry water and arrange lunch while you have mobile reception. If the boat will not run, enjoy the daytime route and return to the city before dark.',
    sources: 'Route and operator sources',
  },
  fil: {
    title: 'Isang Araw sa Timog ng Puerto Princesa at mga Alitaptap ng Iwahig',
    description: 'Mula Baywalk, puntahan ang mainit na bukal ng Sta. Lucia at ang dalampasigan ng Inagawan o Kamuning bago sumakay ng bangka sa Iwahig sa gabi.',
    itinerary: 'Isang araw mula sa Baywalk',
    times: ['Umaga', 'Tanghali', 'Maagang hapon, kung may oras', 'Pagdilim'],
    tips: [
      'Umalis pagkatapos mag-almusal at dumiretso sa bukal. Itanong muna kung aling mga paliguan ang bukas bago ipasok ang lugar sa plano.',
      'Tumuloy patimog para mananghalian at maglakad sa baybaying may niyugan. Kung may inarkilang drayber, magkasundo sa lugar ng sundo bago bumaba sa dalampasigan.',
      'Gawing maikling ikalawang hinto ang Kamuning o piliin ito bilang kapalit na dalampasigan. Laktawan ito kung magmamadali ka sa pagpaparehistro para sa bangka.',
      'Bumalik pahilaga sa tawiran sa Km 20. Dumating sa oras na ibinigay ng samahan at tiyakin kung saan ka susunduin pagkatapos ng sakay.',
    ],
    evening: 'Panonood ng alitaptap sa Iwahig bilang hiwalay na lakad',
    eveningBody: 'Umalis sa Baywalk sa dapit-hapon, kumuha ng sasakyang balikan papunta sa pantalan ng Iwahig at tiyakin ang oras ng bangka sa samahan. Maglaan ng oras para magparehistro bago sumakay. Iba ang tagpuan ng mga biyaheng umaalis sa tabing-dagat ng lungsod o sa ibang ilog.',
    planning: 'Sasakyan at iskedyul',
    planningBody: 'Para sa buong ruta, mag-ayos ng drayber para sa mga hinto sa baybayin at sa sundo pagkadilim. Magdala ng tubig at ayusin ang pananghalian habang may signal pa. Kung hindi tutuloy ang bangka, ituloy ang lakad sa araw at bumalik sa lungsod bago dumilim.',
    sources: 'Mga sanggunian sa ruta at namamahala',
  },
  zh: {
    title: '普林塞萨港南线一日游与伊瓦希格河萤火虫夜游',
    description: '从海湾步道出发，上午泡 Santa Lucia 温泉，中午游伊纳加万或卡穆宁海滩，傍晚返回伊瓦希格渡口搭船看萤火虫。',
    itinerary: '从海湾步道出发的一日路线',
    times: ['上午', '中午', '午后，可选', '天黑后'],
    tips: [
      '早餐后从市区直奔温泉。把这一站排进行程前，先确认当天有哪些浴池开放。',
      '继续往南，安排午餐和椰林前的海岸散步。包车出行时，下到沙滩前和司机约好接车点。',
      '把卡穆宁作为第二个短停海滩，也可以用它替代伊纳加万。若会压缩晚上的报到时间，直接跳过这一站。',
      '从海岸向北折返至南部国道 20 公里处的渡口。按社区协会给出的时间到场，和司机确认夜船结束后的接车位置。',
    ],
    evening: '只安排伊瓦希格河萤火虫夜游',
    eveningBody: '傍晚从海湾步道出发，预约往返伊瓦希格河边渡口的车辆，并向社区协会确认当晚的船班。按报到时间留出登记余量。从市区海滨或其他河道出发的萤火虫游船各有集合点。',
    planning: '交通与时间安排',
    planningBody: '走完整路线时，预订能覆盖海岸各站和夜间返程的司机。带好饮水，趁有手机信号时安排午餐。如果当天夜船停航，可以走完白天的海岸路线，在天黑前回城。',
    sources: '线路与运营资料',
  },
} satisfies Record<TopicLang, {
  title: string;
  description: string;
  itinerary: string;
  times: string[];
  tips: string[];
  evening: string;
  eveningBody: string;
  planning: string;
  planningBody: string;
  sources: string;
}>;

export const southRouteHref = (lang: TopicLang) => `/${lang}/nearby/${southRouteSlug}/`;
