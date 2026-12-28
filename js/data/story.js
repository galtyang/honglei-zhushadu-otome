/**
 * 《红泪 · 朱砂渡（红颜侠女篇）》完整国产乙女向多分支剧本
 * 女主苏锦璃 × 五位男主（少年侠客沈赤阳、32岁儒雅熟龄大叔沈青舟、
 * 温润医官沈素衡、35岁清冷禁欲熟龄大叔萧玄澜、孤鸿冷面剑客楚霜刃）
 */

export const STORY_SCENES = {
  // =========================================================
  // 序章：下山初遇、补衣修罗场、夜宿沈家
  // =========================================================
  prologue: {
    loc: '朱砂渡 · 青石长街',
    bg: 'assets/images/bg_town.jpg',
    unlockCg: 'bg_title',
    lines: [
      { speaker: 'narrator', text: '暮秋时节，江南水乡“朱砂渡”枫叶似火，运河上画舫红灯次第亮起，桂花甜香随晚风漫过青石长街。' },
      { speaker: 'jinli', sprites: ['jinli'], text: '呼……走了三天山路，总算见到热热闹闹的江南古镇啦！师父让我下山历练红尘，可当务之急，分明是先买两笼蟹粉小笼填饱肚子！' },
      { speaker: 'narrator', sprites: ['jinli'], text: '话音未落，街角冲出一位红衣束发、眉眼飞扬的少年郎，怀里抱着一大捆晒好的桂枝与药草，恰好与张望点心铺的苏锦璃撞了个满怀！' },
      { speaker: 'chiyang', sprites: ['jinli', 'chiyang'], text: '哎呀！你这小姑娘走路光盯着包子铺看干什么呀？差点把三弟托我买的药材全摔散了！' },
      { speaker: 'jinli', sprites: ['jinli', 'chiyang'], text: '谁、谁光看包子铺了！明明是你拐弯跑得像阵风一样……哎呀，我的袖口勾到你的竹筐，扯出好大一道口子！' },
      { speaker: 'chiyang', sprites: ['jinli', 'chiyang'], text: '嘶……看你一身风尘仆仆，袖子又破成这样，像是刚从深山里闯出来的小侠女。算了，撞坏你衣裳也有我一半责任，跟我回沈家小院，帮你把袖子补好再赔你一顿桂花糕！' },
      {
        choicePrompt: '红衣少年虽嘴硬，耳根却微微发红地邀你回府，你决定……',
        choices: [
          {
            label: '爽快一笑：“一言为定，桂花糕我可记着呢！”',
            effects: { affinity: { chiyang: 8 } },
            nextLines: [
              { speaker: 'chiyang', sprites: ['jinli', 'chiyang'], text: '切，真是个小馋猫！走吧，我们沈家酒肆就在前头桂花巷里，保管让你吃个够！' }
            ]
          },
          {
            label: '客气推辞：“怎好叨扰公子府上？”',
            effects: { affinity: { chiyang: 4 } },
            nextLines: [
              { speaker: 'chiyang', sprites: ['jinli', 'chiyang'], text: '本公子说赔就赔，少跟我客套！快跟上，天都要黑啦！' }
            ]
          }
        ]
      },
      {
        bg: 'assets/images/bg_linhouse.jpg',
        loc: '沈家酒肆与药庐',
        unlockCg: 'bg_linhouse',
        speaker: 'narrator',
        sprites: ['chiyang', 'qingzhou', 'suheng'],
        text: '推开雕花木门，院中桂香扑鼻。一侧青瓷酒坛列阵，一侧木架晾晒着草药。两位气度非凡的男子正从廊下迎出——'
      },
      { speaker: 'qingzhou', sprites: ['chiyang', 'qingzhou', 'suheng'], text: '（轻摇竹扇，唇角含着一抹从容笑意）哟，赤阳，出门采趟药，怎么还把哪家的俏丽小女侠给拐回来了？' },
      { speaker: 'chiyang', sprites: ['chiyang', 'qingzhou', 'suheng'], text: '大哥你别乱打趣！是她走路撞破了衣袖，我带她回来补一补！……咳，顺便蹭顿晚饭！' },
      { speaker: 'suheng', sprites: ['chiyang', 'qingzhou', 'suheng'], text: '（温声浅笑，目光柔和地望向你的袖口）二哥性子毛躁，若是让他拿针线，怕是会把姑娘的衣袖缝成死结。姑娘若不嫌弃，便让素衡为您细细缝补，再顺手给您擦伤的手腕上些清凉药膏吧？' },
      {
        choicePrompt: '眼看少年赤阳不服气地瞪圆了眼，温润的素衡已端来针线与药盒，熟龄掌柜青舟在一旁含笑观望。你决定……',
        choices: [
          {
            label: '温柔回应素衡：“那就麻烦素衡公子了，赤阳的手留着练武就好。”',
            effects: { affinity: { suheng: 8, chiyang: 4 } },
            nextLines: [
              { speaker: 'chiyang', sprites: ['chiyang', 'suheng'], text: '哼……算你这丫头识相，知道本少爷的手是用来行侠仗义的！' },
              { speaker: 'suheng', sprites: ['chiyang', 'suheng'], text: '呵呵，姑娘请坐。茶已温好，很快便能为您缝妥。' }
            ]
          },
          {
            label: '笑眼看向沈青舟：“这位沈大哥气度不凡，不如我先讨一杯桂花清酒暖暖身？”',
            effects: { affinity: { qingzhou: 10, suheng: 3 } },
            nextLines: [
              { speaker: 'qingzhou', sprites: ['jinli', 'qingzhou'], text: '哈哈，好灵透的小丫头，一眼就看中我珍藏的好酒了。来，坐到檐下来，我亲手替你斟一盏新酿的秋露桂花醉。' }
            ]
          },
          {
            label: '故意逗沈赤阳：“既然是你撞破的，我就要看看沈二公子的针线手艺！”',
            effects: { affinity: { chiyang: 10, suheng: -1 } },
            nextLines: [
              { speaker: 'chiyang', sprites: ['jinli', 'chiyang'], text: '看、看就看，谁怕谁啊！……哎哟！嘶——扎到手了！不准笑，苏锦璃你给我憋住！' },
              { speaker: 'qingzhou', sprites: ['qingzhou', 'chiyang'], text: '（低笑摇头）好了好了，难得看赤阳手忙脚乱成这样，姑娘可真是他的克星。' }
            ]
          }
        ]
      },
      { speaker: 'qingzhou', sprites: ['qingzhou', 'jinli'], text: '（神色微敛，目光落在你颈间）咦……苏姑娘，你佩戴的这枚红玉坠子，方才竟在隐隐发烫？赤阳、素衡，你们怀里的四象红玉，是不是也起了共鸣？' },
      { speaker: 'narrator', sprites: ['chiyang', 'qingzhou', 'suheng'], text: '话音刚落，沈家三兄弟身畔竟同时浮现青龙、朱雀、白虎三色微光，与你胸前的赤泪古玉遥相呼应！' },
      { speaker: 'qingzhou', sprites: ['qingzhou', 'jinli'], text: '（语气温沉却令人心安）看来姑娘与朱砂渡有着莫大宿缘。近来“玄煞族”暗中窥伺四象红玉，江湖不太平。姑娘初来乍到，不如暂且与我们结伴，白天在【百晓万事坊】接委托历练，夜里也有个照应——有我在，绝不会让人欺负你。' },
      { speaker: 'jinli', sprites: ['jinli', 'qingzhou'], text: '行侠仗义本就是终南弟子的本分！更何况还有桂花酒、甜点心和三位俊朗同伴作伴，这趟江湖我陪你们走到底！' },
      {
        choicePrompt: '入夜桂香浮动，安顿妥当后，你想先去找谁聊聊天？',
        choices: [
          {
            label: '去院角找正在挥拳泄愤的少年【沈赤阳】',
            effects: { affinity: { chiyang: 7 } },
            nextLines: [
              { speaker: 'chiyang', sprites: ['jinli', 'chiyang'], text: '喂，别以为刚才占了上风就得意！明天去万事坊接委托，咱俩可要打好【五行相生连击】——大哥木生我火、我火生你土，谁拖后腿谁请吃糖炒栗子！' }
            ]
          },
          {
            label: '去廊下陪摇扇独酌的熟龄掌柜【沈青舟】',
            effects: { affinity: { qingzhou: 9 } },
            nextLines: [
              { speaker: 'qingzhou', sprites: ['jinli', 'qingzhou'], text: '小丫头怎么还不睡？来，披上这件外衫，夜露重。记住哦，战斗积满经验倒计归零后，一定要回【归云客栈】好好睡一觉才会正式升级，可别傻乎乎拼命累坏了自己。' }
            ]
          },
          {
            label: '去药房帮分拣百草的温润公子【沈素衡】',
            effects: { affinity: { suheng: 8 } },
            nextLines: [
              { speaker: 'suheng', sprites: ['jinli', 'suheng'], text: '锦璃姑娘肯来搭手，素衡求之不得。明日上了阵，你与二哥在前排迎敌，我会在后排以杏林回春手寸步不离地守着你。' }
            ]
          }
        ]
      },
      { speaker: 'narrator', text: '【序章完 · 第一章开启】你现在可以自由探索朱砂渡各地：去【百晓万事坊】接悬赏委托与购买赠礼秘籍，去【归云客栈】投宿升级，或去城中寻访心仪的男子！' }
    ]
  },

  // =========================================================
  // 第一章委托剧情
  // =========================================================
  q_ch1_river_pre: {
    loc: '青莲渡口 · 河滩',
    bg: 'assets/images/bg_pier_night.jpg',
    lines: [
      { speaker: 'suheng', sprites: ['jinli', 'suheng'], text: '锦璃，请靠我近些。这河滩寒雾透着阴邪，似乎是水魅作祟，切莫着了凉。' },
      { speaker: 'chiyang', sprites: ['chiyang', 'suheng'], text: '有我和苏锦璃在前头开路，三弟放心施法便是！' }
    ]
  },
  q_ch1_river_post: {
    loc: '青莲渡口 · 河滩',
    bg: 'assets/images/bg_pier_night.jpg',
    lines: [
      { speaker: 'narrator', sprites: ['jinli', 'suheng'], text: '水魅消散，河水恢复清澈。沈素衡俯身用温热帕子替你轻轻拭去颊边溅落的水珠，动作轻柔得像怕碰碎瓷玉。' },
      {
        choicePrompt: '感受着他指尖的温热与关切，你心跳微快，轻声说道……',
        choices: [
          {
            label: '“素衡总是这样细心，让人觉得好安心。”',
            effects: { affinity: { suheng: 10 }, flag: 'q_ch1_river_perfect' },
            nextLines: [
              { speaker: 'suheng', sprites: ['jinli', 'suheng'], text: '能令锦璃安心，便是素衡最大的心愿了。（邻里感念河道复清，特赠额外谢礼 180 两！）' }
            ]
          },
          {
            label: '“区区水魅不在话下，我可没那么娇弱呢！”',
            effects: { affinity: { suheng: 3 } },
            nextLines: [
              { speaker: 'suheng', sprites: ['jinli', 'suheng'], text: '呵呵，锦璃英姿飒爽，是我多虑了。咱们回城交差吧。' }
            ]
          }
        ]
      }
    ]
  },

  q_ch1_sword_pre: {
    loc: '城外荒林 · 黑风寨',
    bg: 'assets/images/bg_town.jpg',
    lines: [
      { speaker: 'qingzhou', sprites: ['qingzhou', 'jinli'], text: '小锦璃，顾老爷托付的传家宝剑名叫【青霜剑】，待会儿进了寨子可别被其它花哨兵器迷了眼。' },
      { speaker: 'chiyang', sprites: ['chiyang', 'qingzhou'], text: '大哥放心，先放倒这群山匪，再把宝剑原封不动带回去！' }
    ]
  },
  q_ch1_sword_post: {
    loc: '黑风寨藏宝库',
    bg: 'assets/images/bg_town.jpg',
    lines: [
      { speaker: 'narrator', sprites: ['jinli', 'qingzhou', 'chiyang'], text: '击退山匪后，兵器架上并排陈列着三柄古剑，剑鞘铭文各不相同。' },
      {
        choicePrompt: '顾老爷重金悬赏寻回的传家宝剑是哪一柄？（选对可获 600 两额外赏金！）',
        choices: [
          {
            label: '取走【青霜剑】',
            effects: { flag: 'q_ch1_sword_perfect', affinity: { qingzhou: 6, chiyang: 5 } },
            nextLines: [
              { speaker: 'qingzhou', sprites: ['jinli', 'qingzhou'], text: '（轻敲你的额角，眼底满是赞许）好记性，果然是【青霜剑】。这 600 两额外赏银，今晚由你做主怎么花。' }
            ]
          },
          {
            label: '取走【赤霄剑】',
            effects: {},
            nextLines: [
              { speaker: 'chiyang', sprites: ['jinli', 'chiyang'], text: '诶？回城后顾老爷摇头说不是这柄……哎呀，只拿到基础委托费，600 两奖金飞啦！' }
            ]
          },
          {
            label: '取走【秋风剑】',
            effects: {},
            nextLines: [
              { speaker: 'qingzhou', sprites: ['jinli', 'qingzhou'], text: '（温声安慰）拿错了也无妨，下次记牢雇主交代的剑名便是。' }
            ]
          }
        ]
      }
    ]
  },

  // 第一章结束主线：初遇熟龄占星阁主萧玄澜 + 收服孤鸿冷面剑客楚霜刃
  q_ch1_end_pre: {
    loc: '朱砂渡 · 南城门',
    bg: 'assets/images/bg_pier_night.jpg',
    lines: [
      { speaker: 'narrator', sprites: ['chiyang', 'qingzhou', 'suheng'], text: '夜风骤冷，南城门外杀意弥漫。玄煞斥候阵前，一名白衣黑袖、剑眉冷峻的高挑剑客缓缓拔剑，眼底却蒙着一层诡异黑雾！' },
      { speaker: 'shuangren', sprites: ['shuangren'], text: '……奉玄煞之令，取四象红玉。挡我剑锋者，无赦。' },
      { speaker: 'xuanlan', sprites: ['xuanlan', 'jinli'], text: '（一道低沉冷冽的男声自高墙月影处传来）小姑娘，莫伤他性命。他眉心缠着玄煞摄魂丝，只需以你终南厚土内劲震散其周身黑雾，便能唤他清醒。' },
      { speaker: 'jinli', sprites: ['xuanlan', 'jinli'], text: '（抬头望见银星道袍、气质深沉莫测的成熟男子）多谢阁下指点！大家手下留情，先破他身上的邪术！' }
    ]
  },
  q_ch1_end_post: {
    loc: '朱砂渡 · 南城门',
    bg: 'assets/images/bg_pier_night.jpg',
    unlockCg: 'bg_pier_night',
    lines: [
      { speaker: 'narrator', sprites: ['shuangren', 'xuanlan'], text: '随着苏锦璃一记太极劲掌震散黑雾，白衣剑客身形一震，冷灰色的眼眸终于重归清明。' },
      { speaker: 'shuangren', sprites: ['shuangren', 'jinli'], text: '（单膝微屈，郑重抱拳）在下楚霜刃，竟遭玄煞妖人暗算沦为傀儡，险些伤及姑娘！救命大恩无以为报——从今往后，霜刃之剑唯听苏姑娘调遣，寸步不离护你周全！' },
      { speaker: 'chiyang', sprites: ['chiyang', 'shuangren'], text: '喂喂！什么叫寸步不离啊，护着锦璃有我们沈家三兄弟就够了……不过你剑法倒确实厉害，勉强欢迎入伙吧！' },
      { speaker: 'shuangren', sprites: ['chiyang', 'shuangren'], text: '（一本正经点头）多谢沈公子宽容。在下不善言辞，唯剑意可鉴丹心。' },
      { speaker: 'xuanlan', sprites: ['xuanlan', 'jinli'], text: '（缓步走近，深邃目光在你脸上停驻片刻，唇边勾起一丝极淡的弧度）在下萧玄澜，灵枢占星阁主。小丫头，你的命格颇为有趣——改日得空，不妨独自来占星阁一叙，我替你算上一卦。' },
      { speaker: 'narrator', text: '【冷面剑客 · 楚霜刃正式加入队伍！】【第一章完 · 进入第二章：古渡迷雾深】提示：楚霜刃不入五行连击环但单体暴击极高，别忘了去【队伍阵型】调整前后排站位！' }
    ]
  },

  // =========================================================
  // 第二章委托剧情
  // =========================================================
  q_ch2_spice_pre: {
    loc: '朱砂长街 · 茶行码头',
    bg: 'assets/images/bg_town.jpg',
    lines: [
      { speaker: 'qingzhou', sprites: ['qingzhou', 'shuangren'], text: '茶行托付的货物是【明前龙井与沉香木】。霜刃与锦璃护好车前，莫让贼人惊着她。' },
      { speaker: 'shuangren', sprites: ['qingzhou', 'shuangren'], text: '有我在，贼寇休想近苏姑娘三步。' }
    ]
  },
  q_ch2_spice_post: {
    loc: '青莲码头 · 货栈',
    bg: 'assets/images/bg_town.jpg',
    lines: [
      { speaker: 'narrator', sprites: ['jinli', 'qingzhou'], text: '击退截货山匪后，码头管事请你将本趟押运的货单报与他核验，核对无误方可发放额外红利。' },
      {
        choicePrompt: '你向码头管事报出押运的货物名称：',
        choices: [
          {
            label: '“正是【明前龙井与沉香木】，分毫不差！”',
            effects: { flag: 'q_ch2_spice_perfect', affinity: { qingzhou: 6, shuangren: 5 } },
            nextLines: [
              { speaker: 'qingzhou', sprites: ['jinli', 'qingzhou'], text: '好丫头，办事愈发稳妥了！管事爽快付了 450 两额外红利，回去大哥亲自给你温桂花酿庆功。' }
            ]
          },
          {
            label: '“呃……好像是陈年普洱与白檀香？”',
            effects: {},
            nextLines: [
              { speaker: 'shuangren', sprites: ['jinli', 'shuangren'], text: '虽查验无失，管事却嫌咱们不够谨慎，扣掉了额外赏银……姑娘莫自责，下次由霜刃替你记牢便是。' }
            ]
          }
        ]
      }
    ]
  },

  // 第二章结束主线：营救掌柜 + 35岁占星阁主萧玄澜入队 + 八百年前赤泪真相
  q_ch2_end_pre: {
    loc: '青莲古庵 · 星阵前',
    bg: 'assets/images/bg_astrology.jpg',
    unlockCg: 'bg_astrology',
    lines: [
      { speaker: 'narrator', sprites: ['xuanlan', 'jinli'], text: '归云客栈老板娘遭玄煞黑袍长老掳至古庵。危急关头，深蓝星芒破空而降——35岁的占星阁主萧玄澜手持青铜浑天仪踏月而来，一道浩瀚玄武水幕稳稳将你护在怀侧！' },
      { speaker: 'chiyang', sprites: ['chiyang', 'xuanlan'], text: '那股玄水灵光——萧阁主，原来你就是失踪多年的第四位守护者，玄武红玉之主？！' },
      { speaker: 'xuanlan', sprites: ['xuanlan', 'jinli'], text: '（低眸看你，声音低沉克制却带着不容置疑的保护欲）我本誓言只观天命、不涉红尘。可既然玄煞敢动我所在意之人……今日起，玄武归位，我亲自护你走完这局棋。' }
    ]
  },
  q_ch2_end_post: {
    loc: '四象古坛 · 八百年前幻境',
    bg: 'assets/images/bg_astrology.jpg',
    cg: 'assets/images/cg_crimson_tear.jpg',
    unlockCg: 'cg_crimson_tear',
    lines: [
      { speaker: 'narrator', text: '击败玄煞黑袍长老后，青龙、朱雀、白虎、玄武四枚红玉与苏锦璃胸前的古玉同时绽放绯红光华，将众人牵入八百年前的记忆长河！' },
      { speaker: 'narrator', text: '原来八百年前，天地大旱、玄煞焰帝因痛失所爱化悲愤为劫火。唯有当年一位终南女侠与四象守护者以赤诚之心化作“赤泪玉髓”，才将焰帝残魂封印于朱砂渡下。' },
      { speaker: 'xuanlan', sprites: ['xuanlan', 'jinli'], text: '苏锦璃……你的前世，正是当年立誓化解焰帝执念的终南剑姬。八百年轮回已至，唯有我们六人同心，方能彻底了结这场红泪之劫。' },
      { speaker: 'qingzhou', sprites: ['qingzhou', 'chiyang', 'suheng'], text: '不管八百年前有何宿怨，这一世有我们五个男人站在你身旁，天塌下来也有我们替你顶着，绝不会让你孤身涉险。' },
      { speaker: 'narrator', text: '【灵枢占星阁主 · 萧玄澜正式加入队伍！】【木→火→土→金→水 完整五行五连击解锁！】【第二章完 · 进入第三章：赤泪前尘录】' }
    ]
  },

  // =========================================================
  // 第三章委托剧情（东海采珠赠心上人 + 谢香郁修罗场 + 决战前夜）
  // =========================================================
  q_ch3_pearl_pre: {
    loc: '东海浅滩 · 碧水礁',
    bg: 'assets/images/bg_pier_night.jpg',
    lines: [
      { speaker: 'narrator', sprites: ['chiyang', 'qingzhou', 'suheng'], text: '海风微咸，五位男主陪你暂忘战火，在月色浅滩拾贝说笑。不料深水处竟游出一条守护灵珠的赤鳞妖蟒！' },
      { speaker: 'xuanlan', sprites: ['xuanlan', 'shuangren'], text: '正好试试我们六人齐聚后的【五行相生五连击】！按木、火、土、金、水之序攻向妖蟒，破它鳞甲！' }
    ]
  },
  q_ch3_pearl_post: {
    loc: '东海浅滩 · 月映珠光',
    bg: 'assets/images/bg_pier_night.jpg',
    lines: [
      { speaker: 'narrator', text: '制服妖蟒后，除了交付给珍宝阁的贡珠，你还意外采到一枚举世无双的绯色珍珠贝，在月光下流转着如泣如诉的暖红光泽。' },
      {
        choicePrompt: '你要把这枚独一无二的“红泪明珠”亲手送给哪一位男子？（好感度大幅提升！）',
        choices: [
          {
            label: '送给少年侠客【沈赤阳】——配他鲜衣怒马正相宜',
            effects: { affinity: { chiyang: 18 }, flag: 'q_ch3_pearl_perfect' },
            nextLines: [
              { speaker: 'chiyang', sprites: ['jinli', 'chiyang'], text: '给、给我的？！苏锦璃，你可知道送男子随身明珠意味着什么……笨蛋，我收下了，一辈子都不许反悔！' }
            ]
          },
          {
            label: '送给熟龄掌柜【沈青舟】——谢他一路温柔包容',
            effects: { affinity: { qingzhou: 18 }, flag: 'q_ch3_pearl_perfect' },
            nextLines: [
              { speaker: 'qingzhou', sprites: ['jinli', 'qingzhou'], text: '（怔了一瞬，随即低笑将你的手轻轻拢在掌心）小丫头，收了你的信物，我可就没法只拿你当小妹妹看待了。等此战了结，随我回酒肆喝交杯酒，可好？' }
            ]
          },
          {
            label: '送给温润医官【沈素衡】——愿君岁岁长安',
            effects: { affinity: { suheng: 18 }, flag: 'q_ch3_pearl_perfect' },
            nextLines: [
              { speaker: 'suheng', sprites: ['jinli', 'suheng'], text: '（眼眶微微泛暖，珍重贴近心口）锦璃亲手所赠，胜过世间一切灵药。素衡定当永世珍藏。' }
            ]
          },
          {
            label: '送给占星阁主【萧玄澜】——比星辰更动人的掌中光',
            effects: { affinity: { xuanlan: 18 }, flag: 'q_ch3_pearl_perfect' },
            nextLines: [
              { speaker: 'xuanlan', sprites: ['jinli', 'xuanlan'], text: '（指腹摩挲着暖红明珠，深邃眼眸凝视着你，声音哑了几分）……三十五年来，你是第一个敢把红尘滚烫塞进我掌心的人。苏锦璃，既招惹了我，便别想再逃了。' }
            ]
          },
          {
            label: '送给孤鸿剑客【楚霜刃】——愿寒剑之旁亦有温情',
            effects: { affinity: { shuangren: 18 }, flag: 'q_ch3_pearl_perfect' },
            nextLines: [
              { speaker: 'shuangren', sprites: ['jinli', 'shuangren'], text: '（耳根瞬间通红，将明珠郑重系上剑穗）姑娘厚爱，霜刃铭刻肺腑！此剑与我此生，皆归苏姑娘所有！' }
            ]
          }
        ]
      }
    ]
  },

  q_ch3_intel_pre: {
    loc: '归云客栈 · 二楼雅间',
    bg: 'assets/images/bg_inn.jpg',
    lines: [
      { speaker: 'narrator', sprites: ['jinli'], text: '雅间竹帘后，风流俊美的情报公子【谢香郁】轻摇玉扇，笑吟吟地亮出玄煞秘巢布防图。' },
      { speaker: 'custom', speakerName: '谢香郁', sprites: ['jinli'], text: '苏女侠生得如此灵动可人，这份绝密情报嘛——要么爽快付我 500 两银子；要么……今夜留下来陪在下把酒听琴、抵作报酬，如何呀？' },
      { speaker: 'narrator', sprites: ['chiyang', 'qingzhou', 'xuanlan'], text: '雕花门外隐约传来五道寒意森森的醋意目光（连素来温和的青舟叔和清冷的玄澜叔脸色都沉了下来）……你该如何抉择？' },
      {
        choicePrompt: '面对风流公子谢香郁的交易条件，你的选择是：',
        choices: [
          {
            label: '爽快拍银：“江湖交易明码标价，拿去 500 两！”',
            effects: { gold: -500, affinity: { chiyang: 5, qingzhou: 5, suheng: 5, xuanlan: 5, shuangren: 5 } },
            nextLines: [
              { speaker: 'custom', speakerName: '谢香郁', sprites: ['jinli'], text: '啧，真是不解风情的小辣椒！拿去吧，玄煞长老就在城西秘道等你！' },
              { speaker: 'qingzhou', sprites: ['qingzhou', 'xuanlan'], text: '（推门进来，神色重归温柔）做得好，银子没了大哥替你挣，可不许被外头那些登徒子占了便宜。' }
            ]
          },
          {
            label: '心疼银子，硬着头皮答应陪饮几杯抵债……',
            effects: { affinity: { chiyang: -18, qingzhou: -18, suheng: -18, xuanlan: -18, shuangren: -18 } },
            nextLines: [
              { speaker: 'narrator', sprites: ['chiyang', 'xuanlan', 'shuangren'], text: '虽然省下了 500 两银子，可当你带着一身酒香走出雅间时，门外五位男子脸色一个比一个难看……全员醋意大发，好感度大幅下降！' }
            ]
          }
        ]
      }
    ]
  },
  q_ch3_intel_post: {
    loc: '城西秘道',
    bg: 'assets/images/bg_pier_night.jpg',
    lines: [
      { speaker: 'xuanlan', sprites: ['xuanlan', 'jinli'], text: '玄煞外围伏兵已清。明日月圆，便是与焰帝残魂的最终决战。' },
      { speaker: 'qingzhou', sprites: ['qingzhou', 'jinli'], text: '锦璃，今晚回城好好休整，也该去向你心里最牵挂的那个人，说一句心里话了。' }
    ]
  },

  // =========================================================
  // 决战前夜（决定最终恋爱结局！）
  // =========================================================
  q_ch3_eve: {
    loc: '青莲古渡口 · 决战前夜',
    bg: 'assets/images/bg_pier_night.jpg',
    unlockCg: 'bg_pier_night',
    lines: [
      { speaker: 'narrator', text: '大战前夜，朱砂渡万籁俱寂，唯有一轮明月悬于湖面，画舫红灯随波轻晃。' },
      { speaker: 'jinli', sprites: ['jinli'], text: '明天就是与玄煞焰帝的最后一战了。在踏入古坛之前……我最想见的人，是他。' },
      {
        choicePrompt: '决战前夜，你要去见哪一位男子倾诉心意？（将决定通关后的专属结局！）',
        choices: [
          {
            label: '去找少年侠客【沈赤阳】——鲜衣怒马，炽热如初',
            effects: { flag: 'eve_target_chiyang', affinity: { chiyang: 6 } },
            nextLines: [
              { speaker: 'chiyang', sprites: ['jinli', 'chiyang'], text: '我就知道你会来找我！苏锦璃听好了：明天无论敌人多强，我都会护在你前头。等打完这一仗，你不许再逃避我的心意了！' }
            ]
          },
          {
            label: '去找熟龄掌柜【沈青舟】——桂香盈袖，温柔倚靠',
            effects: { flag: 'eve_target_qingzhou', affinity: { qingzhou: 6 } },
            nextLines: [
              { speaker: 'qingzhou', sprites: ['jinli', 'qingzhou'], text: '（将你轻轻拥入带着桂花酒香的怀抱，低声叹息）傻丫头，我比你年长许多，本怕耽误你大好年华……可既然你奔向了我，明日归来，我便用余生宠你护你，再不放手。' }
            ]
          },
          {
            label: '去找温润医官【沈素衡】——杏林暖茶，此心归处',
            effects: { flag: 'eve_target_suheng', affinity: { suheng: 6 } },
            nextLines: [
              { speaker: 'suheng', sprites: ['jinli', 'suheng'], text: '锦璃，这枚我亲手配制的安神玉囊，请你贴身戴好。明日一战，你只需勇往直前，你的后背与余生，都由素衡来守。' }
            ]
          },
          {
            label: '去找占星阁主【萧玄澜】——星河万千，唯君深情',
            effects: { flag: 'eve_target_xuanlan', affinity: { xuanlan: 6 } },
            nextLines: [
              { speaker: 'xuanlan', sprites: ['jinli', 'xuanlan'], text: '（指尖轻抬起你的下颌，冰凉的银袍下心跳滚烫）我三十五载清冷孤行，从未信过宿命之外的奇迹，直到你闯进占星阁。明日破劫之后，做我唯一的阁主夫人，好不好？' }
            ]
          },
          {
            label: '去找孤鸿剑客【楚霜刃】——寒剑相照，生死与共',
            effects: { flag: 'eve_target_shuangren', affinity: { shuangren: 6 } },
            nextLines: [
              { speaker: 'shuangren', sprites: ['jinli', 'shuangren'], text: '苏姑娘……霜刃半生独行，原以为剑客注定孤老。唯独遇你之后，方知心有所属之暖。明日一战，剑在人在，生死相随！' }
            ]
          }
        ]
      },
      {
        bg: 'assets/images/cg_crimson_tear.jpg',
        loc: '四象古坛 · 最终决战',
        speaker: 'custom',
        speakerName: '玄煞焰帝',
        text: '八百年恨火未熄，终南女侠竟敢再携四象红玉临坛！便叫这朱砂渡，随吾一并化为灰烬吧！'
      },
      { speaker: 'jinli', sprites: ['jinli', 'qingzhou', 'xuanlan'], text: '前辈的悲伤与执念，就由我们这一代的羁绊来彻底化解！诸位——五行相生，全力一战！' }
    ]
  },

  // =========================================================
  // 城镇日常拜访与专属心动事件（每位男主 2 段专属剧情）
  // =========================================================
  visit_chiyang_1: {
    loc: '沈家酒肆 · 后院演武空地',
    bg: 'assets/images/bg_linhouse.jpg',
    lines: [
      { speaker: 'chiyang', sprites: ['jinli', 'chiyang'], text: '喝！哈！——喂，苏锦璃，偷看本少爷练腿法干嘛？是不是被我英姿飒爽的样子迷住了？' },
      {
        choicePrompt: '少年擦着额角汗珠得意地朝你扬眉，你笑着回应：',
        choices: [
          {
            label: '“嗯，赤阳认真练武的样子确实很好看。”',
            effects: { affinity: { chiyang: 10 } },
            nextLines: [
              { speaker: 'chiyang', sprites: ['jinli', 'chiyang'], text: '咳、咳咳！你怎么这么直白啊？！……那、那等会儿我请你去街口吃最甜的糖炒栗子好了！' }
            ]
          },
          {
            label: '“少臭美啦，收腿慢了半拍，来跟我拆两招！”',
            effects: { affinity: { chiyang: 7 } },
            nextLines: [
              { speaker: 'chiyang', sprites: ['jinli', 'chiyang'], text: '好哇敢挑我毛病！看招——哈哈，跟你切磋真是痛快极了！' }
            ]
          }
        ]
      }
    ]
  },
  visit_chiyang_2: {
    loc: '朱砂长街 · 糖画摊前',
    bg: 'assets/images/bg_town.jpg',
    lines: [
      { speaker: 'chiyang', sprites: ['jinli', 'chiyang'], text: '喏，拿着！刚才路过糖画摊，我看这只小凤凰挺像你那股不服输的劲儿，顺手买的……才不是专门给你排的队！' },
      {
        choicePrompt: '接过微温的糖画，你看着别过脸藏起红晕的沈赤阳：',
        choices: [
          {
            label: '踮脚笑看他：“嘴硬的赤阳其实最体贴啦，谢谢你。”',
            effects: { affinity: { chiyang: 12 } },
            nextLines: [
              { speaker: 'chiyang', sprites: ['jinli', 'chiyang'], text: '唔……你再这么笑，我明天连整条街的糖人铺都给你包下来！' }
            ]
          },
          {
            label: '“哈哈，正好饿了，咱们一人一半！”',
            effects: { affinity: { chiyang: 7 } },
            nextLines: [
              { speaker: 'chiyang', sprites: ['jinli', 'chiyang'], text: '真拿你这小吃货没办法……行吧，分你大头！' }
            ]
          }
        ]
      }
    ]
  },

  visit_qingzhou_1: {
    loc: '沈家酒肆 · 桂花酒窖',
    bg: 'assets/images/bg_linhouse.jpg',
    lines: [
      { speaker: 'qingzhou', sprites: ['jinli', 'qingzhou'], text: '（32岁的酒肆掌柜正执壶启封一坛陈酿，见你探头进来，眼角漾开温润笑意）小锦璃的鼻子可真灵，这坛秋露桂花醉刚开封就寻过来了。来，替沈大哥尝尝甜度合不合心意？' },
      {
        choicePrompt: '他微微倾身替你斟酒，温热酒香混着沉稳的松木气息萦绕身畔：',
        choices: [
          {
            label: '“酒甜人更温柔——沈大哥酿的酒天下第一。”',
            effects: { affinity: { qingzhou: 11 } },
            nextLines: [
              { speaker: 'qingzhou', sprites: ['jinli', 'qingzhou'], text: '（低笑一声，指尖轻拂去你发梢一片落桂）小丫头嘴这么甜，可别把沈大哥哄得真醉了呀。' }
            ]
          },
          {
            label: '“沈大哥天天操劳酒肆和弟弟们，也要多歇歇呀。”',
            effects: { affinity: { qingzhou: 9 } },
            nextLines: [
              { speaker: 'qingzhou', sprites: ['jinli', 'qingzhou'], text: '（目光蓦地柔软下来）这么多年来，大家总觉得我是最稳妥的靠山，还是头一回有小姑娘这么心疼我……谢谢你，锦璃。' }
            ]
          }
        ]
      }
    ]
  },
  visit_qingzhou_2: {
    loc: '青莲古渡口 · 晚风长堤',
    bg: 'assets/images/bg_pier_night.jpg',
    lines: [
      { speaker: 'qingzhou', sprites: ['jinli', 'qingzhou'], text: '湖风起凉了。怎么一个人跑到渡口吹风？喏，把我这件青衫外氅披上——放心，带着桂花香，不脏。' },
      {
        choicePrompt: '宽大温暖的外氅带着他沉稳的体温裹住双肩，你仰头望向月色下的沈青舟：',
        choices: [
          {
            label: '轻轻拉住他的衣袖：“有青舟叔在身边，再冷的夜风都变暖了。”',
            effects: { affinity: { qingzhou: 13 } },
            nextLines: [
              { speaker: 'qingzhou', sprites: ['jinli', 'qingzhou'], text: '（耳畔传来他极轻的一声叹息，大掌顺势握紧你微凉的手）叫我“青舟叔”，又偏要这样撩拨我……锦璃，你可真叫我毫无招架之力。' }
            ]
          },
          {
            label: '“陪我一起看会儿画舫灯火吧，青舟大哥！”',
            effects: { affinity: { qingzhou: 8 } },
            nextLines: [
              { speaker: 'qingzhou', sprites: ['jinli', 'qingzhou'], text: '好，你想看多久，我都陪着你。' }
            ]
          }
        ]
      }
    ]
  },

  visit_suheng_1: {
    loc: '沈家药庐 · 晒药廊',
    bg: 'assets/images/bg_linhouse.jpg',
    lines: [
      { speaker: 'suheng', sprites: ['jinli', 'suheng'], text: '锦璃来得正好，我刚用小火煨好一盅冰糖雪梨羹。你连日习武奔波，快趁热喝一碗润润嗓子吧。' },
      {
        choicePrompt: '清甜温润的汤羹入喉，你看着身旁眉眼弯弯的沈素衡：',
        choices: [
          {
            label: '“素衡手艺这么好，将来谁嫁给你可太有福气啦。”',
            effects: { affinity: { suheng: 11 } },
            nextLines: [
              { speaker: 'suheng', sprites: ['jinli', 'suheng'], text: '（脸颊微染绯色，目光却温柔坚定地看着你）素衡并不想给别人熬汤……若是锦璃喜欢，我愿意天天只为你一人烹煮。' }
            ]
          },
          {
            label: '“喝完有力气了，我帮你一起把这几筐药材晒好吧！”',
            effects: { affinity: { suheng: 7 } },
            nextLines: [
              { speaker: 'suheng', sprites: ['jinli', 'suheng'], text: '有锦璃陪着，再繁琐的活计也成了乐事。' }
            ]
          }
        ]
      }
    ]
  },
  visit_suheng_2: {
    loc: '朱砂长街 · 绸缎铺外',
    bg: 'assets/images/bg_town.jpg',
    lines: [
      { speaker: 'narrator', sprites: ['suheng', 'jinli'], text: '街口有几个轻浮纨绔见你独自买发带，正想上前搭讪。一向温文尔雅的沈素衡竟瞬间挡在你身前，几句不怒自威的冷言配上一枚寒光微露的银针，把那群登徒子吓得灰溜溜逃散。' },
      { speaker: 'suheng', sprites: ['jinli', 'suheng'], text: '抱歉，方才让你见笑了……只是见到有人对你无礼，素衡实在无法保持平和。' },
      {
        choicePrompt: '看着平时温润的公子为自己露出难得的强势一面：',
        choices: [
          {
            label: '轻轻挽住他的手臂：“原来素衡护短的时候这么帅气呢！”',
            effects: { affinity: { suheng: 13 } },
            nextLines: [
              { speaker: 'suheng', sprites: ['jinli', 'suheng'], text: '（耳尖红透，却稳稳托住你的手）今后上街都唤上我吧，素衡永远护着你。' }
            ]
          },
          {
            label: '“谢谢你素衡，你真可靠！”',
            effects: { affinity: { suheng: 8 } },
            nextLines: [
              { speaker: 'suheng', sprites: ['jinli', 'suheng'], text: '只要你平安无恙，便足够了。' }
            ]
          }
        ]
      }
    ]
  },

  visit_xuanlan_1: {
    loc: '灵枢占星阁 · 浑天仪畔',
    bg: 'assets/images/bg_astrology.jpg',
    unlockCg: 'bg_astrology',
    lines: [
      { speaker: 'xuanlan', sprites: ['jinli', 'xuanlan'], text: '（铜仪缓转，35岁的占星阁主立于幽蓝星幔之下，低沉嗓音如古琴拨弦）不请自来的小客人。今日登门，是想问江湖吉凶，还是想问……自己的姻缘？' },
      {
        choicePrompt: '面对气场深沉禁欲、目光仿佛能看穿人心的萧玄澜，你回答：',
        choices: [
          {
            label: '“不问吉凶，我只是放心不下萧阁主一个人太冷清，来看看你。”',
            effects: { affinity: { xuanlan: 12 } },
            nextLines: [
              { speaker: 'xuanlan', sprites: ['jinli', 'xuanlan'], text: '（他微不可察地一怔，随即唇角勾起极浅的笑意，声音低柔）寻常人见我都敬畏三分，唯有你敢说我冷清……苏锦璃，你胆子倒是大得很。坐吧，陪我喝盏茶。' }
            ]
          },
          {
            label: '“请萧阁主替我算算，此番朱砂渡之劫能否顺遂化解？”',
            effects: { affinity: { xuanlan: 7 } },
            nextLines: [
              { speaker: 'xuanlan', sprites: ['jinli', 'xuanlan'], text: '卦象已明：赤泪逢春，破局之匙就在你心上。不必忧心，我会替你兜底。' }
            ]
          }
        ]
      }
    ]
  },
  visit_xuanlan_2: {
    loc: '灵枢占星阁 · 圆月洞窗前',
    bg: 'assets/images/bg_astrology.jpg',
    lines: [
      { speaker: 'xuanlan', sprites: ['jinli', 'xuanlan'], text: '（他摘下银冠松开长发，鬓角一缕银霜在月光下平添几分成熟沧桑）我今年三十有五，半生都在算计天机与人心。早年以为这辈子都不会再为谁动容……直到你推开这扇门。' },
      {
        choicePrompt: '看着一向高不可攀的大叔难得卸下防备、目光灼灼地望向你：',
        choices: [
          {
            label: '走近一步轻声道：“天命再大，也管不住我心悦玄澜先生。”',
            effects: { affinity: { xuanlan: 14 } },
            nextLines: [
              { speaker: 'xuanlan', sprites: ['jinli', 'xuanlan'], text: '（他眸色陡然深沉，修长温热的手指轻轻扣住你的手腕，低语道）……别用那样清澈的眼睛说着这么要命的话，锦璃。我毕竟不是圣人。' }
            ]
          },
          {
            label: '“以后我天天来陪你赏月，把这座阁楼都变热闹！”',
            effects: { affinity: { xuanlan: 8 } },
            nextLines: [
              { speaker: 'xuanlan', sprites: ['jinli', 'xuanlan'], text: '呵呵，那我可得命人多备些你爱吃的桂花糕了。' }
            ]
          }
        ]
      }
    ]
  },

  visit_shuangren_1: {
    loc: '青莲古渡口 · 柳岸',
    bg: 'assets/images/bg_pier_night.jpg',
    lines: [
      { speaker: 'shuangren', sprites: ['jinli', 'shuangren'], text: '苏姑娘来得正好。方才路见几名地痞欺凌卖花老翁，已被霜刃以剑鞘击退。老翁硬塞了一支晚香玉……在下粗人不知如何照料花木，特转赠于姑娘。' },
      {
        choicePrompt: '看着冷峻白衣剑客双手郑重捧着一朵娇嫩小白花的反差模样：',
        choices: [
          {
            label: '笑盈盈接过插在鬓边：“霜刃既有侠骨又藏柔情，花很香！”',
            effects: { affinity: { shuangren: 12 } },
            nextLines: [
              { speaker: 'shuangren', sprites: ['jinli', 'shuangren'], text: '（目光定在你的鬓边，耳根迅速发红，慌忙别开脸）姑、姑娘戴着甚美……在下先去再练一百遍剑法平复心神！' }
            ]
          },
          {
            label: '“行侠仗义辛苦啦，改日我请你去客栈吃东坡肉！”',
            effects: { affinity: { shuangren: 7 } },
            nextLines: [
              { speaker: 'shuangren', sprites: ['jinli', 'shuangren'], text: '能与苏姑娘同席共饮，霜刃求之不得！' }
            ]
          }
        ]
      }
    ]
  },
  visit_shuangren_2: {
    loc: '青莲古渡口 · 画舫旁',
    bg: 'assets/images/bg_pier_night.jpg',
    lines: [
      { speaker: 'narrator', sprites: ['shuangren', 'jinli'], text: '曾被楚霜刃教训过的浪荡子今日痛改前非，捧着新鲜莲蓬鞠躬致谢，把这位不善交际的冷面剑客夸得手足无措。' },
      { speaker: 'shuangren', sprites: ['jinli', 'shuangren'], text: '原来剑不仅能诛恶，亦能护人向善……苏姑娘，若非当日你救我出深渊，霜刃永不知人间竟有这般暖意。' },
      {
        choicePrompt: '你望着月色下眉目终于舒展柔和的楚霜刃：',
        choices: [
          {
            label: '“你眉眼放松笑起来的时候，比漫天月色还要迷人呢。”',
            effects: { affinity: { shuangren: 13 } },
            nextLines: [
              { speaker: 'shuangren', sprites: ['jinli', 'shuangren'], text: '苏、苏锦璃！你怎可对在下说出如此令我剑心大乱之语……可我，偏偏甘之如饴。' }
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
    loc: '尾声 · 红衣少年伴天涯',
    bg: 'assets/images/bg_title.jpg',
    unlockCg: 'end_chiyang',
    lines: [
      { speaker: 'narrator', text: '玄煞焰帝的百年执念终于在赤泪玉髓的暖光中烟消云散，朱砂渡重归风平浪静。' },
      { speaker: 'chiyang', sprites: ['jinli', 'chiyang'], text: '呼——总算大功告成啦！喂，苏锦璃，决战前夜我说过的话，你可没忘吧？' },
      { speaker: 'jinli', sprites: ['jinli', 'chiyang'], text: '当然没忘！不过说好了，以后走江湖要是吵架，你得先让着我、还要负责买桂花糕！' },
      { speaker: 'chiyang', sprites: ['jinli', 'chiyang'], text: '（得意又宠溺地牵紧你的手）成交！江南这么大，红衣少年配终南女侠，咱们一处一处逛个痛快！' },
      { speaker: 'narrator', text: '【真结局 · 沈赤阳线达成：红衣少年伴天涯】\n感谢游玩《红泪 · 朱砂渡（红颜侠女篇）》！已解锁沈赤阳专属绘卷，可读取“决战前夜”存档攻略其他男主！' }
    ]
  },
  ending_qingzhou: {
    loc: '尾声 · 桂花酿里醉余生',
    bg: 'assets/images/bg_linhouse.jpg',
    unlockCg: 'end_qingzhou',
    lines: [
      { speaker: 'narrator', text: '尘埃落定，又是一年桂花盛放。沈家酒肆门前红灯高挂，檐下飘出醇厚绵长的酒香。' },
      { speaker: 'qingzhou', sprites: ['jinli', 'qingzhou'], text: '（32岁的儒雅掌柜收起折扇，从身后将你温柔环入怀中）小掌柜娘子，这坛埋了十年的合卺女儿红，我可算是等到与你共饮的日子了。' },
      { speaker: 'jinli', sprites: ['jinli', 'qingzhou'], text: '青舟叔，往后这酒肆的江湖风波我替你挡，你只管天天给我酿好酒、讲故事听就好！' },
      { speaker: 'qingzhou', sprites: ['jinli', 'qingzhou'], text: '（轻吻你的发顶，笑声低沉温醇）傻丫头，哪有让你挡风波的道理——余生漫长，沈青舟只管将你捧在掌心，岁岁年年，长醉不醒。' },
      { speaker: 'narrator', text: '【真结局 · 沈青舟线达成：桂花酿里醉余生】\n感谢游玩《红泪 · 朱砂渡（红颜侠女篇）》！已解锁沈青舟专属绘卷，可读取“决战前夜”存档体验其他路线！' }
    ]
  },
  ending_suheng: {
    loc: '尾声 · 杏林炊烟共朝暮',
    bg: 'assets/images/bg_linhouse.jpg',
    unlockCg: 'end_suheng',
    lines: [
      { speaker: 'narrator', text: '红泪之劫既平，朱砂渡晨雾袅袅。沈家药庐飘出温润药香与甜汤气息，秋桂落在并肩执手的二人肩头。' },
      { speaker: 'suheng', sprites: ['jinli', 'suheng'], text: '锦璃，你的袖口昨日练拳又磨破了一点点……今晚灯下，素衡再细细替你缝好，顺便给你熬一盅冰糖燕窝。' },
      { speaker: 'jinli', sprites: ['jinli', 'suheng'], text: '哈哈，当初就是因为破袖子才结的缘，没想到你这一照顾，就把我照顾了一辈子！' },
      { speaker: 'suheng', sprites: ['jinli', 'suheng'], text: '（温雅一笑，十指与你紧紧相扣）能这样朝朝暮暮守着你，看尽每一年的春花秋月，便是素衡此生最美满的归宿。' },
      { speaker: 'narrator', text: '【真结局 · 沈素衡线达成：杏林炊烟共朝暮】\n感谢游玩《红泪 · 朱砂渡（红颜侠女篇）》！已解锁沈素衡专属绘卷，可读取“决战前夜”存档体验其他路线！' }
    ]
  },
  ending_xuanlan: {
    loc: '尾声 · 星河尽处惟卿心',
    bg: 'assets/images/bg_astrology.jpg',
    unlockCg: 'end_xuanlan',
    lines: [
      { speaker: 'narrator', text: '八百年宿命终结，灵枢占星阁的圆月洞窗外，银河清浅如练，烛火暖融融地照亮昔日清冷的殿阁。' },
      { speaker: 'xuanlan', sprites: ['jinli', 'xuanlan'], text: '（35岁的占星阁主将青铜浑天仪轻轻收入锦匣，转身把你稳稳揽入身前）苏锦璃，从今日起，我封盘不再卜天命。' },
      { speaker: 'jinli', sprites: ['jinli', 'xuanlan'], text: '诶？为何不卜了？难道玄澜先生已经算出咱们以后天天都是上上签啦？' },
      { speaker: 'xuanlan', sprites: ['jinli', 'xuanlan'], text: '（低眸凝视着你，声音低沉而深情）因为这三十五年漫长孤寂，在遇见你的那一刻便已尽数偿清——有你在侧，往后余生，步步皆是天命所归。' },
      { speaker: 'narrator', text: '【真结局 · 萧玄澜线达成：星河尽处惟卿心】\n感谢游玩《红泪 · 朱砂渡（红颜侠女篇）》！已解锁萧玄澜专属绘卷，可读取“决战前夜”存档体验其他路线！' }
    ]
  },
  ending_shuangren: {
    loc: '尾声 · 孤鸿不孤剑相随',
    bg: 'assets/images/bg_pier_night.jpg',
    unlockCg: 'end_shuangren',
    lines: [
      { speaker: 'narrator', text: '清风拂过青莲古渡，一对侠侣并肩立于画舫船头。楚霜刃剑穗上的红泪明珠在月色下熠熠生辉。' },
      { speaker: 'shuangren', sprites: ['jinli', 'shuangren'], text: '锦璃……玄煞既除，天下之大皆可去得。你曾言愿携我同游五岳名川，此诺……可还作数？' },
      { speaker: 'jinli', sprites: ['jinli', 'shuangren'], text: '当然作数！终南女侠配孤鸿剑客，山高水长，往后你再也不是孤身一人啦！' },
      { speaker: 'shuangren', sprites: ['jinli', 'shuangren'], text: '（一向冷峻的脸庞绽开真挚温柔的笑意，稳稳握住你的手）嗯。此生得遇卿心，孤鸿成双，剑心无憾。' },
      { speaker: 'narrator', text: '【真结局 · 楚霜刃线达成：孤鸿不孤剑相随】\n感谢游玩《红泪 · 朱砂渡（红颜侠女篇）》！已解锁楚霜刃专属绘卷，可读取“决战前夜”存档体验其他路线！' }
    ]
  },
  ending_solo: {
    loc: '尾声 · 女侠独步烟雨路',
    bg: 'assets/images/bg_title.jpg',
    lines: [
      { speaker: 'narrator', text: '玄煞焰帝伏诛，朱砂渡恢复了往日的繁华与安宁。' },
      { speaker: 'jinli', sprites: ['jinli'], text: '虽然顺利平息了大劫，可我一路忙着打架赚钱，好像还没彻底走进哪一位公子的心里呢……' },
      { speaker: 'narrator', text: '带着几分洒脱与期待，苏锦璃背起行囊踏上新的江湖旅途。若想与心仪的少年或熟龄大叔终成眷属，不妨读取存档多去拜访、送上心仪赠礼吧！' },
      { speaker: 'narrator', text: '【普通结局 · 女侠独步江湖】\n提示：目标男主好感度达到 30 以上且决战前夜赴约，即可达成专属甜蜜恋爱结局！' }
    ]
  }
};
