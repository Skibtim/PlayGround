// MUSE — 10 героинь, 100 образов.
// Все персонажи — взрослые (21+). Коллекция образов полностью вымышленная.

export const LABELS = {
  top: {
    crop: 'кроп-топ', bandeau: 'бандо', bralette: 'бралетт', halter: 'топ-халтер',
    corset: 'корсет', oneShoulder: 'топ на одно плечо', wrap: 'топ с запахом',
    blouse: 'блуза', shirt: 'рубашка', sweater: 'свитер', turtleneck: 'водолазка',
    sportsBra: 'спорт-бра', mesh: 'сетчатый топ', kimonoTop: 'кимоно-топ'
  },
  bot: {
    shorts: 'шорты с высокой талией', microShorts: 'микро-шорты', bikiniBottom: 'плавки-бикини',
    miniSkirt: 'мини-юбка', pleatedSkirt: 'плиссированная мини', cargoShorts: 'карго-шорты',
    pants: 'широкие брюки', cargoPants: 'карго-брюки', leggings: 'леггинсы',
    slitSkirt: 'юбка с высоким разрезом', cutoutPants: 'брюки с вырезами на бёдрах'
  },
  dress: {
    slipDress: 'платье-комбинация', bodycon: 'платье-бодикон', gown: 'платье в пол',
    sundress: 'сарафан', romper: 'ромпер', swimsuit: 'слитный купальник',
    blazerDress: 'платье-пиджак', catsuit: 'комбинезон-кэтсьют', wrapDress: 'платье с запахом',
    kaftan: 'кафтан', qipao: 'мини-ципао'
  },
  outer: {
    bomber: 'кроп-бомбер', kimono: 'кимоно', blazer: 'жакет', cardigan: 'кроп-кардиган',
    puffer: 'кроп-пуховик', shrug: 'болеро', parka: 'парка', cape: 'кейп', meshRobe: 'прозрачная накидка'
  },
  shoes: {
    heels: 'шпильки', boots: 'ботфорты', ankleBoots: 'ботильоны', sneakers: 'кроссовки',
    sandals: 'босоножки', flats: 'балетки', platform: 'платформа', mules: 'мюли', gladiator: 'гладиаторы'
  },
  acc: {
    shades: 'солнцезащитные очки', hoops: 'крупные кольца', flower: 'цветок в волосах',
    crown: 'корона', halo: 'нимб', beret: 'берет', bandana: 'бандана', headphones: 'наушники',
    visor: 'козырёк', glasses: 'очки', chain: 'цепочка', pearls: 'жемчуг', pendant: 'кулон',
    beltChain: 'цепной пояс', cuff: 'браслет-кафф', gloves: 'перчатки', bodyChain: 'боди-чейн'
  }
};

export const FILTERS = [
  { id: 'all', label: 'Все героини' },
  { id: 'bold', label: 'Дерзкие' },
  { id: 'soft', label: 'Нежные' },
  { id: 'glam', label: 'Гламур' },
  { id: 'alt', label: 'Альтернатива' }
];

export const CHARACTERS = [
  {
    id: 'mira', name: 'Мира', latin: 'MIRA', age: 24, filter: 'bold',
    theme: 'Неон-стрит', aesthetic: 'Кибер-шик', tagline: 'Дерзкая дива кибер-ночи',
    bg: '#16122e', bg2: '#34236b', accent: '#d7ff3f', ink: '#f4f1ff', pattern: 'grid',
    skin: '#c98e6f', skinLight: '#e0ad8e', skinShade: '#9f654c', blush: '#e66b88',
    hair: '#17132c', hair2: '#2c2256', hairHi: '#6f5cff', eyes: '#38e8d2', lips: '#b82569',
    body: { sW: 42, bW: 44, wW: 26, hW: 41, tW: 20.5, kW: 9, aW: 7 },
    hairStyle: 'bob', face: { expr: 'smirk', brow: 'sharp', lips: 'smirk' },
    details: { beautyMark: true },
    base: { top: 'crop', bot: 'shorts', shoes: 'sneakers', acc: ['cuff'], a: '#d7ff3f', b: '#2a2454', c: '#ff3d9a' },
    looks: [
      { n: 'Кибер-рассвет', d: 'Лаймовый халтер, неоновая плиссировка и кроп-бомбер для первой вылазки в город.', top: 'halter', bot: 'pleatedSkirt', outer: 'bomber', shoes: 'platform', acc: ['shades', 'cuff'], a: '#d7ff3f', b: '#201a45', c: '#ff3d9a', pat: 'circuit', open: 4 },
      { n: 'После полуночи', d: 'Фуксия и электрик: бралетт, брюки с вырезами и прозрачная накидка для танцпола.', top: 'bralette', bot: 'cutoutPants', outer: 'meshRobe', shoes: 'heels', acc: ['headphones', 'bodyChain'], a: '#ff3d9a', b: '#141126', c: '#43e6ff', pat: 'lines', open: 5 },
      { n: 'Глитч в сети', d: 'Сетчатый топ, карго-шорты и пуховик цвета кислотного лимона — стритвир будущего.', top: 'mesh', bot: 'cargoShorts', outer: 'puffer', shoes: 'sneakers', acc: ['visor', 'cuff'], a: '#43e6ff', b: '#201a45', c: '#d7ff3f', pat: 'grid', open: 4 },
      { n: 'Неоновая волна', d: 'Слитный купальник с прозрачной накидкой и платформой для ночного бассейна.', top: null, bot: null, dress: 'swimsuit', outer: 'meshRobe', shoes: 'platform', acc: ['shades', 'hoops'], a: '#43e6ff', b: '#f1efff', c: '#d7ff3f', pat: 'stripes', open: 5 },
      { n: 'Кислотный кроп', d: 'Кроп-топ, юбка с разрезом и болеро: минимум ткани, максимум уверенности.', top: 'crop', bot: 'slitSkirt', outer: 'shrug', shoes: 'ankleBoots', acc: ['chain', 'beltChain'], a: '#d7ff3f', b: '#11101d', c: '#ff3d9a', pat: 'none', open: 4 },
      { n: 'Синтвейв-дива', d: 'Платье-комбинация цвета фуксии, фиолетовое кимоно и нимб из неона.', top: null, bot: null, dress: 'slipDress', outer: 'kimono', shoes: 'heels', acc: ['halo', 'pendant'], a: '#ff3d9a', b: '#6c45ff', c: '#43e6ff', pat: 'sparkle', open: 4 },
      { n: 'Тёмное стекло', d: 'Корсет, леггинсы и жакет-неон: строгая геометрия с электрическим акцентом.', top: 'corset', bot: 'leggings', outer: 'blazer', shoes: 'ankleBoots', acc: ['glasses', 'cuff'], a: '#211a42', b: '#30265c', c: '#43e6ff', pat: 'lines', open: 3 },
      { n: 'Пиксельный закат', d: 'Оранжевый топ на одно плечо, микро-шорты и бомбер с наушниками.', top: 'oneShoulder', bot: 'microShorts', outer: 'bomber', shoes: 'sneakers', acc: ['headphones', 'beltChain'], a: '#ff7a45', b: '#17132c', c: '#ff3d9a', pat: 'dots', open: 5 },
      { n: 'Кибер-кимоно', d: 'Кимоно-топ с широкими рукавами, карго-брюки и козырёк — восточный неон.', top: 'kimonoTop', bot: 'cargoPants', shoes: 'platform', acc: ['visor', 'chain'], a: '#7b4dff', b: '#15122a', c: '#d7ff3f', pat: 'circuit', open: 4 },
      { n: 'Легенда квартала', d: 'Чёрный кэтсьют с вырезами, сияющий кейп и корона главной героини района.', top: null, bot: null, dress: 'catsuit', outer: 'cape', shoes: 'boots', acc: ['crown', 'shades'], a: '#12101f', b: '#d7ff3f', c: '#ff3d9a', pat: 'circuit', open: 4 }
    ]
  },
  {
    id: 'aisha', name: 'Аиша', latin: 'AISHA', age: 26, filter: 'glam',
    theme: 'Солнечный Сохо', aesthetic: 'Афро-шик', tagline: 'Смех, солнце и золото',
    bg: '#f2a43c', bg2: '#e2603b', accent: '#1f7a5c', ink: '#2c1710', pattern: 'sun',
    skin: '#7e4b35', skinLight: '#9c6146', skinShade: '#5d3525', blush: '#b34a4a',
    hair: '#241512', hair2: '#3a2018', hairHi: '#d98a3d', eyes: '#8a4a1f', lips: '#9c2f47',
    body: { sW: 45, bW: 48, wW: 31, hW: 47, tW: 24, kW: 11, aW: 8.4 },
    hairStyle: 'afro', face: { expr: 'joy', brow: 'soft', lips: 'grin' },
    details: { freckles: false },
    base: { top: 'crop', bot: 'shorts', shoes: 'sandals', acc: ['hoops'], a: '#f4b63f', b: '#1f7a5c', c: '#e2603b' },
    looks: [
      { n: 'Солнечный рынок', d: 'Шафрановый кроп-топ, терракотовая плиссировка и золотые кольца — как специи на рынке.', top: 'crop', bot: 'pleatedSkirt', shoes: 'sandals', acc: ['hoops', 'flower'], a: '#f4b63f', b: '#e2603b', c: '#fff1dc', pat: 'dots', open: 4 },
      { n: 'Спелое манго', d: 'Яркий сарафан с открытыми плечами, цветок в волосах и сандалии для прогулки по Сохо.', top: null, bot: null, dress: 'sundress', shoes: 'sandals', acc: ['flower', 'hoops'], a: '#f4b63f', b: '#e2603b', c: '#1f7a5c', pat: 'dots', open: 4 },
      { n: 'Сохо после дождя', d: 'Бирюзовый бралетт, кремовые карго-брюки и терракотовый бомбер.', top: 'bralette', bot: 'cargoPants', outer: 'bomber', shoes: 'sneakers', acc: ['hoops', 'chain'], a: '#33b7a4', b: '#fff1dc', c: '#e2603b', pat: 'stripes', open: 4 },
      { n: 'Золотой час', d: 'Золотое платье-комбинация с изумрудным кимоно — вечер, в котором всё сияет.', top: null, bot: null, dress: 'slipDress', outer: 'kimono', shoes: 'heels', acc: ['crown', 'cuff'], a: '#e8a62e', b: '#1f7a5c', c: '#fff1dc', pat: 'sparkle', open: 4 },
      { n: 'Карнавал красок', d: 'Фуксия, изумруд и шафран: бандо, юбка с разрезом и кейп для главного парада.', top: 'bandeau', bot: 'slitSkirt', outer: 'cape', shoes: 'platform', acc: ['flower', 'hoops', 'beltChain'], a: '#d6447e', b: '#1f7a5c', c: '#f4b63f', pat: 'checker', open: 5 },
      { n: 'Тёплый песок', d: 'Терракотовый купальник, кремовая накидка и золотые украшения для пляжного клуба.', top: null, bot: null, dress: 'swimsuit', outer: 'meshRobe', shoes: 'platform', acc: ['shades', 'bodyChain'], a: '#e2603b', b: '#fff1dc', c: '#f4b63f', pat: 'stripes', open: 5 },
      { n: 'Брутальный шик', d: 'Шоколадный корсет, изумрудные брюки с вырезами и кремовый жакет.', top: 'corset', bot: 'cutoutPants', outer: 'blazer', shoes: 'ankleBoots', acc: ['glasses', 'pendant'], a: '#4b2a21', b: '#1f7a5c', c: '#fff1dc', pat: 'none', open: 4 },
      { n: 'Африканский закат', d: 'Терракотовый топ с запахом, шафрановая мини и гладиаторы до колена.', top: 'wrap', bot: 'miniSkirt', shoes: 'gladiator', acc: ['hoops', 'beltChain'], a: '#e2603b', b: '#f4b63f', c: '#4b2a21', pat: 'stripes', open: 4 },
      { n: 'Джаз-клуб', d: 'Фуксия-бодикон, кремовый кардиган и жемчуг — мягкий джаз и громкие взгляды.', top: null, bot: null, dress: 'bodycon', outer: 'cardigan', shoes: 'heels', acc: ['pearls', 'cuff'], a: '#d6447e', b: '#fff1dc', c: '#f4b63f', pat: 'sparkle', open: 4 },
      { n: 'Королева Сохо', d: 'Изумрудное платье в пол, золотой кейп и корона — финальный выход на балкон.', top: null, bot: null, dress: 'gown', outer: 'cape', shoes: 'heels', acc: ['crown', 'pendant'], a: '#1f7a5c', b: '#f4b63f', c: '#e2603b', pat: 'sparkle', open: 4 }
    ]
  },
  {
    id: 'yuki', name: 'Юки', latin: 'YUKI', age: 23, filter: 'soft',
    theme: 'Тихий Токио', aesthetic: 'Японский минимализм', tagline: 'Тишина между строк',
    bg: '#ece6dc', bg2: '#d9c9c2', accent: '#e2412e', ink: '#1c1c22', pattern: 'wave',
    skin: '#f1d0bb', skinLight: '#fae1d1', skinShade: '#d5a88d', blush: '#e68b92',
    hair: '#17161d', hair2: '#2b2a38', hairHi: '#6e78a8', eyes: '#3b2a25', lips: '#c2535a',
    body: { sW: 38, bW: 39, wW: 24, hW: 37.5, tW: 18, kW: 8, aW: 6.2 },
    hairStyle: 'hime', face: { expr: 'calm', brow: 'soft', lips: 'soft' },
    details: {},
    base: { top: 'turtleneck', bot: 'shorts', shoes: 'flats', acc: ['pendant'], a: '#f5f0e6', b: '#1c1c22', c: '#e2412e' },
    looks: [
      { n: 'Утренний Токио', d: 'Кремовая водолазка без рукавов, широкие брюки и очки в тонкой оправе.', top: 'turtleneck', bot: 'pants', shoes: 'flats', acc: ['glasses', 'pendant'], a: '#f5f0e6', b: '#1c1c22', c: '#e2412e', pat: 'none', open: 3 },
      { n: 'Кимоно-минимал', d: 'Индиго-кимоно с широкими рукавами, тёмная юбка с разрезом и красные сандалии.', top: 'kimonoTop', bot: 'slitSkirt', shoes: 'sandals', acc: ['chain'], a: '#2c3e6b', b: '#1c1c22', c: '#e2412e', pat: 'lines', open: 4 },
      { n: 'Сакура в метро', d: 'Розовый кроп-топ, плиссированная мини и кремовый кардиган — весна в большом городе.', top: 'crop', bot: 'pleatedSkirt', outer: 'cardigan', shoes: 'ankleBoots', acc: ['headphones', 'pendant'], a: '#f3b7c4', b: '#1c1c22', c: '#f5f0e6', pat: 'none', open: 3 },
      { n: 'Красный фонарь', d: 'Алое мини-ципао с высоким воротником и разрезом, мюли и серьги-кольца.', top: null, bot: null, dress: 'qipao', shoes: 'mules', acc: ['hoops', 'cuff'], a: '#e2412e', b: '#1c1c22', c: '#c9a25e', pat: 'lace', open: 4 },
      { n: 'Ночной Синдзюку', d: 'Чёрный халтер, брюки с вырезами на бёдрах и серебристый пуховик.', top: 'halter', bot: 'cutoutPants', outer: 'puffer', shoes: 'platform', acc: ['shades', 'chain'], a: '#1c1c22', b: '#2c3e6b', c: '#c8ccd4', pat: 'lines', open: 5 },
      { n: 'Матча-латте', d: 'Объёмный свитер цвета матча, кремовая мини и кроссовки с беретом.', top: 'sweater', bot: 'miniSkirt', shoes: 'sneakers', acc: ['beret', 'pendant'], a: '#7a9a5b', b: '#f5f0e6', c: '#1c1c22', pat: 'none', open: 4 },
      { n: 'Тихий дождь', d: 'Серебристый сетчатый топ, тёмные карго-брюки и прозрачная накидка.', top: 'mesh', bot: 'cargoPants', outer: 'meshRobe', shoes: 'boots', acc: ['glasses', 'pendant'], a: '#c8ccd4', b: '#1c1c22', c: '#8fa3c9', pat: 'lines', open: 4 },
      { n: 'Волна Хоккайдо', d: 'Синий купальник, прозрачная накидка и красные сандалии для холодного моря.', top: null, bot: null, dress: 'swimsuit', outer: 'meshRobe', shoes: 'sandals', acc: ['shades', 'hoops'], a: '#2c3e6b', b: '#f5f0e6', c: '#e2412e', pat: 'stripes', open: 5 },
      { n: 'Токийская ночь', d: 'Красное платье-комбинация, строгий чёрный жакет и шпильки.', top: null, bot: null, dress: 'slipDress', outer: 'blazer', shoes: 'heels', acc: ['pendant', 'cuff'], a: '#e2412e', b: '#1c1c22', c: '#c8ccd4', pat: 'sparkle', open: 4 },
      { n: 'Икигай', d: 'Топ с запахом, алая юбка с разрезом и синее кимоно поверх.', top: 'wrap', bot: 'slitSkirt', outer: 'kimono', shoes: 'sandals', acc: ['chain', 'beltChain'], a: '#1c1c22', b: '#e2412e', c: '#2c3e6b', pat: 'waves', open: 4 }
    ]
  },
  {
    id: 'luna', name: 'Луна', latin: 'LUNA', age: 25, filter: 'soft',
    theme: 'Лунная бохо', aesthetic: 'Богемный минимализм', tagline: 'Девушка из звёздной пыли',
    bg: '#b9a3ff', bg2: '#7d6bd6', accent: '#28214c', ink: '#1d183c', pattern: 'stars',
    skin: '#d7a17b', skinLight: '#edbe9b', skinShade: '#b37d59', blush: '#dd7f8d',
    hair: '#d9d0e8', hair2: '#b6a6d9', hairHi: '#ffffff', eyes: '#6d7fb8', lips: '#bd6f82',
    body: { sW: 41, bW: 43, wW: 27, hW: 42, tW: 20.5, kW: 9, aW: 7 },
    hairStyle: 'wavy', face: { expr: 'dreamy', brow: 'soft', lips: 'pout' },
    details: { beautyMark: true },
    base: { top: 'bralette', bot: 'shorts', shoes: 'sandals', acc: ['halo'], a: '#fbf4e8', b: '#28214c', c: '#d9b36a' },
    looks: [
      { n: 'Лунная пыль', d: 'Лавандовый бралетт, кремовая плиссировка, серебряное кимоно и нимб.', top: 'bralette', bot: 'pleatedSkirt', outer: 'kimono', shoes: 'sandals', acc: ['halo', 'pendant'], a: '#b9a3ff', b: '#fbf4e8', c: '#d9b36a', pat: 'celestial', open: 4 },
      { n: 'Сон в облаках', d: 'Струящийся кремовый кафтан с глубоким вырезом и разрезами — почти невесомый.', top: null, bot: null, dress: 'kaftan', shoes: 'sandals', acc: ['halo', 'cuff'], a: '#fbf4e8', b: '#b9a3ff', c: '#d9b36a', pat: 'celestial', open: 5 },
      { n: 'Богемный рассвет', d: 'Шалфейный кроп-топ, песочные карго-шорты и кремовый кардиган с гладиаторами.', top: 'crop', bot: 'cargoShorts', outer: 'cardigan', shoes: 'gladiator', acc: ['flower', 'bodyChain'], a: '#9eae8f', b: '#e7cfae', c: '#fbf4e8', pat: 'dots', open: 4 },
      { n: 'Звёздная ночь', d: 'Тёмно-синее платье-комбинация, лавандовая накидка и боди-чейн.', top: null, bot: null, dress: 'slipDress', outer: 'meshRobe', shoes: 'heels', acc: ['halo', 'bodyChain'], a: '#28214c', b: '#b9a3ff', c: '#d8d8e8', pat: 'celestial', open: 4 },
      { n: 'Лавандовое поле', d: 'Лавандовый свитер с открытыми плечами, пыльно-розовая мини и ботильоны.', top: 'sweater', bot: 'miniSkirt', shoes: 'ankleBoots', acc: ['beret', 'chain'], a: '#b9a3ff', b: '#d58b9a', c: '#28214c', pat: 'none', open: 4 },
      { n: 'Морская соль', d: 'Лавандовый купальник, струящаяся накидка и солнцезащитные очки.', top: null, bot: null, dress: 'swimsuit', outer: 'meshRobe', shoes: 'platform', acc: ['shades', 'halo'], a: '#d8d8e8', b: '#fbf4e8', c: '#d9b36a', pat: 'stripes', open: 5 },
      { n: 'Ретро-Луна', d: 'Пыльно-розовый корсет, тёмные брюки с вырезами, серебряное болеро и наушники.', top: 'corset', bot: 'cutoutPants', outer: 'shrug', shoes: 'platform', acc: ['headphones', 'cuff'], a: '#d58b9a', b: '#28214c', c: '#d8d8e8', pat: 'sparkle', open: 5 },
      { n: 'Полнолуние', d: 'Кремовый топ на одно плечо, тёмная юбка с разрезом и лавандовый кейп.', top: 'oneShoulder', bot: 'slitSkirt', outer: 'cape', shoes: 'heels', acc: ['crown', 'pendant'], a: '#fbf4e8', b: '#28214c', c: '#b9a3ff', pat: 'celestial', open: 4 },
      { n: 'Травяной чай', d: 'Рубашка цвета шалфея, песочные микро-шорты и очки — уютный день в саду.', top: 'shirt', bot: 'microShorts', shoes: 'sneakers', acc: ['glasses', 'flower'], a: '#9eae8f', b: '#e7cfae', c: '#fbf4e8', pat: 'dots', open: 5 },
      { n: 'Принцесса грёз', d: 'Лавандовое платье в пол, серебряный кейп, корона и звёзды в каждом шве.', top: null, bot: null, dress: 'gown', outer: 'cape', shoes: 'heels', acc: ['crown', 'pendant'], a: '#b9a3ff', b: '#d8d8e8', c: '#d9b36a', pat: 'celestial', open: 4 }
    ]
  },
  {
    id: 'carmen', name: 'Кармен', latin: 'CARMEN', age: 27, filter: 'glam',
    theme: 'Карнавал', aesthetic: 'Латино-гламур', tagline: 'Огонь, который не гаснет',
    bg: '#1b1218', bg2: '#7d1d36', accent: '#f0b53d', ink: '#fff4e6', pattern: 'flame',
    skin: '#c98663', skinLight: '#e3a582', skinShade: '#a36648', blush: '#d85d5d',
    hair: '#2a1513', hair2: '#47221d', hairHi: '#c65a35', eyes: '#3f7a4a', lips: '#d3202a',
    body: { sW: 43, bW: 46, wW: 28, hW: 45, tW: 22, kW: 9.5, aW: 7.5 },
    hairStyle: 'waves', face: { expr: 'bold', brow: 'arched', lips: 'full' },
    details: {},
    base: { top: 'crop', bot: 'shorts', shoes: 'sandals', acc: ['hoops'], a: '#e02f2f', b: '#17131a', c: '#f0b53d' },
    looks: [
      { n: 'Кармен', d: 'Красный корсет, чёрная юбка с высоким разрезом и роза в волосах.', top: 'corset', bot: 'slitSkirt', shoes: 'heels', acc: ['flower', 'hoops'], a: '#e02f2f', b: '#17131a', c: '#f0b53d', pat: 'lace', open: 4 },
      { n: 'Огненная румба', d: 'Красное платье с запахом, золотые шпильки и кафф — чистое движение.', top: null, bot: null, dress: 'wrapDress', shoes: 'heels', acc: ['flower', 'cuff'], a: '#e02f2f', b: '#17131a', c: '#f0b53d', pat: 'stripes', open: 4 },
      { n: 'Ночь фламенко', d: 'Чёрное бандо, красная плиссированная мини и золотой кейп.', top: 'bandeau', bot: 'pleatedSkirt', outer: 'cape', shoes: 'platform', acc: ['flower', 'hoops', 'chain'], a: '#17131a', b: '#e02f2f', c: '#f0b53d', pat: 'dots', open: 5 },
      { n: 'Золотая арена', d: 'Белое платье-пиджак с глубоким вырезом, ботильоны и золотой боди-чейн.', top: null, bot: null, dress: 'blazerDress', shoes: 'ankleBoots', acc: ['hoops', 'bodyChain'], a: '#f8efe1', b: '#17131a', c: '#f0b53d', pat: 'none', open: 4 },
      { n: 'Пляж Коста', d: 'Оранжевый купальник, белая прозрачная накидка и золотые сандалии.', top: null, bot: null, dress: 'swimsuit', outer: 'meshRobe', shoes: 'sandals', acc: ['flower', 'shades'], a: '#f26b2e', b: '#f8efe1', c: '#f0b53d', pat: 'dots', open: 5 },
      { n: 'Роза и сталь', d: 'Чёрный сетчатый топ, бордовые брюки с вырезами и красный бомбер.', top: 'mesh', bot: 'cutoutPants', outer: 'bomber', shoes: 'boots', acc: ['shades', 'chain'], a: '#17131a', b: '#7d1d36', c: '#e02f2f', pat: 'lines', open: 4 },
      { n: 'Белая сиеста', d: 'Белый кроп-топ, красные карго-шорты и золотистый кардиган.', top: 'crop', bot: 'cargoShorts', outer: 'cardigan', shoes: 'sneakers', acc: ['hoops', 'beltChain'], a: '#f8efe1', b: '#e02f2f', c: '#f0b53d', pat: 'none', open: 4 },
      { n: 'Текила-сансет', d: 'Розовый халтер, чёрная юбка с разрезом и оранжевое кимоно.', top: 'halter', bot: 'slitSkirt', outer: 'kimono', shoes: 'mules', acc: ['flower', 'pendant'], a: '#ff6f91', b: '#17131a', c: '#f26b2e', pat: 'stripes', open: 5 },
      { n: 'Королева карнавала', d: 'Бордовое платье-бодикон, золотой кейп, корона и кафф.', top: null, bot: null, dress: 'bodycon', outer: 'cape', shoes: 'heels', acc: ['crown', 'cuff'], a: '#7d1d36', b: '#f0b53d', c: '#17131a', pat: 'sparkle', open: 4 },
      { n: 'Алая легенда', d: 'Алое платье в пол с разрезом, корона и роза — выход, который запомнят.', top: null, bot: null, dress: 'gown', shoes: 'heels', acc: ['crown', 'flower', 'pendant'], a: '#e02f2f', b: '#17131a', c: '#f0b53d', pat: 'sparkle', open: 4 }
    ]
  },
  {
    id: 'noa', name: 'Ноа', latin: 'NOA', age: 25, filter: 'alt',
    theme: 'Галерея', aesthetic: 'Авангард', tagline: 'Искусство без правил',
    bg: '#e8e3d8', bg2: '#bfc4cc', accent: '#2547ff', ink: '#111116', pattern: 'lines',
    skin: '#e5b694', skinLight: '#f5cfb0', skinShade: '#c28c69', blush: '#cf8d86',
    hair: '#b9b4d6', hair2: '#7f7a9c', hairHi: '#ffffff', eyes: '#6f7587', lips: '#6e4a54',
    body: { sW: 43, bW: 41, wW: 27, hW: 38.5, tW: 19.5, kW: 8.5, aW: 6.8 },
    hairStyle: 'pixie', face: { expr: 'cool', brow: 'straight', lips: 'neutral' },
    details: { cheekbone: true },
    base: { top: 'oneShoulder', bot: 'pants', shoes: 'ankleBoots', acc: ['glasses'], a: '#111116', b: '#f1ece2', c: '#2547ff' },
    looks: [
      { n: 'Галерея', d: 'Чёрный топ на одно плечо, широкие брюки цвета кости и очки в толстой оправе.', top: 'oneShoulder', bot: 'pants', shoes: 'ankleBoots', acc: ['glasses', 'cuff'], a: '#111116', b: '#f1ece2', c: '#2547ff', pat: 'none', open: 3 },
      { n: 'Белый куб', d: 'Костюм-платье цвета кости, чёрная платформа и солнечные очки.', top: null, bot: null, dress: 'blazerDress', shoes: 'platform', acc: ['shades', 'chain'], a: '#f1ece2', b: '#111116', c: '#2547ff', pat: 'none', open: 3 },
      { n: 'Синий период', d: 'Кобальтовый корсет, чёрные брюки с вырезами и серебряное болеро.', top: 'corset', bot: 'cutoutPants', outer: 'shrug', shoes: 'boots', acc: ['headphones', 'cuff'], a: '#2547ff', b: '#111116', c: '#c8ccd4', pat: 'lines', open: 5 },
      { n: 'Скульптура', d: 'Платье-бодикон цвета кости, чёрный кейп и серебряные шпильки.', top: null, bot: null, dress: 'bodycon', outer: 'cape', shoes: 'heels', acc: ['cuff', 'pendant'], a: '#f1ece2', b: '#111116', c: '#c8ccd4', pat: 'none', open: 4 },
      { n: 'Кислота', d: 'Сетчатый топ цвета кислоты, чёрные карго-брюки и серебристый пуховик.', top: 'mesh', bot: 'cargoPants', outer: 'puffer', shoes: 'sneakers', acc: ['visor', 'bodyChain'], a: '#e6ff45', b: '#111116', c: '#c8ccd4', pat: 'grid', open: 4 },
      { n: 'Монохром', d: 'Кроп-топ цвета кости, чёрная юбка с разрезом, бомбер и платформа.', top: 'crop', bot: 'slitSkirt', outer: 'bomber', shoes: 'platform', acc: ['chain', 'beltChain'], a: '#f1ece2', b: '#111116', c: '#111116', pat: 'none', open: 4 },
      { n: 'Кобальтовый сбой', d: 'Кобальтовый бралетт, светлые карго-шорты и чёрная парка.', top: 'bralette', bot: 'cargoShorts', outer: 'parka', shoes: 'boots', acc: ['shades', 'hoops'], a: '#2547ff', b: '#f1ece2', c: '#111116', pat: 'stripes', open: 5 },
      { n: 'Прозрачность', d: 'Серебристый сетчатый топ, чёрные микро-шорты и прозрачная накидка.', top: 'mesh', bot: 'microShorts', outer: 'meshRobe', shoes: 'mules', acc: ['glasses', 'bodyChain'], a: '#c8ccd4', b: '#111116', c: '#f1ece2', pat: 'grid', open: 5 },
      { n: 'Красная кнопка', d: 'Оранжевый халтер, чёрные брюки с вырезами и светлый кейп.', top: 'halter', bot: 'cutoutPants', outer: 'cape', shoes: 'ankleBoots', acc: ['shades', 'cuff'], a: '#ff5a36', b: '#111116', c: '#f1ece2', pat: 'none', open: 5 },
      { n: 'Андеграунд', d: 'Чёрный кэтсьют, светлый жакет и синие ботфорты — манифест ночной сцены.', top: null, bot: null, dress: 'catsuit', outer: 'blazer', shoes: 'boots', acc: ['glasses', 'chain'], a: '#111116', b: '#f1ece2', c: '#2547ff', pat: 'lines', open: 4 }
    ]
  },
  {
    id: 'zara', name: 'Зара', latin: 'ZARA', age: 28, filter: 'glam',
    theme: 'Подиум', aesthetic: 'Лакшери-гламур', tagline: 'Власть в каждом шаге',
    bg: '#0c2c25', bg2: '#155a45', accent: '#f0b53d', ink: '#fdf5e6', pattern: 'diamond',
    skin: '#5c3729', skinLight: '#7a4b38', skinShade: '#3f241b', blush: '#8f3b43',
    hair: '#1a1117', hair2: '#2f1a25', hairHi: '#8f4e62', eyes: '#3a2219', lips: '#7a2748',
    body: { sW: 44, bW: 49, wW: 30, hW: 48, tW: 24.5, kW: 11, aW: 8.4 },
    hairStyle: 'braids', face: { expr: 'regal', brow: 'arched', lips: 'full' },
    details: {},
    base: { top: 'crop', bot: 'shorts', shoes: 'heels', acc: ['hoops'], a: '#f0b53d', b: '#0f7a5a', c: '#17131a' },
    looks: [
      { n: 'Изумрудный трон', d: 'Изумрудное платье в пол с разрезом, золотой кейп, корона и кулон.', top: null, bot: null, dress: 'gown', outer: 'cape', shoes: 'heels', acc: ['crown', 'pendant'], a: '#0f7a5a', b: '#f0b53d', c: '#17131a', pat: 'sparkle', open: 4 },
      { n: 'Золотая валюта', d: 'Золотой корсет, чёрная юбка с разрезом, кольца, кафф и цепной пояс.', top: 'corset', bot: 'slitSkirt', shoes: 'heels', acc: ['hoops', 'cuff', 'beltChain'], a: '#f0b53d', b: '#17131a', c: '#f0b53d', pat: 'sparkle', open: 4 },
      { n: 'Подиум', d: 'Изумрудное платье-пиджак, ботильоны и солнечные очки — выход без лишних слов.', top: null, bot: null, dress: 'blazerDress', shoes: 'ankleBoots', acc: ['shades', 'chain'], a: '#0f7a5a', b: '#17131a', c: '#f0b53d', pat: 'none', open: 3 },
      { n: 'Бархатная ночь', d: 'Сливовый бралетт, чёрные брюки с вырезами и золотое кимоно.', top: 'bralette', bot: 'cutoutPants', outer: 'kimono', shoes: 'heels', acc: ['crown', 'pendant'], a: '#6e1f5a', b: '#17131a', c: '#f0b53d', pat: 'sparkle', open: 5 },
      { n: 'Ривьера', d: 'Изумрудный купальник, золотая накидка и платформа для яхты.', top: null, bot: null, dress: 'swimsuit', outer: 'meshRobe', shoes: 'platform', acc: ['shades', 'hoops'], a: '#0f7a5a', b: '#f0b53d', c: '#f0b53d', pat: 'stripes', open: 5 },
      { n: 'Папарацци', d: 'Кремовый халтер, изумрудные карго-брюки и чёрный пуховик.', top: 'halter', bot: 'cargoPants', outer: 'puffer', shoes: 'sneakers', acc: ['shades', 'headphones'], a: '#fdf5e6', b: '#0f7a5a', c: '#17131a', pat: 'none', open: 4 },
      { n: 'Рубиновый рассвет', d: 'Рубиновое платье-комбинация, кремовый кардиган и мюли.', top: null, bot: null, dress: 'slipDress', outer: 'cardigan', shoes: 'mules', acc: ['cuff', 'pendant'], a: '#b3173d', b: '#fdf5e6', c: '#f0b53d', pat: 'sparkle', open: 4 },
      { n: 'Власть', d: 'Чёрная рубашка, золотые брюки с вырезами, кремовый жакет и корона.', top: 'shirt', bot: 'cutoutPants', outer: 'blazer', shoes: 'boots', acc: ['glasses', 'crown'], a: '#17131a', b: '#f0b53d', c: '#fdf5e6', pat: 'none', open: 4 },
      { n: 'Тропикана', d: 'Золотое бандо, изумрудная юбка с разрезом и сливовый кейп.', top: 'bandeau', bot: 'slitSkirt', outer: 'cape', shoes: 'platform', acc: ['hoops', 'beltChain'], a: '#f0b53d', b: '#0f7a5a', c: '#6e1f5a', pat: 'dots', open: 5 },
      { n: 'Корона', d: 'Чёрное платье-бодикон, изумрудный кейп, корона и боди-чейн.', top: null, bot: null, dress: 'bodycon', outer: 'cape', shoes: 'heels', acc: ['crown', 'bodyChain'], a: '#17131a', b: '#0f7a5a', c: '#f0b53d', pat: 'sparkle', open: 4 }
    ]
  },
  {
    id: 'eva', name: 'Ева', latin: 'EVA', age: 24, filter: 'glam',
    theme: 'Пин-ап', aesthetic: 'Ретро-гламур', tagline: 'Вишенка на вершине торта',
    bg: '#fff0d6', bg2: '#f7c7ae', accent: '#d7263d', ink: '#2a1518', pattern: 'dots',
    skin: '#f0c5a9', skinLight: '#fbdcc8', skinShade: '#d29a7b', blush: '#e7818b',
    hair: '#8f321f', hair2: '#b94c2a', hairHi: '#f08b4a', eyes: '#3f76a8', lips: '#d3202f',
    body: { sW: 40, bW: 44, wW: 26, hW: 43, tW: 21.5, kW: 9.5, aW: 7.3 },
    hairStyle: 'victory', face: { expr: 'wink', brow: 'arched', lips: 'grinRed' },
    details: { freckles: true },
    base: { top: 'crop', bot: 'shorts', shoes: 'flats', acc: ['bandana'], a: '#fff0d6', b: '#d7263d', c: '#1f8a8a' },
    looks: [
      { n: 'Вишнёвый пирог', d: 'Красное платье с запахом, чёрные шпильки, кольца и кафф в горошек.', top: null, bot: null, dress: 'wrapDress', shoes: 'heels', acc: ['hoops', 'cuff'], a: '#d7263d', b: '#1c1418', c: '#fff0d6', pat: 'dots', open: 4 },
      { n: 'Молочный коктейль', d: 'Кремовый свитер с открытыми плечами, красная плиссировка и бандана.', top: 'sweater', bot: 'pleatedSkirt', shoes: 'flats', acc: ['bandana', 'pendant'], a: '#fff0d6', b: '#d7263d', c: '#1c1418', pat: 'dots', open: 4 },
      { n: 'Пин-ап', d: 'Бирюзовый корсет, красные микро-шорты, цветок в волосах и цепной пояс.', top: 'corset', bot: 'microShorts', shoes: 'heels', acc: ['flower', 'beltChain'], a: '#1f8a8a', b: '#d7263d', c: '#fff0d6', pat: 'dots', open: 5 },
      { n: 'Купальня', d: 'Красный купальник, кремовая накидка, платформа и цветок.', top: null, bot: null, dress: 'swimsuit', outer: 'meshRobe', shoes: 'platform', acc: ['shades', 'flower'], a: '#d7263d', b: '#fff0d6', c: '#1f8a8a', pat: 'dots', open: 5 },
      { n: 'Ретро-стюардесса', d: 'Мятная рубашка с узлом, красная мини, кремовый кардиган и шейный платок.', top: 'shirt', bot: 'miniSkirt', outer: 'cardigan', shoes: 'mules', acc: ['bandana', 'hoops'], a: '#a8d8c1', b: '#d7263d', c: '#fff0d6', pat: 'none', open: 3 },
      { n: 'Джаз-бомба', d: 'Чёрное платье-комбинация, красное болеро, жемчуг и шпильки.', top: null, bot: null, dress: 'slipDress', outer: 'shrug', shoes: 'heels', acc: ['pearls', 'cuff'], a: '#1c1418', b: '#d7263d', c: '#fff0d6', pat: 'sparkle', open: 4 },
      { n: 'Клубничный милкшейк', d: 'Розовый бралетт, кремовые шорты, красный бомбер и наушники.', top: 'bralette', bot: 'shorts', outer: 'bomber', shoes: 'sneakers', acc: ['headphones', 'hoops'], a: '#f58ea0', b: '#fff0d6', c: '#d7263d', pat: 'dots', open: 5 },
      { n: 'Пин-ап на пляже', d: 'Вишнёвый халтер, кремовая юбка с разрезом и бирюзовый кардиган.', top: 'halter', bot: 'slitSkirt', outer: 'cardigan', shoes: 'sandals', acc: ['flower', 'shades'], a: '#a3132a', b: '#fff0d6', c: '#1f8a8a', pat: 'dots', open: 4 },
      { n: 'Театр', d: 'Бирюзовое платье-бодикон, красный кейп, жемчуг и кафф.', top: null, bot: null, dress: 'bodycon', outer: 'cape', shoes: 'heels', acc: ['pearls', 'cuff'], a: '#1f8a8a', b: '#d7263d', c: '#fff0d6', pat: 'sparkle', open: 4 },
      { n: 'Гранд-дама', d: 'Красное платье в пол, корона, жемчуг и золотые шпильки.', top: null, bot: null, dress: 'gown', shoes: 'heels', acc: ['crown', 'pearls'], a: '#d7263d', b: '#1c1418', c: '#e7a92f', pat: 'dots', open: 4 }
    ]
  },
  {
    id: 'sky', name: 'Скай', latin: 'SKY', age: 22, filter: 'bold',
    theme: 'Спорт-шик', aesthetic: 'Атлетик-стрит', tagline: 'Скорость — её второе имя',
    bg: '#2356e8', bg2: '#142044', accent: '#b7f03c', ink: '#f7f7f2', pattern: 'chevron',
    skin: '#b47350', skinLight: '#cf8f69', skinShade: '#915a3d', blush: '#c75d52',
    hair: '#2b1a16', hair2: '#472a20', hairHi: '#b96b42', eyes: '#5a3a22', lips: '#b84c53',
    body: { sW: 45, bW: 43, wW: 28, hW: 41, tW: 21, kW: 9.5, aW: 7.6 },
    hairStyle: 'ponytail', face: { expr: 'grin', brow: 'bold', lips: 'grin' },
    details: { freckles: true },
    base: { top: 'sportsBra', bot: 'shorts', shoes: 'sneakers', acc: ['visor'], a: '#b7f03c', b: '#142044', c: '#f7f7f2' },
    looks: [
      { n: 'Утренняя пробежка', d: 'Лаймовый спорт-бра, тёмные леггинсы, белый пуховик и козырёк.', top: 'sportsBra', bot: 'leggings', outer: 'puffer', shoes: 'sneakers', acc: ['headphones', 'visor'], a: '#b7f03c', b: '#142044', c: '#f7f7f2', pat: 'stripes', open: 4 },
      { n: 'Стадион', d: 'Белый кроп-топ, кобальтовые карго-шорты, лаймовый бомбер и цепь.', top: 'crop', bot: 'cargoShorts', outer: 'bomber', shoes: 'sneakers', acc: ['visor', 'chain'], a: '#f7f7f2', b: '#2356e8', c: '#b7f03c', pat: 'stripes', open: 4 },
      { n: 'Стрит-бол', d: 'Кобальтовый топ на одно плечо, белые микро-шорты, оранжевый бомбер и очки.', top: 'oneShoulder', bot: 'microShorts', outer: 'bomber', shoes: 'platform', acc: ['shades', 'hoops'], a: '#2356e8', b: '#f7f7f2', c: '#ff6a2a', pat: 'stripes', open: 5 },
      { n: 'Скорость', d: 'Кобальтовый кэтсьют с лампасами, белые кроссовки и наушники.', top: null, bot: null, dress: 'catsuit', shoes: 'sneakers', acc: ['shades', 'headphones'], a: '#2356e8', b: '#f7f7f2', c: '#b7f03c', pat: 'stripes', open: 4 },
      { n: 'Бассейн', d: 'Лаймовый купальник, белая накидка, платформа и боди-чейн.', top: null, bot: null, dress: 'swimsuit', outer: 'meshRobe', shoes: 'platform', acc: ['shades', 'bodyChain'], a: '#b7f03c', b: '#f7f7f2', c: '#2356e8', pat: 'stripes', open: 5 },
      { n: 'Фитнес-клуб', d: 'Розовый бралетт, тёмные карго-брюки, белый пуховик и козырёк.', top: 'bralette', bot: 'cargoPants', outer: 'puffer', shoes: 'sneakers', acc: ['visor', 'cuff'], a: '#ff4f8b', b: '#142044', c: '#f7f7f2', pat: 'none', open: 5 },
      { n: 'Пляжный волейбол', d: 'Оранжевый халтер, кобальтовые микро-шорты и лаймовая накидка.', top: 'halter', bot: 'microShorts', outer: 'meshRobe', shoes: 'sandals', acc: ['shades', 'bodyChain'], a: '#ff6a2a', b: '#2356e8', c: '#b7f03c', pat: 'dots', open: 5 },
      { n: 'Ночной забег', d: 'Голубой сетчатый топ, тёмные брюки с вырезами и розовый бомбер.', top: 'mesh', bot: 'cutoutPants', outer: 'bomber', shoes: 'platform', acc: ['headphones', 'beltChain'], a: '#5cc9f5', b: '#142044', c: '#ff4f8b', pat: 'stripes', open: 5 },
      { n: 'Чемпионка', d: 'Кобальтовое платье-комбинация, белый жакет, ботильоны и кафф.', top: null, bot: null, dress: 'slipDress', outer: 'blazer', shoes: 'ankleBoots', acc: ['chain', 'cuff'], a: '#2356e8', b: '#f7f7f2', c: '#b7f03c', pat: 'stripes', open: 4 },
      { n: 'Олимпийская арена', d: 'Белый халтер, кобальтовая юбка с разрезом, лаймовый кейп и гладиаторы.', top: 'halter', bot: 'slitSkirt', outer: 'cape', shoes: 'gladiator', acc: ['shades', 'cuff'], a: '#f7f7f2', b: '#2356e8', c: '#b7f03c', pat: 'stripes', open: 4 }
    ]
  },
  {
    id: 'rose', name: 'Роуз', latin: 'ROSE', age: 23, filter: 'alt',
    theme: 'Готика', aesthetic: 'Романтичная тьма', tagline: 'Нежность с привкусом ночи',
    bg: '#1a1222', bg2: '#4a235c', accent: '#a81936', ink: '#efe4ec', pattern: 'web',
    skin: '#ead4cf', skinLight: '#fae9e4', skinShade: '#c9aaa6', blush: '#b97a90',
    hair: '#18131c', hair2: '#2c1d36', hairHi: '#8a5bd6', eyes: '#6b4a7a', lips: '#6e1437',
    body: { sW: 39, bW: 40, wW: 24, hW: 40, tW: 19.5, kW: 8.4, aW: 6.6 },
    hairStyle: 'goth', face: { expr: 'melancholy', brow: 'worried', lips: 'pout' },
    details: { noseRing: true },
    base: { top: 'crop', bot: 'shorts', shoes: 'boots', acc: ['chain'], a: '#15121a', b: '#5b2a6e', c: '#b9bcc9' },
    looks: [
      { n: 'Полночь', d: 'Чёрный корсет, сливовая юбка с разрезом, ботфорты и цепи.', top: 'corset', bot: 'slitSkirt', shoes: 'boots', acc: ['chain', 'cuff'], a: '#15121a', b: '#5b2a6e', c: '#b9bcc9', pat: 'lace', open: 4 },
      { n: 'Паутина', d: 'Серебристый сетчатый топ, чёрные брюки с вырезами, сливовый кейп и очки.', top: 'mesh', bot: 'cutoutPants', outer: 'cape', shoes: 'platform', acc: ['glasses', 'bodyChain'], a: '#b9bcc9', b: '#15121a', c: '#5b2a6e', pat: 'fishnet', open: 5 },
      { n: 'Багровый закат', d: 'Багровое платье-комбинация, чёрный кардиган, ботильоны и кулон.', top: null, bot: null, dress: 'slipDress', outer: 'cardigan', shoes: 'ankleBoots', acc: ['pendant', 'cuff'], a: '#a81936', b: '#15121a', c: '#b9bcc9', pat: 'lace', open: 4 },
      { n: 'Лунная дева', d: 'Сливовое платье в пол, серебристая накидка, нимб и кулон.', top: null, bot: null, dress: 'gown', outer: 'meshRobe', shoes: 'heels', acc: ['halo', 'pendant'], a: '#5b2a6e', b: '#b9bcc9', c: '#a81936', pat: 'celestial', open: 4 },
      { n: 'Роза и шипы', d: 'Винный бралетт, чёрная плиссировка, серебряное болеро и цветок.', top: 'bralette', bot: 'pleatedSkirt', outer: 'shrug', shoes: 'boots', acc: ['flower', 'cuff'], a: '#5c1730', b: '#15121a', c: '#b9bcc9', pat: 'fishnet', open: 5 },
      { n: 'Ведьмин сад', d: 'Лесной халтер, чёрная мини, фиолетовое кимоно и гладиаторы.', top: 'halter', bot: 'miniSkirt', outer: 'kimono', shoes: 'gladiator', acc: ['pendant', 'chain'], a: '#243b34', b: '#15121a', c: '#8a5bd6', pat: 'lace', open: 4 },
      { n: 'Бал в замке', d: 'Чёрное платье-бодикон, багровый жакет, ботильоны и кулон.', top: null, bot: null, dress: 'bodycon', outer: 'blazer', shoes: 'ankleBoots', acc: ['pendant', 'cuff'], a: '#15121a', b: '#a81936', c: '#b9bcc9', pat: 'sparkle', open: 4 },
      { n: 'Призрачный пляж', d: 'Чёрный купальник, фиолетовая накидка, платформа и очки.', top: null, bot: null, dress: 'swimsuit', outer: 'meshRobe', shoes: 'platform', acc: ['shades', 'bodyChain'], a: '#15121a', b: '#5b2a6e', c: '#b9bcc9', pat: 'fishnet', open: 5 },
      { n: 'Пепел и плющ', d: 'Кроп-топ цвета кости, лесные карго-брюки, чёрная парка и очки.', top: 'crop', bot: 'cargoPants', outer: 'parka', shoes: 'platform', acc: ['glasses', 'chain'], a: '#e8ddd8', b: '#243b34', c: '#15121a', pat: 'none', open: 4 },
      { n: 'Королева теней', d: 'Чёрный кэтсьют, сливовый кейп, серебряные ботфорты, корона и кулон.', top: null, bot: null, dress: 'catsuit', outer: 'cape', shoes: 'boots', acc: ['crown', 'pendant'], a: '#15121a', b: '#5b2a6e', c: '#b9bcc9', pat: 'lace', open: 4 }
    ]
  }
];

// Короткие названия деталей для брифа и подсказок.
export function lookParts(look) {
  const parts = [];
  if (look.dress) parts.push({ key: 'dress', label: LABELS.dress[look.dress] });
  if (look.top) parts.push({ key: 'top', label: LABELS.top[look.top] });
  if (look.bot) parts.push({ key: 'bot', label: LABELS.bot[look.bot] });
  if (look.outer) parts.push({ key: 'outer', label: LABELS.outer[look.outer] });
  parts.push({ key: 'shoes', label: LABELS.shoes[look.shoes] });
  (look.acc || []).forEach(a => parts.push({ key: 'acc', label: LABELS.acc[a] }));
  return parts;
}

export function diffHint(chosen, target) {
  const hints = [];
  if (target.dress) {
    if (chosen.dress !== target.dress) hints.push(`в брифе — ${LABELS.dress[target.dress]}, а здесь — ${chosen.dress ? LABELS.dress[chosen.dress] : 'раздельный комплект'}`);
  } else {
    if (chosen.top !== target.top) hints.push(`в брифе — ${LABELS.top[target.top]}, а здесь — ${chosen.top ? LABELS.top[chosen.top] : 'другое решение'}`);
    if (chosen.bot !== target.bot) hints.push(`в брифе — ${LABELS.bot[target.bot]}, а здесь — ${chosen.bot ? LABELS.bot[chosen.bot] : 'другое решение'}`);
  }
  if (chosen.outer !== target.outer) {
    hints.push(target.outer ? `нужен слой «${LABELS.outer[target.outer]}»` : 'лишний верхний слой');
  }
  if (!hints.length && chosen.shoes !== target.shoes) hints.push(`обувь должна быть «${LABELS.shoes[target.shoes]}»`);
  if (!hints.length) {
    const missing = (target.acc || []).find(a => !(chosen.acc || []).includes(a));
    const extra = (chosen.acc || []).find(a => !(target.acc || []).includes(a));
    if (missing) hints.push(`не хватает детали: ${LABELS.acc[missing]}`);
    else if (extra) hints.push(`лишняя деталь: ${LABELS.acc[extra]}`);
  }
  if (!hints.length) hints.push('присмотрись к цветам и настроению образа');
  return hints.slice(0, 2).join('; ');
}
