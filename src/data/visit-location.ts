import type { TopicLang } from './topics';

const operators: Record<string, { fil: string; zh: string }> = {
  'City Government of Puerto Princesa': { fil: 'Pamahalaang Lungsod ng Puerto Princesa', zh: '普林塞萨港市政府' },
  'Puerto Princesa City Government': { fil: 'Pamahalaang Lungsod ng Puerto Princesa', zh: '普林塞萨港市政府' },
  'Apostolic Vicariate of Puerto Princesa': { fil: 'Apostolikong Bikaryato ng Puerto Princesa', zh: '天主教普林塞萨港宗座代牧区' },
  'Natural and Historical Foundation of Palawan and the City of Puerto Princesa, Inc.': {
    fil: 'Pundasyon para sa Kalikasan at Kasaysayan ng Palawan at Lungsod ng Puerto Princesa',
    zh: '巴拉望与普林塞萨港市自然及历史基金会',
  },
  'Provincial Government of Palawan': { fil: 'Pamahalaang Panlalawigan ng Palawan', zh: '巴拉望省政府' },
  'Natural Resources Development Corporation': { fil: 'Korporasyon sa Pagpapaunlad ng Likas na Yaman (NRDC)', zh: '自然资源开发公司（NRDC）' },
  'Honda Bay Boat Owners Association': { fil: 'Samahan ng mga May-ari ng Bangka sa Honda Bay', zh: '本田湾船主协会' },
  'Iwahig Community Ecotourism Association Inc.': { fil: 'Samahan ng Komunidad ng Iwahig para sa Ekoturismo', zh: '伊瓦希格社区生态旅游协会' },
  'Protected Area Management Office (PAMO)': { fil: 'Tanggapan sa Pangangasiwa ng Protektadong Pook (PAMO)', zh: '保护区管理办公室（PAMO）' },
  'Pyamaluguwan Sabang Falls Association': { fil: 'Samahang Pyamaluguwan ng Talon ng Sabang', zh: '沙邦瀑布 Pyamaluguwan 协会' },
  'Jungle Trail Community Park Warden Association': { fil: 'Samahan ng mga Tagapangalaga ng Parke para sa Landas sa Gubat', zh: '丛林步道社区公园护林员协会' },
  'Tagabinet Ugong Rock Tourism Service Cooperative': { fil: 'Kooperatiba sa Serbisyong Panturismo ng Ugong Rock sa Tagabinet', zh: '塔加比内特乌贡岩旅游服务合作社' },
  'Tagabinet Neighborhood Association, Inc.': { fil: 'Samahan ng Pamayanan ng Tagabinet', zh: '塔加比内特社区协会' },
  'Magayen It Buenavista Multi-Purpose Cooperative': { fil: 'Kooperatibang Magayen It Buenavista', zh: '布埃纳维斯塔 Magayen It 多用途合作社' },
  'Binduyan Community Tourism Association': { fil: 'Samahan ng Komunidad ng Binduyan para sa Turismo', zh: '宾杜扬社区旅游协会' },
};

export function visitOperator(name: string | undefined, lang: TopicLang) {
  if (!name || lang === 'en') return name;
  return operators[name]?.[lang] ?? name;
}

const localAddress: Record<string, string> = {
  'Taft Street': '塔夫脱街（Taft Street）',
  'Rizal Avenue': '黎刹大道（Rizal Avenue）',
  'H. Mendoza Street': 'H. 门多萨街（H. Mendoza Street）',
  'Old City Hall Building': '旧市政厅大楼',
  'Mendoza Park': '门多萨公园',
  'Palawan Provincial Capitol Complex': '巴拉望省政府大院',
  'Near RVM Sports Complex': 'RVM 体育中心附近',
  'Abanico Road': '阿巴尼科路（Abanico Road）',
  'Bunk House Road': 'Bunk House 路',
  'South Road': '南路（South Road）',
  'Honda Bay': '本田湾',
  'West coast': '西海岸',
  'Nagsaguipi River': '纳格萨吉皮河',
  'Km 20 Ferry Area': '20 公里处渡口区',
  'South National Highway': '南部国道',
  'Santa Lucia': '圣卢西亚（Santa Lucia）',
  'Sitio Sabang': '沙邦聚落',
  'National Highway': '国道',
  'Puerto Princesa City': '普林塞萨港市',
  'Puerto Princesa': '普林塞萨港市',
  'Palawan': '巴拉望',
  'Palawan 5300': '巴拉望 5300',
  'Barangay Model': '莫德尔社区',
  'Barangay Bancao-Bancao': '班考班考社区',
  'Barangay Santa Monica': '圣莫妮卡社区',
  'Barangay San Pedro': '圣佩德罗社区',
  'Barangay Irawan': '伊拉万村',
  'Barangay Bacungan': '巴昆甘村',
  'Barangay Babuyan': '巴布延村',
  'Barangay Napsan': '纳普桑村',
  'Barangay Iwahig': '伊瓦希格村',
  'Barangay Inagawan': '伊纳加万村',
  'Barangay Kamuning': '卡穆宁村',
  'Barangay Cabayugan': '卡巴尤甘村',
  'Barangay Tagabinet': '塔加比内特村',
  'Barangay Buenavista': '布埃纳维斯塔村',
  'Barangay New Panggangan': '新潘甘甘村（New Panggangan）',
  'Barangay Binduyan': '宾杜扬村',
};

export function visitAddress(address: string, lang: TopicLang) {
  if (lang === 'en') return address;
  if (lang === 'fil') {
    return address
      .replace(/Puerto Princesa City/g, 'Lungsod ng Puerto Princesa')
      .replace('Old City Hall Building', 'Lumang Munisipyo')
      .replace('Near RVM Sports Complex', 'Malapit sa RVM Sports Complex')
      .replace('West coast', 'Kanlurang baybayin')
      .replace('Km 20 Ferry Area', 'Tawiran sa Km 20')
      .replace('Nagsaguipi River', 'Ilog Nagsaguipi');
  }
  return address.split(', ').map(part =>
    localAddress[part] ?? (part.startsWith('Barangay ') ? part.slice(9) + ' 村' : part)
  ).join('，');
}
