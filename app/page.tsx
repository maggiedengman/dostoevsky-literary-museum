"use client";

import { useState } from "react";

const works = [
  { year: "1866", title: "罪与罚", ru: "ПРЕСТУПЛЕНИЕ И НАКАЗАНИЕ", note: "一场关于罪、自由与救赎的城市梦魇", color: "rust" },
  { year: "1868", title: "白痴", ru: "ИДИОТ", note: "当一个绝对善良的人走入现代社会", color: "cream" },
  { year: "1872", title: "群魔", ru: "БЕСЫ", note: "观念如何占据人，并最终吞噬人", color: "black" },
  { year: "1880", title: "卡拉马佐夫兄弟", ru: "БРАТЬЯ КАРАМАЗОВЫ", note: "父与子、怀疑与信仰的终极审判", color: "blue" },
];

const timeline = [
  ["1821", "莫斯科", "出生于马林斯基贫民医院医生家庭"],
  ["1849", "圣彼得堡", "彼得拉舍夫斯基小组案；刑场上的最后一分钟获赦"],
  ["1850—54", "鄂木斯克", "在西伯利亚服苦役，世界观由此转折"],
  ["1867", "日内瓦", "与安娜·斯尼特金娜出走欧洲，写作《白痴》"],
  ["1881", "圣彼得堡", "逝世；数万人参加送葬"],
];

const replies: Record<string, string> = {
  自由: "自由并非随心所欲。一个人若没有可以为之负责的对象，自由很快便会变成另一座牢狱。你真正害怕的，也许不是选择错误，而是必须承认：选择属于你。",
  苦难: "我从未把苦难当作值得追逐的美德。它只是将人剥到最后，让他看见自己仍愿意相信什么。请不要崇拜伤口；要问伤口之后，你是否仍能爱人。",
  信仰: "信仰并不总是答案，更常是与怀疑共同生活的勇气。伊万的问题不会消失，阿辽沙的拥抱也不能证明什么——但人仍须在两者之间行动。",
};

export default function Home() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [sent, setSent] = useState(false);

  async function ask() {
    if (!question.trim()) return;
    const key = Object.keys(replies).find((k) => question.includes(k));
    setAnswer(key ? replies[key] : "请允许我不急于回答。把你的问题再读一遍：其中是否藏着一个你已经知道、却不愿承认的答案？人的秘密并不在活着，而在为何而活。");
    setSent(true);
    try { await fetch("/api/messages", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ content: question }) }); } catch {}
  }

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#top" aria-label="回到首页"><span>Д</span><div>陀思妥耶夫斯基<br/><small>数字文学博物馆</small></div></a>
        <nav aria-label="主导航"><a href="#museum">电子博物馆</a><a href="#news">研究与活动</a><a href="#dialogue">读者对话</a></nav>
        <button className="outline-btn" onClick={() => setDialogOpen(true)}>开始对话 ↗</button>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">1821—1881 · ARCHIVE No. 11</p>
          <h1>人是一个<br/>奥秘。</h1>
          <p className="lead">走进陀思妥耶夫斯基的精神世界：穿过手稿、城市、审判与梦，重新阅读一个至今仍在追问我们的作家。</p>
          <div className="hero-actions"><a className="primary-btn" href="#museum">进入电子博物馆 <b>→</b></a><button className="text-btn" onClick={() => setDialogOpen(true)}>向他提出一个问题</button></div>
        </div>
        <div className="portrait" role="img" aria-label="陀思妥耶夫斯基抽象档案肖像">
          <div className="year y1">18</div><div className="year y2">81</div>
          <div className="face"><i className="hair"/><i className="brow left"/><i className="brow right"/><i className="nose"/><i className="beard"/><i className="coat"/></div>
          <p>ФЁДОР<br/>МИХАЙЛОВИЧ<br/>ДОСТОЕВСКИЙ</p>
          <small>馆藏肖像 · 几何重构</small>
        </div>
        <div className="scroll-mark">向下探索 <span>↓</span></div>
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
        <a className="all-link" href="#">浏览全部 36 部作品与版本 <span>→</span></a>
      </section>

      <section className="life section" id="life">
        <div className="section-head"><div><p className="eyebrow">LIFE & PLACES / 03</p><h2>一生，五个节点</h2></div><p>他的小说不是传记，却处处留下命运的压痕。</p></div>
        <div className="timeline">{timeline.map(([year, place, event]) => <div className="time-row" key={year}><b>{year}</b><span>{place}</span><p>{event}</p><i>↗</i></div>)}</div>
        <div className="museum-strip" id="museums"><p>现实中的博物馆</p><div><span>圣彼得堡文学纪念博物馆</span><span>莫斯科陀思妥耶夫斯基故居</span><span>斯塔拉亚鲁萨故居</span><span>塞米伊文学纪念馆</span></div></div>
      </section>

      <section className="news section" id="news">
        <div className="section-head"><div><p className="eyebrow">NOW / 04</p><h2>研究与活动</h2></div><p>追踪今日世界如何继续阅读他。<br/>资料更新于 2026.08</p></div>
        <div className="news-grid">
          <a href="https://dostoevsky.org/society/symposia/symposium-updates/" target="_blank"><article className="main-news"><p>国际会议 · 布宜诺斯艾利斯</p><h3>文本、传统、翻译：第十九届国际陀思妥耶夫斯基研讨会</h3><div><b>15—19</b><span>JUN<br/>2026</span></div><small>四种官方语言，围绕“俄罗斯—欧洲”与文本传统展开全球对话。 ↗</small></article></a>
          <div className="news-list">
            <a href="https://doi.org/10.1007/s11212-025-09754-6" target="_blank"><article><p>最新研究 · 2025.10</p><h3>《今日世界中的陀思妥耶夫斯基》专题刊</h3><small>16 篇论文重新审视作家、小说与政治阐释之间的关系。</small><b>阅读摘要 →</b></article></a>
            <a href="https://md.spb.ru/kalendar_sobytij/" target="_blank"><article><p>博物馆日历 · 圣彼得堡</p><h3>文学纪念博物馆 2026 夏季活动</h3><small>展览、讲座与城市文学漫游持续更新。</small><b>查看日历 →</b></article></a>
          </div>
        </div>
      </section>

      <section className="dialogue section" id="dialogue">
        <p className="eyebrow">THE CONVERSATION / 05</p><blockquote>“最重要的是，要爱生命，<br/>甚于爱生命的意义。”</blockquote>
        <p>选择一个困扰你的问题。系统将依据他的小说、书信与《作家日记》，生成一封带有出处提示的思想回信；你的提问也可匿名留在读者墙。</p>
        <div className="prompt-chips"><button onClick={() => {setQuestion("自由是否必然意味着孤独？");setDialogOpen(true)}}>关于自由</button><button onClick={() => {setQuestion("苦难真的能使人变得高贵吗？");setDialogOpen(true)}}>关于苦难</button><button onClick={() => {setQuestion("在怀疑中，信仰还可能吗？");setDialogOpen(true)}}>关于信仰</button></div>
        <button className="primary-btn pale" onClick={() => setDialogOpen(true)}>开始与陀思妥耶夫斯基对话 <b>→</b></button>
      </section>

      <footer><div className="brand inverse"><span>Д</span><div>陀思妥耶夫斯基<br/><small>数字文学博物馆</small></div></div><p>一项面向中文读者的开放文学计划<br/>内容将持续校订与扩充</p><p>© 2026 · 非官方文化项目</p></footer>

      {dialogOpen && <div className="modal" role="dialog" aria-modal="true" aria-label="与陀思妥耶夫斯基对话"><div className="modal-card"><button className="close" onClick={() => setDialogOpen(false)} aria-label="关闭">×</button><p className="eyebrow">PRIVATE CORRESPONDENCE</p><h2>写给费奥多尔的一封信</h2><p className="modal-intro">这不是历史人物的真实回答，而是一场基于其作品思想的文学实验。</p>{answer && <div className="answer"><span>回信 · № 001</span><p>{answer}</p><small>思想线索：《卡拉马佐夫兄弟》《地下室手记》《作家日记》</small></div>}<textarea value={question} onChange={(e) => {setQuestion(e.target.value);setAnswer("")}} placeholder="此刻，你最想问他什么？" maxLength={300}/><div className="send-row"><small>{question.length} / 300 · {sent ? "已匿名存入读者来信" : "可匿名留言"}</small><button className="primary-btn" onClick={ask}>寄出这封信 →</button></div></div></div>}
    </main>
  );
}
