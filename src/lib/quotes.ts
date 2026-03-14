import { Quote } from '../types';

export const quotes: Quote[] = [
  {
    id: '1',
    chinese: { text: '千里之行，始于足下', pinyin: 'qiān lǐ zhī xíng, shǐ yú zú xià' },
    japanese: { text: '千里の道も一歩から', reading: 'せんりのみちもいっぽから' },
    korean: { text: '천리길도 한 걸음부터', romanization: 'cheonligil-do han geoleum-buteo' },
    english: 'A journey of a thousand miles begins with a single step',
    source: 'Lao Tzu',
  },
  {
    id: '2',
    chinese: { text: '学无止境', pinyin: 'xué wú zhǐ jìng' },
    japanese: { text: '学問に終わりなし', reading: 'がくもんにおわりなし' },
    korean: { text: '배움에는 끝이 없다', romanization: 'baeumeneun kkeuti eopda' },
    english: 'Learning has no limits',
  },
  {
    id: '3',
    chinese: { text: '熟能生巧', pinyin: 'shú néng shēng qiǎo' },
    japanese: { text: '習うより慣れよ', reading: 'ならうよりなれよ' },
    korean: { text: '연습이 완벽을 만든다', romanization: 'yeonseubi wanbyeogeul mandeunda' },
    english: 'Practice makes perfect',
  },
  {
    id: '4',
    chinese: { text: '水滴石穿', pinyin: 'shuǐ dī shí chuān' },
    japanese: { text: '雨垂れ石を穿つ', reading: 'あまだれいしをうがつ' },
    korean: { text: '낙숫물이 바위를 뚫는다', romanization: 'naksunmuri bawireul ttulneunda' },
    english: 'Constant dripping wears away the stone',
    explanation: 'Persistence and patience lead to success',
  },
  {
    id: '5',
    chinese: { text: '失败是成功之母', pinyin: 'shī bài shì chéng gōng zhī mǔ' },
    japanese: { text: '失敗は成功のもと', reading: 'しっぱいはせいこうのもと' },
    korean: { text: '실패는 성공의 어머니', romanization: 'silpaeneun seonggongui eomeoni' },
    english: 'Failure is the mother of success',
  },
  {
    id: '6',
    chinese: { text: '今日事今日毕', pinyin: 'jīn rì shì jīn rì bì' },
    japanese: { text: '今日の事は今日中に', reading: 'きょうのことはきょうじゅうに' },
    korean: { text: '오늘 일은 오늘 끝내라', romanization: 'oneul ireun oneul kkeutnara' },
    english: "Don't put off until tomorrow what you can do today",
  },
  {
    id: '7',
    chinese: { text: '一寸光阴一寸金', pinyin: 'yī cùn guāng yīn yī cùn jīn' },
    japanese: { text: '時は金なり', reading: 'ときはかねなり' },
    korean: { text: '시간은 금이다', romanization: 'siganeun geumida' },
    english: 'Time is money',
  },
  {
    id: '8',
    chinese: { text: '知识就是力量', pinyin: 'zhī shí jiù shì lì liàng' },
    japanese: { text: '知識は力なり', reading: 'ちしきはちからなり' },
    korean: { text: '아는 것이 힘이다', romanization: 'aneun geosi himida' },
    english: 'Knowledge is power',
    source: 'Francis Bacon',
  },
  {
    id: '9',
    chinese: { text: '书中自有黄金屋', pinyin: 'shū zhōng zì yǒu huáng jīn wū' },
    japanese: { text: '書物は心の糧', reading: 'しょもつはこころのかて' },
    korean: { text: '책 속에 길이 있다', romanization: 'chaek soge giri itda' },
    english: 'Books contain treasures',
    explanation: 'In books, you will find houses of gold',
  },
  {
    id: '10',
    chinese: { text: '活到老学到老', pinyin: 'huó dào lǎo xué dào lǎo' },
    japanese: { text: '老いて学べば死しても朽ちず', reading: 'おいてまなべばししてもくちず' },
    korean: { text: '평생 학습', romanization: 'pyeongsaeng haksseup' },
    english: 'Live and learn; one is never too old to learn',
  },
  {
    id: '11',
    chinese: { text: '温故知新', pinyin: 'wēn gù zhī xīn' },
    japanese: { text: '温故知新', reading: 'おんこちしん' },
    korean: { text: '온고지신', romanization: 'ongojishin' },
    english: 'Learn from the past to understand the present',
    source: 'Confucius',
  },
  {
    id: '12',
    chinese: { text: '三人行必有我师', pinyin: 'sān rén xíng bì yǒu wǒ shī' },
    japanese: { text: '三人行けば必ず我が師あり', reading: 'さんにんゆけばかならずわがしあり' },
    korean: { text: '세 사람이 가면 반드시 나의 스승이 있다', romanization: 'se sarami gamyeon bandeusi naui seuseungi itda' },
    english: 'When three walk together, one can be my teacher',
    source: 'Confucius',
  },
  {
    id: '13',
    chinese: { text: '不入虎穴焉得虎子', pinyin: 'bù rù hǔ xué yān dé hǔ zǐ' },
    japanese: { text: '虎穴に入らずんば虎子を得ず', reading: 'こけつにいらずんばこじをえず' },
    korean: { text: '호랑이 굴에 들어가야 호랑이를 잡는다', romanization: 'horangi gure deureogaya horangireul japneunda' },
    english: 'Nothing ventured, nothing gained',
  },
  {
    id: '14',
    chinese: { text: '有志者事竟成', pinyin: 'yǒu zhì zhě shì jìng chéng' },
    japanese: { text: '志あるところに道は開ける', reading: 'こころざしあるところにみちはひらける' },
    korean: { text: '뜻이 있는 곳에 길이 있다', romanization: 'tteusi inneun gose giri itda' },
    english: 'Where there is a will, there is a way',
  },
  {
    id: '15',
    chinese: { text: '早起的鸟儿有虫吃', pinyin: 'zǎo qǐ de niǎo ér yǒu chóng chī' },
    japanese: { text: '早起きは三文の徳', reading: 'はやおきはさんもんのとく' },
    korean: { text: '일찍 일어나는 새가 벌레를 잡는다', romanization: 'iljjik ireonaneun saega beollereul japneunda' },
    english: 'The early bird catches the worm',
  },
  {
    id: '16',
    chinese: { text: '笑一笑十年少', pinyin: 'xiào yī xiào shí nián shào' },
    japanese: { text: '笑う門には福来る', reading: 'わらうかどにはふくきたる' },
    korean: { text: '웃으면 복이 온다', romanization: 'useumyeon bogi onda' },
    english: 'Laughter is the best medicine',
  },
  {
    id: '17',
    chinese: { text: '己所不欲勿施于人', pinyin: 'jǐ suǒ bù yù wù shī yú rén' },
    japanese: { text: '己の欲せざる所は人に施すなかれ', reading: 'おのれのほっせざるところはひとにほどこすなかれ' },
    korean: { text: '자기가 원하지 않는 것을 남에게 하지 말라', romanization: 'jagiga wonhaji anneun geoseul namege haji malla' },
    english: 'Do not do to others what you would not want done to yourself',
    source: 'Confucius',
  },
  {
    id: '18',
    chinese: { text: '好好学习天天向上', pinyin: 'hǎo hǎo xué xí tiān tiān xiàng shàng' },
    japanese: { text: '日々精進', reading: 'ひびしょうじん' },
    korean: { text: '날마다 발전하자', romanization: 'nalmada baljeonhaja' },
    english: 'Study hard and improve every day',
  },
  {
    id: '19',
    chinese: { text: '读万卷书行万里路', pinyin: 'dú wàn juàn shū xíng wàn lǐ lù' },
    japanese: { text: '百聞は一見にしかず', reading: 'ひゃくぶんはいっけんにしかず' },
    korean: { text: '백문이 불여일견', romanization: 'baegmuni buryeoilgyeon' },
    english: 'Read ten thousand books, travel ten thousand miles',
    explanation: 'Combine book learning with real-world experience',
  },
  {
    id: '20',
    chinese: { text: '言必行行必果', pinyin: 'yán bì xíng, xíng bì guǒ' },
    japanese: { text: '言行一致', reading: 'げんこういっち' },
    korean: { text: '언행일치', romanization: 'eonhaengilchi' },
    english: 'Actions speak louder than words',
  },
];

export function getDailyQuote(): Quote {
  // Use the current date to pick a consistent quote for the day
  const today = new Date();
  const dayOfYear = Math.floor(
    (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / (1000 * 60 * 60 * 24)
  );
  const index = dayOfYear % quotes.length;
  return quotes[index];
}

export function getRandomQuote(): Quote {
  const index = Math.floor(Math.random() * quotes.length);
  return quotes[index];
}
