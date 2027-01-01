import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: `网盘资源搜索指南：关键词技巧与安全检查 - ${process.env.SITE_NAME}`,
  description:
    "从核心名称开始逐步增减关键词，比较标题、分类、更新时间和网盘来源，并在打开第三方链接前核对域名与文件安全。",
};

const steps = [
  {
    no: "01",
    title: "先输入核心名称",
    text: "优先搜索作品名、课程名、软件名或资料主题，先不要加入「网盘」「下载」「资源」等泛化词。",
    noteLabel: "示例",
    note: "流浪地球，而不是 流浪地球网盘资源免费下载",
  },
  {
    no: "02",
    title: "再加入一个限定词",
    text: "结果过多时加入年份、季数、文件类型、语言或版本；每次只增加一个条件，方便判断哪个词造成了结果变化。",
    noteLabel: "示例",
    note: "流浪地球 2023、Python 教程 PDF、纪录片 4K",
  },
  {
    no: "03",
    title: "没有结果就逐步放宽",
    text: "删除画质、格式、作者等次要条件，尝试常见简称、原名或同义词，并检查是否存在错别字。",
    noteLabel: "示例",
    note: "把「第二季全集 1080P」缩短为「第二季」",
  },
  {
    no: "04",
    title: "打开前核对详情",
    text: "比较标题、分类、描述、更新时间和网盘来源。相似标题不一定是同一内容，更新时间也不代表链接永久有效。",
    noteLabel: "提示",
    note: "优先核对内容信息，而不是只看标题中的「高清」「全集」等词",
  },
];

const combos = [
  {
    label: "影视",
    text: "作品名 + 年份、季数、语言或画质",
    code: "沙丘 2024 · 某剧 第二季",
  },
  {
    label: "学习资料",
    text: "主题 + 文件类型或阶段",
    code: "线性代数 PDF · 英语听力 初级",
  },
  {
    label: "软件与素材",
    text: "名称 + 系统、版本或格式",
    code: "Blender 教程 · 图标 SVG",
  },
];

const checks = [
  "确认浏览器地址栏中的域名属于预期的网盘或服务。",
  "不要在跳转页输入与网盘访问无关的账号、支付或身份信息。",
  "下载后先检查文件类型，不运行来源不明的可执行文件或脚本。",
  "确认内容来源、授权和使用方式符合适用法律及平台规则。",
];

const toc = [
  { no: "01", label: "四步搜索法", href: "#steps" },
  { no: "02", label: "实用关键词组合", href: "#combos" },
  { no: "03", label: "如何判断结果", href: "#judge" },
  { no: "04", label: "安全检查", href: "#safety" },
  { no: "05", label: "没有结果怎么办", href: "#fallback" },
];

export default function GuidePage() {
  return (
    <div className="px-wrap px-subpage">
      <div className="px-page-head">
        <h1 className="px-page-title">
          网盘资源搜索：<em>关键词技巧与安全检查</em>
        </h1>
        <span className="px-page-meta">最后更新：2026 年 7 月 14 日</span>
      </div>

      <p className="px-guide-lead">
        准确搜索的关键不是一次输入很多词，而是从核心名称开始，逐步增加或删除限定条件，并在访问第三方链接前核对页面信息。
      </p>

      <nav className="px-guide-toc" aria-label="本页目录">
        <span>本页目录</span>
        {toc.map((item) => (
          <a key={item.href} href={item.href}>
            {item.no} {item.label}
          </a>
        ))}
      </nav>

      <section className="px-section" id="steps" aria-labelledby="stepsTitle">
        <div className="px-sec-head">
          <span className="px-sec-no">01</span>
          <h2 id="stepsTitle">四步搜索法</h2>
          <p className="px-sec-desc">
            每次只改一个条件，才知道是哪一个词起了作用
          </p>
        </div>
        <ol className="px-steps">
          {steps.map((step) => (
            <li key={step.no} className="px-step">
              <span className="px-step-no">{step.no}</span>
              <div className="px-step-body">
                <h3>{step.title}</h3>
                <p>{step.text}</p>
                <p className="px-step-eg">
                  <b>{step.noteLabel}</b>
                  {step.note}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="px-section" id="combos" aria-labelledby="combosTitle">
        <div className="px-sec-head">
          <span className="px-sec-no">02</span>
          <h2 id="combosTitle">实用关键词组合</h2>
        </div>
        <div className="px-guide-rows">
          {combos.map((item) => (
            <div key={item.label} className="px-guide-row">
              <b>{item.label}</b>
              <span>{item.text}</span>
              <code>{item.code}</code>
            </div>
          ))}
        </div>
      </section>

      <section className="px-section" id="judge" aria-labelledby="judgeTitle">
        <div className="px-sec-head">
          <span className="px-sec-no">03</span>
          <h2 id="judgeTitle">如何判断结果是否值得打开</h2>
        </div>
        <div className="px-guide-text">
          <p>
            先比较标题是否完整、分类是否合理、描述是否与目标一致，再查看更新时间和网盘类型。标题中的「最新」「高清」「全集」属于分享信息的一部分，不应单独作为真实性判断依据。
          </p>
          <p>第三方链接可能要求登录对应网盘，也可能已经失效。</p>
        </div>
      </section>

      <section className="px-section" id="safety" aria-labelledby="safetyTitle">
        <div className="px-sec-head">
          <span className="px-sec-no">04</span>
          <h2 id="safetyTitle">访问第三方链接前的安全检查</h2>
        </div>
        <ol className="px-guide-checks">
          {checks.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
        <p className="px-guide-note">
          本站只索引第三方网盘的公开分享信息，不存储、上传或分发任何文件；请在访问前核对来源、更新时间与链接域名。
        </p>
      </section>

      <section
        className="px-section"
        id="fallback"
        aria-labelledby="fallbackTitle"
      >
        <div className="px-sec-head">
          <span className="px-sec-no">05</span>
          <h2 id="fallbackTitle">没有结果或链接失效怎么办</h2>
        </div>
        <div className="px-guide-text">
          <p>
            先删除画质、格式等限定词，再尝试简称、原名或同义词；也可以回到分类列表查找相近条目。若详情页信息有误或链接失效，请在反馈中附上具体页面地址，便于定位处理。
          </p>
        </div>
        <div className="px-guide-actions">
          <Link href="/resource">去资源列表看看 →</Link>
          <Link href="/contact">反馈失效内容 →</Link>
        </div>
      </section>
    </div>
  );
}
