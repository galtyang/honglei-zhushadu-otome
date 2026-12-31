/**
 * 《红泪 · 朱砂渡（红颜侠女篇）》全新五姓五派完整多分支剧本
 * 女主苏妙瑞 × 5 位毫无血缘、性格与阵营鲜明区分的男主：
 * 1. 霍赤阳（19岁 · 镇远镖局傲娇直球少主）
 * 2. 顾青舟（34岁 · 醉月酒坊儒雅熟龄大叔，本作唯一大叔）
 * 3. 温素衡（21岁 · 济世药庐温润微腹黑医痴）
 * 4. 谢玄澜（23岁 · 灵枢占星阁清冷毒舌天才青年）
 * 5. 楚霜刃（24岁 · 漠北孤鸿谷呆萌冷面忠犬剑客）
 */

export const STORY_SCENES = {
  // =========================================================
  // 序章：镖局撞车、醉月酒坊遇熟龄东家、济世医者携药修罗场
  // =========================================================
  prologue: {
    loc: '朱砂渡 · 青石长街',
    bg: 'assets/images/bg_town.jpg?v=5',
    unlockCg: 'bg_title',
    lines: [
      { speaker: 'narrator', text: '暮秋时节，江南水乡“朱砂渡”枫叶似火，运河上画舫红灯次第亮起，桂花甜香与酒旗风声交织在青石长街。' },
      { speaker: 'jinli', sprites: ['jinli'], text: '呼……走了三天山路，总算见到热热闹闹的江南古镇啦！师父让我下山红尘炼心，可当务之急，分明是先买两笼蟹粉小笼填饱肚子！' },
      { speaker: 'narrator', sprites: ['jinli'], fx: 'shake', text: '话音刚落，街口一骑红影翻身跃下，一个身着红金劲装、眉眼飞扬的少年郎正扛着镖箱急奔，恰好与盯着点心铺发呆的苏妙瑞撞了个满怀！' },
      { speaker: 'chiyang', sprites: ['jinli', 'chiyang'], fx: 'hop', text: '喂！哪来的小丫头走路只盯着包子铺看呀？差点害我镇远镖局这一箱上等杭绸摔进河里！' },
      { speaker: 'jinli', sprites: ['jinli', 'chiyang'], text: '谁只看包子铺了！明明是你扛着箱子像阵火风似的乱冲……哎呀，我的袖口勾到你的铜箱角，扯出好大一道口子！' },
      { speaker: 'chiyang', sprites: ['jinli', 'chiyang'], fx: 'blush', text: '（瞥见你被扯破的衣袖，桀骜的眉头立刻微微一蹙，耳根悄悄发红）嘶……我霍赤阳走镖向来赏罚分明，撞坏姑娘衣裳算我镇远镖局理亏！走，前头就是“醉月酒坊”，我先请你吃顿好的压压惊，再赔你一身新料子！' },
      {
        choicePrompt: '镇远镖局的红衣少主虽嘴硬，眼神却坦荡赤诚，你决定……',
        choices: [
          {
            label: '爽快一笑：“好呀，霍少主请客，那我可就不客气啦！”',
            effects: { affinity: { chiyang: 8 } },
            nextLines: [
              { speaker: 'chiyang', sprites: ['jinli', 'chiyang'], fx: 'hop', text: '哈哈，倒是个不扭捏的痛快女侠！跟紧点，别又被路边糖人勾走了魂！' }
            ]
          },
          {
            label: '抱拳回礼：“赔衣裳不必，能交霍少主这位朋友便够了。”',
            effects: { affinity: { chiyang: 5 } },
            nextLines: [
              { speaker: 'chiyang', sprites: ['jinli', 'chiyang'], text: '哼，本少爷说请就必须请！走，去醉月酒坊喝口好酒，再让你见识见识朱砂渡的桂花糕！' }
            ]
          }
        ]
      },
      {
        bg: 'assets/images/bg_winery.jpg?v=5',
        loc: '醉月酒坊 · 临水桂阁',
        unlockCg: 'bg_winery',
        speaker: 'narrator',
        sprites: ['chiyang', 'qingzhou'],
        text: '刚踏入临水而建的“醉月酒坊”，醇厚桂香与晚风扑面而来。雕花回廊旁，一位三十余岁、身着翠竹青衫的儒雅男子正执扇浅酌，眉眼带笑地抬眸看过来。'
      },
      { speaker: 'qingzhou', sprites: ['chiyang', 'qingzhou'], fx: 'close', text: '（笑声低沉温醇，带着几分阅尽千帆的慵懒从容）稀客呀，霍家小少爷今日怎么不急着押镖，倒领了位灵动俏丽的小女侠来我这醉月坊？' },
      { speaker: 'chiyang', sprites: ['chiyang', 'qingzhou'], text: '顾东家你别打趣我了！赶紧把你珍藏的桂花蜜糕端两盘上来，账记在镇远镖局头上！' },
      { speaker: 'qingzhou', sprites: ['jinli', 'qingzhou'], fx: 'blush', text: '（折扇轻合，目光温和地落在你破损的衣袖与手腕红痕上）呵呵，原来是霍少爷毛手毛脚闯了祸。小姑娘，在下顾青舟，这酒坊的主人。快坐下歇歇，别理那冒失小子。' },
      {
        bg: 'assets/images/bg_linhouse.jpg?v=5',
        loc: '醉月酒坊 · 邻院药香',
        unlockCg: 'bg_linhouse',
        speaker: 'narrator',
        sprites: ['chiyang', 'qingzhou', 'suheng'],
        text: '正说着，一位杏金长衫、腰佩兰草香囊的清俊年轻公子携药箱步入堂中，见了你腕间擦伤，温润的眉眼立刻掠过一丝关切。'
      },
      { speaker: 'suheng', sprites: ['chiyang', 'qingzhou', 'suheng'], text: '（温声细语，却似笑非笑地扫了霍赤阳一眼）霍少主走镖回回都能给隔壁济世药庐送些伤患呢。在下温素衡，济世药庐少主——姑娘手腕被铜角刮破，若不及时敷药，明早怕是要留疤的。不如移步药庐，素衡替您上药，再顺手将衣袖缝好？' },
      { speaker: 'chiyang', sprites: ['chiyang', 'suheng'], text: '喂温素衡！你少阴阳怪气，我这不正要赔她新衣裳吗！' },
      { speaker: 'qingzhou', sprites: ['qingzhou', 'suheng'], text: '（摇扇低笑看戏）一个急着赔钱，一个急着把人拐去药庐——苏姑娘，看来你刚进朱砂渡，便把镇上最难缠的几位主儿全招惹齐了。' },
      {
        choicePrompt: '三方人马各不相让：镖局少主直球赔礼、酒坊东家含笑邀酒、药庐医者温言细语。你先回应谁？',
        choices: [
          {
            label: '微笑望向顾青舟：“顾东家气度从容，不如先讨一盏桂花醉压惊？”',
            effects: { affinity: { qingzhou: 10, chiyang: 2 } },
            nextLines: [
              { speaker: 'qingzhou', sprites: ['jinli', 'qingzhou'], fx: 'blush', text: '（眼尾弯起宠溺弧度，亲自替你斟满青瓷杯）哈哈，好眼力的小丫头。别听他们俩斗嘴，喝完这杯甜酒，我让人给你裁件江南最好的云锦衫。' }
            ]
          },
          {
            label: '伸出手腕递给温素衡：“那就劳烦温公子替我上药缝袖啦。”',
            effects: { affinity: { suheng: 10, chiyang: -2 } },
            nextLines: [
              { speaker: 'suheng', sprites: ['jinli', 'suheng'], fx: 'blush', text: '（唇角勾起一抹不易察觉的得意微弧，动作轻柔如羽）姑娘放心，素衡下手极轻，绝不会弄疼您半分——至于某位毛躁的霍少主，就不必跟着挤进药庐添乱了。' }
            ]
          },
          {
            label: '朝霍赤阳扬起下巴：“说好了，霍少主的桂花糕可别赖账！”',
            effects: { affinity: { chiyang: 10, suheng: -1 } },
            nextLines: [
              { speaker: 'chiyang', sprites: ['jinli', 'chiyang'], fx: 'hop', text: '（瞬间眉开眼笑）听见没温素衡！姑娘还是认我霍赤阳的账！走，今晚管够，吃到撑为止！' }
            ]
          }
        ]
      },
      { speaker: 'qingzhou', sprites: ['qingzhou', 'jinli'], fx: 'flash', text: '（笑意忽收，深邃目光凝在你胸前红玉佩上）……且慢。苏姑娘，你颈间那枚古玉竟在泛光？霍少爷、温少主，你们各自家传的青龙、白虎红玉，是不是也在发烫？' },
      { speaker: 'narrator', sprites: ['chiyang', 'qingzhou', 'suheng'], fx: 'flash', text: '话音刚落，镇远镖局的青龙红玉、醉月酒坊的朱雀红玉、济世药庐的白虎红玉竟同时亮起微光，与苏妙瑞的赤泪古玉遥相呼应！' },
      { speaker: 'suheng', sprites: ['suheng', 'qingzhou'], text: '古籍记载四象红玉互不相干，唯独宿缘之人现世才会共鸣……看来近来城外“玄煞族”频繁作乱，正是冲着这几块玉来的。' },
      { speaker: 'qingzhou', sprites: ['qingzhou', 'jinli'], text: '（语气温沉却令人无比安心）虽说我们几家平日各行其道，但既为四象守护者，又遇上了苏姑娘，便该暂且联手。你若不嫌弃，今后白日可在【百晓万事坊】接委托历练，平时也可随时去镖局、酒坊、药庐寻我们——有我顾青舟在，绝不让你在朱砂渡受半点委屈。' },
      { speaker: 'jinli', sprites: ['jinli', 'chiyang'], text: '太好啦！行侠仗义本就是我辈分内事，更何况能和这么有意思的几位豪杰结伴同行，这趟江湖我闯定了！' },
      {
        choicePrompt: '入夜安顿在归云客栈前，月色正好，你想顺路再去谁的地盘聊几句？',
        choices: [
          {
            label: '去【镇远镖局】看霍赤阳收镖练拳',
            effects: { affinity: { chiyang: 7 } },
            nextLines: [
              { speaker: 'chiyang', sprites: ['jinli', 'chiyang'], text: '哟，来得正好！明天接了委托，咱俩可要打好【五行相生连击】——顾东家木生我火、我火生你土，保管把那些山匪打得满地找牙！' }
            ]
          },
          {
            label: '留步【醉月酒坊】，与顾东家月下小酌',
            effects: { affinity: { qingzhou: 9 } },
            nextLines: [
              { speaker: 'qingzhou', sprites: ['jinli', 'qingzhou'], text: '小丫头怎么还不回客栈歇着？来，披好外衫，夜露寒。记住哦，战斗后经验倒计归零，一定要去【归云客栈】踏踏实实睡上一觉才会正式升级，可别傻乎乎拼命累着自己。' }
            ]
          },
          {
            label: '去【济世药庐】帮温素衡分拣草药',
            effects: { affinity: { suheng: 8 } },
            nextLines: [
              { speaker: 'suheng', sprites: ['jinli', 'suheng'], text: '药庐平日谢绝外客，唯独对妙瑞随时敞开大门。明日上了阵，你尽管在前排大展拳脚，我在后排寸步不离护着你的气血便是。' }
            ]
          }
        ]
      },
      { speaker: 'narrator', text: '【序章完 · 第一章开启】你现在可以自由探索朱砂渡七大地标：前往【百晓万事坊】接委托买赠礼、去【归云客栈】投宿升级，或去各处寻访五位性格迥异的心仪男子！' }
    ]
  },

  // =========================================================
  // 第一章委托剧情
  // =========================================================
  q_ch1_river_pre: {
    loc: '青莲渡口 · 河滩',
    bg: 'assets/images/bg_pier_night.jpg?v=5',
    lines: [
      { speaker: 'suheng', sprites: ['jinli', 'suheng'], text: '妙瑞，请靠我近些。这河滩寒雾透着阴邪，似乎是水魅作祟——若待会儿溅湿衣裳着了凉，我可会心疼的。' },
      { speaker: 'chiyang', sprites: ['chiyang', 'suheng'], text: '啧，温素衡你说话能不能别这么肉麻？苏妙瑞，跟我上，先干翻这群水鬼！' }
    ]
  },
  q_ch1_river_post: {
    loc: '青莲渡口 · 河滩',
    bg: 'assets/images/bg_pier_night.jpg?v=5',
    lines: [
      { speaker: 'narrator', sprites: ['jinli', 'suheng'], text: '水魅消散，河水重归清澈。温素衡支开旁人，掏出带着淡淡艾草清香的温热丝帕，动作细致地替你拭去颊边水珠。' },
      {
        choicePrompt: '他温润的指腹擦过眼角，眸光专注得仿佛世间只剩你一人，你轻声说道……',
        choices: [
          {
            label: '“素衡对我这样好，我都快习惯依赖你了。”',
            effects: { affinity: { suheng: 10 }, flag: 'q_ch1_river_perfect' },
            nextLines: [
              { speaker: 'suheng', sprites: ['jinli', 'suheng'], text: '（眼底闪过一丝满足与偏执的微光，唇角温柔弯起）那便一直依赖我吧，妙瑞——除了我，谁也照料不好你。（邻里感念河道复清，特赠额外谢礼 180 两！）' }
            ]
          },
          {
            label: '“谢谢素衡！这点水花可难不倒终南女侠！”',
            effects: { affinity: { suheng: 3 } },
            nextLines: [
              { speaker: 'suheng', sprites: ['jinli', 'suheng'], text: '呵呵，妙瑞英气十足，是我多虑了。咱们回城交差吧。' }
            ]
          }
        ]
      }
    ]
  },

  q_ch1_sword_pre: {
    loc: '城外荒林 · 黑风寨',
    bg: 'assets/images/bg_town.jpg?v=5',
    lines: [
      { speaker: 'qingzhou', sprites: ['qingzhou', 'jinli'], text: '小丫头，钱老爷托付寻回的传家宝剑名叫【青霜剑】，待会儿进了黑风寨可别被山贼库房里其它花哨赝品晃了眼。' },
      { speaker: 'chiyang', sprites: ['chiyang', 'qingzhou'], text: '放心吧顾东家，看我一腿踹开山寨大门！' }
    ]
  },
  q_ch1_sword_post: {
    loc: '黑风寨藏宝库',
    bg: 'assets/images/bg_town.jpg?v=5',
    lines: [
      { speaker: 'narrator', sprites: ['jinli', 'qingzhou', 'chiyang'], text: '击退山匪后，兵器架上并排陈列着三柄寒光凛凛的古剑，剑鞘铭文各不相同。' },
      {
        choicePrompt: '钱老爷重金悬赏寻回的传家宝剑究竟是哪一柄？（选对可获 600 两额外赏金！）',
        choices: [
          {
            label: '取走【青霜剑】',
            effects: { flag: 'q_ch1_sword_perfect', affinity: { qingzhou: 6, chiyang: 5 } },
            nextLines: [
              { speaker: 'qingzhou', sprites: ['jinli', 'qingzhou'], text: '（轻笑赞许地揉了揉你的发顶）好记性，正是【青霜剑】。这 600 两额外赏银归你管账，想买什么尽管挑。' }
            ]
          },
          {
            label: '取走【赤霄剑】',
            effects: {},
            nextLines: [
              { speaker: 'chiyang', sprites: ['jinli', 'chiyang'], text: '诶？回城后钱老爷直摇头说不是这柄……哎呀，只拿到基础委托费，600 两奖金飞啦！' }
            ]
          },
          {
            label: '取走【秋风剑】',
            effects: {},
            nextLines: [
              { speaker: 'qingzhou', sprites: ['jinli', 'qingzhou'], text: '（温声安抚）拿错了也无妨，吃一堑长一智，下回记牢雇主的叮嘱便是。' }
            ]
          }
        ]
      }
    ]
  },

  // 第一章结束主线：初遇 23 岁清冷毒舌天才谢玄澜 + 收服 24 岁漠北孤鸿剑客楚霜刃
  q_ch1_end_pre: {
    loc: '朱砂渡 · 南城门',
    bg: 'assets/images/bg_pier_night.jpg?v=5',
    lines: [
      { speaker: 'narrator', sprites: ['chiyang', 'qingzhou', 'suheng'], text: '夜风骤冷，南城门外杀意弥漫。玄煞斥候阵前，一名霜白衣袍、神情冷峻的塞外剑客缓缓拔剑，双眸却被诡异黑雾笼罩！' },
      { speaker: 'shuangren', sprites: ['shuangren'], text: '……奉玄煞令，取四象红玉。挡我剑锋者，无赦。' },
      { speaker: 'xuanlan', sprites: ['xuanlan', 'jinli'], text: '（一道清冽微带讥诮的年轻男声自城楼飞檐落下）蠢笨。看不出他眉心缠着玄煞摄魂丝么？穿棕色劲装那个小女侠——用你的厚土内劲震断黑雾即可救他，别白白毁了一块剑道好料。' },
      { speaker: 'jinli', sprites: ['xuanlan', 'jinli'], text: '（抬头望见银月发冠、星眸冷傲的年轻贵公子）哼，话真毒，不过多谢指点！大家手下留情，先破了那邪术！' }
    ]
  },
  q_ch1_end_post: {
    loc: '朱砂渡 · 南城门',
    bg: 'assets/images/bg_pier_night.jpg?v=5',
    unlockCg: 'bg_pier_night',
    lines: [
      { speaker: 'narrator', sprites: ['shuangren', 'xuanlan'], text: '随着苏妙瑞一记太极劲掌震碎黑雾，白衣剑客身形一震，冷灰色的眼眸终于恢复清明。' },
      { speaker: 'shuangren', sprites: ['shuangren', 'jinli'], text: '（单膝点地，郑重抱拳，语气古板却字字铿锵）漠北孤鸿谷楚霜刃，竟遭玄煞妖人下蛊沦为傀儡！苏姑娘救命之恩重如泰山——从此霜刃人剑皆归姑娘差遣，赴汤蹈火，绝无二话！' },
      { speaker: 'chiyang', sprites: ['chiyang', 'shuangren'], text: '喂喂！塞外来的木头，什么叫人剑皆归她差遣啊，保护妙瑞哪轮得到你抢先！……不过刚才那一剑确实够快，算你入伙！' },
      { speaker: 'shuangren', sprites: ['chiyang', 'shuangren'], text: '（极其认真地朝霍赤阳点头）霍少主放心，在下不善言辞，只负责砍杀强敌与听从苏姑娘吩咐。' },
      { speaker: 'xuanlan', sprites: ['xuanlan', 'jinli'], text: '（负手轻掸袍角灰尘，星眸淡淡瞥你一眼）灵枢占星阁，谢玄澜。方才算你还有几分悟性——若哪日不想再像无头苍蝇般乱撞，便来占星阁找我。记住，进门前擦干净鞋底尘土。' },
      { speaker: 'narrator', text: '【漠北孤鸿剑客 · 楚霜刃正式加入队伍！】【第一章完 · 进入第二章：古渡迷雾深】提示：楚霜刃不入五行连击环但单体暴击极高，别忘了去【队伍阵型】调整前后排站位！' }
    ]
  },

  // =========================================================
  // 第二章委托剧情
  // =========================================================
  q_ch2_spice_pre: {
    loc: '朱砂长街 · 茶行码头',
    bg: 'assets/images/bg_town.jpg?v=5',
    lines: [
      { speaker: 'qingzhou', sprites: ['qingzhou', 'shuangren'], text: '茶行托付押运的是【明前龙井与沉香木】。霜刃兄弟与小妙瑞护好货车，莫让山匪惊着她。' },
      { speaker: 'shuangren', sprites: ['qingzhou', 'shuangren'], text: '得令。贼寇敢近苏姑娘三步，霜刃一剑断之。' }
    ]
  },
  q_ch2_spice_post: {
    loc: '青莲码头 · 货栈',
    bg: 'assets/images/bg_town.jpg?v=5',
    lines: [
      { speaker: 'narrator', sprites: ['jinli', 'qingzhou'], text: '击退截货贼人后，码头管事请你将本趟押运的货单报与他核验，核对无误方可发放额外红利。' },
      {
        choicePrompt: '你向码头管事报出押运的货物名称：',
        choices: [
          {
            label: '“正是【明前龙井与沉香木】，分毫不差！”',
            effects: { flag: 'q_ch2_spice_perfect', affinity: { qingzhou: 6, shuangren: 5 } },
            nextLines: [
              { speaker: 'qingzhou', sprites: ['jinli', 'qingzhou'], text: '（眼底满是纵容笑意）干得漂亮！管事爽快付了 450 两额外红利，今晚回醉月坊，顾叔亲自温壶桂花甜酿犒劳你。' }
            ]
          },
          {
            label: '“呃……好像是陈年普洱与白檀香？”',
            effects: {},
            nextLines: [
              { speaker: 'shuangren', sprites: ['jinli', 'shuangren'], text: '虽货无缺损，管事却扣掉了额外赏银……苏姑娘莫自责，下次押运货单由霜刃一字不差背下来。' }
            ]
          }
        ]
      }
    ]
  },

  // 第二章结束主线：营救掌柜 + 23岁清冷天才谢玄澜入队 + 八百年前赤泪真相
  q_ch2_end_pre: {
    loc: '青莲古庵 · 星阵前',
    bg: 'assets/images/bg_astrology.jpg?v=5',
    unlockCg: 'bg_astrology',
    lines: [
      { speaker: 'narrator', sprites: ['xuanlan', 'jinli'], text: '归云客栈老板娘遭玄煞黑袍长老掳至古庵。危急关头，漫天清冷星辉破空而降——23岁的天才卦师谢玄澜衣袂翻飞踏月现身，一道澄澈玄武水幕稳稳挡在你身前！' },
      { speaker: 'chiyang', sprites: ['chiyang', 'xuanlan'], text: '那道玄水灵光——毒舌卦师，原来你就是最后一位守护者，玄武红玉之主？！' },
      { speaker: 'xuanlan', sprites: ['xuanlan', 'jinli'], text: '（微侧过精致冷峻的侧颜，耳尖藏着一丝不易察觉的薄红，语气却依旧高傲）……吵死了。我可不是为了帮你，只是卦象显示若再不管，某些冒失鬼怕是要把命折在这破庵里。退后半步，看清星阵如何破敌！' }
    ]
  },
  q_ch2_end_post: {
    loc: '四象古坛 · 八百年前幻境',
    bg: 'assets/images/bg_astrology.jpg?v=5',
    cg: 'assets/images/cg_crimson_tear.jpg?v=5',
    unlockCg: 'cg_crimson_tear',
    lines: [
      { speaker: 'narrator', text: '击败玄煞黑袍长老后，青龙、朱雀、白虎、玄武四枚红玉与苏妙瑞胸前的古玉同时绽放绯红光华，将六人牵入八百年前的记忆长河！' },
      { speaker: 'narrator', text: '原来八百年前，天地大旱、玄煞焰帝因痛失所爱化悲愤为劫火。唯有当年一位终南女侠与四象守护者以赤诚之心化作“赤泪玉髓”，才将焰帝残魂封印于朱砂渡下。' },
      { speaker: 'xuanlan', sprites: ['xuanlan', 'jinli'], text: '（凝视空中悬浮的赤泪玉髓，清冷嗓音少见地柔和下来）苏妙瑞……你的前世，正是当年立誓化解焰帝执念的终南剑姬。如今五方归位，从今日起我便与你们同行——免得你把这盘八百年的棋走砸了。' },
      { speaker: 'qingzhou', sprites: ['qingzhou', 'chiyang', 'suheng'], text: '镖局、酒坊、药庐、占星阁、孤鸿谷——平日素不相干的五路人马，倒全为了你一个小女侠聚齐了。放心吧妙瑞，这一战我们五人绝不会让你孤单。' },
      { speaker: 'narrator', text: '【清冷天才卦师 · 谢玄澜正式加入队伍！】【木→火→土→金→水 完整五行五连击解锁！】【第二章完 · 进入第三章：赤泪前尘录】' }
    ]
  },

  // =========================================================
  // 第三章委托剧情（东海采珠赠心上人 + 柳香郁修罗场 + 决战前夜）
  // =========================================================
  q_ch3_pearl_pre: {
    loc: '东海浅滩 · 碧水礁',
    bg: 'assets/images/bg_pier_night.jpg?v=5',
    lines: [
      { speaker: 'narrator', sprites: ['chiyang', 'qingzhou', 'suheng'], text: '海风微咸，五位风格迥异的男子难得休战相伴，陪你在月色浅滩拾贝说笑。不料深水处竟游出一条守护灵珠的赤鳞妖蟒！' },
      { speaker: 'xuanlan', sprites: ['xuanlan', 'shuangren'], text: '正好试试我们五人齐聚后的【五行相生五连击】！按木、火、土、金、水之序集火攻向妖蟒，别拖后腿！' }
    ]
  },
  q_ch3_pearl_post: {
    loc: '东海浅滩 · 月映珠光',
    bg: 'assets/images/bg_pier_night.jpg?v=5',
    lines: [
      { speaker: 'narrator', text: '制服妖蟒后，除了交付给珍宝阁的贡珠，你还意外采到一枚举世无双的绯色珍珠贝，在月光下流转着如泣如诉的暖红光泽。' },
      {
        choicePrompt: '你要把这枚独一无二的“红泪明珠”亲手送给哪一位男子？（好感度大幅提升！）',
        choices: [
          {
            label: '送给镖局少主【霍赤阳】——配他鲜衣怒马正相宜',
            effects: { affinity: { chiyang: 18 }, flag: 'q_ch3_pearl_perfect' },
            nextLines: [
              { speaker: 'chiyang', sprites: ['jinli', 'chiyang'], text: '给、给我的？！苏妙瑞，你可知道在咱们江南送男子随身明珠意味着什么……笨蛋，我霍赤阳收下了，这辈子都不许反悔！' }
            ]
          },
          {
            label: '赠予醉月东家【顾青舟】——谢他一路温柔纵容',
            effects: { affinity: { qingzhou: 18 }, flag: 'q_ch3_pearl_perfect' },
            nextLines: [
              { speaker: 'qingzhou', sprites: ['jinli', 'qingzhou'], text: '（怔了一瞬，随即低笑将你的手连同明珠一起拢在温热掌心）小丫头，收了你的信物，顾叔可就没法只拿你当小辈哄着了。等此战了结，随我回醉月坊喝合卺酒，好不好？' }
            ]
          },
          {
            label: '送给腹黑医痴【温素衡】——愿君岁岁长安',
            effects: { affinity: { suheng: 18 }, flag: 'q_ch3_pearl_perfect' },
            nextLines: [
              { speaker: 'suheng', sprites: ['jinli', 'suheng'], text: '（指尖摩挲明珠，眼底漾开既温柔又炽烈的光）妙瑞亲手所赠，胜过世间万般灵药。既然给了我，你的心往后便只能归我温素衡一人了。' }
            ]
          },
          {
            label: '送给清冷天才【谢玄澜】——比星辰更动人的掌中光',
            effects: { affinity: { xuanlan: 18 }, flag: 'q_ch3_pearl_perfect' },
            nextLines: [
              { speaker: 'xuanlan', sprites: ['jinli', 'xuanlan'], text: '（冷白耳尖瞬间染红，别过脸却死死攥紧明珠不肯撒手）……俗气。谁要你送这种沾着海水的东西……咳，既然送了，便不准再收回，也绝不准送给别人。' }
            ]
          },
          {
            label: '送给漠北剑客【楚霜刃】——愿寒剑之旁亦有温情',
            effects: { affinity: { shuangren: 18 }, flag: 'q_ch3_pearl_perfect' },
            nextLines: [
              { speaker: 'shuangren', sprites: ['jinli', 'shuangren'], text: '（耳根通红，双手郑重接过系上剑穗）苏姑娘厚爱，霜刃铭刻肺腑！此剑与我此生，皆唯姑娘马首是瞻！' }
            ]
          }
        ]
      }
    ]
  },

  q_ch3_intel_pre: {
    loc: '归云客栈 · 二楼雅间',
    bg: 'assets/images/bg_inn.jpg?v=5',
    lines: [
      { speaker: 'narrator', sprites: ['jinli'], text: '雅间竹帘后，风流俊美的情报公子【柳香郁】轻摇玉扇，笑吟吟地亮出玄煞秘巢布防图。' },
      { speaker: 'custom', speakerName: '柳香郁', sprites: ['jinli'], text: '苏女侠生得如此灵动可人，这份绝密情报嘛——要么爽快付我 500 两银子；要么……今夜留下来陪在下把酒听琴、抵作报酬，如何呀？' },
      { speaker: 'narrator', sprites: ['chiyang', 'qingzhou', 'xuanlan'], text: '门缝外隐约传来五道风格迥异却同样森寒的醋意目光（霍赤阳差点踹门、温素衡摸出了银针、连顾青舟和谢玄澜脸色都沉了下来）……你该如何抉择？' },
      {
        choicePrompt: '面对风流公子柳香郁的交易条件，你的选择是：',
        choices: [
          {
            label: '爽快拍银：“江湖交易明码标价，拿去 500 两！”',
            effects: { gold: -500, affinity: { chiyang: 5, qingzhou: 5, suheng: 5, xuanlan: 5, shuangren: 5 } },
            nextLines: [
              { speaker: 'custom', speakerName: '柳香郁', sprites: ['jinli'], text: '啧，真是不解风情的小辣椒！拿去吧，玄煞长老就在城西秘道等你！' },
              { speaker: 'qingzhou', sprites: ['qingzhou', 'xuanlan'], text: '（推门进来，温声替你理好衣领）做得好，银子花光了有酒坊和镖局兜底，可不许被外头的登徒子占去半点便宜。' }
            ]
          },
          {
            label: '心疼银子，硬着头皮答应陪饮几杯抵债……',
            effects: { affinity: { chiyang: -18, qingzhou: -18, suheng: -18, xuanlan: -18, shuangren: -18 } },
            nextLines: [
              { speaker: 'narrator', sprites: ['chiyang', 'xuanlan', 'suheng'], text: '虽然省下了 500 两银子，可当你带着一身酒香走出雅间时，门外五位男子脸色一个比一个难看……全员醋意爆发，好感度大幅下降！' }
            ]
          }
        ]
      }
    ]
  },
  q_ch3_intel_post: {
    loc: '城西秘道',
    bg: 'assets/images/bg_pier_night.jpg?v=5',
    lines: [
      { speaker: 'xuanlan', sprites: ['xuanlan', 'jinli'], text: '玄煞外围伏兵已清。明日月圆，便是与焰帝残魂的最终决战——今夜早些歇息，别明天连拳都握不稳。' },
      { speaker: 'qingzhou', sprites: ['qingzhou', 'jinli'], text: '妙瑞，大战在即，今晚也该去向你心里最牵挂的那个人，说一句心里话了。' }
    ]
  },

  // =========================================================
  // 决战前夜（决定最终恋爱结局！）
  // =========================================================
  q_ch3_eve: {
    loc: '青莲古渡口 · 决战前夜',
    bg: 'assets/images/bg_pier_night.jpg?v=5',
    unlockCg: 'bg_pier_night',
    lines: [
      { speaker: 'narrator', text: '大战前夜，朱砂渡万籁俱寂，唯有一轮明月悬于湖面，画舫红灯随波轻晃。' },
      { speaker: 'jinli', sprites: ['jinli'], text: '明天就是与玄煞焰帝的最后一战了。在踏入古坛之前……我最想见的人，是他。' },
      {
        choicePrompt: '决战前夜，你要去见哪一位男子倾诉心意？（将决定通关后的专属结局！）',
        choices: [
          {
            label: '去找镇远镖局少主【霍赤阳】——鲜衣怒马，炽热如初',
            effects: { flag: 'eve_target_chiyang', affinity: { chiyang: 6 } },
            nextLines: [
              { speaker: 'chiyang', sprites: ['jinli', 'chiyang'], text: '我就知道你会来找我！苏妙瑞听好了：明天无论敌人多强，我霍赤阳都会挡在你前头。等打完这一仗，你不许再躲着我的心意了！' }
            ]
          },
          {
            label: '往醉月酒坊寻【顾青舟】——桂香盈袖，温柔倚靠',
            effects: { flag: 'eve_target_qingzhou', affinity: { qingzhou: 6 } },
            nextLines: [
              { speaker: 'qingzhou', sprites: ['jinli', 'qingzhou'], text: '（将你轻轻拥入带着桂花酒香的怀抱，声音低沉而克制地颤抖）傻丫头，我今年三十有四，本怕年岁相差太多耽误了你……可既然你奔向了我，明日归来，顾青舟便用余生将你捧在掌心，再不放手。' }
            ]
          },
          {
            label: '去找济世药庐少主【温素衡】——杏林暖茶，独一份的偏爱',
            effects: { flag: 'eve_target_suheng', affinity: { suheng: 6 } },
            nextLines: [
              { speaker: 'suheng', sprites: ['jinli', 'suheng'], text: '妙瑞，这枚我亲手缝制的安神玉囊，请你贴身戴好。明日一战，你只需勇往直前；往后余生，我绝不会再把你让给任何人。' }
            ]
          },
          {
            label: '去找灵枢天才卦师【谢玄澜】——嘴硬心软，唯卿逆天命',
            effects: { flag: 'eve_target_xuanlan', affinity: { xuanlan: 6 } },
            nextLines: [
              { speaker: 'xuanlan', sprites: ['jinli', 'xuanlan'], text: '（星眸映着月色，难得卸下所有傲气，修长指尖轻扣住你的手指）我算尽天下天机，唯独在你身上输得一败涂地……苏妙瑞，明日破劫之后，别再走了，留在占星阁陪我一辈子，好不好？' }
            ]
          },
          {
            label: '去找漠北孤鸿剑客【楚霜刃】——寒剑相照，生死与共',
            effects: { flag: 'eve_target_shuangren', affinity: { shuangren: 6 } },
            nextLines: [
              { speaker: 'shuangren', sprites: ['jinli', 'shuangren'], text: '苏姑娘……霜刃半生漂泊塞外，原以为剑客注定孤寂。唯独遇你之后，方知心有所属之暖。明日一战，剑在人在，生死相随！' }
            ]
          }
        ]
      },
      {
        bg: 'assets/images/cg_crimson_tear.jpg?v=5',
        loc: '四象古坛 · 最终决战',
        speaker: 'custom',
        speakerName: '玄煞焰帝',
        text: '八百年恨火未熄，终南女侠竟敢再携四象红玉临坛！便叫这朱砂渡，随吾一并化为灰烬吧！'
      },
      { speaker: 'jinli', sprites: ['jinli', 'qingzhou', 'xuanlan'], text: '前辈的悲伤与执念，就由我们五派同心的羁绊来彻底化解！诸位——五行相生，全力一战！' }
    ]
  },

  // =========================================================
  // 各地点专属心动事件（每位男主 2 段极富个人特色的剧情）
  // =========================================================
  visit_chiyang_1: {
    loc: '镇远镖局 · 演武场',
    bg: 'assets/images/bg_escort.jpg?v=5',
    unlockCg: 'bg_escort',
    lines: [
      { speaker: 'chiyang', sprites: ['jinli', 'chiyang'], fx: 'hop', text: '喝！哈！——喂，苏妙瑞，趴在镇远镖局墙头偷看本少爷练腿法干嘛？是不是觉得我走镖英姿帅呆了？' },
      {
        choicePrompt: '少年擦着额角汗珠得意地冲你挑眉，你笑着回应：',
        choices: [
          {
            label: '“嗯，霍少主认真练武的样子确实耀眼得移不开眼。”',
            effects: { affinity: { chiyang: 10 } },
            nextLines: [
              { speaker: 'chiyang', sprites: ['jinli', 'chiyang'], fx: 'blush', text: '咳、咳咳！你怎么直球打得这么狠啊？！……别笑了！走，本少爷请你吃巷口最甜的糖炒栗子！' }
            ]
          },
          {
            label: '“少臭美啦，收腿慢了半拍，下来跟我拆两招！”',
            effects: { affinity: { chiyang: 7 } },
            nextLines: [
              { speaker: 'chiyang', sprites: ['jinli', 'chiyang'], fx: 'hop', text: '好哇敢挑我镇远镖局的毛病！看招——哈哈，跟你切磋真是痛快极了！' }
            ]
          }
        ]
      }
    ]
  },
  visit_chiyang_2: {
    loc: '镇远镖局 · 朱砂街口',
    bg: 'assets/images/bg_escort.jpg?v=5',
    lines: [
      { speaker: 'chiyang', sprites: ['jinli', 'chiyang'], text: '喏，拿着！刚才押完城西那趟镖，顺路把整条街最后两包刚出锅的糖炒栗子和凤凰糖画全包圆了……才不是怕你馋嘴专门排的队！' },
      {
        choicePrompt: '接过滚烫香甜的纸包，你看着别过脸藏起红晕的霍赤阳：',
        choices: [
          {
            label: '踮脚笑看他：“嘴硬的霍少主其实最体贴啦，谢谢你。”',
            effects: { affinity: { chiyang: 12 } },
            nextLines: [
              { speaker: 'chiyang', sprites: ['jinli', 'chiyang'], fx: 'blush', text: '唔……你再这么笑，我以后每押完一趟镖，都要把全江南的点心都扛回来孝敬你！' }
            ]
          },
          {
            label: '“哈哈，正好饿了，咱们分着吃！”',
            effects: { affinity: { chiyang: 7 } },
            nextLines: [
              { speaker: 'chiyang', sprites: ['jinli', 'chiyang'], text: '真拿你这小吃货没办法……行吧，热乎的栗子我替你剥壳！' }
            ]
          }
        ]
      }
    ]
  },

  visit_qingzhou_1: {
    loc: '醉月酒坊 · 临水桂阁',
    bg: 'assets/images/bg_winery.jpg?v=5',
    unlockCg: 'bg_winery',
    lines: [
      { speaker: 'qingzhou', sprites: ['jinli', 'qingzhou'], fx: 'close', text: '（34岁的醉月酒坊东家正摇扇启封一坛陈酿，见你探头进来，眼角漾开温醇宠溺的笑意）小妙瑞的鼻子可真灵，这坛十年秋露桂花醉刚启封就寻过来了。来，替顾叔尝尝甜度合不合心意？' },
      {
        choicePrompt: '他微微倾身替你斟酒，醇厚桂香混着熟男沉稳的松木气息萦绕身畔：',
        choices: [
          {
            label: '“酒香醇厚，更胜江南月色——青舟叔酿的酒天下第一。”',
            effects: { affinity: { qingzhou: 11 } },
            nextLines: [
              { speaker: 'qingzhou', sprites: ['jinli', 'qingzhou'], fx: 'blush', text: '（低笑一声，温热指尖轻拂去你发梢一片落桂）小丫头嘴这么甜，可别把顾叔哄得真醉了呀。' }
            ]
          },
          {
            label: '“青舟叔昔年在商海奔波，如今退隐江南可会觉得孤单？”',
            effects: { affinity: { qingzhou: 10 } },
            nextLines: [
              { speaker: 'qingzhou', sprites: ['jinli', 'qingzhou'], fx: 'blush', text: '（目光蓦地柔软下来，声音低沉动人）从前确有几分倦意与孤寂……可自从你闯进醉月坊，这江南烟雨倒突然鲜活起来了。' }
            ]
          }
        ]
      }
    ]
  },
  visit_qingzhou_2: {
    loc: '醉月酒坊 · 临水露台',
    bg: 'assets/images/bg_winery.jpg?v=5',
    lines: [
      { speaker: 'qingzhou', sprites: ['jinli', 'qingzhou'], text: '晚风起凉了，怎么穿得这么单薄就跑上露台看船？喏，把我这件青衫外氅披上——放心，带着桂花香，不脏。' },
      {
        choicePrompt: '宽大温暖的外氅带着他沉稳的体温裹住双肩，你仰头望向月色下温润深沉的顾青舟：',
        choices: [
          {
            label: '轻轻拉住他的衣袖：“有青舟叔在身边，再冷的夜风都变暖了。”',
            effects: { affinity: { qingzhou: 13 } },
            nextLines: [
              { speaker: 'qingzhou', sprites: ['jinli', 'qingzhou'], fx: 'blush', text: '（耳畔传来他极轻的一声叹息，大掌顺势握紧你微凉的手）一口一个“青舟叔”，又偏要这样直白地撩拨我……妙瑞，你可真叫我毫无招架之力。' }
            ]
          },
          {
            label: '“陪我一起看会儿画舫灯火吧，顾东家！”',
            effects: { affinity: { qingzhou: 8 } },
            nextLines: [
              { speaker: 'qingzhou', sprites: ['jinli', 'qingzhou'], text: '好，只要你想看，不管多久，我都陪着你。' }
            ]
          }
        ]
      }
    ]
  },

  visit_suheng_1: {
    loc: '济世药庐 · 晒药廊',
    bg: 'assets/images/bg_linhouse.jpg?v=5',
    lines: [
      { speaker: 'suheng', sprites: ['jinli', 'suheng'], text: '妙瑞来得正好。今日门外好些闲人借口抓药想打听你的去向，都被我用几副极苦的黄连汤打发走了。来，喝这盅我专门为你小火煨的冰糖雪梨羹。' },
      {
        choicePrompt: '听出他温润笑声里藏着的一点小心思，你忍俊不禁地看着温素衡：',
        choices: [
          {
            label: '“原来素衡还会悄悄吃醋赶跑闲人呀？这甜汤真好喝！”',
            effects: { affinity: { suheng: 12 } },
            nextLines: [
              { speaker: 'suheng', sprites: ['jinli', 'suheng'], fx: 'blush', text: '（眸光微暗却笑得愈发温雅，轻声道）我从不掩饰自己的私心——若妙瑞只喝我熬的汤、只进我药庐的门，我便心满意足了。' }
            ]
          },
          {
            label: '“喝完有力气了，我帮你一起把这几筐药材晒好吧！”',
            effects: { affinity: { suheng: 7 } },
            nextLines: [
              { speaker: 'suheng', sprites: ['jinli', 'suheng'], text: '有妙瑞陪着，再繁琐的炮制药材也成了世间乐事。' }
            ]
          }
        ]
      }
    ]
  },
  visit_suheng_2: {
    loc: '济世药庐 · 院外长街',
    bg: 'assets/images/bg_town.jpg?v=5',
    lines: [
      { speaker: 'narrator', sprites: ['suheng', 'jinli'], text: '街口有几个轻浮纨绔正拦住你搭讪，一向斯文清雅的温素衡竟不疾不徐走上前，微笑着往对方茶杯里轻弹了一撮极淡的痒痒草粉，三言两语把那群纨绔吓得连滚带爬逃窜。' },
      { speaker: 'suheng', sprites: ['jinli', 'suheng'], text: '（收起白玉药瓶，转回身面对你时又恢复了如沐春风的温柔）抱歉，方才让你见到我失礼的一面……可谁敢对你无礼，我实在很难保持医者仁心呢。' },
      {
        choicePrompt: '看着平时温润的公子为自己露出暗藏锋芒的腹黑一面：',
        choices: [
          {
            label: '轻轻挽住他的手臂：“偏爱我又护短的素衡，其实超迷人的！”',
            effects: { affinity: { suheng: 13 } },
            nextLines: [
              { speaker: 'suheng', sprites: ['jinli', 'suheng'], fx: 'blush', text: '（耳尖微红，反手稳稳扣紧你的指尖）只要妙瑞不嫌我偏执，这双执针悬壶的手，永远只护着你一人。' }
            ]
          },
          {
            label: '“哈哈，幸好我没得罪过温大夫！”',
            effects: { affinity: { suheng: 8 } },
            nextLines: [
              { speaker: 'suheng', sprites: ['jinli', 'suheng'], text: '傻话，我对你哪里舍得下半分重手。' }
            ]
          }
        ]
      }
    ]
  },

  visit_xuanlan_1: {
    loc: '灵枢占星阁 · 浑天仪畔',
    bg: 'assets/images/bg_astrology.jpg?v=5',
    unlockCg: 'bg_astrology',
    lines: [
      { speaker: 'xuanlan', sprites: ['jinli', 'xuanlan'], fx: 'close', text: '（23岁的天才卦师正垂眸拨动青铜星仪，听见推门声连头也不抬，嗓音清冷带刺）进门踩到我刚画好的星尘线了。苏妙瑞，你每天除了乱闯别人的清净地，就没有更雅致的事可做么？' },
      {
        choicePrompt: '明明嘴上嫌弃，案几上却早已摆着一盘刚温好的桂花糕与清茶，你眨眨眼回答：',
        choices: [
          {
            label: '“谢阁主嘴上赶我走，怎么提前把桂花糕都替我备好啦？”',
            effects: { affinity: { xuanlan: 13 } },
            nextLines: [
              { speaker: 'xuanlan', sprites: ['jinli', 'xuanlan'], fx: 'blush', text: '（执仪的手微顿，冷白耳尖刹那透红，强装镇定冷哼）……那是、那是算错星象多买的点心，怕放坏了才顺手赏你！要吃快吃，别掉渣在我的星卷上！' }
            ]
          },
          {
            label: '“请天才谢阁主替我算算，此番朱砂渡之劫能否逢凶化吉？”',
            effects: { affinity: { xuanlan: 7 } },
            nextLines: [
              { speaker: 'xuanlan', sprites: ['jinli', 'xuanlan'], text: '哼，早就替你算过三遍了——凶险虽有，但只要你乖乖听我指挥，绝不会有事。' }
            ]
          }
        ]
      }
    ]
  },
  visit_xuanlan_2: {
    loc: '灵枢占星阁 · 圆月洞窗前',
    bg: 'assets/images/bg_astrology.jpg?v=5',
    lines: [
      { speaker: 'xuanlan', sprites: ['jinli', 'xuanlan'], text: '（月色洒在年轻贵公子清绝的眉眼上，他低声轻叹）昔日在京城钦天监，所有人都捧我为无所不能的天算神童，却无一人敢靠近我三步。我辞官躲来朱砂渡，原想图个清净……谁知偏偏遇上你这么个不怕冷脸的笨蛋。' },
      {
        choicePrompt: '看着一向傲娇毒舌的天才青年难得流露脆弱与真心：',
        choices: [
          {
            label: '走近一步笑看他：“再冷的高岭之花，在我眼里也是心软可爱的谢玄澜呀。”',
            effects: { affinity: { xuanlan: 14 } },
            nextLines: [
              { speaker: 'xuanlan', sprites: ['jinli', 'xuanlan'], fx: 'blush', text: '（眸光剧烈一颤，伸手轻轻捏住你的脸颊，耳红却声音低柔）谁准你用“可爱”形容本阁主的……罢了。看在你这么大胆的份上，今晚的星河，只准你一个人陪我看。' }
            ]
          },
          {
            label: '“以后我常来找你斗嘴，保证占星阁再也不冷清！”',
            effects: { affinity: { xuanlan: 8 } },
            nextLines: [
              { speaker: 'xuanlan', sprites: ['jinli', 'xuanlan'], text: '……随你便吧。只要记得擦干净鞋底进来。' }
            ]
          }
        ]
      }
    ]
  },

  visit_shuangren_1: {
    loc: '青莲古渡口 · 柳岸',
    bg: 'assets/images/bg_pier_night.jpg?v=5',
    lines: [
      { speaker: 'shuangren', sprites: ['jinli', 'shuangren'], text: '苏姑娘。方才见几名地痞欺凌卖花老翁，已被霜刃以剑鞘击退。老翁硬塞了一支晚香玉，又见你昨日随口提过城南酥饼好吃，在下便一并买来了——尚有余温。' },
      {
        choicePrompt: '看着冷面漠北剑客左手捧着小白花、右手小心翼翼护着油纸酥饼的呆萌反差：',
        choices: [
          {
            label: '笑盈盈接过插在鬓边：“霜刃把我说过的每句话都记在心上，真叫人感动！”',
            effects: { affinity: { shuangren: 12 } },
            nextLines: [
              { speaker: 'shuangren', sprites: ['jinli', 'shuangren'], fx: 'blush', text: '（视线定在你鬓边小白花上，整张冷峻的脸瞬间涨红，僵硬抱拳）姑、姑娘戴着极美！在下心率过速，先去渡口挥剑三百下平复气息！' }
            ]
          },
          {
            label: '“行侠仗义又跑腿辛苦啦，改日我请你去客栈吃东坡肉！”',
            effects: { affinity: { shuangren: 7 } },
            nextLines: [
              { speaker: 'shuangren', sprites: ['jinli', 'shuangren'], text: '能与苏姑娘同席共餐，霜刃求之不得！' }
            ]
          }
        ]
      }
    ]
  },
  visit_shuangren_2: {
    loc: '青莲古渡口 · 画舫旁',
    bg: 'assets/images/bg_pier_night.jpg?v=5',
    lines: [
      { speaker: 'narrator', sprites: ['shuangren', 'jinli'], text: '曾被楚霜刃教训过的浪荡子今日痛改前非，捧着新鲜莲蓬鞠躬致谢，把这位不善交际的漠北剑客夸得手足无措。' },
      { speaker: 'shuangren', sprites: ['jinli', 'shuangren'], text: '塞外风沙苦寒，我原以为握剑只为活命与复仇。直到遇见苏姑娘，方知剑亦可护人向善、护心中所爱。' },
      {
        choicePrompt: '你望着月色下眉目终于舒展柔和的楚霜刃：',
        choices: [
          {
            label: '“你眉眼放松笑起来的时候，比漫天月色还要迷人呢。”',
            effects: { affinity: { shuangren: 13 } },
            nextLines: [
              { speaker: 'shuangren', sprites: ['jinli', 'shuangren'], fx: 'blush', text: '苏、苏妙瑞！你怎可说出如此令我剑心大乱之语……可若对象是你，霜刃甘之如饴。' }
            ]
          },
          {
            label: '“今后江湖路远，咱们继续并肩同行！”',
            effects: { affinity: { shuangren: 8 } },
            nextLines: [
              { speaker: 'shuangren', sprites: ['jinli', 'shuangren'], text: '嗯！此生唯愿随苏姑娘同进同退！' }
            ]
          }
        ]
      }
    ]
  },

  // =========================================================
  // 六大完整乙女结局
  // =========================================================
  ending_chiyang: {
    loc: '尾声 · 红衣少主伴天涯',
    bg: 'assets/images/bg_escort.jpg?v=5',
    unlockCg: 'end_chiyang',
    lines: [
      { speaker: 'narrator', text: '玄煞焰帝的百年执念终于在赤泪玉髓的暖光中烟消云散，朱砂渡重归风平浪静。' },
      { speaker: 'chiyang', sprites: ['jinli', 'chiyang'], fx: 'hop', text: '呼——总算大功告成啦！喂，苏妙瑞，镇远镖局少夫人的位子我都替你空好了，你可不许赖账！' },
      { speaker: 'jinli', sprites: ['jinli', 'chiyang'], text: '哈哈，谁答应得这么快呀！说好了，往后一起押镖闯江湖，吵架你得先让着我、还要包揽一路糖炒栗子！' },
      { speaker: 'chiyang', sprites: ['jinli', 'chiyang'], fx: 'blush', text: '（得意又宠溺地牵紧你的手）一言为定！红衣少主配终南女侠，天涯海角，咱们逛个痛快！' },
      { speaker: 'narrator', text: '【真结局 · 霍赤阳线达成：红衣少主伴天涯】\n感谢游玩《红泪 · 朱砂渡（红颜侠女篇）》！已解锁霍赤阳专属绘卷，可读取“决战前夜”存档攻略其他男主！' }
    ]
  },
  ending_qingzhou: {
    loc: '尾声 · 醉月桂香共余生',
    bg: 'assets/images/bg_winery.jpg?v=5',
    unlockCg: 'end_qingzhou',
    lines: [
      { speaker: 'narrator', text: '尘埃落定，又是一年桂花盛放。醉月酒坊临水回廊红灯高挂，檐下飘出醇厚绵长的桂花酒香。' },
      { speaker: 'qingzhou', sprites: ['jinli', 'qingzhou'], fx: 'close', text: '（34岁的儒雅东家收起折扇，从身后将你温柔环入怀中）小老板娘，这坛埋了十年的合卺女儿红，顾叔可算是等到与你共饮的日子了。' },
      { speaker: 'jinli', sprites: ['jinli', 'qingzhou'], text: '青舟叔，往后这酒坊的江湖麻烦我替你打跑，你只管天天给我酿甜酒、讲四海奇闻听就好！' },
      { speaker: 'qingzhou', sprites: ['jinli', 'qingzhou'], fx: 'blush', text: '（轻吻你的发顶，笑声低沉温醇）傻丫头，哪有让你挡风波的道理——余生漫长，顾青舟只管将你捧在掌心，岁岁年年，长醉不醒。' },
      { speaker: 'narrator', text: '【真结局 · 顾青舟线达成：醉月桂香共余生】\n感谢游玩《红泪 · 朱砂渡（红颜侠女篇）》！已解锁顾青舟专属绘卷，可读取“决战前夜”存档体验其他路线！' }
    ]
  },
  ending_suheng: {
    loc: '尾声 · 济世药香伴朝暮',
    bg: 'assets/images/bg_linhouse.jpg?v=5',
    unlockCg: 'end_suheng',
    lines: [
      { speaker: 'narrator', text: '红泪之劫既平，朱砂渡晨雾袅袅。济世药庐飘出温润药香与甜汤气息，秋桂落在并肩执手的二人肩头。' },
      { speaker: 'suheng', sprites: ['jinli', 'suheng'], text: '妙瑞，你的袖口昨日练拳又磨破了一点点……今晚灯下，素衡再细细替你缝好，顺便给你熬一盅冰糖燕窝。' },
      { speaker: 'jinli', sprites: ['jinli', 'suheng'], text: '哈哈，当初就是因为破袖子结的缘，没想到进了你济世药庐的门，就再也走不出去啦！' },
      { speaker: 'suheng', sprites: ['jinli', 'suheng'], text: '（眼底漾开既温柔又炽热的笑意，十指与你紧紧相扣）我本就没打算放你走。朝朝暮暮守着你，看尽每一年的春花秋月，便是素衡此生最美满的归宿。' },
      { speaker: 'narrator', text: '【真结局 · 温素衡线达成：济世药香伴朝暮】\n感谢游玩《红泪 · 朱砂渡（红颜侠女篇）》！已解锁温素衡专属绘卷，可读取“决战前夜”存档体验其他路线！' }
    ]
  },
  ending_xuanlan: {
    loc: '尾声 · 星河尽处惟卿心',
    bg: 'assets/images/bg_astrology.jpg?v=5',
    unlockCg: 'end_xuanlan',
    lines: [
      { speaker: 'narrator', text: '八百年宿命终结，灵枢占星阁的圆月洞窗外，银河清浅如练，案头摆着一碟温热的桂花糕。' },
      { speaker: 'xuanlan', sprites: ['jinli', 'xuanlan'], text: '（23岁的天才卦师收起青铜星仪，虽然耳尖微红，眼神却无比认真地牵住你的手）苏妙瑞，从今日起，我不再替外人卜算吉凶了。' },
      { speaker: 'jinli', sprites: ['jinli', 'xuanlan'], text: '诶？那我踩乱你地上的星尘线，谢阁主以后也不骂我笨蛋啦？' },
      { speaker: 'xuanlan', sprites: ['jinli', 'xuanlan'], text: '（唇角勾起一抹只对你绽放的清浅弧度，轻声道）……不骂了。满阁星图与我的余生，全都归你随便弄乱——执子之手，便是我算过最完美的一卦。' },
      { speaker: 'narrator', text: '【真结局 · 谢玄澜线达成：星河尽处惟卿心】\n感谢游玩《红泪 · 朱砂渡（红颜侠女篇）》！已解锁谢玄澜专属绘卷，可读取“决战前夜”存档体验其他路线！' }
    ]
  },
  ending_shuangren: {
    loc: '尾声 · 孤鸿不孤剑相随',
    bg: 'assets/images/bg_pier_night.jpg?v=5',
    unlockCg: 'end_shuangren',
    lines: [
      { speaker: 'narrator', text: '清风拂过青莲古渡，一对侠侣并肩立于画舫船头。楚霜刃剑穗上的红泪明珠在月色下熠熠生辉。' },
      { speaker: 'shuangren', sprites: ['jinli', 'shuangren'], text: '妙瑞……玄煞既除，塞外江南任君驰骋。你曾言愿携我同游五岳名川，此诺……可还作数？' },
      { speaker: 'jinli', sprites: ['jinli', 'shuangren'], text: '当然作数！终南女侠配孤鸿剑客，山高水长，往后你再也不是孤身一人啦！' },
      { speaker: 'shuangren', sprites: ['jinli', 'shuangren'], text: '（冷峻的脸庞绽开真挚温柔的笑意，稳稳握住你的手）嗯。此生得遇卿心，孤鸿成双，剑心无憾。' },
      { speaker: 'narrator', text: '【真结局 · 楚霜刃线达成：孤鸿不孤剑相随】\n感谢游玩《红泪 · 朱砂渡（红颜侠女篇）》！已解锁楚霜刃专属绘卷，可读取“决战前夜”存档体验其他路线！' }
    ]
  },
  ending_solo: {
    loc: '尾声 · 女侠独步烟雨路',
    bg: 'assets/images/bg_title.jpg?v=5',
    lines: [
      { speaker: 'narrator', text: '玄煞焰帝伏诛，朱砂渡恢复了往日的繁华与安宁。' },
      { speaker: 'jinli', sprites: ['jinli'], text: '虽然顺利平息了大劫，可我一路忙着打架赚钱，好像还没彻底走进哪一位男子的心里呢……' },
      { speaker: 'narrator', text: '带着几分洒脱与期待，苏妙瑞背起行囊踏上新的江湖旅途。若想与心仪之人终成眷属，不妨读取存档多去各处地标拜访、送上心仪赠礼吧！' },
      { speaker: 'narrator', text: '【普通结局 · 女侠独步江湖】\n提示：目标男主好感度达到 30 以上且决战前夜赴约，即可达成专属甜蜜恋爱结局！' }
    ]
  }
};
