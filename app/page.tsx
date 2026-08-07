"use client";

import { useState } from "react";

const works = [
  { year: "1866", title: "罪与罚", ru: "ПРЕСТУПЛЕНИЕ И НАКАЗАНИЕ", note: "一场关于罪、自由与救赎的城市梦魇", color: "rust" },
  { year: "1868", title: "白痴", ru: "ИДИОТ", note: "当一个绝对善良的人走入现代社会", color: "cream" },
  { year: "1872", title: "群魔", ru: "БЕСЫ", note: "观念如何占据人，并最终吞噬人", color: "black" },
  { year: "1880", title: "卡拉马佐夫兄弟", ru: "БРАТЬЯ КАРАМАЗОВЫ", note: "父与子、怀疑与信仰的终极审判", color: "blue" },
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
  ["圣彼得堡", "文学纪念博物馆", "他在1846年短居、并于1878年至去世前居住的同一幢楼；复原最后一处寓所，设文学展与专题活动。", "https://www.md.spb.ru/"],
  ["莫斯科", "陀思妥耶夫斯基故居博物馆", "位于原马林斯基济贫医院北翼，保存作家童年空间；现属俄罗斯国家文学博物馆体系。", "https://goslitmuz.ru/museums/dom-muzey-f-m-dostoevskogo/"],
  ["斯塔拉亚鲁萨", "陀思妥耶夫斯基故居", "作家一家自1870年代起的夏居与长期家庭住所；《群魔》《少年》《卡拉马佐夫兄弟》与此地关系密切。", "https://novgorodmuseum.ru/muzei/dom-muzej-f.m.-dostoevskogo"],
  ["塞米伊（哈萨克斯坦）", "文学纪念博物馆", "作家结束鄂木斯克苦役后曾在塞米巴拉金斯克服役、生活；馆址与其当地居所相关。", "https://dostoevsky.kz/"],
];

type Letter = { role: "reader" | "dostoevsky"; text: string; sources?: string };

const themes = [
  { words: ["自由", "选择", "决定", "束缚"], source: "《地下室手记》；《卡拉马佐夫兄弟》", passages: ["您说的是自由。可是请先别急着把它当作一扇敞开的门：人常常宁愿毁掉自己的幸福，也要证明自己不是琴键。问题不在于您能不能选择，而在于选择以后，您是否肯承认责任也是自己的。", "自由若只意味着摆脱一切，它很快会变成空房间。您真正想摆脱的是他人的命令，还是自己良心的声音？这两者看似相同，实际上相隔得比西伯利亚还远。"] },
  { words: ["痛苦", "苦难", "伤害", "痛", "病"], source: "《死屋手记》；《卡拉马佐夫兄弟》", passages: ["不要把苦难写成一张高贵的证书。苦难本身既不善良，也不聪明；它有时使人清醒，有时只使人残酷。真正的问题是：受伤以后，您是否还肯把另一个人当作人？", "我在苦役犯中见过残暴，也见过一种在最污秽处仍不肯熄灭的尊严。因此我不能赞美您的伤口。我只问：它正把您带向爱，还是带向报复？"] },
  { words: ["信仰", "上帝", "神", "怀疑", "宗教"], source: "《卡拉马佐夫兄弟》；《作家日记》", passages: ["您以为怀疑是信仰的反面吗？不，它常常住在信仰最里面的房间。伊万的控诉不能被一句虔诚的话取消；阿辽沙也不是用证明回答他，而是用承担。您愿意承担哪一个具体的人？", "我不会用世界和谐来解释一个孩子的眼泪。若信仰只在一切都能解释时才成立，那不过是算术。可您也要小心：拒绝答案，是否已经悄悄变成拒绝去爱？"] },
  { words: ["爱", "爱情", "婚姻", "喜欢", "失恋"], source: "《白痴》；书信（致安娜·格里戈里耶芙娜）", passages: ["爱情最容易说成牺牲，最难做到的却是看见眼前这个真实的人，而不是看见自己制造的圣像。您爱的是他，还是自己因爱而显得崇高的样子？请原谅我这样不客气。", "美并不自动拯救世界；美也会令人占有、嫉妒、发狂。若您真爱一个人，就不要只问他能给您什么，也要问：您是否允许他不符合您的小说？"] },
  { words: ["孤独", "寂寞", "朋友", "没人", "理解"], source: "《白夜》；《地下室手记》", passages: ["孤独的人常在心里排演一场盛大的相遇，等真人走近时，却又因他不合剧本而后退。您等待的是一个人，还是一个完美的理解者？后者恐怕世上没有。", "地下室最可怕之处，不是没有门，而是人渐渐爱上那扇锁。您说没有人理解您；那么今天，您是否愿意先冒一点被误解的危险，向一个具体的人说一句不漂亮的真话？"] },
  { words: ["罪", "后悔", "内疚", "原谅", "错"], source: "《罪与罚》；《卡拉马佐夫兄弟》", passages: ["认罪不是把自己宣布成坏人，然后在绝望中获得一种奇怪的骄傲。真正的悔罪要回到被您伤害的人那里，并接受不能立刻被宽恕的可能。您准备补偿什么？", "良心的疼痛证明您还没有把自己变成石头，但疼痛本身并不能偿还什么。拉斯柯尔尼科夫首先要放下的，正是自己凌驾于众人之上的那套理论。您的理论又是什么？"] },
  { words: ["死亡", "死", "自杀", "活着", "生命"], source: "《白痴》；《一个荒唐人的梦》", passages: ["在刑场上，我曾以为只剩五分钟。那时一束照在穹顶上的光也显得无限。可人得救并不是因为一句漂亮的话——请先把今天缩小到下一小时，去找一个可以陪伴您的人，不要独自承担。", "人有时不是厌恶生命，而是无法再忍受眼前这种生活。两者并不相同。请不要在最黑暗的一刻替全部未来作判决；现在就把您的处境告诉一个可信任的人。"] },
  { words: ["钱", "贫穷", "工作", "债务", "成功"], source: "《穷人》；《赌徒》；《少年》", passages: ["贫穷不仅夺走面包，还逼人不断解释自己的尊严；这一点我知道。但金钱也会化成一种观念，使人相信只要赢一次就能重新成为人。您追求的是生活所需，还是一次对世界的报复？", "赌桌最迷人的并不是钱，而是那一秒钟里命运仿佛听命于我。可命运不听命，债务却会留下。请把宏大的翻身先放在一边：眼下最小、最诚实的一步是什么？"] },
];

function composeReply(input: string, turn: number) {
  const normalized = input.trim();
  const theme = themes.find((item) => item.words.some((word) => normalized.includes(word)));
  const hash = [...normalized].reduce((sum, char) => sum + char.charCodeAt(0), turn * 17);
  if (theme) return { text: theme.passages[hash % theme.passages.length], sources: theme.source };
  const openers = ["我反复读了您的这句话。", "您把问题说得很平静，可平静下面似乎另有一层声音。", "请原谅，我不愿立刻给您一个安慰人的答案。", "您的问题看似在询问世界，其实也在审问自己。"];
  const mirrors = ["一个人最擅长的，往往是把自己的欲望说成不得已。您在这件事里真正想要什么？", "假如没有任何人看见、称赞或责备您，您仍会作出同样的选择吗？", "您害怕的是事情本身，还是害怕承认自己也参与造成了它？", "不要急着寻找宏大的意义。先告诉我：这件事伤害了哪个具体的人，又需要您承担什么？"];
  const endings = ["请从这里回答我，我们再谈下去。", "我宁愿听见一件不体面的真事，也不愿听见十句正确的格言。", "别给我结论，给我一个您今天就能做的行动。", "也许答案不高尚，但诚实总比高尚的谎言更接近救赎。"];
  return { text: `${openers[hash % openers.length]}${mirrors[(hash + turn) % mirrors.length]}${endings[(hash + normalized.length) % endings.length]}`, sources: "思想线索：《作家日记》《地下室手记》及书信中的论辩方式" };
}

export default function Home() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [letters, setLetters] = useState<Letter[]>([]);
  const [sent, setSent] = useState(false);

  async function ask() {
    if (!question.trim()) return;
    const readerText = question.trim();
    const reply = composeReply(readerText, letters.length);
    setLetters((current) => [...current, { role: "reader", text: readerText }, { role: "dostoevsky", ...reply }]);
    setQuestion("");
    setSent(true);
    try { await fetch("/api/messages", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ content: question }) }); } catch {}
  }

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#top" aria-label="回到首页"><span>Д</span><div>陀思妥耶夫斯基<br/><small>文学纪念馆</small></div></a>
        <nav aria-label="主导航"><a href="#museum">电子博物馆</a><a href="#news">研究与活动</a><a href="#dialogue">读者对话</a></nav>
        <button className="outline-btn" onClick={() => setDialogOpen(true)}>开始对话 ↗</button>
      </header>

      <section className="hero" id="top">
        <img className="hero-image" src="/og.png" alt="陀思妥耶夫斯基文学纪念馆——人是一个奥秘" />
        <div className="hero-intro">
          <p><span>1821—1881 · ARCHIVE No. 11</span>穿过手稿、城市、审判与梦，重新阅读一个至今仍在追问我们的作家。</p>
          <div className="hero-actions"><a className="primary-btn" href="#museum">进入电子博物馆 <b>→</b></a><button className="text-btn" onClick={() => setDialogOpen(true)}>向他提出一个问题</button></div>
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
        <div className="real-museums" id="museums"><p className="eyebrow">MUSEUMS IN THE WORLD</p><h3>现实中的博物馆</h3><div>{museums.map(([city,name,note,url]) => <a href={url} target="_blank" key={city}><article><span>{city}</span><h4>{name}</h4><p>{note}</p><b>访问官方网站 ↗</b></article></a>)}</div></div>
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
        <div className="research-row"><a href="https://dostoevsky.org/society/news/" target="_blank"><b>2026.01</b><h4>《Dostoevsky Studies》新系列第28期</h4><p>国际陀思妥耶夫斯基学会年度期刊，收录论文、书评与学界消息。</p></a><a href="https://doi.org/10.1007/s11212-025-09754-6" target="_blank"><b>2025.10</b><h4>“Dostoevsky in the World Today”专题</h4><p>《Studies in East European Thought》专题重新讨论小说、新闻写作及当代接受。</p></a><a href="https://dostoevsky.org/society/news/" target="_blank"><b>2025</b><h4>三种新的研究方向</h4><p>物质世界与科学、数学思维、1881—1917年现代主义批评史成为新书焦点。</p></a></div>
      </section>

      <section className="dialogue section" id="dialogue">
        <p className="eyebrow">THE CONVERSATION / 05</p><blockquote>“最重要的是，要爱生命，<br/>甚于爱生命的意义。”</blockquote>
        <p>选择一个困扰你的问题。这里的回信是编辑性文学模拟，不是作家原话，也不代表学术结论；页面会提示相关作品线索。你的提问可匿名留在读者来信库。</p>
        <div className="prompt-chips"><button onClick={() => {setQuestion("自由是否必然意味着孤独？");setDialogOpen(true)}}>关于自由</button><button onClick={() => {setQuestion("苦难真的能使人变得高贵吗？");setDialogOpen(true)}}>关于苦难</button><button onClick={() => {setQuestion("在怀疑中，信仰还可能吗？");setDialogOpen(true)}}>关于信仰</button></div>
        <button className="primary-btn pale" onClick={() => setDialogOpen(true)}>开始与陀思妥耶夫斯基对话 <b>→</b></button>
      </section>

      <section className="sources section"><p className="eyebrow">EDITORIAL NOTE / SOURCES</p><h2>资料依据与编辑原则</h2><p>生平日期同时注意俄历与公历差异；作品年份以首次连载或出版为主；人物经历与小说主题分开陈述。当前主要依据圣彼得堡文学纪念博物馆、俄罗斯各地官方博物馆、国际陀思妥耶夫斯基学会及其期刊资料。中文书名采用通行译名，存在异译时保留俄文题名供核对。</p><div><a href="https://www.md.spb.ru/" target="_blank">圣彼得堡文学纪念博物馆 ↗</a><a href="https://dostoevsky.org/society/" target="_blank">国际陀思妥耶夫斯基学会 ↗</a><a href="https://dostoevsky-studies.dlls.univr.it/" target="_blank">Dostoevsky Studies ↗</a><a href="https://novgorodmuseum.ru/muzei/dom-muzej-f.m.-dostoevskogo" target="_blank">诺夫哥罗德博物馆保护区 ↗</a></div><small>最后核验：2026年8月7日 · 本站为非官方文化项目；欢迎读者提交勘误。</small></section>
      <footer><div className="brand inverse"><span>Д</span><div>陀思妥耶夫斯基<br/><small>文学纪念馆</small></div></div><p>一项面向中文读者的开放文学计划<br/>史实、解读与文学模拟分层呈现</p><p>© 2026 · 非官方文化项目</p></footer>

      {dialogOpen && <div className="modal" role="dialog" aria-modal="true" aria-label="与陀思妥耶夫斯基对话"><div className="modal-card"><button className="close" onClick={() => setDialogOpen(false)} aria-label="关闭">×</button><p className="eyebrow">PRIVATE CORRESPONDENCE</p><h2>费奥多尔的书房</h2><p className="modal-intro">多轮文学模拟 · 回应会随问题与上下文变化 · 生成文字不是作家原话，真实引文才使用引号。</p>{letters.length > 0 && <div className="correspondence">{letters.map((letter, index) => letter.role === "reader" ? <div className="reader-letter" key={index}><span>读者来信 · № {String(Math.floor(index / 2) + 1).padStart(3, "0")}</span><p>{letter.text}</p></div> : <div className="answer" key={index}><span>费奥多尔的回信 · 文学模拟</span><p>{letter.text}</p><small>{letter.sources}</small></div>)}</div>}<textarea value={question} onChange={(e) => setQuestion(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) ask(); }} placeholder={letters.length ? "继续回答他，或提出新的问题……" : "此刻，你最想问他什么？"} maxLength={300}/><div className="send-row"><small>{question.length} / 300 · {sent ? "来信已匿名留存" : "⌘/Ctrl + Enter 寄出"}</small><button className="primary-btn" onClick={ask}>寄出并等待回信 →</button></div></div></div>}
    </main>
  );
}
