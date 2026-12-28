/**
 * 《红泪 · 朱砂渡（红颜侠女篇）》角色配置、五行相生连击环与绘卷画廊定义
 */

export const ELEMENTS = {
  wood:  { key: 'wood',  name: '木', css: 'el-wood',  color: '#54a876', next: 'fire' },
  fire:  { key: 'fire',  name: '火', css: 'el-fire',  color: '#e05644', next: 'earth' },
  earth: { key: 'earth', name: '土', css: 'el-earth', color: '#d19b4a', next: 'metal' },
  metal: { key: 'metal', name: '金', css: 'el-metal', color: '#e3cb73', next: 'water' },
  water: { key: 'water', name: '水', css: 'el-water', color: '#5596c9', next: 'wood' },
  none:  { key: 'none',  name: '无', css: 'el-none',  color: '#b6c2cf', next: null }
};

/** 五行相生连击伤害倍率表（1~5连击） */
export const COMBO_MULTIPLIERS = {
  1: 1.0,
  2: 1.32,
  3: 1.68,
  4: 2.15,
  5: 2.80
};

/** 技能定义 */
export const SKILLS = {
  // 前排物理武技
  taichi_fist: {
    id: 'taichi_fist', name: '太极流云掌', type: 'phys', mpCost: 0, power: 1.08,
    desc: '终南古派刚柔并济之掌法，灵动沉稳。'
  },
  shatter_mountain: {
    id: 'shatter_mountain', name: '碎玉惊鸿拳', type: 'phys', mpCost: 12, power: 1.56,
    desc: '运足厚土真气猛击一敌，势如破竹。'
  },
  crimson_kick: {
    id: 'crimson_kick', name: '赤阳烈风腿', type: 'phys', mpCost: 0, power: 1.06,
    desc: '沈赤阳拿手的迅捷快腿，烈火凌空。'
  },
  phoenix_strike: {
    id: 'phoenix_strike', name: '青龙破霄击', type: 'phys', mpCost: 14, power: 1.64,
    desc: '引动青龙秘玉赤焰之力，雷霆重创敌首。'
  },
  willow_palm: {
    id: 'willow_palm', name: '青竹折扇诀', type: 'phys', mpCost: 0, power: 0.96,
    desc: '从容优雅的扇法点穴，举重若轻。'
  },
  lone_sword: {
    id: 'lone_sword', name: '孤鸿断雪剑', type: 'phys', mpCost: 0, power: 1.24,
    desc: '楚霜刃独门快剑，不入五行却锋芒无匹，自带高会心。', critBonus: 0.25
  },
  frost_moon_slash: {
    id: 'frost_moon_slash', name: '霜月斩苍穹', type: 'phys', mpCost: 16, power: 1.90,
    desc: '寒光一闪斩尽邪煞，极易触发致命会心。', critBonus: 0.35
  },

  // 后排道法与奇门法术
  wood_thorn: {
    id: 'wood_thorn', name: '青藤缠梦诀', type: 'magic', mpCost: 0, power: 1.04,
    desc: '借朱雀红玉木气化青藤御敌，不耗真气的道法普攻。'
  },
  metal_needle: {
    id: 'metal_needle', name: '白虎金针术', type: 'magic', mpCost: 0, power: 0.98,
    desc: '素衡以金属性灵气化银针退敌，精准清雅。'
  },
  herb_heal: {
    id: 'herb_heal', name: '杏林回春手', type: 'heal', mpCost: 10, power: 1.48, targetAll: false,
    desc: '凝聚药庐草木精气，为一名受伤同伴大幅恢复气血。'
  },
  star_water: {
    id: 'star_water', name: '玄澜星落术', type: 'magic', mpCost: 0, power: 1.14,
    desc: '萧玄澜引动玄武星盘水灵，降下清冽星芒攻敌。'
  },
  star_array: {
    id: 'star_array', name: '紫微天罡阵', type: 'magic', mpCost: 18, power: 1.30, targetAll: true,
    desc: '展开二十八宿星阵，对敌方全体造成玄水法术重创。'
  },

  // 秘籍可习得的通用法术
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

/** 女主 + 5位可攻略男主（含 2 位熟龄大叔）初始模板 */
export const CHARACTER_TEMPLATES = {
  jinli: {
    id: 'jinli',
    name: '苏锦璃',
    age: '18岁 · 女侠主角',
    title: '终南太极崩拳女传人',
    isTarget: false,
    element: 'earth',
    stone: '赤泪宿缘',
    sprite: 'assets/images/char_jinli.png',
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
    name: '沈赤阳',
    age: '19岁 · 少年侠客',
    title: '青龙玉守护者 · 沈家二公子',
    isTarget: true,
    element: 'fire',
    stone: '青龙红玉',
    sprite: 'assets/images/char_chiyang.png',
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
    bio: '鲜衣怒马、意气风发的红衣少年郎。平日最爱与你斗嘴较劲，嘴上说着“才没担心你”，转身却挡在你身前、一被夸就耳根透红。'
  },
  qingzhou: {
    id: 'qingzhou',
    name: '沈青舟',
    age: '32岁 · 熟龄大叔',
    title: '朱雀玉守护者 · 沈家酒肆掌柜',
    isTarget: true,
    element: 'wood',
    stone: '朱雀红玉',
    sprite: 'assets/images/char_qingzhou.png',
    defaultRow: 'back',
    joinChapter: 0,
    level: 1,
    expBase: 85,
    stats: { maxHp: 116, maxMp: 64, atk: 20, mag: 25, def: 14, spd: 23 },
    growth: { maxHp: 16, maxMp: 10, atk: 3, mag: 5, def: 2, spd: 3 },
    basicPhys: 'willow_palm',
    basicMagic: 'wood_thorn',
    skills: ['scroll_blaze'],
    favoriteGift: 'gift_wine',
    bio: '风度翩翩的儒雅酒肆当家，青衫折扇、笑意温润，最爱小酌自酿的桂花清酒。阅尽世事仍为你保留一份从容宠溺，是极护短的年上依靠。'
  },
  suheng: {
    id: 'suheng',
    name: '沈素衡',
    age: '22岁 · 温柔医官',
    title: '白虎玉守护者 · 沈家药庐主事',
    isTarget: true,
    element: 'metal',
    stone: '白虎红玉',
    sprite: 'assets/images/char_suheng.png',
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
    bio: '温润如玉的江南药庐公子，精通岐黄医理与烹茶膳食。总在你归来时备好热汤与伤药，轻柔的眉眼里藏着只为你一人的偏爱。'
  },
  xuanlan: {
    id: 'xuanlan',
    name: '萧玄澜',
    age: '35岁 · 熟龄大叔',
    title: '玄武玉守护者 · 灵枢占星阁主',
    isTarget: true,
    element: 'water',
    stone: '玄武红玉',
    sprite: 'assets/images/char_xuanlan.png',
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
    bio: '曾任钦天监的深沉星象大师，银星道袍、眉目冷峻、声线低沉克制。看透八百年因果冷暖，却唯独算不透遇见你后失控的心跳。'
  },
  shuangren: {
    id: 'shuangren',
    name: '楚霜刃',
    age: '25岁 · 孤鸿剑客',
    title: '冷面剑客 · 贴身护卫',
    isTarget: true,
    element: 'none',
    stone: '孤鸿寒剑',
    sprite: 'assets/images/char_shuangren.png',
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
    bio: '昔日遭玄煞秘术操控的白衣剑客，被你破术相救后立誓执剑相随。言辞古板耿直、不善表达，却把笨拙炽热的忠诚悉数献予你。'
  }
};

export const LOVE_INTEREST_IDS = ['chiyang', 'qingzhou', 'suheng', 'xuanlan', 'shuangren'];

/** 城镇地图地点定义 */
export const TOWN_LOCATIONS = [
  {
    id: 'inn',
    name: '归云客栈',
    sub: '投宿升级 · 恢复气血 · 触发夜话',
    bg: 'assets/images/bg_inn.jpg',
    x: 24, y: 34
  },
  {
    id: 'guild',
    name: '百晓万事坊',
    sub: '接取悬赏委托 · 兵器秘籍商行',
    bg: 'assets/images/bg_town.jpg',
    x: 50, y: 26
  },
  {
    id: 'shenhouse',
    name: '沈家酒肆与药庐',
    sub: '拜访沈青舟、沈赤阳、沈素衡',
    bg: 'assets/images/bg_linhouse.jpg',
    x: 76, y: 36
  },
  {
    id: 'market',
    name: '朱砂长街',
    sub: '市井漫步 · 偶遇少年与温润公子',
    bg: 'assets/images/bg_town.jpg',
    x: 36, y: 62
  },
  {
    id: 'astrology',
    name: '灵枢占星阁',
    sub: '求签问卦 · 拜访萧玄澜阁主',
    bg: 'assets/images/bg_astrology.jpg',
    x: 74, y: 66
  },
  {
    id: 'pier',
    name: '青莲古渡口',
    sub: '月下品酒 · 偶遇青舟叔与霜刃',
    bg: 'assets/images/bg_pier_night.jpg',
    x: 18, y: 70
  }
];

/** 绘卷 CG 画廊定义 */
export const GALLERY_ITEMS = [
  { id: 'bg_title', title: '朱砂渡暮色', desc: '绯霞映石桥，江南水乡初见之景。', img: 'assets/images/bg_title.jpg', defaultUnlocked: true },
  { id: 'bg_linhouse', title: '桂香酒肆药庐', desc: '沈家三兄弟相依经营的江南小院。', img: 'assets/images/bg_linhouse.jpg', defaultUnlocked: false },
  { id: 'bg_astrology', title: '星盘月洞窗', desc: '灵枢占星阁内，萧玄澜推演宿命之所。', img: 'assets/images/bg_astrology.jpg', defaultUnlocked: false },
  { id: 'bg_pier_night', title: '青莲渡明月', desc: '决战前夜月影婆娑，红灯画舫映星河。', img: 'assets/images/bg_pier_night.jpg', defaultUnlocked: false },
  { id: 'cg_crimson_tear', title: '赤泪千年玉', desc: '八百年前四象祭坛之上，赤泪玉髓觉醒之刻。', img: 'assets/images/cg_crimson_tear.jpg', defaultUnlocked: false },
  { id: 'end_chiyang', title: '结局 · 红衣少年伴天涯', desc: '与沈赤阳终成眷属的炙热结局。', img: 'assets/images/char_chiyang.png', isPortrait: true, defaultUnlocked: false },
  { id: 'end_qingzhou', title: '结局 · 桂花酿里醉余生', desc: '与熟龄掌柜沈青舟相守一生的温柔结局。', img: 'assets/images/char_qingzhou.png', isPortrait: true, defaultUnlocked: false },
  { id: 'end_suheng', title: '结局 · 杏林炊烟共朝暮', desc: '与温润医官沈素衡琴瑟和鸣的安暖结局。', img: 'assets/images/char_suheng.png', isPortrait: true, defaultUnlocked: false },
  { id: 'end_xuanlan', title: '结局 · 星河尽处惟卿心', desc: '与占星阁主萧玄澜勘破天命的深情结局。', img: 'assets/images/char_xuanlan.png', isPortrait: true, defaultUnlocked: false },
  { id: 'end_shuangren', title: '结局 · 孤鸿不孤剑相随', desc: '与白衣剑客楚霜刃双剑合璧的侠侣结局。', img: 'assets/images/char_shuangren.png', isPortrait: true, defaultUnlocked: false }
];
