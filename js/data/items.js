/**
 * 乙女版兵器、护具、丹药、符箓、法术秘籍与五位男主专属赠礼
 */

export const ITEMS = {
  // ===== 兵器 =====
  wp_iron_gloves: {
    id: 'wp_iron_gloves', name: '玄铁护手', category: 'weapon', price: 220,
    atk: 9, mag: 0, spd: 1,
    desc: '沉稳厚重的玄铁拳套，适合苏锦璃、沈赤阳等前排武者。'
  },
  wp_crimson_ribbon: {
    id: 'wp_crimson_ribbon', name: '赤焰云纹护腕', category: 'weapon', price: 480,
    atk: 17, mag: 4, spd: 3,
    desc: '织入火蚕丝的江湖利器，拳脚出招带起炽热罡风。'
  },
  wp_bamboo_fan: {
    id: 'wp_bamboo_fan', name: '翠竹灵玉扇', category: 'weapon', price: 360,
    atk: 11, mag: 14, spd: 2,
    desc: '物法双修的雅致折扇，既加劲力又增道法灵威，极契合沈青舟。'
  },
  wp_silver_needle: {
    id: 'wp_silver_needle', name: '白玉灵针匣', category: 'weapon', price: 420,
    atk: 5, mag: 18, spd: 2,
    desc: '药庐秘制的玄银针匣，令沈素衡的治疗与金系法术威力倍增。'
  },
  wp_star_astrolabe: {
    id: 'wp_star_astrolabe', name: '紫微青铜仪', category: 'weapon', price: 650,
    atk: 6, mag: 26, spd: 3,
    desc: '铭刻二十八星宿的精工星盘，后排法师萧玄澜的梦寐之器。'
  },
  wp_frost_blade: {
    id: 'wp_frost_blade', name: '秋水寒鸿剑', category: 'weapon', price: 720,
    atk: 26, mag: 0, spd: 5,
    desc: '削铁如泥的江南名剑，楚霜刃执之如虎添翼。'
  },

  // ===== 护具 =====
  ar_silk_robe: {
    id: 'ar_silk_robe', name: '苏绣云纹衫', category: 'armor', price: 200,
    def: 7, maxHp: 20,
    desc: '姑苏名匠织就的轻便锦衫，护体之余不碍身法。'
  },
  ar_jade_cloak: {
    id: 'ar_jade_cloak', name: '翠玉灵纱氅', category: 'armor', price: 460,
    def: 14, maxHp: 40, mag: 5,
    desc: '浸染灵泉的青纱披风，大幅提升护甲与灵力抗性。'
  },
  ar_four_symbols: {
    id: 'ar_four_symbols', name: '四象护心甲', category: 'armor', price: 780,
    def: 22, maxHp: 70,
    desc: '镌刻青龙白虎朱雀玄武纹样的宝甲，决战必备。'
  },

  // ===== 恢复丹药 =====
  con_herb_pill: {
    id: 'con_herb_pill', name: '江南金疮散', category: 'consumable', price: 60,
    effect: 'heal_hp', value: 75,
    desc: '沈家药庐秘制伤药，战斗中可为一名同伴恢复 75 点气血。'
  },
  con_spirit_tea: {
    id: 'con_spirit_tea', name: '碧螺清心露', category: 'consumable', price: 90,
    effect: 'heal_mp', value: 35,
    desc: '清香沁脾的灵茶露，恢复 35 点真气。'
  },
  con_revive_pill: {
    id: 'con_revive_pill', name: '九转还魂丹', category: 'consumable', price: 240,
    effect: 'revive', value: 100,
    desc: '起死回生之妙药，令倒地同伴苏醒并恢复 100 点气血。'
  },

  // ===== 一次性法术符箓 =====
  tal_fire: {
    id: 'tal_fire', name: '离火焚邪符', category: 'talisman', price: 110,
    effect: 'dmg_single', power: 92, element: 'fire',
    desc: '一次性符箓：激发赤炎轰击单敌（不损最大真气，且可衔接五行连击）。'
  },
  tal_water: {
    id: 'tal_water', name: '玄冰镇煞符', category: 'talisman', price: 160,
    effect: 'dmg_all', power: 68, element: 'water',
    desc: '一次性符箓：召唤寒潮席卷敌方全体。'
  },
  tal_heal: {
    id: 'tal_heal', name: '甘露回春符', category: 'talisman', price: 150,
    effect: 'heal_all', value: 65,
    desc: '一次性符箓：令我方全体恢复 65 点气血。'
  },

  // ===== 法术秘籍（永久学习，微降真气上限） =====
  book_blaze: {
    id: 'book_blaze', name: '《离火焚天诀》秘籍', category: 'book', price: 320,
    skillId: 'scroll_blaze', mpPenalty: 4,
    desc: '令一名同伴永久习得单体火法【离火焚天诀】。注：研习外门秘籍将耗损 4 点最大真气。'
  },
  book_frost: {
    id: 'book_frost', name: '《寒江映雪咒》秘籍', category: 'book', price: 420,
    skillId: 'scroll_frost', mpPenalty: 5,
    desc: '令一名同伴永久习得群攻水法【寒江映雪咒】。注：研习将耗损 5 点最大真气。'
  },
  book_heal_all: {
    id: 'book_heal_all', name: '《太和全愈经》秘籍', category: 'book', price: 520,
    skillId: 'scroll_heal_all', mpPenalty: 5,
    desc: '令一名同伴永久习得全体疗伤【太和全愈经】。注：研习将耗损 5 点最大真气。'
  },
  book_thunder: {
    id: 'book_thunder', name: '《九霄神雷引》秘籍', category: 'book', price: 640,
    skillId: 'scroll_thunder', mpPenalty: 6,
    desc: '令一名同伴永久习得高伤雷法【九霄神雷引】。注：研习将耗损 6 点最大真气。'
  },

  // ===== 五位男主专属赠礼 =====
  gift_tassel: {
    id: 'gift_tassel', name: '赤玉流苏剑穗', category: 'gift', price: 240,
    affinity: 10, favoriteBonus: 8, targetHint: '沈赤阳尤喜',
    desc: '殷红如火的玉结剑穗，配少年英气正相宜（沈赤阳最爱）。'
  },
  gift_wine: {
    id: 'gift_wine', name: '十年桂花陈酿', category: 'gift', price: 260,
    affinity: 10, favoriteBonus: 8, targetHint: '沈青舟尤喜',
    desc: '封坛十年的姑苏桂花蜜酒，醇厚绵长（熟龄掌柜沈青舟最爱）。'
  },
  gift_teaset: {
    id: 'gift_teaset', name: '青瓷兰草茶盏', category: 'gift', price: 220,
    affinity: 10, favoriteBonus: 8, targetHint: '沈素衡尤喜',
    desc: '温润雅致的龙泉青瓷茶盏，宜烹煎药茶（沈素衡最爱）。'
  },
  gift_compass: {
    id: 'gift_compass', name: '古铜星象罗盘', category: 'gift', price: 280,
    affinity: 10, favoriteBonus: 8, targetHint: '萧玄澜尤喜',
    desc: '传自钦天监旧藏的精致罗盘，可观星定脉（占星阁主萧玄澜最爱）。'
  },
  gift_whetstone: {
    id: 'gift_whetstone', name: '寒潭玉髓砺剑石', category: 'gift', price: 260,
    affinity: 10, favoriteBonus: 8, targetHint: '楚霜刃尤喜',
    desc: '产自天山寒潭的温润砥石，极宜养护宝剑（楚霜刃最爱）。'
  }
};

export const SHOP_STOCK = [
  'wp_iron_gloves', 'wp_bamboo_fan', 'wp_silver_needle', 'wp_crimson_ribbon', 'wp_star_astrolabe', 'wp_frost_blade',
  'ar_silk_robe', 'ar_jade_cloak', 'ar_four_symbols',
  'con_herb_pill', 'con_spirit_tea', 'con_revive_pill',
  'tal_fire', 'tal_water', 'tal_heal',
  'book_blaze', 'book_frost', 'book_heal_all', 'book_thunder',
  'gift_tassel', 'gift_wine', 'gift_teaset', 'gift_compass', 'gift_whetstone'
];
