/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { memo, startTransition, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, type Variants } from "motion/react";
import { 
  Volume2, 
  VolumeX, 
  Play, 
  Pause, 
  X,
  ChevronRight, 
  ChevronLeft, 
  Plus, 
  Palette,
  Grid, 
  Layers, 
  Settings, 
  Send, 
  Eye, 
  Heart, 
  Info, 
  Sparkles, 
  Maximize2, 
  Sliders, 
  Download, 
  Check, 
  Clock, 
  MapPin, 
  Award,
  Trash2,
  ExternalLink,
  Briefcase,
  User,
  MessageSquare,
  BarChart2,
  Star,
  ThumbsUp,
  ArrowRight,
  Github,
  Tv,
  FileText,
  Mail,
  Menu
} from "lucide-react";

// Project type definition for Product & Frontend Portfolio
interface Project {
  id: string;
  type: "product" | "frontend"; // Categorized into Product and Frontend
  category: string; // e.g., "AI 学习产品", "移动端体验", "官网表达"
  title: string;
  subtitle: string;
  description: string;
  metrics: string; // Dynamic business results or tech feats
  metricsLabel: string; // e.g., "体验优化指标" or "前端实现重点"
  role: string; // PM/Developer role
  roleDetails: string[]; // Specific execution bullet points
  longText: string;
  techStack: string;
  userValue: string;
  businessImpact: string;
  colorAccent: string; // Warm pastel blob color
  colorAccentSecondary: string; // Secondary soft blob
  svgShape: "user-centric" | "system-mesh" | "data-loop" | "growth-curve" | "audio-node" | "canvas-art";
  projectUrl?: string;
  projectUrlLabel?: string;
}

const PROJECTS_DATA: Project[] = [
  {
    id: "proj-01",
    type: "product",
    category: "AI 学习产品",
    title: "卷猫助手",
    subtitle: "把学习资料快速转成可分发、可练习、可复盘的试卷闭环",
    description: "围绕老师出题与学生复习的真实任务，打通上传资料、生成试卷、进入答题和回看报告的最短路径。",
    metrics: "4 步主链路 | 3 类稳定题型",
    metricsLabel: "MVP 验证结果",
    role: "产品设计 + Demo 验证",
    roleDetails: [
      "拆解老师与学生两端的核心任务，收束为上传资料、生成试卷、扫码答题、查看报告四步闭环。",
      "定义试卷、资料、用户和练习结果的数据对象，提前约束 AI 输出字段与题型边界。",
      "用可交互 Demo 验证分发、答题和复盘体验，而不是停留在 PRD 文档层。"
    ],
    longText: "卷猫助手的目标不是做一个泛化的 AI 出题按钮，而是验证学习资料能否被快速转化为可分发、可练习、可复盘的试卷形态。第一版重点解决老师分发效率和学生进入门槛，确保链路闭合、反馈可回流、练习可继续，而不是过早扩展班级管理和题库运营。",
    techStack: "微信小程序信息架构 / 题型约束规则 / 学习闭环状态设计",
    userValue: "老师更快出题与分发，学生更低门槛进入练习，练习结果还能回流为下一轮复习依据。",
    businessImpact: "验证 AI 在学习场景里的价值不在于炫技，而在于缩短从资料到练习的路径成本。",
    colorAccent: "rgba(242, 220, 194, 0.82)",
    colorAccentSecondary: "rgba(250, 236, 215, 0.74)",
    svgShape: "user-centric",
    projectUrl: "https://fcn870oy7nsg.feishu.cn/wiki/VmWjw4Tutiv6nfkrJAnc0Nmdnzf",
    projectUrlLabel: "查看项目文档"
  },
  {
    id: "proj-02",
    type: "product",
    category: "AI 工具产品",
    title: "AI 对话助手",
    subtitle: "把读资料变成可追问、可保存、可恢复上下文的对话工具",
    description: "将文件解析、思考折叠、历史会话、语音输入和明暗模式组织成一个能持续使用的资料问答体验。",
    metrics: "首屏 3.2s 到 0.9s | 3 种文件格式",
    metricsLabel: "体验优化指标",
    role: "产品设计 + React Demo",
    roleDetails: [
      "梳理上传、解析、提问、回答和保存会话的主流程，避免长文问答只剩一个输入框。",
      "设计侧边栏会话管理与中断恢复机制，让资料上下文可以被反复追问。",
      "把思考过程折叠、语音输入和文件状态可视化，提升工具感与可控感。"
    ],
    longText: "这个项目关注的不是模型名字，而是上下文如何被看见和复用。面对长文资料，用户真正痛苦的往往是解析状态不透明、历史会话难复原、回答无法连续追问。因此第一优先级放在状态设计、会话结构和首屏速度上，再去讨论更复杂的智能能力。",
    techStack: "React 状态设计 / 文件解析流程 / 流式回答体验 / 上下文组织",
    userValue: "把零散资料阅读转成连续的问答过程，减少切换成本，让内容更容易被吸收和复用。",
    businessImpact: "验证资料问答产品的核心壁垒在于体验组织能力，而不是单点模型调用。",
    colorAccent: "rgba(216, 230, 255, 0.82)",
    colorAccentSecondary: "rgba(232, 240, 255, 0.7)",
    svgShape: "system-mesh",
    projectUrl: "https://fcn870oy7nsg.feishu.cn/wiki/J3ZPwTYKai6nElkDwEfczbvKnfg",
    projectUrlLabel: "查看项目文档"
  },
  {
    id: "proj-03",
    type: "product",
    category: "场景研究",
    title: "校园信息分析",
    subtitle: "从找得到，转向值不值得信",
    description: "拆解学生在小红书寻找考研资料、实习经验和项目机会时的可信度判断与决策成本。",
    metrics: "5 个决策动作 | 3 项 MVP 能力",
    metricsLabel: "分析框架产出",
    role: "场景分析 + 优先级设计",
    roleDetails: [
      "将模糊的信息消费过程拆成搜索、筛选、验证、收藏和决策五个连续动作。",
      "识别同校筛选、可信度标识与收藏回访是第一版最值得验证的价值点。",
      "把曝光导向转成判断导向，定义更贴近 PM 面试表达的验证指标。"
    ],
    longText: "这不是一个功能堆叠案例，而是一个典型的产品分析案例。学生在社区里经常不是搜不到内容，而是不知道内容是否可信、是否适合自己。这个项目的价值在于把杂乱的信息场景转成清晰的判断链路，并据此收束 MVP 边界。",
    techStack: "用户路径拆解 / 可信度模型 / 优先级矩阵 / 场景验证框架",
    userValue: "减少在海量经验帖中反复比对和犹豫的成本，让筛选与判断更有依据。",
    businessImpact: "提供一套社区信息产品的价值判断框架，而不是停留在感性的功能建议层。",
    colorAccent: "rgba(232, 224, 246, 0.8)",
    colorAccentSecondary: "rgba(240, 235, 250, 0.72)",
    svgShape: "data-loop"
  },
  {
    id: "proj-04",
    type: "frontend",
    category: "复杂状态管理",
    title: "网易云音乐 Web App",
    subtitle: "用真实交互证明跨页面状态、播放逻辑和响应式布局能力",
    description: "围绕音乐类产品的播放、列表和页面组织关系，完成组件拆分、状态承接和多端适配。",
    metrics: "播放状态联动 | 多页面组件拆分",
    metricsLabel: "前端实现重点",
    role: "前端开发",
    roleDetails: [
      "拆分首页、列表、详情与播放器组件，让浏览和播放状态可以跨页面保持一致。",
      "处理歌曲列表切换、控制条响应与局部状态同步，降低页面耦合。",
      "完成桌面端与移动端响应式适配，保持信息层级与操作可达性。"
    ],
    longText: "这个项目是技术落地能力的直接证据。音乐类产品天然包含高频交互和多状态协同，如果组件边界不清晰，很容易出现页面切换后状态断裂的问题。通过这个项目，我把复杂交互拆成稳定可维护的前端结构。",
    techStack: "React / TypeScript / 组件拆分 / 播放状态管理",
    userValue: "让浏览、切歌和播放控制之间的体验保持连贯，不会因为跳转页面而失去上下文。",
    businessImpact: "证明我不仅读得懂产品，也能把复杂交互用代码落地并暴露真实实现约束。",
    colorAccent: "rgba(240, 220, 226, 0.78)",
    colorAccentSecondary: "rgba(249, 236, 240, 0.74)",
    svgShape: "audio-node"
  },
  {
    id: "proj-05",
    type: "frontend",
    category: "接口与数据展示",
    title: "Game Hub 游戏平台",
    subtitle: "列表、筛选、排序、详情与异步数据处理的一体化练习",
    description: "用数据型平台项目证明筛选逻辑、接口协作、空态处理和信息层级组织能力。",
    metrics: "筛选排序链路 | API 数据驱动",
    metricsLabel: "数据 UI 能力",
    role: "前端开发",
    roleDetails: [
      "组织列表、分类、详情三层信息结构，保证浏览路径清晰。",
      "处理异步加载、筛选组合和空状态反馈，让数据型页面可持续使用。",
      "用统一视觉层级承载不同密度的信息，不让筛选界面变得难读。"
    ],
    longText: "Game Hub 更像一个标准的信息产品练习。它让我验证如何把真实 API 数据组织成可筛选、可比较、可继续钻取的页面体验，这类能力和做产品时的信息架构判断是相通的。",
    techStack: "React / API 接口协作 / 列表筛选 / 详情路由",
    userValue: "用户可以更快从大量信息里找到值得点开的内容，而不是被列表淹没。",
    businessImpact: "形成对数据型产品界面的结构化经验，能更好支撑后续产品分析和实现沟通。",
    colorAccent: "rgba(216, 229, 240, 0.78)",
    colorAccentSecondary: "rgba(231, 239, 246, 0.72)",
    svgShape: "system-mesh"
  },
  {
    id: "proj-06",
    type: "frontend",
    category: "官网表达",
    title: "vivo 官网复刻",
    subtitle: "用前端实现训练品牌官网的节奏、留白和内容层级",
    description: "通过品牌官网复刻训练大图节奏、导航结构、图文比例和多端适配能力。",
    metrics: "视觉还原 | 响应式适配",
    metricsLabel: "页面表达能力",
    role: "前端开发",
    roleDetails: [
      "拆分官网大图、内容模块和导航系统，重建页面的阅读节奏。",
      "控制图片与文案比例，避免桌面端和移动端出现节奏断裂。",
      "在不依赖复杂框架的情况下完成高还原静态页面实现。"
    ],
    longText: "官网复刻不是简单的像素对齐，而是训练自己对信息层级、留白和品牌节奏的判断。这个项目帮助我理解为什么同样的内容，在不同的排版结构里会产生完全不同的高级感。",
    techStack: "HTML / CSS / 响应式布局 / 品牌官网复刻",
    userValue: "让用户在浏览过程中更自然地接受信息，而不是被拥挤的模块打断。",
    businessImpact: "作为视觉表达能力的证据，帮助我在产品和前端之间建立更完整的审美判断。",
    colorAccent: "rgba(226, 232, 244, 0.78)",
    colorAccentSecondary: "rgba(236, 240, 249, 0.72)",
    svgShape: "growth-curve"
  },
  {
    id: "proj-07",
    type: "frontend",
    category: "电商路径",
    title: "小兔鲜商城",
    subtitle: "围绕商品发现、详情浏览和购买入口建立清晰电商路径",
    description: "用商城项目理解品类浏览、商品结构、购物流程和跨页面状态的组织方式。",
    metrics: "商品浏览链路 | 跨页面状态",
    metricsLabel: "电商结构练习",
    role: "前端开发",
    roleDetails: [
      "组织分类、列表、详情和购物车入口，保证商品发现路径顺畅。",
      "处理商品状态与页面跳转承接，减少信息割裂感。",
      "练习高信息密度页面中的模块节奏和主次关系。"
    ],
    longText: "电商页面的难点不是模块多，而是多模块是否真正服务购买路径。这个项目帮助我理解用户从发现商品到进入详情再到操作的连续性，也让我更清楚产品链路和页面结构的对应关系。",
    techStack: "Vue / 商品列表结构 / 购物流程 / 状态承接",
    userValue: "更快找到商品、理解商品并进入下一步操作，减少无效跳转。",
    businessImpact: "为电商类场景提供了前端落地经验，也强化了我对交易路径的产品判断。",
    colorAccent: "rgba(240, 229, 214, 0.82)",
    colorAccentSecondary: "rgba(248, 240, 229, 0.74)",
    svgShape: "growth-curve"
  },
  {
    id: "proj-08",
    type: "frontend",
    category: "移动端体验",
    title: "友医移动端",
    subtitle: "在窄屏里处理信息密度、触达区域和关键任务入口",
    description: "通过医疗移动端页面练习窄屏信息组织、触控区域设计和任务优先级表达。",
    metrics: "移动优先 | 触控可达性",
    metricsLabel: "移动端体验",
    role: "前端开发",
    roleDetails: [
      "压缩窄屏信息层级，确保关键任务入口优先被看到和触达。",
      "优化按钮、列表和导航的触控区域，提升移动场景可用性。",
      "在有限空间内保持页面节奏和视觉秩序。"
    ],
    longText: "移动端项目能逼着人认真面对空间约束。相比桌面页面，窄屏更容易暴露信息过载、触达不便和层级混乱的问题。这个练习帮助我把设计判断落到更具体的屏幕尺度上。",
    techStack: "Mobile Web / 响应式布局 / 触控交互 / 信息密度控制",
    userValue: "在小屏设备上也能快速完成关键任务，而不是被复杂页面困住。",
    businessImpact: "证明我不只会做桌面端展示，也能兼顾真实移动端使用场景。",
    colorAccent: "rgba(223, 234, 229, 0.8)",
    colorAccentSecondary: "rgba(236, 244, 240, 0.72)",
    svgShape: "canvas-art"
  }
];

interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  role: string;
  message: string;
  date: string;
}

interface BlogPost {
  id: string;
  title: string;
  summary: string;
  date: string;
  readTime: string;
  tag: string;
  content: string;
}

const BLOG_DATA: BlogPost[] = [
  {
    id: "post-01",
    title: "为什么我把前端作品保留在 PM 作品集里",
    summary: "前端项目不是为了喧宾夺主，而是为了证明我能把抽象方案变成真实交互，也能更早暴露实现约束。",
    date: "2026-06-28",
    readTime: "4 分钟",
    tag: "PM 能力 / 技术落地",
    content: "很多 PM 作品集只展示结论，不展示落地能力。我保留前端作品，不是因为我想把自己包装成纯开发，而是因为产品判断如果不能被真实交互验证，就很难看出它到底是否成立。\n\n前端项目让我更清楚状态边界、接口约束、性能瓶颈和页面节奏这些问题在真实页面里是什么样子。它们不是附加分，而是我理解产品和研发如何协作的一部分。这也是我在面试里最希望被看到的能力：不仅读得清为什么做，还知道做到哪一步会开始变难。"
  },
  {
    id: "post-02",
    title: "卷猫助手里，我如何收住第一版的边界",
    summary: "学习产品最容易在一开始就想做成完整平台，而我更在意第一版能不能先闭合关键路径。",
    date: "2026-06-19",
    readTime: "5 分钟",
    tag: "案例复盘 / MVP",
    content: "卷猫助手最开始也很容易滑向一个更大的方向，比如题库管理、班级体系、老师后台、学生成长档案。但如果第一版就把这些都背上，项目会迅速失去验证重点。\n\n所以我把问题收束成一个很具体的判断：学习资料能不能快速转成可做、可交、可回看的练习闭环。只要这条链路顺了，后续的运营和班级能力才有意义。对我来说，MVP 不是做得少，而是知道当前最该验证什么，不该急着验证什么。"
  },
  {
    id: "post-03",
    title: "AI 对话助手里，我最在意的不是模型，而是上下文",
    summary: "长文资料问答真正影响体验的，往往不是回答多聪明，而是上下文能不能被稳定承接和复用。",
    date: "2026-06-07",
    readTime: "4 分钟",
    tag: "AI 工具 / 状态设计",
    content: "做 AI 对话工具时，一个常见误区是把注意力都放在模型能力标签上，但用户的真实感受往往来自另外几个地方：文件有没有解析成功、历史会话能不能找回、思考过程是不是太吵、回答能不能继续追问。\n\n所以这个项目里我更在意的是上下文结构。如果上下文不能被看见、保存和恢复，再强的回答也很难变成长久可用的工具体验。这也让我越来越确定，产品经理在 AI 时代的重要价值，恰恰是把不确定的智能能力组织成可理解、可预期的使用流程。"
  }
];

interface DesignerPalette {
  id: string;
  name: string;
  desc: string;
  primary: string;
  primaryMedium: string;
  primaryLight: string;
  primaryHover: string;
  background: string;
  accent: string;
  textPrimary: string;
  textMuted: string;
}

type PrimaryTab = "index" | "product" | "frontend" | "blog" | "resume";

const AVATAR_IMAGE_SRC = "/avatar-wang-yixiao.jpg";

const DESIGNER_PALETTES: DesignerPalette[] = [
  {
    id: "azure-mesh",
    name: "蓝白网幕",
    desc: "回到最初的蓝白基础色，轻科技感更强，适合首页粒子网格与清透交互按钮。",
    primary: "#316CFF",
    primaryMedium: "#6E9BFF",
    primaryLight: "rgba(49, 108, 255, 0.10)",
    primaryHover: "rgba(49, 108, 255, 0.18)",
    background: "#F7FAFF",
    accent: "#78DDF5",
    textPrimary: "#1A2A4A",
    textMuted: "#6D7B97"
  },
  {
    id: "botanical-paper",
    name: "草木宣纸",
    desc: "温润米白底色配克制草木绿，适合安静、克制、带一点东方感的作品集气质。",
    primary: "#6F7E58",
    primaryMedium: "#879676",
    primaryLight: "rgba(111, 126, 88, 0.08)",
    primaryHover: "rgba(111, 126, 88, 0.15)",
    background: "#F3EDE2",
    accent: "#6A5E4A",
    textPrimary: "#1D1B18",
    textMuted: "#756B5C"
  },
  {
    id: "kyoto-moss",
    name: "京都苔石",
    desc: "偏冷的灰绿与雾感浅石色，更适合案例展示和结构化信息排版。",
    primary: "#405B4A",
    primaryMedium: "#5C7A67",
    primaryLight: "rgba(64, 91, 74, 0.08)",
    primaryHover: "rgba(64, 91, 74, 0.15)",
    background: "#E7E5DD",
    accent: "#55665B",
    textPrimary: "#1D2621",
    textMuted: "#667169"
  },
  {
    id: "nordic-clay",
    name: "北欧陶土",
    desc: "暖灰底配低饱和陶土色，适合更有温度但不甜腻的杂志式页面。",
    primary: "#9B6651",
    primaryMedium: "#B98570",
    primaryLight: "rgba(155, 102, 81, 0.08)",
    primaryHover: "rgba(155, 102, 81, 0.15)",
    background: "#ECE5DD",
    accent: "#725C53",
    textPrimary: "#2B211E",
    textMuted: "#72645D"
  },
  {
    id: "gallery-charcoal",
    name: "画廊炭灰",
    desc: "偏中性的浅灰纸面与深炭文字，适合更现代、理性的作品展示。",
    primary: "#2E3338",
    primaryMedium: "#535B63",
    primaryLight: "rgba(46, 51, 56, 0.08)",
    primaryHover: "rgba(46, 51, 56, 0.15)",
    background: "#ECE9E2",
    accent: "#6A6760",
    textPrimary: "#17191C",
    textMuted: "#66675F"
  },
  {
    id: "cobalt-paper",
    name: "钴蓝纸本",
    desc: "保留一组冷静蓝作为偏科技感方案，但所有控件都会完整跟随色卡切换。",
    primary: "#3558A5",
    primaryMedium: "#5374BD",
    primaryLight: "rgba(53, 88, 165, 0.08)",
    primaryHover: "rgba(53, 88, 165, 0.15)",
    background: "#ECEBE6",
    accent: "#556076",
    textPrimary: "#162030",
    textMuted: "#687388"
  }
];

const hexToRgba = (hex: string, alpha: number) => {
  const value = hex.replace("#", "");
  const normalized = value.length === 3
    ? value.split("").map((char) => char + char).join("")
    : value;

  const bigint = Number.parseInt(normalized, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;

  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

const MOTIVATIONAL_QUOTES = [
  { text: "先把用户要完成的任务说清楚，再决定要不要加功能。", author: "王逸啸 / 产品思考" },
  { text: "能被做出来并被验证的方案，才是真正成立的方案。", author: "王逸啸 / 产品思考" },
  { text: "产品经理不只是写文档的人，更是帮团队收住边界的人。", author: "王逸啸 / 产品思考" },
  { text: "当前端能力不是旁支，它让我更早看到产品落地时会卡在哪里。", author: "王逸啸 / 产品思考" },
  { text: "信息越多，越需要节奏，而不是更多装饰。", author: "王逸啸 / 产品思考" }
];
interface InteractiveCanvasEffectProps {
  primaryColor: string;
  primaryMedium: string;
  accentColor: string;
}

const InteractiveCanvasEffect = ({
  primaryColor,
  primaryMedium,
  accentColor
}: InteractiveCanvasEffectProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
    let lastFrameTime = 0;
    let width = canvas.width = canvas.parentElement?.clientWidth || 400;
    let height = canvas.height = canvas.parentElement?.clientHeight || 450;
    let isDocumentHidden = document.hidden;

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        width = canvas.width = entry.contentRect.width;
        height = canvas.height = entry.contentRect.height;
      }
    });

    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      color: string;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.6;
        this.vy = (Math.random() - 0.5) * 0.6;
        this.radius = Math.random() * 2.4 + 1.1;
        this.color = hexToRgba(primaryMedium, 0.2);
      }

      update(mouseX: number, mouseY: number) {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        if (mouseX !== -1 && mouseY !== -1) {
          const dx = mouseX - this.x;
          const dy = mouseY - this.y;
          const dist = Math.hypot(dx, dy);

          if (dist < 240 && dist > 0) {
            this.x += (dx / dist) * 0.26;
            this.y += (dy / dist) * 0.26;
          }
        }
      }

      draw(c: CanvasRenderingContext2D) {
        c.beginPath();
        c.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        c.fillStyle = this.color;
        c.fill();
      }
    }

    const particleCount = window.innerWidth < 768 ? 34 : 78;
    const particles: Particle[] = Array.from({ length: particleCount }, () => new Particle());
    let mouseX = -1;
    let mouseY = -1;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const handleMouseLeave = () => {
      mouseX = -1;
      mouseY = -1;
    };

    const handleVisibilityChange = () => {
      isDocumentHidden = document.hidden;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    const render = (timestamp: number) => {
      if (isDocumentHidden) {
        animationFrameId = window.requestAnimationFrame(render);
        return;
      }

      if (timestamp - lastFrameTime < 1000 / 30) {
        animationFrameId = window.requestAnimationFrame(render);
        return;
      }

      lastFrameTime = timestamp;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const p1 = particles[i];
        p1.update(mouseX, mouseY);
        p1.draw(ctx);

        for (let j = i + 1; j < particles.length; j += 1) {
          const p2 = particles[j];
          const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);

          if (dist < 168) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = hexToRgba(primaryColor, 0.16 * (1 - dist / 168));
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      if (mouseX !== -1 && mouseY !== -1) {
        ctx.beginPath();
        ctx.arc(mouseX, mouseY, 34, 0, Math.PI * 2);
        ctx.fillStyle = hexToRgba(accentColor, 0.08);
        ctx.fill();
        ctx.strokeStyle = hexToRgba(primaryColor, 0.22);
        ctx.stroke();
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return (
    <div className="absolute inset-0 h-full w-full overflow-hidden pointer-events-none opacity-90">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
};

const MemoizedInteractiveCanvasEffect = memo(InteractiveCanvasEffect);

const LiveClockText = memo(function LiveClockText() {
  const [timeStr, setTimeStr] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(
        `${now.toLocaleTimeString("zh-CN", {
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit"
        })} CST`
      );
    };

    updateTime();
    const interval = window.setInterval(updateTime, 1000);
    return () => window.clearInterval(interval);
  }, []);

  return <span>{timeStr || "00:00:00 CST"}</span>;
});

const RotatingQuote = memo(function RotatingQuote() {
  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentQuoteIndex((prev) => (prev + 1) % MOTIVATIONAL_QUOTES.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="pt-16 border-t border-neutral-200/40 pb-12 flex flex-col items-center justify-center text-center min-h-[140px]">
      <div className="max-w-3xl px-4 animate-[fadeIn_0.5s_ease-out] hover:translate-y-[-2px] transition-transform duration-500">
        <p className="text-base sm:text-lg font-serif italic text-neutral-700 leading-relaxed animate-pulse">
          “{MOTIVATIONAL_QUOTES[currentQuoteIndex].text}”
        </p>
        <p className="text-[10px] uppercase tracking-widest font-mono text-neutral-400 font-bold mt-3">
          {MOTIVATIONAL_QUOTES[currentQuoteIndex].author}
        </p>
      </div>
    </div>
  );
});

interface HeaderBarProps {
  activeTab: PrimaryTab | "about" | "contact";
  activePalette: DesignerPalette;
  audioPlaying: boolean;
  showMobileNav: boolean;
  showPalettePanel: boolean;
  onHomeClick: () => void;
  onPaletteChange: (palette: DesignerPalette) => void;
  onTabChange: (tab: PrimaryTab) => void;
  onToggleFocusAmbience: () => void;
  onToggleMobileNav: () => void;
  onTogglePalettePanel: () => void;
}

const HeaderBar = memo(function HeaderBar({
  activeTab,
  activePalette,
  audioPlaying,
  showMobileNav,
  showPalettePanel,
  onHomeClick,
  onPaletteChange,
  onTabChange,
  onToggleFocusAmbience,
  onToggleMobileNav,
  onTogglePalettePanel
}: HeaderBarProps) {
  const [showHeader, setShowHeader] = useState(true);
  const [headerHovered, setHeaderHovered] = useState(false);
  const lastScrollY = useRef(0);
  const mobileShowTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY <= 80) {
        setShowHeader(true);
        if (mobileShowTimeoutRef.current) {
          window.clearTimeout(mobileShowTimeoutRef.current);
          mobileShowTimeoutRef.current = null;
        }
        lastScrollY.current = currentScrollY;
        return;
      }

      if (headerHovered) {
        lastScrollY.current = currentScrollY;
        return;
      }

      const isScrollingUp = currentScrollY < lastScrollY.current;

      if (isScrollingUp) {
        setShowHeader(true);

        if (mobileShowTimeoutRef.current) {
          window.clearTimeout(mobileShowTimeoutRef.current);
        }

        mobileShowTimeoutRef.current = window.setTimeout(() => {
          if (window.scrollY > 80 && !headerHovered) {
            setShowHeader(false);
          }
        }, 3500);
      } else {
        setShowHeader(false);
        if (mobileShowTimeoutRef.current) {
          window.clearTimeout(mobileShowTimeoutRef.current);
          mobileShowTimeoutRef.current = null;
        }
      }

      lastScrollY.current = currentScrollY;
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (e.clientY <= 90) {
        setShowHeader(true);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
      if (mobileShowTimeoutRef.current) {
        window.clearTimeout(mobileShowTimeoutRef.current);
      }
    };
  }, [headerHovered]);

  return (
    <header
      onMouseEnter={() => setHeaderHovered(true)}
      onMouseLeave={() => setHeaderHovered(false)}
      className={`fixed top-0 left-0 right-0 z-45 w-full backdrop-blur-md border-b border-neutral-500/10 transition-all duration-300 transform ${
        showHeader ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0 pointer-events-none"
      }`}
      style={{ backgroundColor: `${activePalette.background}E6` }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-12 py-3 sm:py-4 flex flex-row justify-between items-center gap-4">
        <div onClick={onHomeClick} className="cursor-pointer group flex items-center gap-3" id="logo-button">
          <div className="relative shrink-0">
            <img
              src={AVATAR_IMAGE_SRC}
              alt="王逸啸头像"
              className="h-10 w-10 rounded-2xl border border-white/70 object-cover shadow-md ring-1 ring-brand-primary/18"
            />
            <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border border-white bg-brand-primary shadow-sm" />
          </div>
          <div className="flex flex-col items-start">
            <div className="text-[11px] sm:text-xs tracking-[0.25em] sm:tracking-[0.45em] font-bold uppercase text-neutral-800 group-hover:text-brand-primary transition-all flex items-center gap-1.5">
              WANG YIXIAO <span className="hidden sm:inline text-neutral-400">/</span> <span className="hidden sm:inline">PM PORTFOLIO</span>
            </div>
            <div className="hidden md:block text-[9px] tracking-[0.2em] uppercase text-[var(--text-charcoal)]/40 font-semibold mt-1">
              产品经理实习作品集 / 产品判断与技术落地
            </div>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-[10px] tracking-[0.2em] uppercase font-bold text-[var(--text-charcoal)]/50" id="main-navigation">
          {[
            { id: "index", label: "首页" },
            { id: "product", label: "产品案例" },
            { id: "frontend", label: "前端作品" },
            { id: "blog", label: "产品思考" },
            { id: "resume", label: "简历" }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id as PrimaryTab)}
              className={`pb-1 transition-all uppercase hover:text-brand-primary relative ${
                activeTab === item.id ? "text-brand-primary border-b-2 border-brand-primary" : ""
              }`}
              id={`nav-${item.id}`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={onTogglePalettePanel}
              className={`p-2.5 rounded-full glass transition-all duration-300 shadow-sm flex items-center justify-center ${
                showPalettePanel
                  ? "bg-[var(--primary-color)] text-white border-[var(--primary-color)]"
                  : "text-[var(--text-charcoal)]/70 hover:text-brand-primary hover:bg-brand-primary-light hover:border-brand-primary/20"
              }`}
              title="打开色卡面板"
            >
              <Palette size={15} />
            </button>
            <button
              onClick={onToggleMobileNav}
              className={`p-2.5 rounded-full glass transition-all duration-300 shadow-sm flex items-center justify-center ${
                showMobileNav
                  ? "bg-[var(--primary-color)] text-white border-[var(--primary-color)]"
                  : "text-[var(--text-charcoal)]/70 hover:text-brand-primary hover:bg-brand-primary-light hover:border-brand-primary/20"
              }`}
              title="打开导航抽屉"
            >
              <Menu size={15} />
            </button>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <div className="relative">
              <button
                onClick={onTogglePalettePanel}
                className={`p-2 rounded-full glass flex items-center justify-center transition-all duration-300 shadow-sm ${
                  showPalettePanel
                    ? "bg-[var(--primary-color)] text-white border-[var(--primary-color)] animate-none"
                    : "text-[var(--text-charcoal)]/60 hover:text-[var(--primary-color)] hover:bg-[var(--primary-light)] hover:border-[var(--primary-color)]/20"
                }`}
                title="打开设计色卡"
                id="header-palette-toggle"
              >
                <Palette size={13} className={showPalettePanel ? "rotate-45 transition-transform" : ""} />
              </button>

              {showPalettePanel && (
                <div className="absolute right-0 top-full mt-2 w-64 rounded-2xl glass p-4 shadow-xl z-50 animate-[fadeIn_0.2s_ease-out] flex flex-col gap-3" id="header-palette-dropdown">
                  <div className="text-[9px] uppercase tracking-widest font-mono text-neutral-400 font-bold border-b border-neutral-500/10 pb-1.5 flex items-center gap-1">
                    <Palette size={10} />
                    <span>设计色卡系统</span>
                  </div>

                  <div className="flex flex-col gap-2 max-h-60 overflow-y-auto no-scrollbar">
                    {DESIGNER_PALETTES.map((palette) => {
                      const isSelected = activePalette.id === palette.id;
                      return (
                        <button
                          key={palette.id}
                          onClick={() => onPaletteChange(palette)}
                          className={`flex items-center justify-between p-2 rounded-xl transition-all cursor-pointer border text-left ${
                            isSelected
                              ? "bg-brand-card/90 border-[var(--primary-color)] shadow-sm"
                              : "border-transparent hover:bg-brand-card/40"
                          }`}
                        >
                          <div className="flex flex-col text-left">
                            <span className="text-[10px] font-bold text-neutral-800">{palette.name}</span>
                            <span className="text-[8px] text-neutral-400 font-serif leading-tight">{palette.desc}</span>
                          </div>
                          <div className="flex items-center gap-1 shrink-0 ml-2">
                            <div className="w-2.5 h-2.5 rounded-full border border-neutral-200" style={{ backgroundColor: palette.background }} />
                            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: palette.primary }} />
                            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: palette.accent }} />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={onToggleFocusAmbience}
              className={`px-3 py-1.5 rounded-full glass flex items-center gap-2 text-[9px] tracking-widest uppercase transition-all duration-300 shadow-sm ${
                audioPlaying
                  ? "bg-brand-primary text-white border-brand-primary"
                  : "text-[var(--text-charcoal)]/60 hover:text-brand-primary hover:bg-brand-primary-light hover:border-brand-primary/20"
              }`}
              title="开启或关闭专注背景音"
              id="focus-hum-toggle"
            >
              {audioPlaying ? (
                <>
                  <Volume2 size={11} className="animate-pulse" />
                  <span>专注模式已开启</span>
                </>
              ) : (
                <>
                  <VolumeX size={11} />
                  <span>开启专注背景音</span>
                </>
              )}
            </button>

            <div className="hidden lg:flex items-center gap-2 text-[10px] text-[var(--text-charcoal)]/50 tracking-widest uppercase font-mono font-bold">
              <Clock size={11} className="text-[var(--text-charcoal)]/30" />
              <LiveClockText />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
});

const heroContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.06
    }
  }
};

const heroCharVariants: Variants = {
  hidden: { 
    opacity: 0, 
    y: 75
  },
  visible: (i: number) => ({ 
    opacity: 1, 
    y: 0,
    transition: { 
      type: "spring" as const, 
      stiffness: 160, 
      damping: 18,
      delay: i * 0.1 + 0.12
    } 
  })
};

const heroItemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { 
      type: "spring" as const, 
      stiffness: 120, 
      damping: 18 
    } 
  }
};

export default function App() {
  const [activeTab, setActiveTab] = useState<PrimaryTab | "about" | "contact">("index");

  // Designer Color Palettes selection state
  const [activePalette, setActivePalette] = useState<DesignerPalette>(() => {
    const saved = localStorage.getItem("selected-designer-palette");
    return DESIGNER_PALETTES.find((p) => p.id === saved)
      || DESIGNER_PALETTES.find((p) => p.id === "azure-mesh")
      || DESIGNER_PALETTES[0];
  });
  const [showPalettePanel, setShowPalettePanel] = useState(false);
  const [showMobileNav, setShowMobileNav] = useState(false);

  const handlePaletteChange = (palette: DesignerPalette) => {
    startTransition(() => {
      setActivePalette(palette);
      localStorage.setItem("selected-designer-palette", palette.id);
      setShowPalettePanel(false);
    });
  };

  useEffect(() => {
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute("content", activePalette.background);
    }
  }, [activePalette.background]);
  
  const [currentProjectIndex, setCurrentProjectIndex] = useState(0);

  // Likes Counter
  const [likes, setLikes] = useState<Record<string, number>>({
    "proj-01": 128,
    "proj-02": 116,
    "proj-03": 104,
    "proj-04": 92,
    "proj-05": 87,
    "proj-06": 81,
    "proj-07": 78,
    "proj-08": 73
  });
  const [likedList, setLikedList] = useState<string[]>([]);

  const handleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (likedList.includes(id)) {
      setLikedList(prev => prev.filter(item => item !== id));
      setLikes(prev => ({ ...prev, [id]: prev[id] - 1 }));
    } else {
      setLikedList(prev => [...prev, id]);
      setLikes(prev => ({ ...prev, [id]: prev[id] + 1 }));
    }
  };

  // Gallery view filter and details drawer
  const [selectedDetailProject, setSelectedDetailProject] = useState<Project | null>(null);

  const [selectedBlog, setSelectedBlog] = useState<BlogPost | null>(null);
  const [blogSearchQuery, setBlogSearchQuery] = useState("");

  // Categorized Fanning Gallery States
  const [selectedCategory, setSelectedCategory] = useState<"product" | "frontend">("product");
  const [focusedProjectId, setFocusedProjectId] = useState<string>("proj-01");
  const [isSpread, setIsSpread] = useState<boolean>(true);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [isGridView, setIsGridView] = useState<boolean>(false);

  const projectMap = useMemo(() => {
    return new Map(PROJECTS_DATA.map((project) => [project.id, project]));
  }, []);

  const productProjects = useMemo(() => {
    return PROJECTS_DATA.filter((project) => project.type === "product");
  }, []);

  const frontendProjects = useMemo(() => {
    return PROJECTS_DATA.filter((project) => project.type === "frontend");
  }, []);

  const currentCategoryProjects = useMemo(() => {
    return selectedCategory === "product" ? productProjects : frontendProjects;
  }, [frontendProjects, productProjects, selectedCategory]);

  const featuredProductProjects = useMemo(() => {
    return productProjects.slice(0, 3);
  }, [productProjects]);

  const focusedProject = useMemo(() => {
    return projectMap.get(focusedProjectId) ?? currentCategoryProjects[0] ?? PROJECTS_DATA[0];
  }, [currentCategoryProjects, focusedProjectId, projectMap]);

  const filteredBlogPosts = useMemo(() => {
    const normalizedQuery = blogSearchQuery.trim().toLowerCase();

    if (!normalizedQuery) {
      return BLOG_DATA;
    }

    return BLOG_DATA.filter((post) =>
      post.title.toLowerCase().includes(normalizedQuery) ||
      post.summary.toLowerCase().includes(normalizedQuery) ||
      post.tag.toLowerCase().includes(normalizedQuery)
    );
  }, [blogSearchQuery]);

  const handlePrimaryTabChange = (tab: PrimaryTab) => {
    startTransition(() => {
      setActiveTab(tab);

      if (tab === "product") {
        setSelectedCategory("product");
        setIsGridView(false);
      } else if (tab === "frontend") {
        setSelectedCategory("frontend");
        setIsGridView(true);
      }

      setShowMobileNav(false);
      setShowPalettePanel(false);
    });
  };

  useEffect(() => {
    const firstOfCat = currentCategoryProjects[0];
    if (firstOfCat) {
      setFocusedProjectId(firstOfCat.id);
    }
  }, [currentCategoryProjects]);

  const handleNextProject = () => {
    if (currentCategoryProjects.length === 0) return;
    const currentFocusedIndex = currentCategoryProjects.findIndex(p => p.id === focusedProjectId);
    const nextIndex = (currentFocusedIndex + 1) % currentCategoryProjects.length;
    setFocusedProjectId(currentCategoryProjects[nextIndex].id);
  };

  const handlePrevProject = () => {
    if (currentCategoryProjects.length === 0) return;
    const currentFocusedIndex = currentCategoryProjects.findIndex(p => p.id === focusedProjectId);
    const prevIndex = (currentFocusedIndex - 1 + currentCategoryProjects.length) % currentCategoryProjects.length;
    setFocusedProjectId(currentCategoryProjects[prevIndex].id);
  };

  // Focus ambient background synth control
  const [audioPlaying, setAudioPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const filterRef = useRef<BiquadFilterNode | null>(null);

  const startFocusAmbience = () => {
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") {
        ctx.resume();
      }

      // Very soft warmth white-noise / wave hum for deep focus working
      const osc = ctx.createOscillator();
      osc.type = "sine";
      // Gentle warm root tone E1 (41.2Hz)
      osc.frequency.setValueAtTime(41.2, ctx.currentTime);

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(120, ctx.currentTime);
      filter.Q.setValueAtTime(2, ctx.currentTime);

      const gainNode = ctx.createGain();
      gainNode.gain.setValueAtTime(0.04, ctx.currentTime);

      osc.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc.start(0);

      oscRef.current = osc;
      filterRef.current = filter;
      gainNodeRef.current = gainNode;
      setAudioPlaying(true);
    } catch (e) {
      console.warn("Web Audio API not supported/blocked: ", e);
    }
  };

  const stopFocusAmbience = () => {
    try {
      oscRef.current?.stop();
      oscRef.current?.disconnect();
      filterRef.current?.disconnect();
      gainNodeRef.current?.disconnect();
      setAudioPlaying(false);
    } catch (e) {
      console.error(e);
    }
  };

  const toggleFocusAmbience = () => {
    if (audioPlaying) {
      stopFocusAmbience();
    } else {
      startFocusAmbience();
    }
  };

  // Dynamically slide frequencies according to active project tabs for tactile responsive touch
  useEffect(() => {
    if (audioPlaying && oscRef.current && audioCtxRef.current) {
      const frequencies = [41.2, 48.99, 55, 36.71]; // E1, G1, A1, D1
      const targetFreq = frequencies[currentProjectIndex % frequencies.length];
      oscRef.current.frequency.exponentialRampToValueAtTime(targetFreq, audioCtxRef.current.currentTime + 1.5);
    }
  }, [currentProjectIndex]);

  // Clean up audio on unmount
  useEffect(() => {
    return () => {
      if (audioPlaying) {
        stopFocusAmbience();
      }
    };
  }, [audioPlaying]);

  // Contact State & localStorage inquiries persistence
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactRole, setContactRole] = useState("投资人或行业从业者");
  const [contactMessage, setContactMessage] = useState("");
  const [submissions, setSubmissions] = useState<ContactSubmission[]>([]);
  const [submissionSuccess, setSubmissionSuccess] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("pm_portfolio_inquiries");
    if (saved) {
      try { setSubmissions(JSON.parse(saved)); } catch (e) { console.error(e); }
    }
  }, []);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactEmail || !contactMessage) return;

    const newSubmission: ContactSubmission = {
      id: "inq-" + Date.now(),
      name: contactName,
      email: contactEmail,
      role: contactRole,
      message: contactMessage,
      date: new Date().toLocaleDateString("zh-CN", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })
    };

    const updated = [newSubmission, ...submissions];
    setSubmissions(updated);
    localStorage.setItem("pm_portfolio_inquiries", JSON.stringify(updated));

    setContactName("");
    setContactEmail("");
    setContactMessage("");
    setSubmissionSuccess(true);
    setTimeout(() => setSubmissionSuccess(false), 5000);
  };

  const deleteSubmission = (id: string) => {
    const updated = submissions.filter(item => item.id !== id);
    setSubmissions(updated);
    localStorage.setItem("pm_portfolio_inquiries", JSON.stringify(updated));
  };

  // Keyboard navigation for carousel
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeTab === "index") {
        if (e.key === "ArrowRight") {
          setCurrentProjectIndex(prev => (prev + 1) % PROJECTS_DATA.length);
        } else if (e.key === "ArrowLeft") {
          setCurrentProjectIndex(prev => (prev - 1 + PROJECTS_DATA.length) % PROJECTS_DATA.length);
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeTab]);

  const paletteGlowStrong = hexToRgba(activePalette.primary, 0.18);
  const paletteGlowSoft = hexToRgba(activePalette.primaryMedium, 0.12);
  const paletteGlowSurface = hexToRgba(activePalette.primary, 0.1);
  const paletteGridLine = hexToRgba(activePalette.primary, 0.035);
  const pageRevealTransition = {
    duration: 0.56,
    ease: [0.22, 1, 0.36, 1] as const
  };

  return (
    <div 
      className="min-h-screen font-sans overflow-x-hidden relative flex flex-col justify-between selection:bg-brand-primary selection:text-white transition-colors duration-500"
      style={{
        backgroundColor: activePalette.background,
        color: activePalette.textPrimary,
        '--primary-color': activePalette.primary,
        '--primary-medium': activePalette.primaryMedium,
        '--primary-light': activePalette.primaryLight,
        '--primary-hover': activePalette.primaryHover,
        '--color-brand-primary': activePalette.primary,
        '--color-brand-primary-medium': activePalette.primaryMedium,
        '--color-brand-primary-light': activePalette.primaryLight,
        '--color-brand-primary-hover': activePalette.primaryHover,
        '--color-brand-accent': activePalette.accent,
        '--color-brand-paper': activePalette.background,
        '--paper-bg': activePalette.background,
        '--accent-color': activePalette.accent,
        '--text-charcoal': activePalette.textPrimary,
        '--text-muted': activePalette.textMuted,
        '--card-bg': "#ffffff",
        '--card-bg-hover': hexToRgba(activePalette.primaryMedium, 0.06),
        '--card-bg-glass': "rgba(255, 255, 255, 0.7)",
        '--grid-line-color': paletteGridLine,
      } as React.CSSProperties}
    >
      
      {/* Absolute Beautiful Soft Pastel Blur Blobs - Adapt and flow dynamically based on chosen slide */}
      <div 
        className="absolute top-[-5%] right-[-5%] w-[580px] h-[580px] rounded-full filter blur-[100px] pointer-events-none transition-all duration-[1500ms] ease-in-out z-0"
        style={{
          background: `radial-gradient(circle, ${paletteGlowStrong} 0%, transparent 70%)`,
          opacity: 0.3
        }}
      />
      <div 
        className="absolute bottom-[-5%] left-[-5%] w-[480px] h-[480px] rounded-full filter blur-[100px] pointer-events-none transition-all duration-[1500ms] ease-in-out z-0"
        style={{
          background: `radial-gradient(circle, ${paletteGlowSoft} 0%, transparent 70%)`,
          opacity: 0.24
        }}
      />

      <MemoizedInteractiveCanvasEffect
        primaryColor={activePalette.primary}
        primaryMedium={activePalette.primaryMedium}
        accentColor={activePalette.accent}
      />

      {/* Structured Minimal grid pattern overlay for design rhythm */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--grid-line-color)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-line-color)_1px,transparent_1px)] bg-[size:52px_52px] pointer-events-none z-0"></div>

      <HeaderBar
        activeTab={activeTab}
        activePalette={activePalette}
        audioPlaying={audioPlaying}
        showMobileNav={showMobileNav}
        showPalettePanel={showPalettePanel}
        onHomeClick={() => handlePrimaryTabChange("index")}
        onPaletteChange={handlePaletteChange}
        onTabChange={handlePrimaryTabChange}
        onToggleFocusAmbience={toggleFocusAmbience}
        onToggleMobileNav={() => {
          setShowPalettePanel(false);
          setShowMobileNav((prev) => !prev);
        }}
        onTogglePalettePanel={() => {
          setShowMobileNav(false);
          setShowPalettePanel((prev) => !prev);
        }}
      />

      {/* Main Container */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 sm:px-12 pt-[100px] md:pt-[110px] pb-8 relative z-10 flex flex-col justify-center">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 16, scale: 0.995 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={pageRevealTransition}
          className="flex flex-col"
        >

        {/* VIEW 1: INDEX / HOME - Tailored for PM Intern candidate (澶т笁) */}
        {activeTab === "index" && (
          <div className="flex flex-col gap-16 z-10 animate-[fadeIn_0.5s_ease-out]" id="view-index">
            
            {/* Part 1: Hero Self-Introduction with Integrated Canvas Background */}
              <div className="relative py-12 sm:py-20 px-6 sm:px-12 rounded-[2.5rem] bg-brand-card/20 border border-neutral-200/20 overflow-hidden flex flex-col justify-center items-center text-center gap-6 md:gap-8 z-10 min-h-[460px]">
               
               {/* Subtle background canvas drifts and connects dynamically */}
               {/* Centered Profile Content - Managed by Framer Motion for sequential load */}
              <motion.div 
                initial="hidden"
                animate="visible"
                variants={heroContainerVariants}
                className="max-w-3xl flex flex-col items-center gap-6 z-10 pointer-events-auto"
              >
                {/* Top Span: PRODUCT INTERN 路 BUILDER 路 EXPLORER styled like image */}
                <motion.div 
                  variants={heroItemVariants}
                  className="text-[10px] sm:text-[11px] tracking-[0.45em] uppercase text-neutral-400 font-bold"
                >
                  PRODUCT THINKING &middot; TECH EXECUTION &middot; CASE NARRATIVE
                </motion.div>
                
                {/* Chinese Name + English Name stacked directly below */}
                <div className="relative text-center flex flex-col items-center">
                  <span className="absolute -top-12 left-1/2 -translate-x-1/2 text-[120px] font-serif font-bold text-[var(--text-charcoal)]/[0.015] select-none pointer-events-none">
                    PORTFOLIO
                  </span>
                  
                  {/* Chinese Name: pop out character-by-character */}
                  <h1 className="text-6xl sm:text-7xl lg:text-8xl font-serif font-medium text-neutral-800 tracking-wide select-none flex items-center justify-center gap-2">
                    {["王", "逸", "啸"].map((char, index) => (
                      <motion.span
                        key={index}
                        custom={index}
                        variants={heroCharVariants}
                        initial="hidden"
                        animate="visible"
                        className="inline-block"
                        style={{ fontFamily: 'Georgia, "Noto Serif SC", "STSong", "Songti SC", serif' }}
                      >
                        {char}
                      </motion.span>
                    ))}
                  </h1>

                  {/* English name located directly below it */}
                  <motion.div 
                    variants={heroItemVariants}
                    className="text-lg sm:text-xl text-neutral-500 font-light tracking-[0.1em] mt-3"
                    style={{ fontFamily: '"Inter", "Space Grotesk", sans-serif' }}
                  >
                    Yixiao Wang
                  </motion.div>
                </div>

                {/* Pill Badges - Translated to English in clean, comfortable botanical green and soft yellow accents */}
                <motion.div 
                  variants={heroItemVariants}
                  className="flex flex-wrap justify-center gap-3 mt-1"
                >
                  <span className="px-5 py-1.5 rounded-full text-xs font-semibold bg-[var(--primary-light)] border border-[var(--primary-color)]/20 text-[var(--primary-color)] shadow-sm hover:bg-[var(--primary-hover)] transition-all">
                    Product Strategy & Case Study
                  </span>
                  <span className="px-5 py-1.5 rounded-full text-xs font-semibold bg-[var(--primary-light)] border border-[var(--primary-color)]/20 text-[var(--primary-color)] shadow-sm hover:bg-[var(--primary-hover)] transition-all">
                    MVP Scope & Flow Design
                  </span>
                  <span className="px-5 py-1.5 rounded-full text-xs font-semibold bg-[var(--primary-light)] border border-[var(--primary-color)]/20 text-[var(--primary-color)] shadow-sm hover:bg-[var(--primary-hover)] transition-all">
                    Frontend Execution Capability
                  </span>
                </motion.div>

                {/* Clean, elegant minimal description paragraph */}
                <motion.p 
                  variants={heroItemVariants}
                  className="max-w-xl text-[12.5px] text-neutral-600 leading-relaxed font-light text-center mt-2"
                >
                  前端出身，正在转向产品经理方向。关注 AI 工具、学习产品和真实交互验证，也习惯用代码把方案跑通，把抽象判断变成可以讨论的体验。
                </motion.p>

                {/* Three Clean Stats/Metrics Cards (exactly like the reference image layout) */}
                <motion.div 
                  variants={heroItemVariants}
                  className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-2xl mt-4 px-4"
                >
                  <div className="bg-brand-card/90 border border-neutral-200/40 rounded-2xl p-4 flex items-center gap-4 shadow-sm hover:shadow-md transition-all duration-300">
                    <div className="p-2.5 rounded-xl bg-[var(--primary-light)] text-[var(--primary-color)]">
                      <Layers size={18} />
                    </div>
                    <div className="text-left">
                      <div className="text-lg font-bold text-neutral-800">3 个产品案例</div>
                      <div className="text-[10px] text-neutral-400 font-medium font-mono">可完整讲述的 PM 项目</div>
                    </div>
                  </div>
                  <div className="bg-brand-card/90 border border-neutral-200/40 rounded-2xl p-4 flex items-center gap-4 shadow-sm hover:shadow-md transition-all duration-300">
                    <div className="p-2.5 rounded-xl bg-[var(--primary-light)] text-[var(--primary-color)]">
                      <FileText size={18} />
                    </div>
                    <div className="text-left">
                      <div className="text-lg font-bold text-neutral-800">3 篇思考</div>
                      <div className="text-[10px] text-neutral-400 font-medium font-mono">围绕 PM 判断的短文</div>
                    </div>
                  </div>
                  <div className="bg-brand-card/90 border border-neutral-200/40 rounded-2xl p-4 flex items-center gap-4 shadow-sm hover:shadow-md transition-all duration-300">
                    <div className="p-2.5 rounded-xl bg-[var(--primary-light)] text-[var(--primary-color)]">
                      <Github size={18} />
                    </div>
                    <div className="text-left">
                      <div className="text-lg font-bold text-neutral-800">5 个前端作品</div>
                      <div className="text-[10px] text-neutral-400 font-medium font-mono">技术落地能力证据</div>
                    </div>
                  </div>
                </motion.div>

                {/* Platforms & Connections - Beautiful clean circular buttons + resume action like reference */}
                <motion.div 
                  variants={heroItemVariants}
                  className="flex items-center justify-center gap-3.5 mt-4" 
                  id="platforms-grid"
                >
                  <a 
                    href="https://github.com/Ddayisigi" 
                    target="_blank" 
                    rel="noreferrer referrerPolicy"
                    className="p-3 bg-brand-card hover:bg-brand-primary-light border border-neutral-200/60 hover:border-brand-primary/30 rounded-full shadow-sm hover:shadow-md transition-all duration-300 text-neutral-600 hover:text-brand-primary"
                    title="GitHub 主页"
                  >
                    <Github size={16} />
                  </a>
                  <a 
                    href="https://wangyixiao2023.github.io/game-hub" 
                    target="_blank" 
                    rel="noreferrer referrerPolicy"
                    className="p-3 bg-brand-card hover:bg-brand-primary-light border border-neutral-200/60 hover:border-brand-primary/30 rounded-full shadow-sm hover:shadow-md transition-all duration-300 text-neutral-600 hover:text-brand-primary"
                    title="查看前端作品"
                  >
                    <ExternalLink size={16} />
                  </a>
                  <a 
                    href="mailto:18670226210@163.com" 
                    className="p-3 bg-brand-card hover:bg-brand-primary-light border border-neutral-200/60 hover:border-brand-primary/30 rounded-full shadow-sm hover:shadow-md transition-all duration-300 text-neutral-600 hover:text-brand-primary"
                    title="邮件联系"
                  >
                    <Mail size={16} />
                  </a>
                  <button 
                    onClick={() => handlePrimaryTabChange("resume")}
                    className="px-5 py-2.5 bg-brand-primary hover:opacity-90 text-white rounded-full text-xs transition-all duration-300 flex items-center gap-2 shadow-md hover:shadow-lg font-medium"
                  >
                    <FileText size={13} />
                    <span>查看简历与联系方式</span>
                  </button>
                </motion.div>

                {/* Interactive mouse scroll indicator at bottom */}
                <motion.div 
                  variants={heroItemVariants}
                  className="flex flex-col items-center gap-1.5 text-[8px] tracking-[0.3em] text-brand-primary/60 font-bold uppercase mt-6 pointer-events-none"
                >
                  <span>SCROLL</span>
                  <div className="w-4 h-7 rounded-full border border-brand-primary/30 flex justify-center p-1">
                    <motion.div 
                      animate={{ y: [0, 6, 0] }}
                      transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                      className="w-1 h-1.5 bg-brand-primary rounded-full"
                    />
                  </div>
                </motion.div>
              </motion.div>

            </div>

            {/* Part 2: Featured Projects Section */}
            <div className="flex flex-col gap-6 pt-10 border-t border-neutral-200/40">
              <div className="flex justify-between items-end">
                <div>
                  <div className="text-[9px] uppercase tracking-widest font-mono text-neutral-400 font-bold mb-1.5">Selected Cases</div>
                  <h3 className="text-2xl font-serif italic text-neutral-800">精选产品案例</h3>
                </div>
                <button 
                  onClick={() => handlePrimaryTabChange("product")}
                  className="text-[10px] uppercase tracking-widest text-neutral-600 hover:text-neutral-800 transition-all font-bold flex items-center gap-1 hover:underline"
                >
                    <span>查看全部案例</span>
                  <ArrowRight size={11} />
                </button>
              </div>

              {/* Grid listing top 3 Product Cases - smaller, simpler and cleaner cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {featuredProductProjects.map((p) => (
                  <div 
                    key={p.id}
                    onClick={() => {
                      startTransition(() => {
                        setFocusedProjectId(p.id);
                        handlePrimaryTabChange("product");
                      });
                    }}
                    className="bg-brand-card/80 border border-neutral-200/50 hover:border-neutral-400 rounded-xl p-5 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between cursor-pointer group relative overflow-hidden"
                  >
                    <div className="flex flex-col gap-2">
                      <div className="flex justify-between items-center text-[9px] font-mono tracking-wider text-neutral-400 uppercase font-bold">
                        <span>{p.category}</span>
                        <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: activePalette.primaryMedium }}></span>
                      </div>
                      
                      <h4 className="text-sm font-serif italic font-medium text-neutral-800 group-hover:text-neutral-900 transition-colors">
                        {p.title}
                      </h4>
                      
                      <p className="text-[11px] text-[var(--text-charcoal)]/65 line-clamp-3 leading-relaxed">
                        {p.description}
                      </p>
                    </div>

                    <div className="pt-3 mt-4 border-t border-neutral-100 flex justify-between items-center">
                      <div className="text-[10px] text-[var(--text-charcoal)]/50 font-mono">
                        {p.metrics.split("|")[0]}
                      </div>
                      <span className="text-[9px] font-mono uppercase tracking-widest text-neutral-400 group-hover:text-neutral-800 flex items-center gap-0.5 font-bold">
                        拆解 <ChevronRight size={10} />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Part 3: Motivational Quote Carousel */}
            <RotatingQuote />

          </div>
        )}

        {/* VIEW 2 & 3: GALLERY VIEW */}
        {(activeTab === "product" || activeTab === "frontend") && (
          <div className="flex flex-col gap-8 z-10 animate-[fadeIn_0.5s_ease-out]" id="view-gallery">
            
            {/* Header and Category Switcher */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 border-b border-[var(--text-charcoal)]/10 pb-6">
              <div>
                <div className="flex items-center gap-3 text-[10px] tracking-widest uppercase text-[var(--text-charcoal)]/50 font-mono font-bold mb-2">
                  <Briefcase size={11} />
                  <span>
                      {activeTab === "product" ? "产品代表案例 / Product Case Study" : "前端技术橱窗 / Frontend Engineering"}
                  </span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-serif italic text-neutral-800 tracking-tight">
                  {activeTab === "product" ? "产品实践与商业闭环。" : "前端开发与交互工程。"}
                </h2>
              </div>

              {/* Fanning Category Toggle Panel */}
              <div className="flex flex-wrap items-center gap-3">
                {/* Layout Switcher (Fanning Deck vs Grid) */}
                <div className="bg-neutral-200/30 p-1 rounded-full flex gap-1 border border-neutral-300/20 text-[10px] tracking-widest uppercase font-bold">
                  <button
                    onClick={() => setIsGridView(false)}
                    className={`px-4 py-2.5 rounded-full transition-all duration-300 flex items-center gap-1.5 ${
                      !isGridView
                        ? "bg-brand-primary text-white shadow-sm"
                        : "text-neutral-500 hover:text-brand-primary"
                    }`}
                    id="layout-deck-btn"
                  >
                    <Sliders size={10} />
                    <span>交互卡牌</span>
                  </button>
                  <button
                    onClick={() => setIsGridView(true)}
                    className={`px-4 py-2.5 rounded-full transition-all duration-300 flex items-center gap-1.5 ${
                      isGridView
                        ? "bg-brand-primary text-white shadow-sm"
                        : "text-neutral-500 hover:text-brand-primary"
                    }`}
                    id="layout-grid-btn"
                  >
                    <Grid size={10} />
                    <span>九宫网格</span>
                  </button>
                </div>

                {/* Fan Spread/Stack Configurer */}
                {!isGridView && (
                  <button
                    onClick={() => setIsSpread(prev => !prev)}
                    className="px-4 py-3 rounded-full bg-brand-card hover:bg-brand-primary-light border border-neutral-200 hover:border-brand-primary/30 text-neutral-600 hover:text-brand-primary text-[9px] tracking-widest uppercase font-bold transition-all flex items-center gap-2 shadow-sm"
                    title={isSpread ? "收起卡片层叠" : "展开卡片扇形"}
                  >
                    <Sliders size={10} />
                    <span>{isSpread ? "收起层叠" : "扇形展开"}</span>
                  </button>
                )}
              </div>
            </div>

            {isGridView ? (
              /* Nine-box grid overview */
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-[fadeIn_0.5s_ease-out] w-full" id="grid-projects-overview">
                {currentCategoryProjects.map((p, idx) => {
                  const isCurrentFocused = focusedProjectId === p.id;
                  return (
                    <div
                      key={p.id}
                      onClick={() => {
                        startTransition(() => {
                          setFocusedProjectId(p.id);
                        });
                      }}
                      className={`group bg-brand-card/95 border rounded-2xl p-6 flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 transition-all duration-500 relative overflow-hidden cursor-pointer ${
                        isCurrentFocused 
                          ? "ring-4 ring-brand-primary/10 shadow-md" 
                          : "border-neutral-200/80 shadow-sm"
                      }`}
                      style={{
                        backgroundImage: `radial-gradient(circle at 90% 10%, ${paletteGlowSoft} 0%, rgba(255,255,255,0) 65%)`,
                        borderColor: isCurrentFocused ? activePalette.primary : hexToRgba(activePalette.primary, 0.16),
                        boxShadow: isCurrentFocused
                          ? `0 20px 40px ${hexToRgba(activePalette.primary, 0.14)}`
                          : `0 10px 24px ${hexToRgba(activePalette.primaryMedium, 0.08)}`
                      }}
                      id={`grid-card-${p.id}`}
                    >
                      {/* Interactive hover background visualizer */}
                      <div className="absolute inset-0 bg-neutral-50/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                      {/* Header row */}
                      <div className="flex justify-between items-start mb-4">
                        <span className="text-[9px] uppercase tracking-widest text-[var(--text-charcoal)]/50 font-mono font-bold bg-neutral-100/80 px-2.5 py-1 rounded-full border border-neutral-200/20">
                          {p.category}
                        </span>
                        <span className="text-xs font-mono font-bold text-neutral-400">
                          0{idx + 1}
                        </span>
                      </div>

                      {/* Body Content */}
                      <div className="flex-1 flex flex-col gap-2 mb-5">
                        <h3 className="text-lg font-serif italic text-neutral-800 leading-snug group-hover:text-neutral-900 transition-colors">
                          {p.title}
                        </h3>
                        <p className="text-[10.5px] font-sans text-neutral-500 italic font-medium leading-normal">
                          {p.subtitle}
                        </p>
                        <p className="text-xs text-[var(--text-charcoal)]/70 line-clamp-3 leading-relaxed mt-1">
                          {p.description}
                        </p>
                        
                        {/* Compact Role Badge */}
                        <div className="mt-3 inline-flex self-start text-[9px] text-[var(--text-charcoal)]/60 bg-[var(--text-charcoal)]/5 px-2.5 py-1 rounded-lg font-mono font-bold">
                          角色 / {p.role}
                        </div>
                      </div>

                      {/* Footer Row */}
                      <div className="pt-4 border-t border-neutral-100 flex flex-col gap-3">
                        <div className="flex justify-between items-center text-[10px]">
                          <div className="flex flex-col gap-0.5">
                            <span className="text-[8px] text-[var(--text-charcoal)]/40 uppercase tracking-widest font-mono font-bold">
                              {p.metricsLabel}
                            </span>
                            <span className="text-[10.5px] text-neutral-800 font-bold font-serif italic flex items-center gap-1">
                              <Sparkles size={9} className="text-neutral-400" />
                              {p.metrics.split("|")[0]}
                            </span>
                          </div>
                          
                          {/* Like reaction */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleLike(p.id, e);
                            }}
                            className={`p-2 border rounded-full transition-all duration-300 flex items-center gap-1 ${
                              likedList.includes(p.id) 
                                ? "bg-red-50 border-red-200 text-red-500" 
                                : "border-neutral-200 text-neutral-400 hover:text-red-500 hover:bg-neutral-50"
                            }`}
                            title="点赞"
                          >
                            <Heart size={10} fill={likedList.includes(p.id) ? "currentColor" : "none"} />
                            <span className="text-[9px] font-mono font-bold">{likes[p.id]}</span>
                          </button>
                        </div>

                        {/* Interactive trigger grid */}
                        <div className="grid grid-cols-2 gap-2 mt-1">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              startTransition(() => {
                                setFocusedProjectId(p.id);
                              });
                            }}
                            className={`py-2 text-[9px] uppercase tracking-widest font-bold rounded-lg transition-all font-mono border text-center ${
                              isCurrentFocused
                                ? "bg-brand-primary text-white border-brand-primary"
                                : "bg-brand-card text-neutral-600 border-neutral-200 hover:text-brand-primary hover:border-brand-primary/30"
                            }`}
                          >
                            {isCurrentFocused ? "已聚焦此案" : "聚焦此案"}
                          </button>
                          
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                               startTransition(() => {
                                 setSelectedDetailProject(p);
                               });
                            }}
                            className="py-2 bg-neutral-100 hover:bg-brand-primary-light hover:text-brand-primary text-[var(--text-charcoal)] border border-transparent hover:border-brand-primary/20 text-[9px] uppercase tracking-widest font-bold rounded-lg transition-all font-mono text-center flex items-center justify-center gap-1"
                          >
                            <span>案例拆解</span>
                            <ChevronRight size={10} />
                          </button>
                        </div>
                      </div>

                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column: Interactive Fanning Cards (5 Cols) */}
              <div className="lg:col-span-5 flex flex-col items-center justify-start py-8 relative bg-neutral-100/40 rounded-3xl border border-neutral-200/30 min-h-[480px]">
                
                {/* Decorative pivot point for fan visualization */}
                  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 pointer-events-none opacity-50">
                    <div className="w-2.5 h-2.5 rounded-full animate-pulse" style={{ backgroundColor: activePalette.primaryMedium }}></div>
                    <div className="text-[8px] font-mono tracking-widest uppercase text-[var(--text-charcoal)]/45">扇形轴心 PIN</div>
                  </div>

                {/* The Fanning Stack */}
                <div className="relative w-full max-w-[340px] h-[390px] mx-auto flex items-center justify-center">
                  {/* Left / Right Sliding Buttons - highly accessible for mobile and desk */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePrevProject();
                    }}
                    className="absolute -left-6 md:-left-12 top-1/2 -translate-y-1/2 z-[60] w-12 h-12 rounded-full bg-brand-card/95 text-[var(--text-charcoal)] border border-neutral-200/80 shadow-xl flex items-center justify-center transition-all duration-300 hover:scale-115 active:scale-90 hover:bg-brand-card hover:text-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/35"
                    title="上一个案例"
                    id="slider-prev-btn"
                  >
                    <ChevronLeft size={20} className="stroke-[2.5]" />
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleNextProject();
                    }}
                    className="absolute -right-6 md:-right-12 top-1/2 -translate-y-1/2 z-[60] w-12 h-12 rounded-full bg-brand-card/95 text-[var(--text-charcoal)] border border-neutral-200/80 shadow-xl flex items-center justify-center transition-all duration-300 hover:scale-115 active:scale-90 hover:bg-brand-card hover:text-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/35"
                    title="下一个案例"
                    id="slider-next-btn"
                  >
                    <ChevronRight size={20} className="stroke-[2.5]" />
                  </button>

                  {currentCategoryProjects.map((p, idx, arr) => {
                    const isFocused = focusedProjectId === p.id;
                    const diff = idx - (arr.length - 1) / 2; // dynamically centered
                    
                    // Rotations & translates calculated for physical "fanning out" effect
                    const angle = isFocused ? 0 : (isSpread ? diff * 10 : diff * 2.5);
                    const shiftX = isFocused ? 0 : (isSpread ? diff * 45 : diff * 4);
                    const shiftY = isFocused ? -20 : (isSpread ? Math.abs(diff) * 6 : diff * 2);
                    const zIndexVal = isFocused ? 50 : 20 - idx;

                    return (
                      <div
                        key={p.id}
                        onClick={() => {
                          startTransition(() => {
                            setFocusedProjectId(p.id);
                          });
                        }}
                        onMouseEnter={() => isFocused && setIsHovered(true)}
                        onMouseLeave={() => setIsHovered(false)}
                        className={`absolute w-[265px] sm:w-[285px] h-[360px] rounded-2xl p-6 flex flex-col justify-between cursor-pointer select-none transition-all duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden shadow-lg border ${
                          isFocused 
                            ? "bg-brand-card scale-[1.04] ring-4 ring-brand-primary/10" 
                            : "bg-brand-card/95 scale-[0.96] shadow-neutral-400/5 hover:ring-2 hover:ring-brand-primary/10"
                        }`}
                        style={{
                          transform: `translateX(${shiftX}px) translateY(${shiftY + (isFocused && isHovered ? -15 : 0)}px) rotate(${angle}deg)`,
                          zIndex: zIndexVal,
                          backgroundImage: `radial-gradient(circle at 80% 20%, ${paletteGlowSoft} 0%, rgba(255,255,255,0) 75%)`,
                          borderColor: isFocused ? activePalette.primary : hexToRgba(activePalette.primary, 0.14),
                          boxShadow: isFocused
                            ? `0 26px 60px ${hexToRgba(activePalette.primary, 0.16)}`
                            : `0 14px 30px ${hexToRgba(activePalette.primaryMedium, 0.08)}`
                        }}
                        id={`fan-card-${p.id}`}
                      >
                        {/* Top Metadata */}
                        <div className="flex justify-between items-start">
                          <span className="text-[9px] uppercase tracking-widest text-[var(--text-charcoal)]/40 font-mono font-bold">
                            {p.category}
                          </span>
                          <span className="text-xs font-mono font-bold px-2 py-0.5 bg-neutral-100 rounded text-[var(--text-charcoal)]/60">
                            0{idx + 1}
                          </span>
                        </div>

                        {/* Title and Short Description */}
                        <div className="my-auto flex flex-col gap-2">
                          <h3 className="text-lg sm:text-xl font-serif italic text-neutral-800 leading-tight">
                            {p.title.split(":")[0]}
                          </h3>
                          <div className="text-[11px] font-sans text-[var(--text-charcoal)]/60 leading-tight">
                            {p.subtitle}
                          </div>
                          <p className="text-xs text-[var(--text-charcoal)]/70 line-clamp-3 mt-1.5 leading-relaxed">
                            {p.description}
                          </p>
                        </div>

                        {/* Prominent Core Metric Artifact */}
                        <div className="pt-3 border-t border-neutral-100 flex flex-col gap-1">
                          <div className="text-[8px] text-[var(--text-charcoal)]/40 uppercase tracking-widest font-mono font-bold">
                            {p.metricsLabel}
                          </div>
                          <div className="text-xs text-neutral-800 font-bold tracking-tight font-serif italic flex items-center gap-1">
                            <Sparkles size={10} className="text-neutral-500" />
                            <span>{p.metrics}</span>
                          </div>
                        </div>

                        {/* Focused indicator badge */}
                        {isFocused && (
                          <div className="absolute top-2 right-12 text-[7px] bg-brand-primary text-white font-mono uppercase font-bold px-1.5 py-0.5 rounded tracking-widest animate-pulse shadow-sm">
                            ACTIVE Focus
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Micro instructions under fanning stack */}
                <div className="text-[9.5px] text-[var(--text-charcoal)]/40 font-mono text-center tracking-wider max-w-xs px-6 mt-4 leading-normal">
                  点击卡片或使用两侧按钮快速切换。调整顶部滑杆可以展开或收拢扇形，模拟实体卡牌被推开的阻尼感。
                </div>
              </div>

              {/* Right Column: High-Density Bento Detail Viewer (7 Cols) */}
              <div className="lg:col-span-7 flex flex-col gap-6 z-10">
                <div
                  key={focusedProject.id}
                  className="bg-brand-card/95 glass rounded-3xl p-6 sm:p-8 border border-neutral-200/50 flex flex-col gap-6 relative shadow-lg transition-all duration-500 animate-[fadeIn_0.4s_ease-out] will-change-transform"
                >
                      {/* Ambient dynamic accent backdrop */}
                      <div 
                        className="absolute inset-0 rounded-3xl pointer-events-none opacity-[0.035] transition-all"
                        style={{
                          background: `radial-gradient(circle at 50% 50%, ${paletteGlowSurface} 0%, transparent 80%)`
                        }}
                      />

                      {/* Header Segment */}
                      <div className="flex flex-col sm:flex-row justify-between items-start gap-4 pb-4 border-b border-neutral-200/40">
                        <div>
                          <div className="flex items-center gap-2 text-[9px] uppercase tracking-widest text-[var(--text-charcoal)]/40 font-mono font-bold mb-1">
                            <span>{focusedProject.category}</span>
                            <span>/</span>
                            <span className="text-neutral-500 font-sans">{focusedProject.type === "product" ? "产品经理代表案例" : "前端技术橱窗"}</span>
                          </div>
                          <h3 className="text-2xl sm:text-3xl font-serif italic text-neutral-800 leading-tight">
                            {focusedProject.title}
                          </h3>
                          <p className="text-xs text-neutral-500 font-serif mt-1 italic">{focusedProject.subtitle}</p>
                        </div>

                        {/* Interactive dynamic visual shape representation based on model definition */}
                        <div className="w-14 h-14 rounded-full border border-neutral-200 flex items-center justify-center bg-neutral-50 relative overflow-hidden self-end sm:self-auto shrink-0">
                          {focusedProject.svgShape === "user-centric" && (
                            <div className="absolute inset-2 rounded-full border-2 border-neutral-300 border-dashed animate-[spin_10s_linear_infinite]"></div>
                          )}
                          {focusedProject.svgShape === "system-mesh" && (
                            <div className="grid grid-cols-2 gap-1 p-2 w-full h-full opacity-60">
                              <div className="border border-neutral-400 rounded-full"></div>
                              <div className="border border-neutral-400 rounded-full bg-neutral-400"></div>
                              <div className="border border-neutral-400 rounded-full bg-neutral-400"></div>
                              <div className="border border-neutral-400 rounded-full"></div>
                            </div>
                          )}
                          {focusedProject.svgShape === "data-loop" && (
                            <div className="w-6 h-6 border-2 border-neutral-400 border-t-transparent rounded-full animate-[spin_2.5s_linear_infinite]"></div>
                          )}
                          {focusedProject.svgShape === "growth-curve" && (
                            <svg className="w-8 h-8 text-neutral-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M3 17c5-5 5-9 10-9s5 4 8 4" strokeDasharray="3 3" />
                              <circle cx="13" cy="8" r="2" fill="currentColor" />
                            </svg>
                          )}
                          {focusedProject.svgShape === "canvas-art" && (
                            <div className="absolute w-8 h-8 rounded-xl rotate-45 animate-pulse" style={{ backgroundColor: hexToRgba(activePalette.primary, 0.08) }}></div>
                          )}
                          {focusedProject.svgShape === "audio-node" && (
                            <div className="flex items-end gap-0.5 h-6">
                              <div className="w-1 bg-neutral-400 h-2 animate-[pulse_1s_infinite]"></div>
                              <div className="w-1 bg-neutral-400 h-5 animate-[pulse_1.2s_infinite]"></div>
                              <div className="w-1 bg-neutral-400 h-3 animate-[pulse_0.8s_infinite]"></div>
                            </div>
                          )}
                          <span className="text-[7px] font-mono text-neutral-400 absolute bottom-1">SHAPE</span>
                        </div>
                      </div>

                      {/* Description Summary Paragraph */}
                      <p className="text-xs text-neutral-600 leading-relaxed font-sans">
                        {focusedProject.longText}
                      </p>

                      {/* Prominent Impact Box */}
                      <div className="p-4 rounded-2xl bg-neutral-100/60 border border-neutral-200/30 flex justify-between items-center">
                        <div>
                          <div className="text-[8px] text-[var(--text-charcoal)]/40 uppercase tracking-widest font-mono font-bold">{focusedProject.metricsLabel}</div>
                          <div className="text-xl font-serif italic text-neutral-800 mt-1">{focusedProject.metrics}</div>
                        </div>
                        <div className="px-3 py-1 bg-brand-primary-light text-brand-primary text-[10px] rounded-lg font-mono font-bold border border-brand-primary/20">
                          指标已验证
                        </div>
                      </div>

                      {/* PM Execution Responsibilities List (Solves visual clarity requested by user) */}
                      <div className="flex flex-col gap-3">
                        <div className="text-[9px] uppercase tracking-widest text-[var(--text-charcoal)]/40 font-mono font-bold flex items-center gap-1.5">
                          <Sliders size={10} className="text-neutral-500" />
                          <span>主导职责与落地成果拆解 (My Execution Core)</span>
                        </div>
                        
                        <div className="flex flex-col gap-2.5">
                          <div className="text-xs font-bold text-neutral-800 bg-neutral-50 px-3 py-1.5 rounded-lg border border-neutral-100">
                            角色定位: {focusedProject.role}
                          </div>
                          <ul className="flex flex-col gap-2 text-xs text-neutral-600 pl-1.5">
                            {focusedProject.roleDetails.map((detail, idx) => (
                              <li key={idx} className="flex gap-2.5 items-start">
                                <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 shrink-0"></span>
                                <span>{detail}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Technology Stack & Growth Loop Info */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-neutral-200/40">
                        <div>
                          <div className="text-[9px] uppercase tracking-widest text-neutral-400 font-mono font-bold mb-1.5">技术栈与关键机制</div>
                          <div className="font-mono text-[10px] bg-neutral-50 border border-neutral-200/30 px-3 py-2 rounded-xl text-neutral-600">
                            {focusedProject.techStack}
                          </div>
                        </div>
                        <div>
                          <div className="text-[9px] uppercase tracking-widest text-neutral-400 font-mono font-bold mb-1.5">闭环价值沉淀</div>
                          <p className="text-[11px] text-[var(--text-charcoal)]/60 leading-normal">
                            <span className="font-bold text-neutral-700">用户价值</span> {focusedProject.userValue}
                          </p>
                        </div>
                      </div>

                      {/* Actions row */}
                      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-2 mt-2">
                        <div className="flex items-center gap-3">
                          <button
                            onClick={(e) => handleLike(focusedProject.id, e)}
                            className="flex items-center gap-2 text-[10.5px] px-3.5 py-2 rounded-xl border border-neutral-200 hover:border-neutral-300 text-neutral-600 hover:text-red-500 font-mono transition-all bg-brand-card"
                              title="点赞这个案例"
                          >
                            <Heart size={11} fill={likedList.includes(focusedProject.id) ? "#ef4444" : "none"} className={likedList.includes(focusedProject.id) ? "text-red-500 scale-110" : "currentColor"} />
                            <span>支持此成果</span>
                            <span className="font-bold text-[var(--text-charcoal)]/40 border-l border-neutral-200 pl-1.5 ml-0.5">{likes[focusedProject.id]}</span>
                          </button>
                          {focusedProject.projectUrl && (
                            <a
                              href={focusedProject.projectUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="flex items-center gap-2 text-[10.5px] px-3.5 py-2 rounded-xl border border-neutral-200 hover:border-neutral-300 text-neutral-600 hover:text-brand-primary font-mono transition-all bg-brand-card"
                              title={focusedProject.projectUrlLabel ?? "打开项目链接"}
                            >
                              <ExternalLink size={11} />
                              <span>{focusedProject.projectUrlLabel ?? "项目链接"}</span>
                            </a>
                          )}
                        </div>

                        <button
                          onClick={() => {
                            startTransition(() => {
                              setSelectedDetailProject(focusedProject);
                            });
                          }}
                          className="w-full sm:w-auto px-5 py-2.5 bg-brand-primary text-white text-[10px] font-bold uppercase tracking-widest hover:opacity-90 rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 group"
                        >
                          <span>浏览深度产品长文</span>
                          <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                      </div>
                </div>
              </div>
            </div>
          )}
          </div>
        )}

        {/* VIEW 4: RESUME VIEW */}
        {activeTab === "resume" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-[fadeIn_0.5s_ease-out]" id="view-resume">
            
            {/* Left Bio Column */}
            <div className="lg:col-span-4 flex flex-col gap-6">
              <div className="relative p-6 rounded-3xl bg-brand-card border border-neutral-200/60 shadow-sm flex flex-col items-center text-center gap-4">
                <div className="relative">
                  <div className="relative h-24 w-24 overflow-hidden rounded-full border border-white/85 shadow-lg ring-4 ring-brand-primary/12">
                    <img
                      src={AVATAR_IMAGE_SRC}
                      alt="王逸啸头像"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-1 -right-1 bg-brand-primary text-white rounded-full px-2.5 py-0.5 border border-white text-[8px] tracking-widest font-mono uppercase font-bold shadow-sm animate-pulse">
                    ACTIVE
                  </div>
                </div>

                <div>
                <h3 className="text-xl font-serif italic text-neutral-800">王逸啸 / Yixiao</h3>
                  <p className="text-[10px] text-brand-primary tracking-wider uppercase font-mono font-bold mt-1 bg-brand-primary-light px-2.5 py-1 rounded-full border border-brand-primary/15">
                    产品经理实习方向
                  </p>
                </div>

                <p className="text-xs text-[var(--text-charcoal)]/70 leading-relaxed font-light">
                  前端背景，正在转向产品经理方向。关注 AI 工具、学习产品、信息结构和交互落地，也擅长用 Demo 把方案跑通。
                </p>

                <div className="w-full border-t border-neutral-100 pt-4 flex flex-col gap-2.5 text-xs text-neutral-600 font-mono text-left">
                  <div className="flex items-center gap-2">
                    <Mail size={12} className="text-neutral-400 shrink-0" />
                    <span className="truncate">18670226210@163.com</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={12} className="text-neutral-400 shrink-0" />
                    <span>中国，长沙</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Briefcase size={12} className="text-neutral-400 shrink-0" />
                    <span>求职目标：产品经理实习生</span>
                  </div>
                </div>
              </div>

              {/* Skill highlights panel */}
              <div className="p-6 bg-brand-card border border-neutral-200/60 rounded-3xl shadow-sm flex flex-col gap-3">
                <div className="text-[9px] uppercase tracking-widest font-mono text-neutral-400 font-bold">技能清单 / Core Competencies</div>
                <div className="flex flex-wrap gap-1.5">
                  {["PRD 撰写", "竞品分析", "用户增长模型", "高保真原型", "Web Audio API", "D3.js 数据流", "Canvas 渲染", "敏捷迭代"].map((skill) => (
                    <span key={skill} className="px-2.5 py-1 bg-neutral-50 border border-neutral-200/40 rounded-lg text-[10px] text-neutral-600 font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Details Column */}
            <div className="lg:col-span-8 flex flex-col gap-8">
              {/* Education section */}
              <div className="bg-brand-card/80 border border-neutral-200/40 rounded-3xl p-6 shadow-sm">
                <h3 className="text-sm uppercase tracking-widest font-mono font-bold text-neutral-400 mb-4 flex items-center gap-2">
                  <Award size={13} className="text-brand-primary" />
                  <span>教育背景 / Education</span>
                </h3>
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-sm font-bold text-neutral-800">本科在读</h4>
                    <p className="text-xs text-neutral-500 mt-1">计算机相关背景 / 持续补足产品分析、原型与案例表达能力</p>
                  </div>
                    <span className="text-[10px] font-mono text-neutral-400">在读</span>
                </div>
              </div>

              {/* Experience section */}
              <div className="bg-brand-card/80 border border-neutral-200/40 rounded-3xl p-6 shadow-sm flex flex-col gap-6">
                <h3 className="text-sm uppercase tracking-widest font-mono font-bold text-neutral-400 flex items-center gap-2">
                  <Briefcase size={13} className="text-brand-primary" />
                  <span>主导实践与研究 / Project Practice</span>
                </h3>

                <div className="flex flex-col gap-6 divide-y divide-neutral-100">
                  <div className="flex flex-col gap-2">
                    <div className="flex justify-between items-center">
                      <h4 className="text-sm font-bold text-neutral-800">卷猫助手 / 产品设计与 Demo 验证</h4>
                      <span className="text-[10px] font-mono text-neutral-400">产品项目</span>
                    </div>
                    <p className="text-xs text-[var(--text-charcoal)]/70 leading-relaxed font-light">
                      拆解老师出题与学生复习链路，收束为上传资料、生成试卷、进入答题和查看报告四步闭环，并用可交互 Demo 验证 MVP 是否成立。                    </p>
                  </div>

                  <div className="flex flex-col gap-2 pt-4">
                    <div className="flex justify-between items-center">
                      <h4 className="text-sm font-bold text-neutral-800">AI 对话助手 / 产品设计与 React 原型</h4>
                      <span className="text-[10px] font-mono text-neutral-400">产品项目</span>
                    </div>
                    <p className="text-xs text-[var(--text-charcoal)]/70 leading-relaxed font-light">
                      围绕资料问答场景设计上传、解析、提问、历史会话和上下文恢复机制，重点优化首屏速度、文件状态表达和连续追问体验。                    </p>
                  </div>

                  <div className="flex flex-col gap-2 pt-4">
                    <div className="flex justify-between items-center">
                      <h4 className="text-sm font-bold text-neutral-800">校园信息分析 / 场景拆解与机会判断</h4>
                      <span className="text-[10px] font-mono text-neutral-400">分析项目</span>
                    </div>
                    <p className="text-xs text-[var(--text-charcoal)]/70 leading-relaxed font-light">
                      聚焦学生在社区里获取考研和实习信息时的可信度问题，把模糊的信息消费过程拆成搜索、筛选、验证、收藏和决策五个动作。                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* VIEW 5: THINKING VIEW */}
        {activeTab === "blog" && (
          <div className="flex flex-col gap-8 z-10 animate-[fadeIn_0.5s_ease-out]" id="view-blog">
            {selectedBlog ? (
              /* Blog Detail Mode */
              <div className="bg-brand-card/95 border border-neutral-200/50 rounded-3xl p-6 sm:p-8 flex flex-col gap-6 relative shadow-lg">
                <button
                  onClick={() => setSelectedBlog(null)}
                  className="self-start px-3 py-1.5 rounded-xl border border-neutral-200 text-[var(--text-charcoal)]/60 hover:text-neutral-800 hover:border-neutral-400 transition-all font-mono text-[10px] flex items-center gap-1.5 font-bold mb-2"
                >
                  <ChevronLeft size={12} />
                  <span>返回思考列表 / Back</span>
                </button>

                <div>
                  <div className="flex items-center gap-2 text-[10px] font-mono tracking-wider text-brand-primary uppercase font-bold mb-2">
                    <span>{selectedBlog.tag}</span>
                    <span>/</span>
                    <span>{selectedBlog.date}</span>
                    <span>/</span>
                    <span>阅读时长 {selectedBlog.readTime}</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-serif italic text-neutral-800 leading-tight">
                    {selectedBlog.title}
                  </h2>
                </div>

                {/* Subdued Divider */}
                <div className="border-t border-neutral-200/50 my-2" />

                {/* Body Text rendered with rich typography and layout */}
                <div className="prose prose-neutral max-w-none text-xs sm:text-sm text-neutral-700 leading-relaxed whitespace-pre-wrap font-sans space-y-4">
                  {selectedBlog.content.split("\n\n").map((para, i) => {
                    if (para.startsWith("**") && para.endsWith("**")) {
                      return <p key={i} className="font-bold text-neutral-800 mt-4 mb-2">{para.replace(/\*\*/g, "")}</p>;
                    }
                    return <p key={i} className="mb-4">{para}</p>;
                  })}
                </div>
              </div>
            ) : (
              /* Blog List Mode */
              <div className="flex flex-col gap-6">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-[var(--text-charcoal)]/10 pb-6">
                  <div>
                    <div className="flex items-center gap-3 text-[10px] tracking-widest uppercase text-[var(--text-charcoal)]/50 font-mono font-bold mb-2">
                      <FileText size={11} />
                      <span>产品思考与能力表达 / Product Thinking Notes</span>
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-serif italic text-neutral-800 tracking-tight">
                      围绕产品判断、MVP 边界与技术落地的思考记录。
                    </h2>
                  </div>

                  <input
                    type="text"
                    placeholder="搜索文章标题、内容标签..."
                    value={blogSearchQuery}
                    onChange={(e) => setBlogSearchQuery(e.target.value)}
                    className="px-4 py-2.5 bg-brand-card border border-neutral-200/60 focus:border-neutral-400 focus:outline-none rounded-xl text-xs w-full md:w-64 shadow-sm"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredBlogPosts.map((post) => (
                    <div
                      key={post.id}
                      onClick={() => {
                        startTransition(() => {
                          setSelectedBlog(post);
                        });
                      }}
                      className="bg-brand-card/80 border border-neutral-200/50 hover:border-neutral-400 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between cursor-pointer group relative overflow-hidden"
                    >
                      <div className="flex flex-col gap-3">
                        <div className="flex justify-between items-center text-[9px] font-mono tracking-wider text-neutral-400 uppercase font-bold">
                          <span>{post.tag}</span>
                          <span>{post.date}</span>
                        </div>

                        <h4 className="text-base font-serif italic font-medium text-neutral-800 group-hover:text-neutral-900 transition-colors leading-snug">
                          {post.title}
                        </h4>

                        <p className="text-[11px] text-[var(--text-charcoal)]/65 line-clamp-3 leading-relaxed">
                          {post.summary}
                        </p>
                      </div>

                      <div className="pt-4 mt-6 border-t border-neutral-100 flex justify-between items-center">
                        <span className="text-[10px] text-neutral-400 font-mono">
                          阅读时长 {post.readTime}
                        </span>
                        <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 group-hover:text-neutral-800 flex items-center gap-0.5 font-bold">
                          开始阅读 <ChevronRight size={10} />
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* VIEW 4: METHODOLOGY / PROFILE ABOUT */}
        {activeTab === "about" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" id="view-about">
            
            {/* Left bio column */}
            <div className="lg:col-span-4 flex flex-col gap-6">
              <div className="relative">
                <div className="relative h-24 w-24 overflow-hidden rounded-full border border-white/85 shadow-lg ring-4 ring-brand-primary/12">
                  <img
                    src={AVATAR_IMAGE_SRC}
                    alt="王逸啸头像"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-1 -right-1 bg-brand-card text-neutral-800 rounded-full px-2 py-0.5 border border-neutral-200 text-[8px] tracking-widest font-mono uppercase font-bold shadow-sm">
                  Available
                </div>
              </div>

              <div>
                <h3 className="text-xl font-serif italic text-neutral-800">关于我 / Lumina</h3>
                <p className="text-xs text-neutral-500 tracking-wider uppercase font-mono font-bold mt-1">Product Thinking / Interaction / Technical Execution</p>
              </div>

              <p className="text-xs text-[var(--text-charcoal)]/70 leading-relaxed font-light">
                我更在意把模糊需求讲清楚，把产品链路做闭环，再把关键方案用原型或代码验证出来。对我来说，产品思考不是停在结论，而是能被团队拿去继续推进。              </p>

              <div className="flex flex-col gap-2.5 text-xs text-neutral-600 font-mono">
                <div className="flex items-center gap-2">
                  <MapPin size={12} className="text-neutral-400" />
                    <span>中国，长沙</span>
                </div>
                <div className="flex items-center gap-2">
                  <Briefcase size={12} className="text-neutral-400" />
                  <span>前端背景，转向产品经理方向</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award size={12} className="text-neutral-400" />
                  <span>关注 AI 工具、学习产品与真实交互验证</span>
                </div>
              </div>
            </div>

            {/* Right core principles column */}
            <div className="lg:col-span-8 flex flex-col gap-8">
              <div>
                <div className="text-[9px] tracking-[0.25em] text-[var(--text-charcoal)]/40 font-mono font-bold mb-2 uppercase">My Methodology</div>
                <h3 className="text-2xl sm:text-3xl font-serif italic text-neutral-800">我的三大工作信条。</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    num: "01",
                    title: "以用户体验作为首要终点",
                    desc: "产品不只是表格和功能，它是用户面对屏幕或实体时产生的情绪波动。优秀的产品应该有克制而稳定的体验节奏。"
                  },
                  {
                    num: "02",
                    title: "数据实证与定性同理心共存",
                    desc: "没有定性假设的数据只是无灵魂的噪音，而没有数据支撑的定性只是个人偏好。两者拼合，才更接近真实市场。"
                  },
                  {
                    num: "03",
                    title: "敏捷迭代与系统闭环并重",
                    desc: "产品经理不只主导想法，也要对方案最终能否形成闭环负责。在变化环境中，小步快跑与系统判断必须同时存在。"
                  }
                ].map(m => (
                  <div key={m.num} className="bg-brand-card/80 glass p-6 rounded-2xl border border-neutral-200/40 hover:shadow-md transition-shadow">
                    <span className="font-serif italic text-3xl text-brand-primary/60 block mb-3">{m.num}</span>
                    <h4 className="text-xs font-bold text-neutral-800 mb-2 uppercase tracking-wide">{m.title}</h4>
                    <p className="text-[11px] text-neutral-600 leading-relaxed font-light">{m.desc}</p>
                  </div>
                ))}
              </div>

              {/* Tools Stack Decal */}
              <div className="mt-4 p-6 bg-neutral-100/50 rounded-2xl border border-neutral-200/20">
                <div className="text-[9px] uppercase tracking-widest font-mono text-[var(--text-charcoal)]/40 font-bold mb-3">专业工具箱 / Professional Toolchain</div>
                <div className="flex flex-wrap gap-2 text-[10px] tracking-wider font-mono">
                  {["Figma", "Amplitude", "SQL (BigQuery)", "Notion API", "Miro", "Jira & Agile Sprint", "Python Data Analytics", "Webflow / LowCode"].map(tool => (
                    <span key={tool} className="px-3 py-1.5 bg-brand-card border border-neutral-200/50 text-[var(--text-charcoal)]/70 rounded-lg">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>

          </div>
        )}

        {/* VIEW 5: COLLABORATION INQUIRIES / CONTACT */}
        {activeTab === "contact" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch" id="view-contact">
            
            {/* Left description */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-8 z-10">
              <div className="flex flex-col gap-6">
                <div>
                  <div className="flex items-center gap-3 text-[10px] tracking-widest uppercase text-[var(--text-charcoal)]/50 font-mono font-bold mb-2">
                    <MessageSquare size={11} />
                    <span>咨询与对话</span>
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-serif italic text-neutral-800 tracking-tight">如果你愿意，也可以直接和我聊项目。</h2>
                </div>

                <p className="text-xs text-[var(--text-charcoal)]/70 leading-relaxed font-light">
                  无论你是想讨论 AI 工具、学习产品、前端交互实现，还是想一起打磨某个产品方向，我都愿意认真听你的问题。右侧表单可以直接给我留言。                </p>

                <div className="flex flex-col gap-3 p-4 bg-brand-card/70 border border-neutral-200/50 rounded-2xl text-xs">
                  <div className="text-neutral-500 font-bold">专属联系反馈保证</div>
                  <div className="text-[var(--text-charcoal)]/60">我通常会在 24 小时内认真阅读你的产品构想或合作咨询，并给出初步反馈与后续沟通建议。</div>
                </div>
              </div>

              <div className="text-[10px] uppercase font-mono text-[var(--text-charcoal)]/40 font-bold">
                长沙 / 中国 / 产品与体验设计
              </div>
            </div>

            {/* Right form and saved local inquiries */}
            <div className="lg:col-span-7 flex flex-col gap-6 z-10">
              <div className="bg-brand-card/95 glass rounded-2xl p-6 sm:p-8 border border-neutral-200/50">
                <h3 className="text-sm uppercase tracking-widest font-bold text-neutral-800 mb-4 flex items-center gap-2">
                  <Send size={11} />
                  留言板 / Inquiry Board
                </h3>

                <form onSubmit={handleContactSubmit} className="flex flex-col gap-4 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[9px] uppercase tracking-widest text-neutral-500 font-mono font-bold">你的称呼 / Name</label>
                      <input 
                        type="text" 
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        className="px-4 py-3 bg-neutral-50 border border-neutral-200 focus:border-neutral-400 focus:outline-none rounded-xl text-neutral-800"
                        placeholder="例如：王先生 / 某创业团队负责人"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[9px] uppercase tracking-widest text-neutral-500 font-mono font-bold">电子邮箱 / Email</label>
                      <input 
                        type="email" 
                        required
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        className="px-4 py-3 bg-neutral-50 border border-neutral-200 focus:border-neutral-400 focus:outline-none rounded-xl text-neutral-800"
                        placeholder="name@company.com"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] uppercase tracking-widest text-neutral-500 font-mono font-bold">你的背景角色</label>
                    <select 
                      value={contactRole}
                      onChange={(e) => setContactRole(e.target.value)}
                      className="px-4 py-3 bg-neutral-50 border border-neutral-200 focus:border-neutral-400 focus:outline-none rounded-xl text-neutral-800"
                    >
                      <option value="投资人或行业从业者">投资人或行业从业者</option>
                      <option value="创业者或团队负责人">创业者或团队负责人</option>
                      <option value="互联网产品或设计同学">互联网产品或设计同学</option>
                      <option value="前端开发或技术同学">前端开发或技术同学</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] uppercase tracking-widest text-neutral-500 font-mono font-bold">需求描述与产品构想</label>
                    <textarea 
                      required
                      rows={4}
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      className="px-4 py-3 bg-neutral-50 border border-neutral-200 focus:border-neutral-400 focus:outline-none rounded-xl text-neutral-800 leading-relaxed"
                      placeholder="简单描述你的业务场景、想解决的痛点以及预期合作方式..."
                    />
                  </div>

                  {submissionSuccess && (
                    <div className="p-3 bg-brand-primary-light border border-brand-primary/20 text-brand-primary rounded-xl font-bold flex items-center gap-2">
                      <Check size={14} />
                      提交成功，你的构想已经保存到本地模拟记录（localStorage）。
                    </div>
                  )}

                  <button 
                    type="submit"
                    className="py-3 bg-brand-primary hover:opacity-90 text-white font-bold uppercase tracking-widest rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                  >
                    <span>提交合作留言</span>
                    <ArrowRight size={12} />
                  </button>
                </form>
              </div>

              {/* Local persistent Submissions Board */}
              {submissions.length > 0 && (
                <div className="bg-brand-card/90 glass p-6 rounded-xl border border-neutral-200/50 flex flex-col gap-4">
                  <div className="flex justify-between items-center text-[9px] uppercase tracking-widest text-neutral-500 font-mono font-bold">
                    <span>我的本地留言记录（保存在浏览器端）</span>
                    <button 
                      onClick={() => {
                        setSubmissions([]);
                        localStorage.removeItem("pm_portfolio_inquiries");
                      }}
                      className="text-red-500 hover:underline flex items-center gap-1 font-bold lowercase"
                    >
                      <Trash2 size={10} />
                      清空留言记录
                    </button>
                  </div>

                  <div className="flex flex-col gap-3 max-h-[220px] overflow-y-auto no-scrollbar">
                    {submissions.map(sub => (
                      <div key={sub.id} className="p-4 bg-neutral-50 border border-neutral-200/40 rounded-xl relative group">
                        <button 
                          onClick={() => deleteSubmission(sub.id)}
                          className="absolute top-4 right-4 text-neutral-400 hover:text-red-500 transition-colors"
                          title="delete-record"
                        >
                          <Trash2 size={12} />
                        </button>
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className="font-bold text-neutral-800 text-xs">{sub.name}</span>
                          <span className="text-[9px] px-2 py-0.5 bg-neutral-200/60 text-neutral-600 rounded-full font-bold uppercase tracking-wider">{sub.role}</span>
                          <span className="text-[9px] text-neutral-400 font-mono ml-auto">{sub.date}</span>
                        </div>
                        <div className="text-[10px] text-neutral-400 mb-2 font-mono">{sub.email}</div>
                        <p className="text-xs text-neutral-600 leading-relaxed italic">“{sub.message}”</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

          </div>
        )}

        </motion.div>
      </main>

      {/* Case Detail Dialog Modal */}
      {selectedDetailProject && (
        <div className="fixed inset-0 z-50 bg-[var(--text-charcoal)]/40 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-brand-card/95 border border-neutral-300 w-full max-w-2xl rounded-3xl p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto no-scrollbar">
            
            <button 
              onClick={() => setSelectedDetailProject(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-600 transition-colors"
              title="关闭详情"
              id="close-detail-modal"
            >
              <X size={16} />
            </button>

            <div className="flex items-center gap-3 text-[10px] tracking-widest uppercase text-brand-primary font-mono font-bold mb-2">
              <Sparkles size={11} />
                <span>{selectedDetailProject.category} 案例深度复盘</span>
            </div>

            <h3 className="text-3xl font-serif italic text-neutral-800 leading-tight mb-2">
              {selectedDetailProject.title}
            </h3>
            <p className="text-xs text-neutral-500 font-serif italic mb-6">
              {selectedDetailProject.subtitle}
            </p>

            <div className="h-[1px] w-full bg-neutral-200 mb-6"></div>

            <div className="flex flex-col gap-6 text-xs text-[var(--text-charcoal)]/80 leading-relaxed">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-[var(--text-charcoal)]/40 font-mono font-bold block mb-1">
                  1. 痛点定位与立项背景 (Problem Statement)
                </span>
                <p className="font-light">{selectedDetailProject.longText}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-2">
                <div className="p-4 bg-neutral-50 border border-neutral-200/55 rounded-2xl">
                  <span className="text-[10px] uppercase tracking-widest text-brand-primary font-mono font-bold block mb-1">
                    用户核心价值 (User Value)
                  </span>
                  <p className="font-light text-[11px]">{selectedDetailProject.userValue}</p>
                </div>
                <div className="p-4 bg-neutral-50 border border-neutral-200/55 rounded-2xl">
                  <span className="text-[10px] uppercase tracking-widest text-neutral-700 font-mono font-bold block mb-1">
                    商业影响 (Business Impact)
                  </span>
                  <p className="font-light text-[11px]">{selectedDetailProject.businessImpact}</p>
                </div>
              </div>

              <div>
                <span className="text-[10px] uppercase tracking-widest text-[var(--text-charcoal)]/40 font-mono font-bold block mb-1">
                  2. 技术与算法底座 (Tech & Algorithm Foundation)
                </span>
                <p className="font-mono text-[11px] bg-neutral-100 p-3 rounded-xl border border-neutral-200/40 text-neutral-700">
                  {selectedDetailProject.techStack}
                </p>
              </div>

              <div>
                <span className="text-[10px] uppercase tracking-widest text-[var(--text-charcoal)]/40 font-mono font-bold block mb-1">
                  3. 关键业务量化产出
                </span>
                <div className="text-lg font-serif italic text-brand-primary bg-brand-primary-light/50 p-4 rounded-xl border border-brand-primary/20 text-center">
                  {selectedDetailProject.metrics}
                </div>
              </div>
            </div>

            <div className="h-[1px] w-full bg-neutral-200 mt-6 mb-6"></div>

            <div className="flex justify-end gap-3">
              {selectedDetailProject.projectUrl && (
                <a
                  href={selectedDetailProject.projectUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2.5 rounded-full bg-neutral-100 hover:bg-neutral-200 text-[10px] font-bold uppercase tracking-widest transition-all text-[var(--text-charcoal)] flex items-center gap-2"
                >
                  <ExternalLink size={12} />
                  <span>{selectedDetailProject.projectUrlLabel ?? "项目链接"}</span>
                </a>
              )}
              <button
                onClick={(e) => {
                  handleLike(selectedDetailProject.id, e);
                }}
                className={`px-5 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${likedList.includes(selectedDetailProject.id) ? "bg-red-50 text-red-500 border border-red-200" : "bg-neutral-100 hover:bg-neutral-200 text-[var(--text-charcoal)]"}`}
              >
                {likedList.includes(selectedDetailProject.id) ? "已推荐" : "推荐该案例"}
              </button>
              <button 
                onClick={() => setSelectedDetailProject(null)}
                className="px-6 py-2.5 bg-brand-primary hover:opacity-90 text-white text-[10px] font-bold uppercase tracking-widest rounded-full transition-all"
              >
                确认并返回
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Footer Decal */}
      <footer className="w-full max-w-7xl mx-auto px-6 sm:px-12 py-6 border-t border-[var(--text-charcoal)]/5 text-[9px] tracking-widest uppercase font-mono font-bold text-[var(--text-charcoal)]/40 flex flex-col sm:flex-row justify-between items-center gap-4 z-20">
        <div>
          © 2026 WANG YIXIAO PORTFOLIO
        </div>
        <div className="flex items-center gap-4">
          <span>DESIGNED WITH EMOTIONAL CLARITY & SYSTEM RIGOR</span>
        </div>
      </footer>

      <div className="md:hidden fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full border border-neutral-200/40 bg-brand-card/92 px-3 py-2.5 shadow-2xl backdrop-blur-xl">
        <button
          onClick={() => {
            setShowMobileNav(false);
            setShowPalettePanel((prev) => !prev);
          }}
          className={`flex h-10 w-10 items-center justify-center rounded-full transition-all ${
            showPalettePanel
              ? "bg-brand-primary text-white shadow-md"
              : "bg-brand-primary-light text-brand-primary"
          }`}
          title="打开色卡面板"
        >
          <Palette size={16} />
        </button>
        <button
          onClick={toggleFocusAmbience}
          className={`flex h-10 w-10 items-center justify-center rounded-full transition-all ${
            audioPlaying
              ? "bg-brand-primary text-white shadow-md"
              : "bg-neutral-100 text-[var(--text-charcoal)]/65"
          }`}
          title="toggle-focus-audio"
        >
          {audioPlaying ? <Volume2 size={16} /> : <VolumeX size={16} />}
        </button>
        <button
          onClick={() => {
            setShowPalettePanel(false);
            setShowMobileNav((prev) => !prev);
          }}
          className={`flex h-10 items-center gap-2 rounded-full px-3.5 text-[11px] font-bold tracking-[0.18em] uppercase transition-all ${
            showMobileNav
              ? "bg-brand-primary text-white shadow-md"
              : "bg-neutral-100 text-[var(--text-charcoal)]/75"
          }`}
          title="打开导航抽屉"
        >
          <Menu size={15} />
          <span>Menu</span>
        </button>
      </div>

      <AnimatePresence>
        {showMobileNav && (
          <div className="md:hidden fixed inset-0 z-[100]">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-[var(--text-charcoal)]/28 backdrop-blur-sm"
              onClick={() => setShowMobileNav(false)}
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-0 top-0 flex h-full w-[82vw] max-w-sm flex-col border-l border-neutral-200/40 bg-brand-card/96 px-5 pb-6 pt-6 shadow-2xl backdrop-blur-xl"
            >
              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={AVATAR_IMAGE_SRC}
                    alt="王逸啸头像"
                    className="h-11 w-11 rounded-2xl border border-white/80 object-cover shadow-md ring-1 ring-brand-primary/15"
                  />
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-[0.28em] text-[var(--text-charcoal)]">Wang Yixiao</div>
                    <div className="mt-1 text-[10px] tracking-[0.18em] uppercase text-[var(--text-charcoal)]/45">移动导航</div>
                  </div>
                </div>
                <button
                  onClick={() => setShowMobileNav(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-100 text-[var(--text-charcoal)]/70"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="mb-6 rounded-2xl border border-neutral-200/50 bg-brand-primary-light px-4 py-3">
                <div className="text-[10px] uppercase tracking-[0.22em] text-brand-primary/70">当前色卡</div>
                <div className="mt-2 flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold text-[var(--text-charcoal)]">{activePalette.name}</div>
                    <div className="mt-1 text-[11px] leading-relaxed text-[var(--text-charcoal)]/55">{activePalette.desc}</div>
                  </div>
                  <div className="ml-4 flex shrink-0 items-center gap-1.5">
                    <span className="h-3.5 w-3.5 rounded-full border border-neutral-200" style={{ backgroundColor: activePalette.background }} />
                    <span className="h-3.5 w-3.5 rounded-full" style={{ backgroundColor: activePalette.primary }} />
                    <span className="h-3.5 w-3.5 rounded-full" style={{ backgroundColor: activePalette.accent }} />
                  </div>
                </div>
              </div>

              <div className="flex flex-1 flex-col gap-2">
                {[
                  { id: "index", label: "首页", note: "Hero / Intro" },
                  { id: "product", label: "产品案例", note: "Case Study" },
                  { id: "frontend", label: "前端作品", note: "Engineering" },
                  { id: "blog", label: "产品思考", note: "Thinking Notes" },
                  { id: "resume", label: "简历", note: "Resume" }
                ].map((item) => {
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handlePrimaryTabChange(item.id as PrimaryTab)}
                      className={`flex items-center justify-between rounded-2xl border px-4 py-4 text-left transition-all ${
                        isActive
                          ? "border-brand-primary/30 bg-brand-primary-light shadow-sm"
                          : "border-neutral-200/45 bg-white/80"
                      }`}
                    >
                      <div>
                        <div className={`text-sm font-semibold ${isActive ? "text-brand-primary" : "text-[var(--text-charcoal)]"}`}>{item.label}</div>
                        <div className="mt-1 text-[10px] uppercase tracking-[0.22em] text-[var(--text-charcoal)]/40">{item.note}</div>
                      </div>
                      <ArrowRight size={15} className={isActive ? "text-brand-primary" : "text-[var(--text-charcoal)]/35"} />
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-[var(--text-charcoal)]/42">
                <Clock size={12} />
                <LiveClockText />
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showPalettePanel && (
          <div className="md:hidden fixed inset-0 z-[100] flex items-end justify-center">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-[var(--text-charcoal)]/30 backdrop-blur-sm"
              onClick={() => setShowPalettePanel(false)}
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.56, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-50 flex max-h-[82vh] w-full flex-col gap-4 overflow-y-auto rounded-t-[2rem] border-t border-neutral-200/30 bg-brand-card px-6 pb-8 pt-6 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-neutral-500/10 pb-3">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-[var(--text-charcoal)]">
                  <Palette size={14} className="text-brand-primary" />
                  <span>色卡系统</span>
                </div>
                <button
                  onClick={() => setShowPalettePanel(false)}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-100 text-[var(--text-charcoal)]/70"
                >
                  <X size={14} />
                </button>
              </div>

              <div className="flex flex-col gap-3">
                {DESIGNER_PALETTES.map((p) => {
                  const isSelected = activePalette.id === p.id;
                  return (
                    <button
                      key={p.id}
                      onClick={() => {
                        handlePaletteChange(p);
                        setShowPalettePanel(false);
                      }}
                      className={`flex items-center justify-between rounded-2xl border p-3.5 text-left transition-all ${
                        isSelected
                          ? "border-brand-primary/35 bg-brand-primary-light shadow-sm"
                          : "border-neutral-200/40 bg-white/80"
                      }`}
                    >
                      <div>
                        <div className={`text-sm font-semibold ${isSelected ? "text-brand-primary" : "text-[var(--text-charcoal)]"}`}>{p.name}</div>
                        <div className="mt-1 text-[11px] leading-relaxed text-[var(--text-charcoal)]/55">{p.desc}</div>
                      </div>
                      <div className="ml-4 flex shrink-0 items-center gap-1.5">
                        <span className="h-3.5 w-3.5 rounded-full border border-neutral-300" style={{ backgroundColor: p.background }} />
                        <span className="h-3.5 w-3.5 rounded-full" style={{ backgroundColor: p.primary }} />
                        <span className="h-3.5 w-3.5 rounded-full" style={{ backgroundColor: p.accent }} />
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
