export const AUTHOR = 'Showstopper';
export const SITE_NAME = 'Showstopper｜GEO 作品站';
export const SITE_TAGLINE = '让内容和网站，更容易被 AI 看见和引用';
export const EMAIL = 'pengyx2000@gmail.com';
export const X_HANDLE = '@ekkosilly';
export const X_URL = 'https://x.com/ekkosilly';

export const NAV = [
  { href: '/', label: '首页' },
  { href: '/about/', label: '关于' },
  { href: '/skills/', label: '技能' },
  { href: '/cases/', label: '案例' },
  { href: '/method/', label: '方法' },
  { href: '/process/', label: '流程' },
  { href: '/articles/', label: '文章' },
  { href: '/faq/', label: '常见问题' },
  { href: '/contact/', label: '联系' },
] as const;

export const TEARDOWN_CASES = [
  {
    href: '/cases/teardown-notion/',
    title: '案例一：SaaS / 效率工具赛道',
    subject: 'Notion vs 某传统老牌笔记软件',
    summary: '在传统搜索和 AI 推荐里，老牌软件与 Notion 的位置并不一样。',
  },
  {
    href: '/cases/teardown-anker/',
    title: '案例二：消费电子 / 硬件出海赛道',
    subject: 'Anker（安克） vs 普通白牌充电配件',
    summary: '拆解 Anker 在 AI 引擎里的引用路径，以及参数和评测信源的作用。',
  },
  {
    href: '/cases/teardown-cursor/',
    title: '案例三：AI / 开发者工具赛道',
    subject: 'Cursor（AI 编程工具） vs 传统 IDE 插件',
    summary: '看一个新品牌如何进入 ChatGPT 和 Claude 的推荐名单。',
  },
  {
    href: '/cases/teardown-appliance/',
    title: '案例四：国内高客单服务 / 新消费赛道',
    subject: '国内某头部智能家电',
    summary: '用国内模型测试洗地机推荐，比较投流品牌和公开评测品牌。',
  },
] as const;

export const SERVICE_CASES = [
  {
    href: '/cases/service-saas/',
    title: '案例一：出海 B2B SaaS（客服自动化工具）',
    subject: '抢占高意图对比词',
    summary: '把隐身的客服自动化工具，改到能被高意图对比问题检索到。',
  },
  {
    href: '/cases/service-dtc/',
    title: '案例二：跨境 DTC 独立站（户外储能电源）',
    subject: '突破“参数提取盲区”',
    summary: '把海报长图里的参数改成文本和结构化数据，方便模型提取。',
  },
  {
    href: '/cases/service-consulting/',
    title: '案例三：国内高客单知识服务 / B2B 咨询',
    subject: '撬动豆包、Kimi 与 DeepSeek',
    summary: '清理低质软文，并在国内公开渠道建立一致的 FAQ 和案例信源。',
  },
] as const;

export const PAGES = [
  { path: '/', title: 'Showstopper｜GEO 作品站' },
  { path: '/about/', title: '关于我｜Showstopper' },
  { path: '/skills/', title: '技能｜Showstopper' },
  { path: '/cases/', title: '案例｜Showstopper' },
  { path: '/cases/teardown-notion/', title: '拆解案例一：SaaS / 效率工具赛道｜Showstopper' },
  { path: '/cases/teardown-anker/', title: '拆解案例二：消费电子 / 硬件出海赛道｜Showstopper' },
  { path: '/cases/teardown-cursor/', title: '拆解案例三：AI / 开发者工具赛道｜Showstopper' },
  { path: '/cases/teardown-appliance/', title: '拆解案例四：国内高客单服务 / 新消费赛道｜Showstopper' },
  { path: '/cases/service-saas/', title: '服务案例一：出海 B2B SaaS｜Showstopper' },
  { path: '/cases/service-dtc/', title: '服务案例二：跨境 DTC 独立站｜Showstopper' },
  { path: '/cases/service-consulting/', title: '服务案例三：国内高客单知识服务 / B2B 咨询｜Showstopper' },
  { path: '/method/', title: '方法｜Showstopper' },
  { path: '/process/', title: '企业 GEO 服务流程｜Showstopper' },
  { path: '/articles/', title: '文章｜Showstopper' },
  { path: '/articles/what-is-geo/', title: 'GEO 是什么｜Showstopper' },
  { path: '/articles/write-for-extraction/', title: '怎样把内容写成方便摘取的样子｜Showstopper' },
  { path: '/faq/', title: '常见问题｜Showstopper' },
  { path: '/contact/', title: '联系｜Showstopper' },
] as const;

export function withBase(path = '/'): string {
  const rawBase = import.meta.env.BASE_URL || '/';
  const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;
  if (!path || path === '/') return base;
  return `${base}${path.replace(/^\//, '')}`;
}

export function absoluteUrl(path: string, site?: URL | string): string | undefined {
  if (!site) return undefined;
  return new URL(withBase(path), site).href;
}

export function isCurrentPath(currentPathname: string, href: string): boolean {
  const target = withBase(href);
  if (href === '/') {
    return currentPathname === target || currentPathname === target.replace(/\/$/, '') || currentPathname === '/';
  }
  return currentPathname === target || currentPathname.startsWith(target);
}

export function personJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: AUTHOR,
    email: EMAIL,
    sameAs: [X_URL],
    description: '我是 Showstopper，一名专注于 GEO（Generative Engine Optimization，生成式引擎优化）的实战派顾问。',
    knowsAbout: ['GEO', '生成式引擎优化'],
  };
}
