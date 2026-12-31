/**
 * 章节配置、百晓万事坊委托清单与高清厚涂敌方立绘配置
 */

export const CHAPTERS = {
  0: { id: 0, title: '序章 · 初抵朱砂渡', objective: '初入江南古镇，结识镇远镖局霍赤阳、醉月酒坊顾青舟与济世药庐温素衡。' },
  1: { id: 1, title: '第一章 · 江南风波起', objective: '在百晓万事坊接委托历练，前往镖局、酒坊、药庐、占星阁寻访心仪之人；备妥后接取【守卫南城门】推进主线。' },
  2: { id: 2, title: '第二章 · 古渡迷雾深', objective: '塞外孤鸿剑客楚霜刃已入队！可往灵枢占星阁拜访清冷天才谢玄澜，完成委托后接取【古庵异变 · 营救掌柜】。' },
  3: { id: 3, title: '第三章 · 赤泪前尘录', objective: '五位男主齐聚，最高五连击解锁！完成【采珠奇遇】与【情报公子】后，接取【决战前夜】定下终身之约。' },
  4: { id: 4, title: '终章 · 红泪千年誓', objective: '月下定情，随后直捣玄煞古坛，了结八百年恩怨！' }
};

export const ENEMY_TEMPLATES = {
  bandit: {
    id: 'bandit', name: '官道悍匪', emblem: '匪', element: 'earth',
    sprite: 'assets/images/enemy_bandit.png?v=5',
    maxHp: 90, atk: 20, mag: 8, def: 8, spd: 15, exp: 32, gold: 45
  },
  bandit_chief: {
    id: 'bandit_chief', name: '黑风寨头目', emblem: '煞', element: 'fire',
    sprite: 'assets/images/enemy_bandit.png?v=5', aura: 'crimson',
    maxHp: 155, atk: 27, mag: 12, def: 12, spd: 18, exp: 55, gold: 95
  },
  river_wraith: {
    id: 'river_wraith', name: '河滩水魅', emblem: '魅', element: 'water',
    sprite: 'assets/images/enemy_wraith.png?v=5',
    maxHp: 115, atk: 18, mag: 24, def: 10, spd: 19, exp: 42, gold: 65, usesMagic: true
  },
  xuan_scout: {
    id: 'xuan_scout', name: '玄煞暗影斥候', emblem: '玄', element: 'wood',
    sprite: 'assets/images/enemy_general.png?v=5',
    maxHp: 150, atk: 29, mag: 20, def: 13, spd: 21, exp: 60, gold: 90
  },
  xuan_puppet: {
    id: 'xuan_puppet', name: '傀儡剑客·霜刃', emblem: '剑', element: 'none',
    sprite: 'assets/images/pixel/sprite_shuangren.png?v=5', corrupted: true, flipLeft: true,
    maxHp: 240, atk: 34, mag: 12, def: 16, spd: 24, exp: 95, gold: 160
  },
  xuan_general: {
    id: 'xuan_general', name: '玄煞黑袍长老', emblem: '冥', element: 'metal',
    sprite: 'assets/images/enemy_general.png?v=5', aura: 'crimson',
    maxHp: 320, atk: 36, mag: 38, def: 18, spd: 20, exp: 130, gold: 240, usesMagic: true
  },
  giant_serpent: {
    id: 'giant_serpent', name: '沧海幽魅之主', emblem: '魅', element: 'water',
    sprite: 'assets/images/enemy_wraith.png?v=5', aura: 'crimson',
    maxHp: 370, atk: 44, mag: 30, def: 20, spd: 17, exp: 160, gold: 280
  },
  flame_emperor: {
    id: 'flame_emperor', name: '玄煞焰帝·残魂', emblem: '帝', element: 'fire',
    sprite: 'assets/images/enemy_boss.png?v=5', aura: 'boss',
    maxHp: 620, atk: 52, mag: 48, def: 24, spd: 22, exp: 300, gold: 800, usesMagic: true, isBoss: true
  }
};

export const QUESTS = [
  {
    id: 'q_repeat_bandit',
    chapter: 1,
    maxChapter: 3,
    repeatable: true,
    isChapterEnd: false,
    title: '【日常】清剿官道山匪',
    client: '朱砂渡捕快',
    rewardGold: 130,
    desc: '官道常有流寇剪径，可随时接取练手、积攒银两与历练经验（经验归零后回归云客栈投宿升级）。',
    bg: 'assets/images/bg_escort.jpg?v=5',
    enemies: ['bandit', 'bandit']
  },
  {
    id: 'q_ch1_river',
    chapter: 1,
    repeatable: false,
    isChapterEnd: false,
    title: '调查青莲河床异象',
    client: '济世药庐邻里',
    rewardGold: 220,
    bonusGold: 180,
    desc: '河滩近日水气阴寒、常有魅影作祟。与济世药庐少主温素衡同行查探，贴心回应可得额外谢礼。',
    preScene: 'q_ch1_river_pre',
    postScene: 'q_ch1_river_post',
    bg: 'assets/images/bg_pier_night.jpg?v=5',
    enemies: ['river_wraith', 'river_wraith']
  },
  {
    id: 'q_ch1_sword',
    chapter: 1,
    repeatable: false,
    isChapterEnd: false,
    title: '寻回古剑【青霜】',
    client: '江南收藏家钱老爷',
    rewardGold: 250,
    bonusGold: 600,
    desc: '雇主重金悬赏失窃的传家宝剑！请牢记剑名【青霜剑】——带回真剑可获 600 两额外赏金！',
    preScene: 'q_ch1_sword_pre',
    postScene: 'q_ch1_sword_post',
    bg: 'assets/images/bg_escort.jpg?v=5',
    enemies: ['bandit', 'bandit_chief']
  },
  {
    id: 'q_ch1_end',
    chapter: 1,
    repeatable: false,
    isChapterEnd: true,
    title: '【主线推进】守卫南城门',
    client: '朱砂渡知县',
    rewardGold: 420,
    desc: '玄煞斥候与漠北冷面剑客现身南门！接取此委托将结束第一章并进入第二章（建议先清支线、寻访心仪之人）。',
    preScene: 'q_ch1_end_pre',
    postScene: 'q_ch1_end_post',
    bg: 'assets/images/bg_pier_night.jpg?v=5',
    enemies: ['xuan_scout', 'xuan_puppet']
  },
  {
    id: 'q_repeat_wraith',
    chapter: 2,
    maxChapter: 3,
    repeatable: true,
    isChapterEnd: false,
    title: '【日常】驱散夜渡阴魅',
    client: '渡口船家',
    rewardGold: 220,
    desc: '夜半渡口偶现玄煞余孽与水魅，适合队伍演练五行相生连击与刷取升级经验。',
    bg: 'assets/images/bg_pier_night.jpg?v=5',
    enemies: ['river_wraith', 'xuan_scout']
  },
  {
    id: 'q_ch2_spice',
    chapter: 2,
    repeatable: false,
    isChapterEnd: false,
    title: '押运姑苏名茶与香料',
    client: '长街茶行掌柜',
    rewardGold: 280,
    bonusGold: 450,
    desc: '需护送【明前龙井与沉香木】前往码头。核对货单分毫不差可获 450 两额外赏银！',
    preScene: 'q_ch2_spice_pre',
    postScene: 'q_ch2_spice_post',
    bg: 'assets/images/bg_town.jpg?v=5',
    enemies: ['bandit_chief', 'xuan_scout']
  },
  {
    id: 'q_ch2_end',
    chapter: 2,
    repeatable: false,
    isChapterEnd: true,
    title: '【主线推进】古庵异变 · 营救客栈掌柜',
    client: '归云客栈急报',
    rewardGold: 600,
    desc: '客栈老板娘遭玄煞黑袍长老掳往古庵！此战将见证清冷天才谢玄澜显露玄武玉真身，并回溯八百年前真相进入第三章。',
    preScene: 'q_ch2_end_pre',
    postScene: 'q_ch2_end_post',
    bg: 'assets/images/bg_astrology.jpg?v=5',
    enemies: ['xuan_scout', 'xuan_general', 'xuan_scout']
  },
  {
    id: 'q_ch3_pearl',
    chapter: 3,
    repeatable: false,
    isChapterEnd: false,
    title: '东海寻珠 · 与君同行',
    client: '珍宝阁主',
    rewardGold: 400,
    bonusGold: 400,
    desc: '全员随行浅滩采珠！寻得的多余“红泪明珠”可亲手赠予你最倾心的男主，大幅升温情意！',
    preScene: 'q_ch3_pearl_pre',
    postScene: 'q_ch3_pearl_post',
    bg: 'assets/images/bg_pier_night.jpg?v=5',
    enemies: ['river_wraith', 'giant_serpent']
  },
  {
    id: 'q_ch3_intel',
    chapter: 3,
    repeatable: false,
    isChapterEnd: false,
    title: '玄煞秘巢情报交易',
    client: '风流情报公子 · 柳香郁',
    rewardGold: 350,
    desc: '风流狡黠的情报公子柳香郁开价 500 两银子——若舍不得花钱而答应“陪饮抵债”，小心惹得五位男主集体醋意翻天！',
    preScene: 'q_ch3_intel_pre',
    postScene: 'q_ch3_intel_post',
    bg: 'assets/images/bg_winery.jpg?v=5',
    enemies: ['xuan_general', 'xuan_scout']
  },
  {
    id: 'q_ch3_end',
    chapter: 3,
    repeatable: false,
    isChapterEnd: true,
    title: '【终章开启】红泪决战前夜',
    client: '四象玉髓共鸣',
    rewardGold: 0,
    desc: '玄煞焰帝将在明晨破封！今夜你可以独自去见最倾心的那位男子倾诉衷肠，随后迎来最终决战与专属结局！（建议先存档！）',
    preScene: 'q_ch3_eve',
    postScene: 'ending_dispatcher',
    bg: 'assets/images/cg_crimson_tear.jpg?v=5',
    enemies: ['xuan_general', 'flame_emperor', 'xuan_scout']
  }
];
