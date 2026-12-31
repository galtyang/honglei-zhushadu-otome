/**
 * 《红泪 · 朱砂渡（红颜侠女篇）》角色配置、羁绊秘闻、五行连击环与工笔全景地图锚点
 */

export const ELEMENTS = {
  wood:  { key: 'wood',  name: '木', css: 'el-wood',  color: '#54a876', next: 'fire',  comboPhrase: '水生木 · 碧落生华' },
  fire:  { key: 'fire',  name: '火', css: 'el-fire',  color: '#e05644', next: 'earth', comboPhrase: '木生火 · 烈焰燎原' },
  earth: { key: 'earth', name: '土', css: 'el-earth', color: '#d19b4a', next: 'metal', comboPhrase: '火生土 · 撼岳崩山' },
  metal: { key: 'metal', name: '金', css: 'el-metal', color: '#e3cb73', next: 'water', comboPhrase: '土生金 · 寒芒破甲' },
  water: { key: 'water', name: '水', css: 'el-water', color: '#5596c9', next: 'wood',  comboPhrase: '金生水 · 星河倒倾' },
  none:  { key: 'none',  name: '无', css: 'el-none',  color: '#b6c2cf', next: null,    comboPhrase: '孤鸿独绝' }
};

/** 五行相生连击伤害倍率表（1~5连击） */
export const COMBO_MULTIPLIERS = {
  1: 1.0,
  2: 1.32,
  3: 1.68,
  4: 2.15,
  5: 2.80
};

/** 羁绊等阶划分（等阶与红心颗数严格一致） */
export function getBondRank(aff) {
  if (aff >= 60) return { label: '宿命相守', hearts: 5 };
  if (aff >= 45) return { label: '生死契阔', hearts: 4 };
  if (aff >= 30) return { label: '情深倾心', hearts: 3 };
  if (aff >= 18) return { label: '渐生情愫', hearts: 2 };
  return { label: '初识相逢', hearts: 1 };
}

/** 技能定义 */
export const SKILLS = {
  taichi_fist: {
    id: 'taichi_fist', name: '太极流云掌', type: 'phys', mpCost: 0, power: 1.08,
    desc: '终南古派刚柔并济之掌法，灵动沉稳。'
  },
  shatter_mountain: {
    id: 'shatter_mountain', name: '碎玉惊鸿拳', type: 'phys', mpCost: 12, power: 1.56,
    desc: '运足厚土真气猛击一敌，势如破竹。'
  },
  crimson_kick: {
    id: 'crimson_kick', name: '镇远烈风腿', type: 'phys', mpCost: 0, power: 1.06,
    desc: '霍家镖局独门快腿，身法凌厉如烈火掠影。'
  },
  phoenix_strike: {
    id: 'phoenix_strike', name: '赤阳裂空枪', type: 'phys', mpCost: 14, power: 1.64,
    desc: '霍赤阳挥动赤金红缨枪引动青龙红玉赤焰，雷霆枪芒重创敌首。'
  },
  willow_palm: {
    id: 'willow_palm', name: '醉月折扇诀', type: 'phys', mpCost: 0, power: 0.96,
    desc: '从容优雅的扇法点穴，举重若轻。'
  },
  drunken_vines: {
    id: 'drunken_vines', name: '醉月青藤舞', type: 'magic', mpCost: 14, power: 1.62,
    desc: '顾青舟折扇轻展，引动朱雀红玉木灵化作万千青藤桂影绞杀强敌。'
  },
  lone_sword: {
    id: 'lone_sword', name: '孤鸿断雪剑', type: 'phys', mpCost: 0, power: 1.24,
    desc: '楚霜刃塞外独门快剑，不入五行却锋芒无匹，自带高会心。', critBonus: 0.25
  },
  frost_moon_slash: {
    id: 'frost_moon_slash', name: '霜月斩苍穹', type: 'phys', mpCost: 16, power: 1.90,
    desc: '寒光一闪斩尽邪煞，极易触发致命会心。', critBonus: 0.35
  },
  wood_thorn: {
    id: 'wood_thorn', name: '青藤醉梦诀', type: 'magic', mpCost: 0, power: 1.04,
    desc: '顾青舟借朱雀红玉木气化青藤御敌，不耗真气的道法普攻。'
  },
  metal_needle: {
    id: 'metal_needle', name: '白虎金针术', type: 'magic', mpCost: 0, power: 0.98,
    desc: '温素衡以金属性灵气化银针退敌，优雅而暗藏锋芒。'
  },
  herb_heal: {
    id: 'herb_heal', name: '济世回春手', type: 'heal', mpCost: 10, power: 1.48, targetAll: false,
    desc: '凝聚济世药庐草木精气，为一名受伤同伴大幅恢复气血。'
  },
  star_water: {
    id: 'star_water', name: '玄澜星落术', type: 'magic', mpCost: 0, power: 1.14,
    desc: '谢玄澜引动玄武星盘水灵，降下清冽星芒攻敌。'
  },
  star_array: {
    id: 'star_array', name: '紫微天罡阵', type: 'magic', mpCost: 18, power: 1.30, targetAll: true,
    desc: '展开二十八宿天算星阵，对敌方全体造成玄水法术重创。'
  },
  scroll_blaze: {
    id: 'scroll_blaze', name: '离火焚天诀', type: 'magic', mpCost: 14, power: 1.65,
    desc: '秘籍所载火系奇术，凝聚离火重创单个敌人。'
  },
  scroll_frost: {
    id: 'scroll_frost', name: '寒江映雪咒', type: 'magic', mpCost: 16, power: 1.18, targetAll: true,
    desc: '秘籍所载水系群攻术，凛冽寒潮席卷敌阵全体。'
  },
  scroll_heal_all: {
    id: 'scroll_heal_all', name: '太和全愈经', type: 'heal', mpCost: 20, power: 1.15, targetAll: true,
    desc: '医道绝学，瞬间抚平我方全体同伴的伤势。'
  },
  scroll_thunder: {
    id: 'scroll_thunder', name: '九霄神雷引', type: 'magic', mpCost: 22, power: 2.05,
    desc: '秘籍镇店雷法，引动九天紫雷轰击强敌。'
  }
};

/** 女主 + 5位不同姓氏与阵营的可攻略男主（含解锁式个人秘闻） */
export const CHARACTER_TEMPLATES = {
  jinli: {
    id: 'jinli',
    name: '苏妙瑞',
    age: '18岁 · 女侠主角',
    title: '终南太极崩拳女传人',
    isTarget: false,
    element: 'earth',
    stone: '赤泪宿缘',
    sprite: 'assets/images/char_jinli.png?v=5',
    pixelSprite: 'assets/images/pixel/sprite_jinli.png?v=5',
    defaultRow: 'front',
    joinChapter: 0,
    level: 1,
    expBase: 80,
    stats: { maxHp: 135, maxMp: 44, atk: 27, mag: 16, def: 15, spd: 16 },
    growth: { maxHp: 22, maxMp: 6, atk: 5, mag: 2, def: 3, spd: 2 },
    basicPhys: 'taichi_fist',
    basicMagic: 'wood_thorn',
    skills: ['shatter_mountain'],
    bio: '奉师命下山历练的终南古派女侠，灵动倔强、武学天资卓绝，唯独抵挡不住江南糕点与好酒的诱惑。腰间古玉暗藏八百年赤泪因果。'
  },
  chiyang: {
    id: 'chiyang',
    name: '霍赤阳',
    age: '19岁 · 镖局少主',
    title: '镇远镖局少东家 · 青龙红玉',
    isTarget: true,
    element: 'fire',
    stone: '青龙红玉',
    sprite: 'assets/images/char_chiyang.png?v=5',
    pixelSprite: 'assets/images/pixel/sprite_chiyang.png?v=5',
    defaultRow: 'front',
    joinChapter: 0,
    level: 1,
    expBase: 75,
    stats: { maxHp: 122, maxMp: 46, atk: 26, mag: 17, def: 13, spd: 20 },
    growth: { maxHp: 19, maxMp: 6, atk: 5, mag: 3, def: 2, spd: 3 },
    basicPhys: 'crimson_kick',
    basicMagic: 'wood_thorn',
    skills: ['phoenix_strike'],
    favoriteGift: 'gift_tassel',
    bio: '江南第一大镖局“镇远镖局”的傲娇少东家。阳光小麦肌、鼻梁贴着练武护布，手扛赤金红缨枪、笑起来露出小虎牙，嘴上天天与你斗嘴较劲，背地里却偷偷替你包下整街糖炒栗子。',
    secrets: [
      { req: 12, text: '【传闻一】镇远镖局老镖头常叹少主脾气像炮仗，却唯独见到苏妙瑞时连发火都不舍得大声。' },
      { req: 26, text: '【传闻二】为了学会剥出完整不碎的热栗子，霍赤阳曾在灶房被烫出过三个水泡，还死撑着说是练铁砂掌弄的。' },
      { req: 42, text: '【秘闻三】他在镇远镖局库房最深处留了一只朱漆嫁妆匣，里头塞满每回走镖给你淘来的各地稀奇小玩意儿。' }
    ]
  },
  qingzhou: {
    id: 'qingzhou',
    name: '顾青舟',
    age: '34岁 · 醉月东家',
    title: '醉月酒坊东家 · 朱雀红玉',
    isTarget: true,
    element: 'wood',
    stone: '朱雀红玉',
    sprite: 'assets/images/char_qingzhou.png?v=5',
    pixelSprite: 'assets/images/pixel/sprite_qingzhou.png?v=5',
    defaultRow: 'back',
    joinChapter: 0,
    level: 1,
    expBase: 85,
    stats: { maxHp: 116, maxMp: 64, atk: 20, mag: 25, def: 14, spd: 23 },
    growth: { maxHp: 16, maxMp: 10, atk: 3, mag: 5, def: 2, spd: 3 },
    basicPhys: 'willow_palm',
    basicMagic: 'wood_thorn',
    skills: ['drunken_vines'],
    favoriteGift: 'gift_wine',
    bio: '昔年叱咤商海、如今退隐江南的“醉月酒坊”东家，亦是朱砂渡最沉稳迷人的年上熟龄知己。墨棕微卷低束发配修剪得体的浅胡茬，墨绿宽袍微敞、摇扇微醺，是遇事最可靠的避风港。',
    secrets: [
      { req: 12, text: '【传闻一】十年前江南水患时，顾青舟曾散尽半数家财修堤放粮，而后淡泊名利隐居醉月坊酿酒度日。' },
      { req: 26, text: '【传闻二】醉月坊二楼临窗那张雅座永不外借——只因他喜欢看你每次从拱桥那头蹦蹦跳跳跑过来的模样。' },
      { req: 42, text: '【秘闻三】他酒窖最内侧封着一坛“十八年桂花女儿红”，泥封上亲笔题着你的小名，只待你点头那日启封。' }
    ]
  },
  suheng: {
    id: 'suheng',
    name: '温素衡',
    age: '21岁 · 腹黑医痴',
    title: '济世药庐少主 · 白虎红玉',
    isTarget: true,
    element: 'metal',
    stone: '白虎红玉',
    sprite: 'assets/images/char_suheng.png?v=5',
    pixelSprite: 'assets/images/pixel/sprite_suheng.png?v=5',
    defaultRow: 'back',
    joinChapter: 0,
    level: 1,
    expBase: 70,
    stats: { maxHp: 104, maxMp: 74, atk: 14, mag: 27, def: 12, spd: 14 },
    growth: { maxHp: 14, maxMp: 11, atk: 2, mag: 5, def: 2, spd: 2 },
    basicPhys: 'willow_palm',
    basicMagic: 'metal_needle',
    skills: ['herb_heal'],
    favoriteGift: 'gift_teaset',
    bio: '杏林名门“济世药庐”年轻医圣传人。茶棕长发编成温雅侧辫，金丝珍珠链琉璃镜后藏着一双弯弯笑眼；对外人清冷疏离，对你却偏执细腻、事事亲力亲为。',
    secrets: [
      { req: 12, text: '【传闻一】镇上想给温少主说媒的富户踏破门槛，全被他礼貌笑着奉上一盏极苦的龙胆茶委婉劝退。' },
      { req: 26, text: '【传闻二】药庐暗格里珍藏着你第一次补衣时落下的碎布线头，被他用沉香木盒仔细收好。' },
      { req: 42, text: '【秘闻三】他私下记了一本厚厚的《妙瑞起居脉案》，连你爱吃几分甜、换季哪日容易手脚冰凉都分毫不差。' }
    ]
  },
  xuanlan: {
    id: 'xuanlan',
    name: '谢玄澜',
    age: '23岁 · 天才卦师',
    title: '灵枢占星阁主 · 玄武红玉',
    isTarget: true,
    element: 'water',
    stone: '玄武红玉',
    sprite: 'assets/images/char_xuanlan.png?v=5',
    pixelSprite: 'assets/images/pixel/sprite_xuanlan.png?v=5',
    defaultRow: 'back',
    joinChapter: 2,
    level: 3,
    expBase: 90,
    stats: { maxHp: 130, maxMp: 96, atk: 16, mag: 36, def: 16, spd: 12 },
    growth: { maxHp: 16, maxMp: 13, atk: 2, mag: 6, def: 3, spd: 2 },
    basicPhys: 'willow_palm',
    basicMagic: 'star_water',
    skills: ['star_array'],
    favoriteGift: 'gift_compass',
    bio: '辞官隐居的前钦天监最年轻天算奇才。霜雪银白长发配冰蓝星额坠，左眼下方一点泪痣清绝出尘；毒舌傲娇又洁癖，背地里却一次次为你逆天改卦、暗中挡灾。',
    secrets: [
      { req: 12, text: '【传闻一】谢玄澜十七岁便名震京师钦天监，只因厌倦朝堂尔虞我诈，一纸辞呈拂袖南下隐居高阁。' },
      { req: 26, text: '【传闻二】他嘴上天天念叨讨厌甜食落渣，却每隔三日便亲自吩咐小厮去长街买你最爱的那家现蒸桂花糕。' },
      { req: 42, text: '【秘闻三】占星阁书案夹层里藏着七枚一模一样的红签——那是他悄悄为你重算了七遍、终于求得的上上姻缘卦。' }
    ]
  },
  shuangren: {
    id: 'shuangren',
    name: '楚霜刃',
    age: '24岁 · 孤鸿剑客',
    title: '漠北独行游侠 · 孤鸿寒剑',
    isTarget: true,
    element: 'none',
    stone: '孤鸿寒剑',
    sprite: 'assets/images/char_shuangren.png?v=5',
    pixelSprite: 'assets/images/pixel/sprite_shuangren.png?v=5',
    defaultRow: 'front',
    joinChapter: 1,
    level: 2,
    expBase: 85,
    stats: { maxHp: 144, maxMp: 38, atk: 36, mag: 10, def: 18, spd: 26 },
    growth: { maxHp: 21, maxMp: 4, atk: 7, mag: 1, def: 3, spd: 4 },
    basicPhys: 'lone_sword',
    basicMagic: 'wood_thorn',
    skills: ['frost_moon_slash'],
    favoriteGift: 'gift_whetstone',
    bio: '来自塞外孤鸿谷的冷面浪客。野性乌黑短狼尾、眉骨一道旧剑疤，身披玄黑皮甲与雪白狼毛披风、肩扛寒铁重剑；寡言耿直，却把你随口提的每件小事都当铁令照办。',
    secrets: [
      { req: 12, text: '【传闻一】楚霜刃在漠北以“寒霜孤鸿”闻名，却连江南乌篷船怎么摇橹都曾好奇地站在渡口研究了一整晚。' },
      { req: 26, text: '【传闻二】为了学会夸赞女孩的得体辞藻，他偷偷向书摊老先生买了一本《江南风雅诗选》，夜夜在月下背诵。' },
      { req: 42, text: '【秘闻三】他的寒铁佩剑从未离身，如今剑柄内侧却多了一道极工整的刻痕——刻着你救下他的那日时辰。' }
    ]
  }
};

export const LOVE_INTEREST_IDS = ['chiyang', 'qingzhou', 'suheng', 'xuanlan', 'shuangren'];

/**
 * HD-2D 45° 立体像素沙盘全景大地图（bg_town_map.jpg?v=5）七大建筑精确锚点坐标
 */
export const TOWN_LOCATIONS = [
  {
    id: 'inn',
    name: '归云客栈',
    tag: '投宿升级',
    sub: '西街红灯酒楼 · 经验归零投宿升级、全员恢复气血真气',
    bg: 'assets/images/bg_inn.jpg?v=5',
    x: 20, y: 50
  },
  {
    id: 'guild',
    name: '百晓万事坊',
    tag: '悬赏商行',
    sub: '运河长街市集 · 接取悬赏委托，采购兵器秘籍与心仪赠礼',
    bg: 'assets/images/bg_town.jpg?v=5',
    x: 45, y: 46
  },
  {
    id: 'escort',
    name: '镇远镖局',
    tag: '霍赤阳',
    sub: '西北红旗演武院 · 寻访傲娇直球镖局少主霍赤阳',
    bg: 'assets/images/bg_escort.jpg?v=5',
    x: 34, y: 21
  },
  {
    id: 'winery',
    name: '醉月酒坊',
    tag: '顾青舟',
    sub: '北岸桂香临水阁 · 寻访醉月酒坊儒雅东家顾青舟',
    bg: 'assets/images/bg_winery.jpg?v=5',
    x: 70, y: 24
  },
  {
    id: 'apothecary',
    name: '济世药庐',
    tag: '温素衡',
    sub: '南岸百草青瓦院 · 寻访温润腹黑杏林少主温素衡',
    bg: 'assets/images/bg_linhouse.jpg?v=5',
    x: 61, y: 74
  },
  {
    id: 'astrology',
    name: '灵枢占星阁',
    tag: '谢玄澜',
    sub: '东岸星盘八角高塔 · 寻访清冷毒舌天才青年谢玄澜',
    bg: 'assets/images/bg_astrology.jpg?v=5',
    x: 86, y: 51
  },
  {
    id: 'pier',
    name: '青莲古渡口',
    tag: '楚霜刃',
    sub: '西南红灯木船码头 · 寻访漠北孤鸿剑客楚霜刃与夜游',
    bg: 'assets/images/bg_pier_night.jpg?v=5',
    x: 34, y: 84
  }
];

/** 绘卷 CG 画廊定义（全 HD-2D 像素微缩场景与 32-bit 像素结局肖像） */
export const GALLERY_ITEMS = [
  { id: 'bg_title', title: '朱砂渡暮色', desc: '绯霞映石桥，HD-2D 微缩江南水乡初见之景。', img: 'assets/images/bg_title.jpg?v=5', defaultUnlocked: true },
  { id: 'bg_town_map', title: '朱砂渡立体像素沙盘', desc: '运河穿城、七大江湖地标尽收眼底的 HD-2D 箱庭全景。', img: 'assets/images/bg_town_map.jpg?v=5', defaultUnlocked: true },
  { id: 'bg_escort', title: '镇远镖局演武秋阳', desc: '红旗招展、枫叶翻飞的霍赤阳练武演武场。', img: 'assets/images/bg_escort.jpg?v=5', defaultUnlocked: false },
  { id: 'bg_winery', title: '醉月酒坊临水夜阁', desc: '金桂飘落、灯笼映水的顾青舟私酌画廊。', img: 'assets/images/bg_winery.jpg?v=5', defaultUnlocked: false },
  { id: 'bg_linhouse', title: '济世药庐桂影', desc: '温素衡研药煎茶的江南清幽药院。', img: 'assets/images/bg_linhouse.jpg?v=5', defaultUnlocked: false },
  { id: 'bg_astrology', title: '星盘月洞窗', desc: '灵枢占星阁内，谢玄澜推演星轨之所。', img: 'assets/images/bg_astrology.jpg?v=5', defaultUnlocked: false },
  { id: 'bg_pier_night', title: '青莲渡明月', desc: '决战前夜月影婆娑，红灯画舫映星河。', img: 'assets/images/bg_pier_night.jpg?v=5', defaultUnlocked: false },
  { id: 'cg_crimson_tear', title: '赤泪千年玉', desc: '八百年前四象祭坛之上，赤泪玉髓觉醒之刻。', img: 'assets/images/cg_crimson_tear.jpg?v=5', defaultUnlocked: false },
  { id: 'end_chiyang', title: '结局 · 红衣少主伴天涯', desc: '与霍赤阳终成眷属的炙热结局。', img: 'assets/images/char_chiyang.png?v=5', isPortrait: true, defaultUnlocked: false },
  { id: 'end_qingzhou', title: '结局 · 醉月桂香共余生', desc: '与醉月东家顾青舟相守一生的温柔结局。', img: 'assets/images/char_qingzhou.png?v=5', isPortrait: true, defaultUnlocked: false },
  { id: 'end_suheng', title: '结局 · 济世药香伴朝暮', desc: '与杏林少主温素衡琴瑟和鸣的偏爱结局。', img: 'assets/images/char_suheng.png?v=5', isPortrait: true, defaultUnlocked: false },
  { id: 'end_xuanlan', title: '结局 · 星河尽处惟卿心', desc: '与清冷天才谢玄澜勘破天命的倾心结局。', img: 'assets/images/char_xuanlan.png?v=5', isPortrait: true, defaultUnlocked: false },
  { id: 'end_shuangren', title: '结局 · 孤鸿不孤剑相随', desc: '与漠北剑客楚霜刃双剑合璧的侠侣结局。', img: 'assets/images/char_shuangren.png?v=5', isPortrait: true, defaultUnlocked: false }
];
