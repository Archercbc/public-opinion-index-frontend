// 摘錄自資料存放區「整理後/cec_115_mayoral_results.json」，僅包含公開開票資料。
export interface MayoralVoteResult {
  name: string;
  party: string;
  votes: number;
  pct: number;
  elected: boolean;
}
interface CountyVoteResults {
  officialRegion: { prvCode: string; cityCode: string };
  candidates: MayoralVoteResult[];
}

export const MAYORAL_ELECTION_DAY = "2026-11-28";
export const MAYORAL_INAUGURATION_DAY = '2026-12-25';
export const MAYORAL_ELECTION_NAME = '2026年中華民國直轄市長及縣市長選舉';
export const MAYORAL_OFFICIAL_TICKET_PAGES = {
  municipality: {
    label: '中選會直轄市長得票明細',
    url: 'https://db.cec.gov.tw/ElecTable/Election/ElecTickets?areaCode=00&cityCode=000&dataLevel=C&dataType=tickets&deptCode=000&legisId=00&liCode=0000&prvCode=00&subjectId=C1&themeId=30c6d409ffd4adbb8c006ce93b1527a1&typeId=ELC'
  },
  county: {
    label: '中選會縣市長得票明細',
    url: 'https://db.cec.gov.tw/ElecTable/Election/ElecTickets?areaCode=00&cityCode=000&dataLevel=C&dataType=tickets&deptCode=000&legisId=00&liCode=0000&prvCode=00&subjectId=C2&themeId=a6c6cd25c412b6f615fd67cf86a33ca1&typeId=ELC'
  }
};

export const MAYORAL_RESULTS: Record<string, CountyVoteResults> = {
  '臺北市': {
    officialRegion: { prvCode: '63', cityCode: '000' },
    candidates: [
      {"name": "蔣萬安", "party": "中國國民黨", "votes": 781665, "pct": 53.74, "elected": true},
      {"name": "沈伯洋", "party": "民主進步黨", "votes": 664586, "pct": 45.69, "elected": false},
      {"name": "唐新民", "party": "三勢團結促進聯盟", "votes": 2911, "pct": 0.2, "elected": false},
      {"name": "郭璽", "party": "台灣麻將最大黨", "votes": 2547, "pct": 0.18, "elected": false},
      {"name": "蕭文乾", "party": "臺灣SoR無法黨", "votes": 1664, "pct": 0.11, "elected": false},
      {"name": "林志成", "party": "無黨籍及未經政黨推薦", "votes": 1035, "pct": 0.07, "elected": false},
    ],
  },
  '新北市': {
    officialRegion: { prvCode: '65', cityCode: '000' },
    candidates: [
      {"name": "李四川", "party": "中國國民黨", "votes": 1120555, "pct": 51.21, "elected": true},
      {"name": "蘇巧慧", "party": "民主進步黨", "votes": 1055630, "pct": 48.25, "elected": false},
      {"name": "蘇輝湟", "party": "無黨籍及未經政黨推薦", "votes": 11833, "pct": 0.54, "elected": false},
    ],
  },
  '桃園市': {
    officialRegion: { prvCode: '68', cityCode: '000' },
    candidates: [
      {"name": "張善政", "party": "中國國民黨", "votes": 647498, "pct": 55.68, "elected": true},
      {"name": "黃世杰", "party": "民主進步黨", "votes": 515453, "pct": 44.32, "elected": false},
    ],
  },
  '臺中市': {
    officialRegion: { prvCode: '66', cityCode: '000' },
    candidates: [
      {"name": "何欣純", "party": "民主進步黨", "votes": 776310, "pct": 50.68, "elected": true},
      {"name": "江啟臣", "party": "中國國民黨", "votes": 741231, "pct": 48.39, "elected": false},
      {"name": "洪麗華", "party": "司法正義黨", "votes": 14113, "pct": 0.92, "elected": false},
    ],
  },
  '臺南市': {
    officialRegion: { prvCode: '67', cityCode: '000' },
    candidates: [
      {"name": "陳亭妃", "party": "民主進步黨", "votes": 521419, "pct": 52.49, "elected": true},
      {"name": "謝龍介", "party": "中國國民黨", "votes": 444098, "pct": 44.7, "elected": false},
      {"name": "葉人文", "party": "無黨籍及未經政黨推薦", "votes": 22664, "pct": 2.28, "elected": false},
      {"name": "蕭燐洪", "party": "臺灣SoR無法黨", "votes": 5260, "pct": 0.53, "elected": false},
    ],
  },
  '高雄市': {
    officialRegion: { prvCode: '64', cityCode: '000' },
    candidates: [
      {"name": "賴瑞隆", "party": "民主進步黨", "votes": 774882, "pct": 52.9, "elected": true},
      {"name": "柯志恩", "party": "中國國民黨", "votes": 670728, "pct": 45.79, "elected": false},
      {"name": "張靜", "party": "司法改革黨", "votes": 7245, "pct": 0.49, "elected": false},
      {"name": "洪方隆", "party": "無黨籍及未經政黨推薦", "votes": 6452, "pct": 0.44, "elected": false},
      {"name": "王肇民", "party": "無黨籍及未經政黨推薦", "votes": 5564, "pct": 0.38, "elected": false},
    ],
  },
  '基隆市': {
    officialRegion: { prvCode: '10', cityCode: '017' },
    candidates: [
      {"name": "謝國樑", "party": "中國國民黨", "votes": 99915, "pct": 51.26, "elected": true},
      {"name": "童子瑋", "party": "民主進步黨", "votes": 92790, "pct": 47.61, "elected": false},
      {"name": "魏造文", "party": "無黨籍及未經政黨推薦", "votes": 2200, "pct": 1.13, "elected": false},
    ],
  },
  '新竹市': {
    officialRegion: { prvCode: '10', cityCode: '018' },
    candidates: [
      {"name": "高虹安", "party": "無黨籍及未經政黨推薦", "votes": 129159, "pct": 57.44, "elected": true},
      {"name": "莊競程", "party": "民主進步黨", "votes": 89261, "pct": 39.7, "elected": false},
      {"name": "何志勇", "party": "無黨籍及未經政黨推薦", "votes": 6422, "pct": 2.86, "elected": false},
    ],
  },
  '新竹縣': {
    officialRegion: { prvCode: '10', cityCode: '004' },
    candidates: [
      {"name": "鄭朝方", "party": "民主進步黨", "votes": 174384, "pct": 57.35, "elected": true},
      {"name": "徐欣瑩", "party": "中國國民黨", "votes": 122785, "pct": 40.38, "elected": false},
      {"name": "朱定瑀", "party": "無黨籍及未經政黨推薦", "votes": 6888, "pct": 2.27, "elected": false},
    ],
  },
  '苗栗縣': {
    officialRegion: { prvCode: '10', cityCode: '005' },
    candidates: [
      {"name": "鍾東錦", "party": "中國國民黨", "votes": 176917, "pct": 62.21, "elected": true},
      {"name": "陳品安", "party": "民主進步黨", "votes": 107461, "pct": 37.79, "elected": false},
    ],
  },
  '彰化縣': {
    officialRegion: { prvCode: '10', cityCode: '007' },
    candidates: [
      {"name": "陳素月", "party": "民主進步黨", "votes": 300929, "pct": 46.24, "elected": true},
      {"name": "魏平政", "party": "中國國民黨", "votes": 265486, "pct": 40.79, "elected": false},
      {"name": "邱建富", "party": "無黨籍及未經政黨推薦", "votes": 75633, "pct": 11.62, "elected": false},
      {"name": "陳重嘉", "party": "無黨籍及未經政黨推薦", "votes": 8785, "pct": 1.35, "elected": false},
    ],
  },
  '南投縣': {
    officialRegion: { prvCode: '10', cityCode: '008' },
    candidates: [
      {"name": "許淑華", "party": "中國國民黨", "votes": 169905, "pct": 62.5, "elected": true},
      {"name": "温世政", "party": "民主進步黨", "votes": 101958, "pct": 37.5, "elected": false},
    ],
  },
  '雲林縣': {
    officialRegion: { prvCode: '10', cityCode: '009' },
    candidates: [
      {"name": "劉建國", "party": "民主進步黨", "votes": 178357, "pct": 49.21, "elected": true},
      {"name": "張嘉郡", "party": "中國國民黨", "votes": 178184, "pct": 49.16, "elected": false},
      {"name": "吳炳輝", "party": "無黨籍及未經政黨推薦", "votes": 3103, "pct": 0.86, "elected": false},
      {"name": "林佳瑜", "party": "無黨籍及未經政黨推薦", "votes": 2829, "pct": 0.78, "elected": false},
    ],
  },
  '嘉義市': {
    officialRegion: { prvCode: '10', cityCode: '020' },
    candidates: [
      {"name": "王美惠", "party": "民主進步黨", "votes": 69815, "pct": 53.28, "elected": true},
      {"name": "張啓楷", "party": "台灣民眾黨", "votes": 55364, "pct": 42.25, "elected": false},
      {"name": "黃宏成台灣阿成世界偉人財神總統", "party": "無黨籍及未經政黨推薦", "votes": 3175, "pct": 2.42, "elected": false},
      {"name": "陳愷璜", "party": "無黨籍及未經政黨推薦", "votes": 2240, "pct": 1.71, "elected": false},
      {"name": "王義成", "party": "無黨籍及未經政黨推薦", "votes": 440, "pct": 0.34, "elected": false},
    ],
  },
  '屏東縣': {
    officialRegion: { prvCode: '10', cityCode: '013' },
    candidates: [
      {"name": "周春米", "party": "民主進步黨", "votes": 271019, "pct": 61.46, "elected": true},
      {"name": "蘇清泉", "party": "中國國民黨", "votes": 169953, "pct": 38.54, "elected": false},
    ],
  },
  '宜蘭縣': {
    officialRegion: { prvCode: '10', cityCode: '002' },
    candidates: [
      {"name": "林國漳", "party": "民主進步黨", "votes": 131828, "pct": 53.74, "elected": true},
      {"name": "吳宗憲", "party": "中國國民黨", "votes": 108735, "pct": 44.33, "elected": false},
      {"name": "楊鉯婷", "party": "無黨籍及未經政黨推薦", "votes": 2278, "pct": 0.93, "elected": false},
      {"name": "陳宏毅", "party": "無黨籍及未經政黨推薦", "votes": 1570, "pct": 0.64, "elected": false},
      {"name": "劉燦輝", "party": "無黨籍及未經政黨推薦", "votes": 877, "pct": 0.36, "elected": false},
    ],
  },
  '花蓮縣': {
    officialRegion: { prvCode: '10', cityCode: '015' },
    candidates: [
      {"name": "游淑貞", "party": "中國國民黨", "votes": 63013, "pct": 37.66, "elected": true},
      {"name": "張峻", "party": "無黨籍及未經政黨推薦", "votes": 62656, "pct": 37.45, "elected": false},
      {"name": "魏嘉賢", "party": "無黨籍及未經政黨推薦", "votes": 41013, "pct": 24.51, "elected": false},
      {"name": "羅佩秦", "party": "台灣工黨", "votes": 620, "pct": 0.37, "elected": false},
    ],
  },
  '臺東縣': {
    officialRegion: { prvCode: '10', cityCode: '014' },
    candidates: [
      {"name": "吳秀華", "party": "中國國民黨", "votes": 68845, "pct": 61.35, "elected": true},
      {"name": "陳瑩", "party": "民主進步黨", "votes": 40832, "pct": 36.39, "elected": false},
      {"name": "李吳穎智", "party": "無黨籍及未經政黨推薦", "votes": 1374, "pct": 1.22, "elected": false},
      {"name": "王志偉", "party": "無黨籍及未經政黨推薦", "votes": 1162, "pct": 1.04, "elected": false},
    ],
  },
  '澎湖縣': {
    officialRegion: { prvCode: '10', cityCode: '016' },
    candidates: [
      {"name": "陳振中", "party": "中國國民黨", "votes": 21832, "pct": 42.24, "elected": true},
      {"name": "吳淑瑾", "party": "民主進步黨", "votes": 16198, "pct": 31.34, "elected": false},
      {"name": "葉竹林", "party": "無黨籍及未經政黨推薦", "votes": 10313, "pct": 19.95, "elected": false},
      {"name": "許智富", "party": "無黨籍及未經政黨推薦", "votes": 2106, "pct": 4.07, "elected": false},
      {"name": "周倪安", "party": "台聯黨", "votes": 790, "pct": 1.53, "elected": false},
      {"name": "陳盡川", "party": "無黨籍及未經政黨推薦", "votes": 449, "pct": 0.87, "elected": false},
    ],
  },
  '金門縣': {
    officialRegion: { prvCode: '09', cityCode: '020' },
    candidates: [
      {"name": "陳玉珍", "party": "中國國民黨", "votes": 28750, "pct": 63.5, "elected": true},
      {"name": "李文良", "party": "無黨籍及未經政黨推薦", "votes": 13253, "pct": 29.27, "elected": false},
      {"name": "張國威", "party": "無黨籍及未經政黨推薦", "votes": 1040, "pct": 2.3, "elected": false},
      {"name": "梁文韜", "party": "無黨籍及未經政黨推薦", "votes": 763, "pct": 1.69, "elected": false},
      {"name": "黃世團", "party": "無黨籍及未經政黨推薦", "votes": 720, "pct": 1.59, "elected": false},
      {"name": "洪和成", "party": "無黨籍及未經政黨推薦", "votes": 606, "pct": 1.34, "elected": false},
      {"name": "張火木", "party": "無黨籍及未經政黨推薦", "votes": 145, "pct": 0.32, "elected": false},
    ],
  },
  '連江縣': {
    officialRegion: { prvCode: '09', cityCode: '007' },
    candidates: [
      {"name": "王忠銘", "party": "中國國民黨", "votes": 4494, "pct": 58.33, "elected": true},
      {"name": "曹爾元", "party": "無黨籍及未經政黨推薦", "votes": 3211, "pct": 41.67, "elected": false},
    ],
  },
  '嘉義縣': {
    officialRegion: { prvCode: '10', cityCode: '010' },
    candidates: [
      {"name": "蔡易餘", "party": "民主進步黨", "votes": 149040, "pct": 55.87, "elected": true},
      {"name": "吳品叡", "party": "無黨籍及未經政黨推薦", "votes": 117743, "pct": 44.13, "elected": false},
    ],
  },
};

export function getMayoralCountyTicketPage(countyName: string) {
  const region = MAYORAL_RESULTS[countyName]?.officialRegion;
  if (!region) return undefined;

  const { municipality, county } = MAYORAL_OFFICIAL_TICKET_PAGES;
  const url = new URL(region.cityCode === '000' ? municipality.url : county.url);
  url.searchParams.set('dataLevel', 'D');
  url.searchParams.set('prvCode', region.prvCode);
  url.searchParams.set('cityCode', region.cityCode);
  return { label: `中選會${countyName}得票明細`, url: url.href };
}
