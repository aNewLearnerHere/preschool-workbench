// 语文学习内容池
import { dayIndex } from "@/lib/utils";

export interface Poem {
  title: string;
  author: string;
  dynasty: string;
  lines: string[]; // 带拼音标注的原文
  pinyin: string[]; // 拼音逐行
  meaning: string;
}

export const poems: Poem[] = [
  {
    title: "静夜思",
    author: "李白",
    dynasty: "唐",
    lines: ["床前明月光，", "疑是地上霜。", "举头望明月，", "低头思故乡。"],
    pinyin: ["chuáng qián míng yuè guāng", "yí shì dì shàng shuāng", "jǔ tóu wàng míng yuè", "dī tóu sī gù xiāng"],
    meaning: "明亮的月光洒在床前，白花花的就像地上的秋霜。抬起头望着明月，低下头不禁思念起远方的故乡。",
  },
  {
    title: "春晓",
    author: "孟浩然",
    dynasty: "唐",
    lines: ["春眠不觉晓，", "处处闻啼鸟。", "夜来风雨声，", "花落知多少。"],
    pinyin: ["chūn mián bù jué xiǎo", "chù chù wén tí niǎo", "yè lái fēng yǔ shēng", "huā luò zhī duō shǎo"],
    meaning: "春天的夜晚睡得香甜，不知不觉天就亮了。到处都能听到鸟儿的叫声。昨夜风雨声不断，不知有多少花瓣被吹落。",
  },
  {
    title: "咏鹅",
    author: "骆宾王",
    dynasty: "唐",
    lines: ["鹅，鹅，鹅，", "曲项向天歌。", "白毛浮绿水，", "红掌拨清波。"],
    pinyin: ["é é é", "qū xiàng xiàng tiān gē", "bái máo fú lǜ shuǐ", "hóng zhǎng bō qīng bō"],
    meaning: "鹅呀鹅，弯着脖子向天唱歌。洁白的羽毛漂浮在碧绿的水面上，红色的脚掌拨动着清澈的水波。",
  },
  {
    title: "悯农",
    author: "李绅",
    dynasty: "唐",
    lines: ["锄禾日当午，", "汗滴禾下土。", "谁知盘中餐，", "粒粒皆辛苦。"],
    pinyin: ["chú hé rì dāng wǔ", "hàn dī hé xià tǔ", "shuí zhī pán zhōng cān", "lì lì jiē xīn kǔ"],
    meaning: "农民在正午烈日下锄禾，汗水滴落在禾苗下的泥土里。谁知道盘中的饭食，每一粒都来自辛勤的劳动。",
  },
  {
    title: "登鹳雀楼",
    author: "王之涣",
    dynasty: "唐",
    lines: ["白日依山尽，", "黄河入海流。", "欲穷千里目，", "更上一层楼。"],
    pinyin: ["bái rì yī shān jìn", "huáng hé rù hǎi liú", "yù qióng qiān lǐ mù", "gèng shàng yī céng lóu"],
    meaning: "夕阳依着山峦缓缓落下，黄河向着大海奔流而去。想要看到更远的风景，就要再登上更高的一层楼。",
  },
  {
    title: "寻隐者不遇",
    author: "贾岛",
    dynasty: "唐",
    lines: ["松下问童子，", "言师采药去。", "只在此山中，", "云深不知处。"],
    pinyin: ["sōng xià wèn tóng zǐ", "yán shī cǎi yào qù", "zhǐ zài cǐ shān zhōng", "yún shēn bù zhī chù"],
    meaning: "在松树下问小童，师父去哪了？他说师父采药去了。就在这座山里，可是云雾迷漫，不知道他到底在哪里。",
  },
  {
    title: "江南",
    author: "汉乐府",
    dynasty: "汉",
    lines: ["江南可采莲，", "莲叶何田田。", "鱼戏莲叶间。", "鱼戏莲叶东。"],
    pinyin: ["jiāng nán kě cǎi lián", "lián yè hé tián tián", "yú xì lián yè jiān", "yú xì lián yè dōng"],
    meaning: "江南正是采莲的好时节，莲叶多么茂盛。鱼儿在莲叶间嬉戏，一会儿游到东，一会儿游到西。",
  },
  {
    title: "画",
    author: "王维",
    dynasty: "唐",
    lines: ["远看山有色，", "近听水无声。", "春去花还在，", "人来鸟不惊。"],
    pinyin: ["yuǎn kàn shān yǒu sè", "jìn tīng shuǐ wú shēng", "chūn qù huā hái zài", "rén lái niǎo bù jīng"],
    meaning: "远远望去山有色彩，走近一听水却没有声音。春天过去了花依然盛开，人走过来鸟儿也不害怕。",
  },
  {
    title: "夜宿山寺",
    author: "李白",
    dynasty: "唐",
    lines: ["危楼高百尺，", "手可摘星辰。", "不敢高声语，", "恐惊天上人。"],
    pinyin: ["wēi lóu gāo bǎi chǐ", "shǒu kě zhāi xīng chén", "bù gǎn gāo shēng yǔ", "kǒng jīng tiān shàng rén"],
    meaning: "山上寺庙里的楼阁高耸入云，站在上面仿佛伸手就能摘到天上的星辰。不敢大声说话，怕惊动了天上的仙人。",
  },
  {
    title: "绝句",
    author: "杜甫",
    dynasty: "唐",
    lines: ["两个黄鹂鸣翠柳，", "一行白鹭上青天。", "窗含西岭千秋雪，", "门泊东吴万里船。"],
    pinyin: ["liǎng gè huáng lí míng cuì liǔ", "yī háng bái lù shàng qīng tiān", "chuāng hán xī lǐng qiān qiū xuě", "mén bó dōng wú wàn lǐ chuán"],
    meaning: "两只黄鹂在翠绿的柳枝上鸣叫，一行白鹭飞上蓝天。窗户里映着西岭千年不化的积雪，门前停泊着从东吴驶来的万里船只。",
  },
  {
    title: "望庐山瀑布",
    author: "李白",
    dynasty: "唐",
    lines: ["日照香炉生紫烟，", "遥看瀑布挂前川。", "飞流直下三千尺，", "疑是银河落九天。"],
    pinyin: ["rì zhào xiāng lú shēng zǐ yān", "yáo kàn pù bù guà qián chuān", "fēi liú zhí xià sān qiān chǐ", "yí shì yín hé luò jiǔ tiān"],
    meaning: "阳光照在香炉峰上生出紫色的烟雾，远远望去瀑布像白绢挂在山前。飞腾的水流直下三千尺，让人怀疑是银河从九天倾泻而下。",
  },
  {
    title: "赠汪伦",
    author: "李白",
    dynasty: "唐",
    lines: ["李白乘舟将欲行，", "忽闻岸上踏歌声。", "桃花潭水深千尺，", "不及汪伦送我情。"],
    pinyin: ["lǐ bái chéng zhōu jiāng yù xíng", "hū wén àn shàng tà gē shēng", "táo huā tán shuǐ shēn qiān chǐ", "bù jí wāng lún sòng wǒ qíng"],
    meaning: "李白刚要乘船出发，忽然听到岸上有人踏歌送行。桃花潭的水虽然有千尺深，也比不上汪伦送我的情谊深。",
  },
  {
    title: "早发白帝城",
    author: "李白",
    dynasty: "唐",
    lines: ["朝辞白帝彩云间，", "千里江陵一日还。", "两岸猿声啼不住，", "轻舟已过万重山。"],
    pinyin: ["zhāo cí bái dì cǎi yún jiān", "qiān lǐ jiāng líng yī rì huán", "liǎng àn yuán shēng tí bù zhù", "qīng zhōu yǐ guò wàn chóng shān"],
    meaning: "早晨告别彩云环绕的白帝城，千里之外的江陵一天就能返回。两岸猿猴的叫声还在回荡，轻快的小船已经穿过万重山峦。",
  },
  {
    title: "望天门山",
    author: "李白",
    dynasty: "唐",
    lines: ["天门中断楚江开，", "碧水东流至此回。", "两岸青山相对出，", "孤帆一片日边来。"],
    pinyin: ["tiān mén zhōng duàn chǔ jiāng kāi", "bì shuǐ dōng liú zhì cǐ huí", "liǎng àn qīng shān xiāng duì chū", "gū fān yī piàn rì biān lái"],
    meaning: "天门山从中间断开，长江从中奔流而过，碧绿的江水向东流到这里回旋。两岸的青山对峙而出，一片孤帆从太阳那边驶来。",
  },
  {
    title: "黄鹤楼送孟浩然之广陵",
    author: "李白",
    dynasty: "唐",
    lines: ["故人西辞黄鹤楼，", "烟花三月下扬州。", "孤帆远影碧空尽，", "唯见长江天际流。"],
    pinyin: ["gù rén xī cí huáng hè lóu", "yān huā sān yuè xià yáng zhōu", "gū fān yuǎn yǐng bì kōng jìn", "wéi jiàn cháng jiāng tiān jì liú"],
    meaning: "老朋友在黄鹤楼与我辞别，在柳絮如烟、繁花似锦的阳春三月下扬州。孤帆的远影消失在碧蓝的天空下，只看见长江水向天边流去。",
  },
  {
    title: "独坐敬亭山",
    author: "李白",
    dynasty: "唐",
    lines: ["众鸟高飞尽，", "孤云独去闲。", "相看两不厌，", "只有敬亭山。"],
    pinyin: ["zhòng niǎo gāo fēi jìn", "gū yún dú qù xián", "xiāng kàn liǎng bù yàn", "zhǐ yǒu jìng tíng shān"],
    meaning: "群鸟高飞远去，一片孤云也悠闲地飘走了。彼此相看都不厌倦的，只有这敬亭山了。",
  },
  {
    title: "春夜喜雨",
    author: "杜甫",
    dynasty: "唐",
    lines: ["好雨知时节，", "当春乃发生。", "随风潜入夜，", "润物细无声。"],
    pinyin: ["hǎo yǔ zhī shí jié", "dāng chūn nǎi fā shēng", "suí fēng qián rù yè", "rùn wù xì wú shēng"],
    meaning: "好雨知道下雨的节气，正是在春天植物萌发的时候。它伴随着春风在夜里悄悄落下，无声地滋润着万物。",
  },
  {
    title: "江雪",
    author: "柳宗元",
    dynasty: "唐",
    lines: ["千山鸟飞绝，", "万径人踪灭。", "孤舟蓑笠翁，", "独钓寒江雪。"],
    pinyin: ["qiān shān niǎo fēi jué", "wàn jìng rén zōng miè", "gū zhōu suō lì wēng", "dú diào hán jiāng xuě"],
    meaning: "千山万岭不见飞鸟的影子，万径千路没有行人的踪迹。江面孤舟上一位披蓑戴笠的老翁，独自在寒冷的江雪中垂钓。",
  },
  {
    title: "赋得古原草送别",
    author: "白居易",
    dynasty: "唐",
    lines: ["离离原上草，", "一岁一枯荣。", "野火烧不尽，", "春风吹又生。"],
    pinyin: ["lí lí yuán shàng cǎo", "yī suì yī kū róng", "yě huǒ shāo bù jìn", "chūn fēng chuī yòu shēng"],
    meaning: "原野上的草长得很茂盛，每年都会枯萎和繁茂一次。野火也烧不尽它，春风一吹它又会长出来。",
  },
  {
    title: "悯农其二",
    author: "李绅",
    dynasty: "唐",
    lines: ["春种一粒粟，", "秋收万颗子。", "四海无闲田，", "农夫犹饿死。"],
    pinyin: ["chūn zhòng yī lì sù", "qiū shōu wàn kē zǐ", "sì hǎi wú xián tián", "nóng fū yóu è sǐ"],
    meaning: "春天播下一粒种子，秋天能收获万颗粮食。天下没有荒废的田地，可农民还是会饿死。",
  },
  {
    title: "鹿柴",
    author: "王维",
    dynasty: "唐",
    lines: ["空山不见人，", "但闻人语响。", "返景入深林，", "复照青苔上。"],
    pinyin: ["kōng shān bù jiàn rén", "dàn wén rén yǔ xiǎng", "fǎn jǐng rù shēn lín", "fù zhào qīng tái shàng"],
    meaning: "空旷的山中看不到人影，只听到人说话的声音。夕阳的余晖照进深林，又映照在青苔上。",
  },
  {
    title: "竹里馆",
    author: "王维",
    dynasty: "唐",
    lines: ["独坐幽篁里，", "弹琴复长啸。", "深林人不知，", "明月来相照。"],
    pinyin: ["dú zuò yōu huáng lǐ", "tán qín fù cháng xiào", "shēn lín rén bù zhī", "míng yuè lái xiāng zhào"],
    meaning: "独自坐在幽深的竹林里，一边弹琴一边长啸。深林中无人知晓，只有明月来相伴照耀。",
  },
  {
    title: "送元二使安西",
    author: "王维",
    dynasty: "唐",
    lines: ["渭城朝雨浥轻尘，", "客舍青青柳色新。", "劝君更尽一杯酒，", "西出阳关无故人。"],
    pinyin: ["wèi chéng zhāo yǔ yì qīng chén", "kè shè qīng qīng liǔ sè xīn", "quàn jūn gèng jìn yī bēi jiǔ", "xī chū yáng guān wú gù rén"],
    meaning: "渭城清晨的雨湿润了轻尘，客舍旁的柳树焕然一新。劝你再喝一杯酒，向西出了阳关就没有老朋友了。",
  },
  {
    title: "九月九日忆山东兄弟",
    author: "王维",
    dynasty: "唐",
    lines: ["独在异乡为异客，", "每逢佳节倍思亲。", "遥知兄弟登高处，", "遍插茱萸少一人。"],
    pinyin: ["dú zài yì xiāng wèi yì kè", "měi féng jiā jié bèi sī qīn", "yáo zhī xiōng dì dēng gāo chù", "biàn chā zhū yú shǎo yī rén"],
    meaning: "独自在他乡做客，每逢佳节更加思念亲人。遥想兄弟们登高的地方，大家都插着茱萸，唯独少了我一个人。",
  },
  {
    title: "相思",
    author: "王维",
    dynasty: "唐",
    lines: ["红豆生南国，", "春来发几枝。", "愿君多采撷，", "此物最相思。"],
    pinyin: ["hóng dòu shēng nán guó", "chūn lái fā jǐ zhī", "yuàn jūn duō cǎi xié", "cǐ wù zuì xiāng sī"],
    meaning: "红豆生长在南方，春天来了长出几根新枝。希望你多采摘一些，这东西最能寄托相思之情。",
  },
  {
    title: "杂诗",
    author: "王维",
    dynasty: "唐",
    lines: ["君自故乡来，", "应知故乡事。", "来日绮窗前，", "寒梅著花未。"],
    pinyin: ["jūn zì gù xiāng lái", "yīng zhī gù xiāng shì", "lái rì qǐ chuāng qián", "hán méi zhuó huā wèi"],
    meaning: "你从故乡来，应该知道故乡的事情。来的时候雕花窗前，那株寒梅开花了没有？",
  },
  {
    title: "鸟鸣涧",
    author: "王维",
    dynasty: "唐",
    lines: ["人闲桂花落，", "夜静春山空。", "月出惊山鸟，", "时鸣春涧中。"],
    pinyin: ["rén xián guì huā luò", "yè jìng chūn shān kōng", "yuè chū jīng shān niǎo", "shí míng chūn jiàn zhōng"],
    meaning: "人闲静时桂花飘落，夜深静时春山空旷。月亮升起惊动了山鸟，它们不时在春天的溪涧中鸣叫。",
  },
  {
    title: "山居秋暝",
    author: "王维",
    dynasty: "唐",
    lines: ["空山新雨后，", "天气晚来秋。", "明月松间照，", "清泉石上流。"],
    pinyin: ["kōng shān xīn yǔ hòu", "tiān qì wǎn lái qiū", "míng yuè sōng jiān zhào", "qīng quán shí shàng liú"],
    meaning: "空旷的山刚下过一场雨，傍晚的天气带着秋意。明月透过松林洒下清辉，清泉在石头上淙淙流淌。",
  },
  {
    title: "终南山",
    author: "王维",
    dynasty: "唐",
    lines: ["太乙近天都，", "连山接海隅。", "白云回望合，", "青霭入看无。"],
    pinyin: ["tài yǐ jìn tiān dū", "lián shān jiē hǎi yú", "bái yún huí wàng hé", "qīng ǎi rù kàn wú"],
    meaning: "终南山高耸接近天都，山脉连绵直到海边。回头望去白云聚合，走近青雾却看不见了。",
  },
  {
    title: "归嵩山作",
    author: "王维",
    dynasty: "唐",
    lines: ["清川带长薄，", "车马去闲闲。", "流水如有意，", "暮禽相与还。"],
    pinyin: ["qīng chuān dài cháng bó", "chē mǎ qù xián xián", "liú shuǐ rú yǒu yì", "mù qín xiāng yǔ huán"],
    meaning: "清澈的河水环绕着长长的草木，车马缓缓前行。流水好像有意相随，傍晚的飞鸟结伴归巢。",
  },
  {
    title: "出塞",
    author: "王昌龄",
    dynasty: "唐",
    lines: ["秦时明月汉时关，", "万里长征人未还。", "但使龙城飞将在，", "不教胡马度阴山。"],
    pinyin: ["qín shí míng yuè hàn shí guān", "wàn lǐ cháng zhēng rén wèi huán", "dàn shǐ lóng chéng fēi jiàng zài", "bù jiào hú mǎ dù yīn shān"],
    meaning: "秦汉时的明月和边关依旧，万里出征的将士还没有回来。只要有龙城飞将军李广在，就不会让胡人的战马越过阴山。",
  },
  {
    title: "芙蓉楼送辛渐",
    author: "王昌龄",
    dynasty: "唐",
    lines: ["寒雨连江夜入吴，", "平明送客楚山孤。", "洛阳亲友如相问，", "一片冰心在玉壶。"],
    pinyin: ["hán yǔ lián jiāng yè rù wú", "píng míng sòng kè chǔ shān gū", "luò yáng qīn yǒu rú xiāng wèn", "yī piàn bīng xīn zài yù hú"],
    meaning: "寒雨连江，夜晚来到吴地，清晨送别友人，只留下楚山孤影。洛阳的亲友如果问起我，就说我的心像玉壶里的冰一样纯洁。",
  },
  {
    title: "从军行",
    author: "王昌龄",
    dynasty: "唐",
    lines: ["青海长云暗雪山，", "孤城遥望玉门关。", "黄沙百战穿金甲，", "不破楼兰终不还。"],
    pinyin: ["qīng hǎi cháng yún àn xuě shān", "gū chéng yáo wàng yù mén guān", "huáng shā bǎi zhàn chuān jīn jiǎ", "bù pò lóu lán zhōng bù huán"],
    meaning: "青海湖上空长云弥漫，遮暗了雪山，孤城遥遥望着玉门关。黄沙漫天，身经百战磨穿了金甲，不攻破楼兰誓不还乡。",
  },
  {
    title: "采莲曲",
    author: "王昌龄",
    dynasty: "唐",
    lines: ["荷叶罗裙一色裁，", "芙蓉向脸两边开。", "乱入池中看不见，", "闻歌始觉有人来。"],
    pinyin: ["hé yè luó qún yī sè cái", "fú róng xiàng liǎn liǎng biān kāi", "luàn rù chí zhōng kàn bù jiàn", "wén gē shǐ jué yǒu rén lái"],
    meaning: "采莲女的罗裙和荷叶同色，荷花映着她的脸庞在两边盛开。混入池中看不见人影，听到歌声才发觉有人走来。",
  },
  {
    title: "凉州词",
    author: "王之涣",
    dynasty: "唐",
    lines: ["黄河远上白云间，", "一片孤城万仞山。", "羌笛何须怨杨柳，", "春风不度玉门关。"],
    pinyin: ["huáng hé yuǎn shàng bái yún jiān", "yī piàn gū chéng wàn rèn shān", "qiāng dí hé xū yuàn yáng liǔ", "chūn fēng bù dù yù mén guān"],
    meaning: "黄河奔流直上像是来自白云之间，一座孤城矗立在万仞高山中。羌笛何必吹奏《折杨柳》的曲子抱怨，春风本来就吹不到玉门关。",
  },
  {
    title: "凉州词",
    author: "王翰",
    dynasty: "唐",
    lines: ["葡萄美酒夜光杯，", "欲饮琵琶马上催。", "醉卧沙场君莫笑，", "古来征战几人回。"],
    pinyin: ["pú táo měi jiǔ yè guāng bēi", "yù yǐn pí pá mǎ shàng cuī", "zuì wò shā chǎng jūn mò xiào", "gǔ lái zhēng zhàn jǐ rén huí"],
    meaning: "葡萄美酒倒进夜光杯里，正要畅饮，马上弹起的琵琶声在催促。醉倒战场上请君不要笑话，自古以来出征打仗有几人能回来？",
  },
  {
    title: "塞下曲",
    author: "卢纶",
    dynasty: "唐",
    lines: ["月黑雁飞高，", "单于夜遁逃。", "欲将轻骑逐，", "大雪满弓刀。"],
    pinyin: ["yuè hēi yàn fēi gāo", "chán yú yè dùn táo", "yù jiāng qīng qí zhú", "dà xuě mǎn gōng dāo"],
    meaning: "月黑风高之夜大雁飞得很高，单于趁着夜色逃跑。正要率领轻骑兵去追赶，大雪落满了弓箭和战刀。",
  },
  {
    title: "别董大",
    author: "高适",
    dynasty: "唐",
    lines: ["千里黄云白日曛，", "北风吹雁雪纷纷。", "莫愁前路无知己，", "天下谁人不识君。"],
    pinyin: ["qiān lǐ huáng yún bái rì xūn", "běi fēng chuī yàn xuě fēn fēn", "mò chóu qián lù wú zhī jǐ", "tiān xià shuí rén bù shí jūn"],
    meaning: "千里黄云遮天蔽日，太阳暗淡无光，北风吹送着大雁，大雪纷纷落下。不要担心前路没有知心朋友，天下有谁不认识你呢？",
  },
  {
    title: "回乡偶书",
    author: "贺知章",
    dynasty: "唐",
    lines: ["少小离家老大回，", "乡音无改鬓毛衰。", "儿童相见不相识，", "笑问客从何处来。"],
    pinyin: ["shào xiǎo lí jiā lǎo dà huí", "xiāng yīn wú gǎi bìn máo cuī", "ér tóng xiāng jiàn bù xiāng shí", "xiào wèn kè cóng hé chù lái"],
    meaning: "年少时离乡年老才回来，乡音没变鬓发却已稀疏。孩子们见了不认识，笑着问这位客人从哪里来。",
  },
  {
    title: "咏柳",
    author: "贺知章",
    dynasty: "唐",
    lines: ["碧玉妆成一树高，", "万条垂下绿丝绦。", "不知细叶谁裁出，", "二月春风似剪刀。"],
    pinyin: ["bì yù zhuāng chéng yī shù gāo", "wàn tiáo chuí xià lǜ sī tāo", "bù zhī xì yè shuí cái chū", "èr yuè chūn fēng sì jiǎn dāo"],
    meaning: "像碧玉妆扮成的高高柳树，万千柳条垂下来像绿色的丝带。不知道这细细的柳叶是谁裁出来的，原来是二月的春风像剪刀一样剪出来的。",
  },
  {
    title: "饮酒·其五",
    author: "陶渊明",
    dynasty: "晋",
    lines: ["结庐在人境，", "而无车马喧。", "问君何能尔？", "心远地自偏。"],
    pinyin: ["jié lú zài rén jìng", "ér wú chē mǎ xuān", "wèn jūn hé néng ěr", "xīn yuǎn dì zì piān"],
    meaning: "居住在人世间，却没有车马的喧嚣。问我怎能如此？心境高远，所居之地自然偏静。",
  },
  {
    title: "四时田园杂兴",
    author: "范成大",
    dynasty: "宋",
    lines: ["昼出耘田夜绩麻，", "村庄儿女各当家。", "童孙未解供耕织，", "也傍桑阴学种瓜。"],
    pinyin: ["zhòu chū yún tián yè jì má", "cūn zhuāng ér nǚ gè dāng jiā", "tóng sūn wèi jiě gòng gēng zhī", "yě bàng sāng yīn xué zhòng guā"],
    meaning: "白天出去锄田，夜晚搓捻麻线，村里的男男女女各自担当家务。小孙子还不会耕田织布，也在桑树荫下学着种瓜呢。",
  },
  {
    title: "小池",
    author: "杨万里",
    dynasty: "宋",
    lines: ["泉眼无声惜细流，", "树阴照水爱晴柔。", "小荷才露尖尖角，", "早有蜻蜓立上头。"],
    pinyin: ["quán yǎn wú shēng xī xì liú", "shù yīn zhào shuǐ ài qíng róu", "xiǎo hé cái lù jiān jiān jiǎo", "zǎo yǒu qīng tíng lì shàng tóu"],
    meaning: "泉眼悄无声息地珍惜着细小的水流，树荫映在水面上喜爱这晴天的柔美。小荷叶刚露出尖尖的角，早有蜻蜓停在上面了。",
  },
  {
    title: "晓出净慈寺送林子方",
    author: "杨万里",
    dynasty: "宋",
    lines: ["毕竟西湖六月中，", "风光不与四时同。", "接天莲叶无穷碧，", "映日荷花别样红。"],
    pinyin: ["bì jìng xī hú liù yuè zhōng", "fēng guāng bù yǔ sì shí tóng", "jiē tiān lián yè wú qióng bì", "yìng rì hé huā bié yàng hóng"],
    meaning: "毕竟是六月的西湖，风光和其他季节大不相同。满湖的荷叶碧绿无边好像接着天，阳光映照下的荷花格外红艳。",
  },
  {
    title: "题临安邸",
    author: "林升",
    dynasty: "宋",
    lines: ["山外青山楼外楼，", "西湖歌舞几时休。", "暖风熏得游人醉，", "直把杭州作汴州。"],
    pinyin: ["shān wài qīng shān lóu wài lóu", "xī hú gē wǔ jǐ shí xiū", "nuǎn fēng xūn dé yóu rén zuì", "zhí bǎ háng zhōu zuò biàn zhōu"],
    meaning: "山外有青山楼外有楼，西湖边的歌舞什么时候才能停歇？暖洋洋的风把游人吹得醉醺醺的，简直把杭州当成了那故都汴州。",
  },
  {
    title: "游园不值",
    author: "叶绍翁",
    dynasty: "宋",
    lines: ["应怜屐齿印苍苔，", "小扣柴扉久不开。", "春色满园关不住，", "一枝红杏出墙来。"],
    pinyin: ["yīng lián jī chǐ yìn cāng tái", "xiǎo kòu chái fēi jiǔ bù kāi", "chūn sè mǎn yuán guān bù zhù", "yī zhī hóng xìng chū qiáng lái"],
    meaning: "大概是主人怕我的木屐踩坏了青苔，轻轻敲柴门好久也没人来开。可是满园的春色是关不住的，一枝红色的杏花已经伸出墙头来。",
  },
  {
    title: "村居",
    author: "高鼎",
    dynasty: "清",
    lines: ["草长莺飞二月天，", "拂堤杨柳醉春烟。", "儿童散学归来早，", "忙趁东风放纸鸢。"],
    pinyin: ["cǎo zhǎng yīng fēi èr yuè tiān", "fú dī yáng liǔ zuì chūn yān", "ér tóng sàn xué guī lái zǎo", "máng chèn dōng fēng fàng zhǐ yuān"],
    meaning: "二月里草木生长黄莺飞翔，杨柳的枝条轻拂着堤岸，好像沉醉在春天的烟雾里。孩子们放学回来得早，赶忙趁着东风放起了风筝。",
  },
  {
    title: "所见",
    author: "袁枚",
    dynasty: "清",
    lines: ["牧童骑黄牛，", "歌声振林樾。", "意欲捕鸣蝉，", "忽然闭口立。"],
    pinyin: ["mù tóng qí huáng niú", "gē shēng zhèn lín yuè", "yì yù bǔ míng chán", "hū rán bì kǒu lì"],
    meaning: "牧童骑着黄牛，嘹亮的歌声震动着树林。他忽然想捕捉树上鸣叫的蝉，马上闭上嘴巴站住了。",
  },
  {
    title: "舟夜书所见",
    author: "查慎行",
    dynasty: "清",
    lines: ["月黑见渔灯，", "孤光一点萤。", "微微风簇浪，", "散作满河星。"],
    pinyin: ["yuè hēi jiàn yú dēng", "gū guāng yī diǎn yíng", "wēi wēi fēng cù làng", "sàn zuò mǎn hé xīng"],
    meaning: "漆黑的夜里看到一盏渔灯，孤单的灯火像一只萤火虫。微风吹起细细的波浪，灯光散开好像满河的星星。",
  },
  {
    title: "渔歌子",
    author: "张志和",
    dynasty: "唐",
    lines: ["西塞山前白鹭飞，", "桃花流水鳜鱼肥。", "青箬笠，绿蓑衣，", "斜风细雨不须归。"],
    pinyin: ["xī sài shān qián bái lù fēi", "táo huā liú shuǐ guì yú féi", "qīng ruò lì lǜ suō yī", "xié fēng xì yǔ bù xū guī"],
    meaning: "西塞山前白鹭自由飞翔，桃花流水时节鳜鱼正肥美。戴着青色箬笠，披着绿色蓑衣，在斜风细雨中垂钓不必急着回家。",
  },
];

export interface Idiom {
  name: string;
  story: string;
  meaning: string;
  emoji: string;
  source: string; // 出处
  example: string; // 例句
}

export const idioms: Idiom[] = [
  {
    name: "守株待兔",
    emoji: "🐰",
    story: "宋国有个农夫，一天在田里干活，忽然一只野兔窜出来，撞在树桩上死了。农夫没花力气就白捡了一只兔子，从此他不再种地，天天守在树桩旁等兔子，可再也没有兔子来过。",
    meaning: "比喻不主动努力，只想凭侥幸得到意外的收获。",
    source: "《韩非子·五蠹》",
    example: "学习要靠自己努力，不能守株待兔，等着好运从天而降。",
  },
  {
    name: "亡羊补牢",
    emoji: "🐑",
    story: "牧羊人发现羊圈破了个洞，丢了一只羊。邻居劝他赶紧修补，他说羊已经丢了还修什么。第二天又丢了一只羊，他这才后悔，连忙把羊圈修好，从此再也没有丢过羊。",
    meaning: "出了问题及时补救，还不算晚。",
    source: "《战国策·楚策四》",
    example: "这次考试没考好没关系，亡羊补牢，现在努力还来得及。",
  },
  {
    name: "拔苗助长",
    emoji: "🌱",
    story: "有个农夫嫌田里的禾苗长得太慢，就把每棵禾苗都往上拔高了一点。他得意地回家告诉家人，儿子跑到田里一看，禾苗全都枯死了。",
    meaning: "比喻违背事物的发展规律，急于求成反而把事情弄糟。",
    source: "《孟子·公孙丑上》",
    example: "学习要一步一步来，拔苗助长是没有用的。",
  },
  {
    name: "画蛇添足",
    emoji: "🐍",
    story: "楚国有几个人比赛画蛇，谁先画好谁喝酒。有个人最先画完，看别人还没画好，得意地说：'我还能给蛇添上脚呢！'结果脚还没画完，别人的蛇画好了，把酒拿走了。蛇本来没有脚，添上脚就不是蛇了。",
    meaning: "比喻做了多余的事，不但没有好处，反而坏了事。",
    source: "《战国策·齐策二》",
    example: "这篇作文已经很完整了，再加一段反而画蛇添足。",
  },
  {
    name: "掩耳盗铃",
    emoji: "🔔",
    story: "有个小偷想去偷别人家门上的铃铛，他知道铃铛一响就会被人发现。于是他捂住自己的耳朵去摘铃铛，结果铃铛一响，立刻被人抓住了。",
    meaning: "比喻自己欺骗自己，明明掩盖不住的事偏要设法掩盖。",
    source: "《吕氏春秋·自知》",
    example: "做错事不承认，就像掩耳盗铃，骗得了自己骗不了别人。",
  },
  {
    name: "刻舟求剑",
    emoji: "⚔️",
    story: "楚国有个人坐船渡河，不小心把剑掉进水里。他在船舷上刻了个记号说：'我的剑就是从这里掉下去的。'等船靠岸，他顺着记号下水去找剑，怎么也找不到了。",
    meaning: "比喻事物在变化，而人的想法还停留在原地，不知道变通。",
    source: "《吕氏春秋·察今》",
    example: "情况变了办法也要变，刻舟求剑是解决不了问题的。",
  },
  {
    name: "狐假虎威",
    emoji: "🦊",
    story: "老虎抓住了一只狐狸，狐狸说：'你不敢吃我，老天爷派我做百兽之王，你若不信就跟在我后面走。'老虎跟着狐狸走，看到小动物们纷纷逃跑，以为它们怕狐狸，其实是怕自己。",
    meaning: "比喻借着别人的威势来吓唬人。",
    source: "《战国策·楚策一》",
    example: "他只是仗着哥哥厉害才敢欺负人，真是狐假虎威。",
  },
  {
    name: "井底之蛙",
    emoji: "🐸",
    story: "井里住着一只青蛙，它觉得井就是整个世界。一天海龟告诉它大海有多大有多美，青蛙听了目瞪口呆，才知道自己见识太少。",
    meaning: "比喻见识短浅、眼界狭小的人。",
    source: "《庄子·秋水》",
    example: "多读课外书、多出去看看，才不会做井底之蛙。",
  },
  {
    name: "自相矛盾",
    emoji: "🛡️",
    story: "楚国有个卖矛和盾的人，他夸口说：'我的盾最坚固，什么都刺不穿！'又说：'我的矛最锋利，什么都能刺穿！'有人问他：'用你的矛刺你的盾，会怎样呢？'他张口结舌答不上来。",
    meaning: "比喻说话做事前后抵触，不能自圆其说。",
    source: "《韩非子·难一》",
    example: "他说自己从不迟到，今天却最晚到，真是自相矛盾。",
  },
  {
    name: "滥竽充数",
    emoji: "🎵",
    story: "齐宣王喜欢听三百人一起吹竽，南郭先生不会吹，也混在乐队里装模作样。齐宣王死后，齐湣王喜欢听独奏，南郭先生只好连夜逃走了。",
    meaning: "比喻没有真本领的人混在行家里面充数，或以次充好。",
    source: "《韩非子·内储说上》",
    example: "合唱时可以滥竽充数，单独表演就露馅了，所以本领要真学。",
  },
  {
    name: "杯弓蛇影",
    emoji: "🍷",
    story: "晋朝有个叫乐广的人请朋友喝酒，朋友看见酒杯里有条小蛇，硬着头皮喝下去，回家就病了。乐广知道后请他再来，指着墙上挂的弓说：'杯里的蛇是弓的影子呀！'朋友恍然大悟，病立刻好了。",
    meaning: "比喻疑神疑鬼，自己吓自己。",
    source: "《晋书·乐广传》",
    example: "黑暗里的一点动静就把你吓成这样，真是杯弓蛇影。",
  },
  {
    name: "叶公好龙",
    emoji: "🐉",
    story: "叶公特别喜欢龙，家里的梁上、柱上、门窗上都刻着龙。天上的真龙听说了，专门飞来探望他。谁知叶公一看见真龙，吓得脸色发白转身就跑。",
    meaning: "比喻表面上喜欢某样东西，实际上并不是真的喜欢。",
    source: "《新序·杂事五》",
    example: "他说最喜欢小狗，可真狗一靠近他就躲，真是叶公好龙。",
  },
  {
    name: "对牛弹琴",
    emoji: "🐮",
    story: "古代音乐家公明仪琴弹得极好。一天他对着一头吃草的牛弹起高雅的曲子，牛只顾低头吃草，毫不理会。他换弹蚊子般的嗡嗡声和小牛找妈妈的叫声，牛立刻竖起耳朵听起来。",
    meaning: "比喻对不懂道理的人讲道理，白费口舌；也指说话不看对象。",
    source: "《理惑论》",
    example: "给小宝宝讲高深的道理，就像对牛弹琴，他还听不懂。",
  },
  {
    name: "画龙点睛",
    emoji: "🖌️",
    story: "梁朝大画家张僧繇在寺庙墙上画了四条龙，都不点眼睛。人们问他为什么，他说：'点了眼睛龙就飞走了。'大家不信，他只好给两条龙点上眼睛，顿时雷电大作，两条龙真的破墙飞走了。",
    meaning: "比喻在关键地方加上一两笔，使内容更加生动传神。",
    source: "《历代名画记》",
    example: "作文最后一句感想，起到了画龙点睛的作用。",
  },
  {
    name: "愚公移山",
    emoji: "⛰️",
    story: "愚公家门口有两座大山挡路，他带领全家人每天挖山。有人笑话他，他说：'我死了有儿子，儿子死了还有孙子，总有一天能把山挖平。'天帝被感动，派神仙把山搬走了。",
    meaning: "比喻坚持不懈地努力，再大的困难也能克服。",
    source: "《列子·汤问》",
    example: "只要有愚公移山的精神，再难的字也能学会写。",
  },
];

export interface Character {
  char: string;
  pinyin: string;
  word: string; // 组词
  sentence: string; // 造句
}

export const characters: Character[] = [
  { char: "天", pinyin: "tiān", word: "天空", sentence: "天空中飘着白云。" },
  { char: "地", pinyin: "dì", word: "大地", sentence: "大地上开满了鲜花。" },
  { char: "人", pinyin: "rén", word: "人们", sentence: "人们在公园里散步。" },
  { char: "日", pinyin: "rì", word: "日出", sentence: "日出真美丽。" },
  { char: "月", pinyin: "yuè", word: "月亮", sentence: "月亮像弯弯的小船。" },
  { char: "水", pinyin: "shuǐ", word: "喝水", sentence: "我每天都要喝水。" },
  { char: "火", pinyin: "huǒ", word: "火焰", sentence: "火焰红红的。" },
  { char: "山", pinyin: "shān", word: "高山", sentence: "高山上有大树。" },
  { char: "石", pinyin: "shí", word: "石头", sentence: "河边有石头。" },
  { char: "木", pinyin: "mù", word: "树木", sentence: "树木长得真高。" },
  { char: "花", pinyin: "huā", word: "花朵", sentence: "花朵五颜六色。" },
  { char: "草", pinyin: "cǎo", word: "小草", sentence: "小草绿油油的。" },
  { char: "风", pinyin: "fēng", word: "春风", sentence: "春风暖洋洋。" },
  { char: "雨", pinyin: "yǔ", word: "下雨", sentence: "今天下雨了。" },
  { char: "云", pinyin: "yún", word: "白云", sentence: "白云像棉花糖。" },
  { char: "星", pinyin: "xīng", word: "星星", sentence: "星星亮闪闪。" },
  { char: "光", pinyin: "guāng", word: "阳光", sentence: "阳光真温暖。" },
  { char: "心", pinyin: "xīn", word: "开心", sentence: "今天我很开心。" },
  { char: "手", pinyin: "shǒu", word: "小手", sentence: "我有一双小手。" },
  { char: "目", pinyin: "mù", word: "目光", sentence: "他的目光很温柔。" },
  { char: "口", pinyin: "kǒu", word: "开口", sentence: "请开口说话。" },
  { char: "耳", pinyin: "ěr", word: "耳朵", sentence: "兔子耳朵长长的。" },
  { char: "足", pinyin: "zú", word: "满足", sentence: "吃饱了好满足。" },
  { char: "鸟", pinyin: "niǎo", word: "小鸟", sentence: "小鸟在唱歌。" },
  { char: "鱼", pinyin: "yú", word: "小鱼", sentence: "小鱼在水里游。" },
  { char: "马", pinyin: "mǎ", word: "小马", sentence: "小马跑得快。" },
  { char: "牛", pinyin: "niú", word: "水牛", sentence: "水牛在河边。" },
  { char: "羊", pinyin: "yáng", word: "小羊", sentence: "小羊爱吃草。" },
  { char: "虫", pinyin: "chóng", word: "小虫", sentence: "树叶上有小虫。" },
  { char: "龙", pinyin: "lóng", word: "恐龙", sentence: "恐龙很大很大。" },
];

/** 每日取 10 个字 */
export function dailyCharacters(dateStr?: string): Character[] {
  const idx = dayIndex(dateStr, 3);
  const start = idx * 10;
  return characters.slice(start, start + 10);
}

export interface PinyinItem {
  initial: string; // 声母
  final: string; // 韵母
  word: string; // 拼出的字
  emoji: string;
}

export const pinyinItems: PinyinItem[] = [
  { initial: "b", final: "ā", word: "巴", emoji: "👄" },
  { initial: "p", final: "ó", word: "婆", emoji: "👵" },
  { initial: "m", final: "ī", word: "米", emoji: "🍚" },
  { initial: "f", final: "ū", word: "夫", emoji: "👨" },
  { initial: "d", final: "ǎ", word: "打", emoji: "👋" },
  { initial: "t", final: "ù", word: "兔", emoji: "🐰" },
  { initial: "n", final: "ǚ", word: "女", emoji: "👧" },
  { initial: "l", final: "ǜ", word: "绿", emoji: "🟢" },
  { initial: "g", final: "ē", word: "哥", emoji: "👦" },
  { initial: "k", final: "é", word: "河", emoji: "🏞️" },
  { initial: "h", final: "uǒ", word: "火", emoji: "🔥" },
  { initial: "j", final: "ī", word: "鸡", emoji: "🐔" },
  { initial: "q", final: "ì", word: "气", emoji: "💨" },
  { initial: "x", final: "iā", word: "虾", emoji: "🦐" },
  { initial: "zh", final: "ū", word: "猪", emoji: "🐷" },
  { initial: "ch", final: "á", word: "茶", emoji: "🍵" },
  { initial: "sh", final: "ū", word: "书", emoji: "📚" },
  { initial: "r", final: "ì", word: "日", emoji: "☀️" },
  { initial: "z", final: "uǒ", word: "左", emoji: "⬅️" },
  { initial: "c", final: "uò", word: "错", emoji: "❌" },
  { initial: "s", final: "è", word: "色", emoji: "🎨" },
  { initial: "y", final: "ā", word: "鸭", emoji: "🦆" },
  { initial: "w", final: "ū", word: "屋", emoji: "🏠" },
];

export interface Book {
  title: string;
  author: string;
  summary: string;
  emoji: string;
}

export const books: Book[] = [
  { title: "好饿的毛毛虫", author: "艾瑞·卡尔", summary: "一条毛毛虫从星期一吃到星期日，最后变成了一只美丽的蝴蝶。", emoji: "🐛" },
  { title: "猜猜我有多爱你", author: "山姆·麦克布雷尼", summary: "小兔子和大兔子比赛谁更爱对方，爱是无法衡量的。", emoji: "🐰" },
  { title: "爷爷一定有办法", author: "菲比·吉尔曼", summary: "爷爷用巧妙的双手把旧毯子变成了各种有用的东西。", emoji: "👴" },
  { title: "月亮的味道", author: "麦克·格雷涅茨", summary: "小动物们一个叠一个，终于够到了月亮，尝到了月亮的味道。", emoji: "🌙" },
  { title: "彩虹色的花", author: "麦克·格雷涅茨", summary: "一朵彩虹色的花把自己的花瓣送给需要帮助的小动物。", emoji: "🌈" },
  { title: "鳄鱼怕怕牙医怕怕", author: "五味太郎", summary: "鳄鱼和牙医都害怕对方，但还是勇敢地完成了看牙。", emoji: "🐊" },
  { title: "母鸡萝丝去散步", author: "佩特·哈群斯", summary: "母鸡萝丝去散步，狐狸跟在后面却总是倒霉。", emoji: "🐔" },
  { title: "蚯蚓的日记", author: "朵琳·克罗宁", summary: "小蚯蚓用日记记录了自己有趣的生活日常。", emoji: "🪱" },
];

// 拼音对对碰游戏用的拼音-汉字配对
export interface PinyinMatchPair {
  pinyin: string;
  char: string;
}

export const pinyinMatchPairs: PinyinMatchPair[] = [
  { pinyin: "mā", char: "妈" },
  { pinyin: "bà", char: "爸" },
  { pinyin: "dà", char: "大" },
  { pinyin: "xiǎo", char: "小" },
  { pinyin: "shàng", char: "上" },
  { pinyin: "xià", char: "下" },
  { pinyin: "rén", char: "人" },
  { pinyin: "kǒu", char: "口" },
  { pinyin: "shǒu", char: "手" },
  { pinyin: "mù", char: "目" },
  { pinyin: "shuǐ", char: "水" },
  { pinyin: "huǒ", char: "火" },
  { pinyin: "shān", char: "山" },
  { pinyin: "shí", char: "石" },
  { pinyin: "tiān", char: "天" },
  { pinyin: "dì", char: "地" },
  { pinyin: "rì", char: "日" },
  { pinyin: "yuè", char: "月" },
  { pinyin: "huā", char: "花" },
  { pinyin: "cǎo", char: "草" },
  { pinyin: "niǎo", char: "鸟" },
  { pinyin: "yú", char: "鱼" },
  { pinyin: "mǎ", char: "马" },
  { pinyin: "niú", char: "牛" },
];
