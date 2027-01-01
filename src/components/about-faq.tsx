import { ChevronDown, Clock, Globe, ShieldCheck } from "lucide-react";

const principles = [
  {
    no: "A / 只做索引",
    title: "只做索引",
    icon: ShieldCheck,
    text: "本站只索引第三方网盘的公开分享信息，不存储、不上传、不分发任何文件。",
  },
  {
    no: "B / 来源公开",
    title: "来源公开",
    icon: Globe,
    text: "聚合夸克、百度、阿里云盘等平台，结果同时展示标题、分类、更新时间和来源，便于先核对再打开。",
  },
  {
    no: "C / 及时更新",
    title: "及时更新",
    icon: Clock,
    text: "详情页标注信息更新时间并提供反馈入口；发现失效或侵权内容，我们会在核查后处理索引。",
  },
];

const faqs = [
  {
    q: "Q1",
    title: "盘小子的资源是怎么来的？",
    a: "本站索引第三方网盘公开分享的标题、分类、更新时间与链接信息，不存储、不上传，也不分发任何文件本身。",
  },
  {
    q: "Q2",
    title: "搜索不到想要的内容怎么办？",
    a: "尝试缩短关键词、换用别名或切换分类。也可以看看首页「本周热搜」里的词，或通过联系页告诉我们你希望收录的内容。",
  },
  {
    q: "Q3",
    title: "为什么链接有时会失效？",
    a: "第三方分享可能被发布者调整或取消。我们会在收到反馈后核查索引状态，但不对第三方内容的持续可用性作出承诺。",
  },
  {
    q: "Q4",
    title: "是否支持移动端使用？",
    a: "支持。页面会适配手机与平板，搜索、筛选和详情查看都可以在移动端完成。",
  },
  {
    q: "Q5",
    title: "如何反馈失效、错误或侵权内容？",
    a: "通过「联系我们」页或邮箱 i@xiaozi.cc 提供具体地址，我们会尽快核查并处理对应的索引信息。",
  },
];

export function AboutSection() {
  return (
    <section className="px-section" id="about" aria-labelledby="aboutTitle">
      <div className="px-sec-head">
        <span className="px-sec-no">03</span>
        <h2 id="aboutTitle">关于盘小子</h2>
        <p className="px-sec-desc">一个只做索引的网盘搜索工具</p>
        <a className="px-more" href="/#guide">
          收录与处理原则<i>→</i>
        </a>
      </div>
      <div className="px-about">
        {principles.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.no} className="px-about-item">
              <span className="px-about-no">{item.no}</span>
              <h3 className="px-about-title">
                <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
                {item.title}
              </h3>
              <p>{item.text}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function FaqSection() {
  return (
    <section className="px-section" id="guide" aria-labelledby="faqTitle">
      <div className="px-sec-head">
        {/* 04 是首页板块序号；从「搜索指南」入口进入时改用不带顺序的标记 */}
        <span className="px-sec-no px-sec-no-order">04</span>
        <span className="px-sec-no px-sec-no-guide">FAQ</span>
        <h2 id="faqTitle">问与答</h2>
        <p className="px-sec-desc">搜不到、链接失效，多半能在这里找到答案</p>
      </div>
      <div className="px-faq">
        {faqs.map((item) => (
          <details key={item.q}>
            <summary>
              <span className="px-q">{item.q}</span>
              {item.title}
              <ChevronDown
                className="px-chev"
                size={18}
                strokeWidth={1.9}
                aria-hidden="true"
              />
            </summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
