"use client";

import { useEffect, useState } from "react";

const works = [
  { year: "1866", title: "罪与罚", ru: "ПРЕСТУПЛЕНИЕ И НАКАЗАНИЕ", note: "一场关于罪、自由与救赎的城市梦魇", color: "rust" },
  { year: "1868", title: "白痴", ru: "ИДИОТ", note: "当一个绝对善良的人走入现代社会", color: "cream" },
  { year: "1872", title: "群魔", ru: "БЕСЫ", note: "观念如何占据人，并最终吞噬人", color: "black" },
  { year: "1880", title: "卡拉马佐夫兄弟", ru: "БРАТЬЯ КАРАМАЗОВЫ", note: "父与子、怀疑与信仰的终极审判", color: "blue" },
];

const workGuides = [
  { title: "罪与罚", year: "1866", question: "一个人能否凭借观念越过道德边界？", intro: "贫困大学生拉斯柯尔尼科夫以一套“非凡人物”理论为自己辩护，杀死放债老妇，却发现罪行无法被纯粹理性封闭。小说真正追踪的不是侦破，而是一个意识如何在骄傲、恐惧、怜悯与自我惩罚之间瓦解。", structure: "结构观察：犯罪很早发生，后续篇幅转向意识的审讯。波尔菲里的谈话、城市的闷热与反复出现的梦共同替代了传统侦探小说的证据链。", debate: "值得争论：拉斯柯尔尼科夫最终放弃的是犯罪本身、失败的理论，还是把自己置于众人之上的孤立姿态？", focus: "阅读线索：彼得堡空间／“非凡人物”理论／索尼娅与复活意象" },
  { title: "白痴", year: "1868—1869", question: "绝对善良的人，为什么也会带来灾难？", intro: "梅什金公爵从瑞士疗养归来，进入一个由金钱、欲望、羞耻与表演构成的社交世界。他并非简单的圣人：他的同情能够照见他人，也可能无法承担他人的自由。娜斯塔霞与罗戈任让“拯救”变成一场无法收束的悲剧。", structure: "结构观察：聚会、公开羞辱、突然闯入和癫痫发作不断打断稳定叙事。小说故意让人物在众目睽睽下暴露自己，使社交空间变成精神审判场。", debate: "值得争论：梅什金的同情究竟是一种爱，还是一种无法回应具体欲望的普遍怜悯？娜斯塔霞拒绝被拯救，是否也在捍卫最后的主体性？", focus: "阅读线索：梅什金的疾病／娜斯塔霞的自我惩罚／善与占有" },
  { title: "群魔", year: "1871—1872", question: "当观念把人变成工具，责任由谁承担？", intro: "一座外省城被秘密组织、流言与政治激情逐渐侵蚀。斯塔夫罗金的精神空洞、彼得·韦尔霍文斯基的操纵术和基里洛夫的极端自由观彼此牵引，使小说既像政治讽刺，也像一份关于观念附体的病例。", structure: "结构观察：前半部以流言和喜剧性误会积蓄压力，后半部迅速滑向纵火、谋杀与自毁。叙述者既在现场又并不全知，使政治真相始终被传闻污染。", debate: "值得争论：小说是在反对某一种政治思想，还是更广泛地追问任何抽象观念如何借助虚荣、怨恨和组织纪律占据个人？", focus: "阅读线索：涅恰耶夫案／秘密结社／信仰、虚无与暴力" },
  { title: "卡拉马佐夫兄弟", year: "1879—1880", question: "没有亲手犯罪的人，是否仍要承担共同责任？", intro: "父亲遇害使一个家庭内部的欲望、怨恨与信仰同时接受审判。德米特里的激情、伊万的理性反抗、阿辽沙的实践之爱与斯梅尔佳科夫的行动并置，使“谁是凶手”不断扩展为“我们如何共同造成了罪”。", structure: "结构观察：家庭编年、宗教辩论、侦查与法庭小说被并置。伊万的哲学反抗没有停留在论文中，而是经由斯梅尔佳科夫被迫面对思想的行动后果。", debate: "值得争论：小说是否真正回答了伊万关于无辜受难的质问？佐西马所说的“人人对人人负责”，是伦理出路，还是一种无法由制度执行的精神要求？", focus: "阅读线索：宗教大法官／伊万与魔鬼／佐西马长老／审判叙事" },
];

const chineseEditions = [
  { work: "罪与罚", image: "/covers/crime-yuelin.jpg", edition: "译文名著文库", translator: "岳麟 译", publisher: "上海译文出版社", year: "2006", isbn: "9787532740079", format: "平装 · 471页", source: "https://item.xhsd.com/items/1010000100658034" },
  { work: "罪与罚", image: "/covers/crime-zeng.jpg", edition: "世界文学名著名译典藏", translator: "曾思艺 译", publisher: "长江文艺出版社", year: "2018", isbn: "9787570203147", format: "精装 · 509页", source: "https://item.xhsd.com/items/110000100129289" },
  { work: "卡拉马佐夫兄弟", image: "/covers/karamazov-rong.jpg", edition: "译文名著精选（上下册）", translator: "荣如德 译", publisher: "上海译文出版社", year: "2011", isbn: "9787532753505", format: "平装 · 929页", source: "https://item.xhsd.com/items/110000103539503" },
  { work: "卡拉马佐夫兄弟", image: "/covers/karamazov-zang.jpg", edition: "《陀思妥耶夫斯基全集》收录本", translator: "臧仲伦 译", publisher: "河北教育出版社", year: "2010", isbn: "全集版本", format: "上下册 · 附题解、注释与年表", source: "https://sfl.pku.edu.cn/xyxw/51502.htm" },
];

const russianFirstEditions = [
  { work: "罪与罚", ru: "Преступление и наказание", image: "https://www.litfund.ru/media_cloud/images/lots/182/cache/182-015-5176-2-V9207914_s_200x200.jpg", year: "1867", status: "第一部单行本", imprint: "圣彼得堡 · 巴祖诺夫、普拉茨与魏登施特劳赫出版", note: "小说先于1866年在《俄国导报》连载；1867年以两卷本形式首次独立成书，并作文字修订。", source: "https://www.litfund.ru/auction/182/15/" },
  { work: "白痴", ru: "Идиот", image: "https://upload.wikimedia.org/wikipedia/commons/7/71/%D0%94%D0%BE%D1%81%D1%82%D0%BE%D0%B5%D0%B2%D1%81%D0%BA%D0%B8%D0%B9_%D0%A4%D1%91%D0%B4%D0%BE%D1%80._%D0%98%D0%B4%D0%B8%D0%BE%D1%82._%D0%A7%D0%B0%D1%81%D1%82%D0%B8_1_%D0%B8_2._%D0%A2%D0%B8%D1%82%D1%83%D0%BB%D1%8C%D0%BD%D1%8B%D0%B9_%D0%BB%D0%B8%D1%81%D1%82_%281874%29.jpg", year: "1874", status: "早期俄文单行本", imprint: "圣彼得堡 · 陀思妥耶夫斯基生前版本", note: "小说于1868—1869年在《俄国导报》首次连载。馆内展示1874年第一、二部的俄文题名页，并明确不将它误称为初刊。", source: "https://commons.wikimedia.org/wiki/File:%D0%94%D0%BE%D1%81%D1%82%D0%BE%D0%B5%D0%B2%D1%81%D0%BA%D0%B8%D0%B9_%D0%A4%D1%91%D0%B4%D0%BE%D1%80._%D0%98%D0%B4%D0%B8%D0%BE%D1%82._%D0%A7%D0%B0%D1%81%D1%82%D0%B8_1_%D0%B8_2._%D0%A2%D0%B8%D1%82%D1%83%D0%BB%D1%8C%D0%BD%D1%8B%D0%B9_%D0%BB%D0%B8%D1%81%D1%82_(1874).jpg" },
  { work: "群魔", ru: "Бѣсы", image: "https://upload.wikimedia.org/wikipedia/commons/d/d9/The_first_edition_of_Dostoevsky%27s_novel_Demons_Petersburg_1873.JPG", year: "1873", status: "第一部俄文单行本", imprint: "圣彼得堡 · K. 扎梅斯洛夫斯基印刷所", note: "作品于1871—1872年在《俄国导报》连载；1873年由陀思妥耶夫斯基夫妇自行经营出版，是重要的作者生前版本。", source: "https://commons.wikimedia.org/wiki/File:The_first_edition_of_Dostoevsky%27s_novel_Demons_Petersburg_1873.JPG" },
  { work: "卡拉马佐夫兄弟", ru: "Братья Карамазовы", image: "https://img01litfund.ru/images/lots/23/23-060-B73-57-C8121262.jpg", year: "1881", status: "第一部俄文单行本", imprint: "圣彼得堡 · 潘捷列耶夫兄弟印刷所", note: "连载完成于1880年；单行本于1880年末准备发行，题名页署1881年，是作家最后一部生前出版的书。", source: "https://www.litfund.ru/auction/23/60/" },
];

const timeline = [
  ["1821", "莫斯科", "11月11日（俄历10月30日）生于马林斯基济贫医院附属住宅；父亲米哈伊尔是院医。"],
  ["1837", "圣彼得堡", "母亲玛丽亚去世后，与兄长米哈伊尔赴圣彼得堡；次年进入军事工程学校。"],
  ["1844", "圣彼得堡", "辞去工程部门职务，开始职业写作；译介巴尔扎克《欧也妮·葛朗台》。"],
  ["1846", "圣彼得堡", "书信体小说《穷人》发表并引起别林斯基注意；同年《双重人格》问世。"],
  ["1849", "谢苗诺夫校场", "因参与彼得拉舍夫斯基小组被判死刑；12月22日在行刑前获改判苦役。"],
  ["1850—54", "鄂木斯克", "在西伯利亚要塞服四年苦役；经历后来进入《死屋手记》。"],
  ["1857", "库兹涅茨克", "与玛丽亚·伊萨耶娃结婚；1859年获准返回俄国欧洲部分。"],
  ["1864", "圣彼得堡", "《地下室手记》发表；同年第一任妻子与兄长米哈伊尔相继去世。"],
  ["1866", "圣彼得堡", "《罪与罚》连载；在期限压力下口述《赌徒》，结识速记员安娜·斯尼特金娜。"],
  ["1867—71", "欧洲", "与安娜结婚后旅居德累斯顿、日内瓦、佛罗伦萨等地；完成《白痴》并开始《群魔》。"],
  ["1876—77", "圣彼得堡", "独立编辑、撰写并出版《作家日记》，直接介入公共议题。"],
  ["1880—81", "莫斯科／彼得堡", "发表普希金纪念演说，完成《卡拉马佐夫兄弟》；1881年2月9日（俄历1月28日）去世。"],
];

const catalogue = [
  ["1846", "穷人", "Бедные люди", "长篇／书信体小说", "贫困、尊严与凝视"],
  ["1846", "双重人格", "Двойник", "中篇小说", "自我分裂与官僚城市"],
  ["1847", "女房东", "Хозяйка", "中篇小说", "迷恋、控制与幻觉"],
  ["1848", "白夜", "Белые ночи", "短篇小说", "孤独者的四夜爱情"],
  ["1849", "涅托奇卡·涅兹万诺娃", "Неточка Незванова", "未完成小说", "童年、艺术与创伤"],
  ["1859", "舅舅的梦", "Дядюшкин сон", "中篇小说", "外省社会讽刺"],
  ["1859", "斯捷潘奇科沃村及其居民", "Село Степанчиково", "长篇小说", "权力与道德表演"],
  ["1861—62", "死屋手记", "Записки из Мёртвого дома", "纪实性小说", "苦役、制度与人的尊严"],
  ["1861", "被侮辱与被损害的人", "Униженные и оскорблённые", "长篇小说", "牺牲、家庭与城市贫困"],
  ["1862", "一件不愉快的事", "Скверный анекдот", "短篇小说", "自由主义官僚的自我幻觉"],
  ["1864", "地下室手记", "Записки из подполья", "中篇小说", "理性主义、怨恨与自由意志"],
  ["1866", "罪与罚", "Преступление и наказание", "长篇小说", "罪责、贫困、爱与复活"],
  ["1866", "赌徒", "Игрок", "短篇长篇小说", "欲望、金钱与自我奴役"],
  ["1868—69", "白痴", "Идиот", "长篇小说", "绝对善在现代社会的命运"],
  ["1870", "永远的丈夫", "Вечный муж", "中篇小说", "嫉妒、羞辱与男性竞争"],
  ["1871—72", "群魔", "Бесы", "长篇小说", "虚无主义、政治暴力与责任"],
  ["1875", "少年", "Подросток", "长篇小说", "父子、资本与身份形成"],
  ["1876", "温顺的女性", "Кроткая", "短篇小说", "婚姻、权力与迟到的自省"],
  ["1877", "一个荒唐人的梦", "Сон смешного человека", "短篇小说", "自杀冲动、乌托邦与爱"],
  ["1879—80", "卡拉马佐夫兄弟", "Братья Карамазовы", "长篇小说", "弑父、信仰、怀疑与共同责任"],
  ["1873—81", "作家日记", "Дневник писателя", "期刊／政论／文学", "时事评论、小说与思想实验"],
];

const museums = [
  ["圣彼得堡", "文学纪念博物馆", "他在1846年短居、并于1878年至去世前居住的同一幢楼；复原最后一处寓所，设文学展与专题活动。", "https://www.md.spb.ru/", "https://www.md.spb.ru/uplds/33/33_IMG_20220819_171314.jpg"],
  ["莫斯科", "陀思妥耶夫斯基故居博物馆", "位于原马林斯基济贫医院北翼，保存作家童年空间；现属俄罗斯国家文学博物馆体系。", "https://goslitmuz.ru/museums/dom-muzey-f-m-dostoevskogo/", "https://cdn.culture.ru/images/aaa05efd-6d10-5c75-83c9-5c6b18a1b62f"],
  ["斯塔拉亚鲁萨", "陀思妥耶夫斯基故居", "作家一家自1870年代起的夏居与长期家庭住所；《群魔》《少年》《卡拉马佐夫兄弟》与此地关系密切。", "https://novgorodmuseum.ru/muzei/dom-muzej-f.m.-dostoevskogo", "https://fra1.digitaloceanspaces.com/blog.ruskontur/wp-content/uploads/2023/03/16234515/1599821006_5f5b54ce97946.jpg"],
  ["塞米伊（哈萨克斯坦）", "文学纪念博物馆", "作家结束鄂木斯克苦役后曾在塞米巴拉金斯克服役、生活；馆址与其当地居所相关。", "https://dostoevsky.kz/", "https://vestisemey.kz/wp-content/uploads/2021/08/xxl.jpg"],
];

const literaryPlaces = [
  { name: "圣彼得堡", position: [29, 27], years: "1837—1849 / 1859—1881", kind: "核心写作地", works: "《穷人》《双重人格》《地下室手记》《罪与罚》", note: "早期成名、流放后重返文坛与最后岁月都在这里。城市的街道、运河与出租屋也进入了小说。" },
  { name: "斯塔拉亚鲁萨", position: [42, 30], years: "1872—1880", kind: "晚年创作中心", works: "《卡拉马佐夫兄弟》", note: "一家人的长期居所；当地空间与人物经验进入小说中虚构的斯科托普里戈尼耶夫斯克。" },
  { name: "莫斯科", position: [54, 51], years: "1821—1837", kind: "生命起点", works: "童年阅读与家庭记忆", note: "出生与成长之地，不把它误标为成熟期主要写作地；童年医院住宅及周边贫困经验影响深远。" },
  { name: "鄂木斯克", position: [68, 63], years: "1850—1854", kind: "经验来源", works: "《死屋手记》", note: "四年苦役发生于此；这段经历日后被转化为作品，并非在狱中完成《死屋手记》。" },
  { name: "塞米伊", position: [85, 64], years: "1854—1859", kind: "西伯利亚写作地", works: "《舅舅的梦》《斯捷潘奇科沃村及其居民》", note: "当时称塞米巴拉金斯克。服役、婚姻与重新获准发表，构成他重返文学生活的阶段。" },
  { name: "德累斯顿", position: [16, 48], years: "1869—1871", kind: "欧洲写作地", works: "《群魔》（部分）", note: "第二次长期旅欧中的重要居住地；《群魔》的构思与部分写作在此推进。" },
  { name: "日内瓦—佛罗伦萨", position: [19, 77], years: "1867—1869", kind: "跨城写作路线", works: "《白痴》", note: "作品并非写于单一城市，而是在日内瓦、韦威、米兰、佛罗伦萨等地辗转完成。" },
];

type WallMessage = { id: number; content: string; createdAt: number };
type CuratorUpdate = { id: number; category: string; title: string; summary: string; eventDate: string; url: string };

export default function Home() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<WallMessage[]>([]);
  const [sent, setSent] = useState(false);
  const [loadingWall, setLoadingWall] = useState(true);
  const [curatorUpdates, setCuratorUpdates] = useState<CuratorUpdate[]>([]);

  useEffect(() => {
    fetch("/api/messages").then((response) => response.json()).then((data) => setMessages(data.messages ?? [])).finally(() => setLoadingWall(false));
    fetch("/api/updates").then((response) => response.json()).then((data) => setCuratorUpdates(data.updates ?? []));
  }, []);

  async function ask() {
    if (!question.trim()) return;
    const content = question.trim();
    const response = await fetch("/api/messages", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ content }) });
    if (!response.ok) return;
    const data = await response.json();
    setMessages((current) => [data.message, ...current]);
    setQuestion(""); setSent(true); setDialogOpen(false);
  }

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#top" aria-label="回到首页"><span>Д</span><div>陀思妥耶夫斯基<br/><small>文学纪念馆</small></div></a>
        <nav aria-label="主导航"><a href="#museum">电子博物馆</a><a href="#literary-map">文学地图</a><a href="#news">研究与活动</a><a href="#dialogue">读者书房</a></nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-visual"><img className="hero-image" src="/og.png" alt="陀思妥耶夫斯基文学纪念馆——人是一个奥秘" /><nav className="hero-directory" aria-label="纪念馆目录"><a href="#museum"><span>01</span><b>电子博物馆</b><small>生平与馆藏</small></a><a href="#works"><span>02</span><b>作品展厅</b><small>导读与中文版本</small></a><a href="#literary-map"><span>03</span><b>文学地图</b><small>创作与迁徙</small></a><a href="#news"><span>04</span><b>研究与活动</b><small>当代学术动态</small></a><a href="#dialogue"><span>05</span><b>读者书房</b><small>匿名来信墙</small></a></nav></div>
        <div className="hero-intro">
          <p><span>1821—1881 · ARCHIVE No. 11</span>穿过手稿、城市、审判与梦，重新阅读一个至今仍在追问我们的作家。</p>
          <div className="hero-actions"><a className="primary-btn" href="#museum">进入纪念馆 <b>→</b></a></div>
        </div>
      </section>

      <section className="museum section" id="museum">
        <div className="section-head"><div><p className="eyebrow">COLLECTION / 01</p><h2>电子博物馆</h2></div><p>一座没有闭馆时间的文学档案馆。<br/>从生命轨迹，到每一部作品的版本与回声。</p></div>
        <div className="museum-grid">
          <article className="feature-card"><span className="num">01</span><div><p className="tag">生平档案</p><h3>在四座城市之间，<br/>重走他的一生</h3><p>莫斯科、圣彼得堡、鄂木斯克、斯塔拉亚鲁萨——地图、书信与历史现场共同构成的时间长廊。</p><a href="#life">打开生平时间轴 →</a></div></article>
          <article><span className="num">02</span><p className="tag">作品总目录</p><h3>小说、札记与作家日记</h3><p>按年代、主题与体裁浏览全部创作，并比较初版、经典中译本与全球版本。</p><a href="#works">进入作品展厅 →</a></article>
          <article><span className="num">03</span><p className="tag">私人生活</p><h3>家庭、疾病、债务与爱情</h3><p>从安娜的速记本、兄长的通信，到轮盘赌桌旁的自白，理解作品之外的真实人生。</p><a href="#life">翻阅私人档案 →</a></article>
          <article><span className="num">04</span><p className="tag">现实博物馆</p><h3>寻找仍然存在的房间</h3><p>圣彼得堡故居、莫斯科故居、斯塔拉亚鲁萨与塞米伊文学纪念馆参观指南。</p><a href="#museums">查看全球馆藏 →</a></article>
        </div>
      </section>

      <section className="works section" id="works">
        <div className="section-head light"><div><p className="eyebrow">MASTERPIECES / 02</p><h2>作品展厅</h2></div><p>不是一张“必读清单”，而是进入不同精神困境的四扇门。</p></div>
        <div className="book-row">{works.map((w, i) => <article className="book-item" key={w.title}><div className={`book ${w.color}`}><span>{w.year}</span><b>{w.title}</b><small>{w.ru}</small><em>Ф. М. ДОСТОЕВСКИЙ</em></div><p>0{i+1} / {w.year}</p><h3>{w.title}</h3><small>{w.note}</small></article>)}</div>
        <div className="work-guides"><div className="archive-title"><p className="eyebrow">CURATOR'S READING NOTES</p><h3>四部代表作：详细导读</h3><p>从情节进入形式：关注小说如何安排声音、空间、思想与行动，而不只概括“讲了什么”。</p></div>{workGuides.map((guide, index) => <article key={guide.title}><b>0{index + 1}</b><div><span>{guide.year}</span><h3>{guide.title}</h3><h4>{guide.question}</h4><p>{guide.intro}</p><p className="analysis-note">{guide.structure}</p><p className="debate-note">{guide.debate}</p><small>{guide.focus}</small></div></article>)}</div>
        <div className="first-edition-archive"><div className="archive-title"><p className="eyebrow">RUSSIAN FIRST & LIFETIME EDITIONS</p><h3>俄文初版本与生前版本</h3><p>作品的“第一次出现”可能是期刊连载，也可能是随后出版的单行本。这里优先展示最早单行本；暂缺可靠初版书影时，以作家生前的重要版本代替并明确标注。</p></div><div className="first-edition-grid">{russianFirstEditions.map((edition) => <a href={edition.source} target="_blank" className="first-edition-card" key={edition.work}><div className="old-page"><img src={edition.image} alt={`${edition.work}俄文${edition.status}书影`}/><span>{edition.year}</span></div><div><p>{edition.status}</p><h3>{edition.work}</h3><h4>{edition.ru}</h4><b>{edition.imprint}</b><small>{edition.note}</small><em>查看原始馆藏／书目来源 ↗</em></div></a>)}</div><p className="cover-credit">历史书影用于版本研究；《群魔》《白痴》图像为公共领域扫描，《罪与罚》《卡拉马佐夫兄弟》书影链接至原藏品页面。</p></div>
        <div className="edition-archive"><div className="archive-title"><p className="eyebrow">CHINESE EDITIONS ARCHIVE</p><h3>中文版本展柜</h3><p>先以两部作品、四种版本建立样本；版本字段依据出版社、新华书店及高校书目核对。不同译本的语言节奏、注释体系与装帧均可能影响阅读。</p></div><div className="edition-grid">{chineseEditions.map((edition) => <a href={edition.source} target="_blank" className="edition-card" key={`${edition.work}-${edition.translator}`}><div className="cover-frame"><img src={edition.image} alt={`${edition.work}，${edition.translator}，${edition.publisher}中文版本封面`}/></div><div className="edition-info"><span>{edition.year} · CHINESE EDITION</span><h3>{edition.work}</h3><h4>{edition.edition}</h4><dl><div><dt>译者</dt><dd>{edition.translator}</dd></div><div><dt>出版</dt><dd>{edition.publisher}</dd></div><div><dt>ISBN</dt><dd>{edition.isbn}</dd></div><div><dt>形态</dt><dd>{edition.format}</dd></div></dl><b>查看书目来源 ↗</b></div></a>)}</div><p className="cover-credit">封面图仅用于版本识别与研究展示，版权归相应出版社及设计者所有；馆内不提供全文下载或购买服务。</p></div>
        <div className="catalogue">
          <div className="catalogue-title"><p className="eyebrow">CHRONOLOGICAL CATALOGUE</p><h3>主要文学作品编年</h3><p>年份以首次连载或出版为准；不同文献对体裁译名略有差异。</p></div>
          {catalogue.map(([year, title, ru, genre, theme]) => <article key={`${year}-${title}`}><b>{year}</b><div><h4>{title}</h4><small>{ru}</small></div><span>{genre}</span><p>{theme}</p></article>)}
        </div>
        <p className="catalogue-note">范围说明：此表收录主要小说、中短篇及《作家日记》，不把书信、草稿、合著小品和全部政论误计为“36部作品”。完整学术目录应参照俄文三十卷本全集及专业书目。</p>
      </section>

      <section className="life section" id="life">
        <div className="section-head"><div><p className="eyebrow">LIFE & PLACES / 03</p><h2>一生，五个节点</h2></div><p>他的小说不是传记，却处处留下命运的压痕。</p></div>
        <div className="timeline">{timeline.map(([year, place, event]) => <div className="time-row" key={year}><b>{year}</b><span>{place}</span><p>{event}</p><i>↗</i></div>)}</div>
        <section className="private-life"><p className="eyebrow">PRIVATE FILES</p><h3>私人生活：作品背后的四条线索</h3><div><article><b>家庭与手足</b><p>父亲米哈伊尔、母亲玛丽亚与兄长米哈伊尔构成他的早期精神世界。兄长既是亲人，也是共同办刊的伙伴；1864年的接连丧亲使他承担沉重债务。</p></article><article><b>两次婚姻</b><p>1857年与玛丽亚·伊萨耶娃结婚，关系长期受疾病与贫困困扰。1867年与安娜·斯尼特金娜结婚；安娜兼任速记员、出版经营者与档案守护者。</p></article><article><b>癫痫与写作</b><p>癫痫反复影响其生活，也进入梅什金公爵、斯梅尔佳科夫等人物塑造。将作品简单等同于病历并不可靠，但身体经验确实参与了小说形式。</p></article><article><b>赌博与债务</b><p>1860年代旅欧期间深陷轮盘赌与债务。《赌徒》并非纯粹自传，却直接吸收了赌桌经验；安娜后来帮助家庭重建财务与版权秩序。</p></article></div></section>
        <div className="real-museums" id="museums"><p className="eyebrow">MUSEUMS IN THE WORLD</p><h3>现实中的博物馆</h3><p className="museum-lead">从电子纪念馆继续走向真实房间。点击任一馆舍即可进入其官方网站，核对开放时间、展览与参观信息。</p><div>{museums.map(([city,name,note,url,image]) => <a href={url} target="_blank" key={city}><article><img src={image} alt={`${city}${name}建筑或入口`}/><div><span>{city}</span><h4>{name}</h4><p>{note}</p><b>访问官方网站 ↗</b></div></article></a>)}</div></div>
      </section>

      <section className="geo section" id="literary-map">
        <div className="section-head light"><div><p className="eyebrow">LITERARY ATLAS / 04</p><h2>文学地图</h2></div><p>一部作品常常不属于一座城市。<br/>沿着写作、流放与记忆的路线阅读。</p></div>
        <div className="map-layout">
          <div className="map-canvas" role="img" aria-label="十九世纪水彩版画风格的陀思妥耶夫斯基文学旅行地图，横跨欧洲、俄罗斯与西伯利亚">
            <img className="painted-map" src="/dostoevsky-literary-map.png" alt="" aria-hidden="true" />
            <div className="map-vignette" aria-hidden="true" />
            {literaryPlaces.map((place, index) => <div className="map-pin" style={{ left: `${place.position[0]}%`, top: `${place.position[1]}%` }} key={place.name}><i/><span>{String(index + 1).padStart(2, "0")}</span><b>{place.name}</b></div>)}
            <div className="map-key"><span><i className="solid"/>写作地</span><span><i/>生命／经验地点</span></div>
          </div>
          <div className="place-list">{literaryPlaces.map((place, index) => <article key={place.name}><b>{String(index + 1).padStart(2, "0")}</b><div><span>{place.kind} · {place.years}</span><h3>{place.name}</h3><h4>{place.works}</h4><p>{place.note}</p></div></article>)}</div>
        </div>
        <div className="map-editorial"><b>地图怎样阅读</b><p>“写作地”指有文献依据的创作阶段；“经验来源”指日后进入作品的生活现场；“跨城写作路线”提醒读者不要把一部作品强行归入单一地点。地图为关系示意，并非精确比例地图。</p><div><a href="https://exhibitions.lib.cam.ac.uk/crimeandpunishment/artifacts/14/" target="_blank">《罪与罚》的彼得堡地理 ↗</a><a href="https://eng.md.spb.ru/dostoevskij/drugie_muzei_pisatelya/staraya_russa/" target="_blank">斯塔拉亚鲁萨与创作 ↗</a><a href="https://novgorodmuseum.ru/muzei/muzej-romana-bratya-karamazovy" target="_blank">《卡拉马佐夫兄弟》博物馆 ↗</a></div></div>
      </section>

      <section className="news section" id="news">
        <div className="section-head"><div><p className="eyebrow">NOW / 04</p><h2>研究与活动</h2></div><p>追踪今日世界如何继续阅读他。<br/>核验更新于 2026.08.07</p></div>
        <div className="news-grid">
          <a href="https://www.md.spb.ru/" target="_blank"><article className="main-news"><p>征稿中 · 圣彼得堡</p><h3>第51届国际学术会议“陀思妥耶夫斯基与世界文化”</h3><div><b>9—11</b><span>NOV<br/>2026</span></div><small>圣彼得堡陀思妥耶夫斯基博物馆公告：申请截止至2026年9月1日。 ↗</small></article></a>
          <div className="news-list">
            <a href="https://dostoevsky.org/society/" target="_blank"><article><p>学会动态 · 2026</p><h3>第十九届国际研讨会已闭幕；下一届将于2029年在伊斯坦布尔举行</h3><small>国际陀思妥耶夫斯基学会同时发布《Dostoevsky Studies》新系列第28期。</small><b>查看学会动态 →</b></article></a>
            <a href="https://www.md.spb.ru/" target="_blank"><article><p>展览 · 2026.07—08</p><h3>“我愿把每一分钟变成一个世纪……”：《白痴》图像展</h3><small>圣彼得堡文学纪念博物馆展出谢尔盖·菲连科围绕《白痴》创作的版画。</small><b>查看博物馆公告 →</b></article></a>
          </div>
        </div>
        {curatorUpdates.length > 0 && <div className="curator-feed"><div><p className="eyebrow">FROM THE CURATOR</p><h3>馆长最新发布</h3></div><div>{curatorUpdates.map((item) => <a href={item.url} target="_blank" key={item.id}><span>{item.category} · {item.eventDate}</span><h4>{item.title}</h4><p>{item.summary}</p><b>查看来源 ↗</b></a>)}</div></div>}
        <div className="research-row"><a href="https://dostoevsky.org/society/news/" target="_blank"><b>2026.01</b><h4>《Dostoevsky Studies》新系列第28期</h4><p>国际陀思妥耶夫斯基学会年度期刊，收录论文、书评与学界消息。</p></a><a href="https://doi.org/10.1007/s11212-025-09754-6" target="_blank"><b>2025.10</b><h4>“Dostoevsky in the World Today”专题</h4><p>《Studies in East European Thought》专题重新讨论小说、新闻写作及当代接受。</p></a><a href="https://dostoevsky.org/society/news/" target="_blank"><b>2025</b><h4>三种新的研究方向</h4><p>物质世界与科学、数学思维、1881—1917年现代主义批评史成为新书焦点。</p></a></div>
      </section>

      <section className="dialogue study section" id="dialogue">
        <div className="study-heading"><div><p className="eyebrow">THE STUDY / 05</p><h2>陀思妥耶夫斯基的书房</h2></div><div><p>把未能说出口的问题留在这里。每封信匿名公开，成为读者之间跨越时间的通信。</p><button className="primary-btn pale" onClick={() => setDialogOpen(true)}>写一封匿名来信 <b>→</b></button></div></div>
        <blockquote>“最重要的是，要爱生命，甚于爱生命的意义。”</blockquote>
        <div className="letter-wall"><div className="wall-meta"><span>读者留言墙</span><small>{loadingWall ? "正在打开信箱…" : `已收录 ${messages.length} 封来信`}</small></div><div className="wall-grid">{messages.length ? messages.map((message, index) => <article className={`wall-letter tilt-${index % 3}`} key={message.id}><span>来信 № {String(message.id).padStart(4, "0")}</span><p>{message.content}</p><small>{new Date(message.createdAt).toLocaleDateString("zh-CN")} · 匿名读者</small></article>) : !loadingWall && <p className="empty-wall">书房还很安静。写下第一封信吧。</p>}</div></div>
      </section>

      <section className="sources section"><p className="eyebrow">EDITORIAL NOTE / SOURCES</p><h2>资料依据与编辑原则</h2><p>生平日期同时注意俄历与公历差异；作品年份以首次连载或出版为主；人物经历与小说主题分开陈述。当前主要依据圣彼得堡文学纪念博物馆、俄罗斯各地官方博物馆、国际陀思妥耶夫斯基学会及其期刊资料。中文书名采用通行译名，存在异译时保留俄文题名供核对。</p><div><a href="https://www.md.spb.ru/" target="_blank">圣彼得堡文学纪念博物馆 ↗</a><a href="https://dostoevsky.org/society/" target="_blank">国际陀思妥耶夫斯基学会 ↗</a><a href="https://dostoevsky-studies.dlls.univr.it/" target="_blank">Dostoevsky Studies ↗</a><a href="https://novgorodmuseum.ru/muzei/dom-muzej-f.m.-dostoevskogo" target="_blank">诺夫哥罗德博物馆保护区 ↗</a></div><small>最后核验：2026年8月7日 · 本站为非官方文化项目；欢迎读者提交勘误。</small></section>
      <footer><div className="brand inverse"><span>Д</span><div>陀思妥耶夫斯基<br/><small>文学纪念馆</small></div></div><p>一项面向中文读者的开放文学计划<br/>史实、解读与文学模拟分层呈现</p><p>© 2026 · 非官方文化项目</p></footer>

      {dialogOpen && <div className="modal" role="dialog" aria-modal="true" aria-label="写一封匿名来信"><div className="modal-card letter-form"><button className="close" onClick={() => setDialogOpen(false)} aria-label="关闭">×</button><p className="eyebrow">THE READER'S LETTER</p><h2>留一封信在书房</h2><p className="modal-intro">无需署名，也没有字数限制。来信寄出后会公开出现在读者留言墙，请不要填写电话、地址或其他私人信息。</p><textarea value={question} onChange={(e) => setQuestion(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) ask(); }} placeholder="写下你想对他、对书中人物，或对其他读者说的话……"/><div className="send-row"><small>{sent ? "上一封来信已收录" : "⌘/Ctrl + Enter 寄出"}</small><button className="primary-btn" onClick={ask}>匿名寄出 →</button></div></div></div>}
    </main>
  );
}
