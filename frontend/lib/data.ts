export type Post = {
  id: string
  title: string
  tag: "文章" | "随笔" | "教程"
  excerpt: string
  author: { name: string; avatar?: string }
  date: string
  cover?: string
  featured?: boolean
}

export const posts: Post[] = [
  {
    id: "p1",
    title: "Python 大模型微调框架搭建",
    tag: "教程",
    excerpt: "详解用Python构建轻量微调框架，含数据预处理、模型加载与训练实现。",
    author: { name: "李明" },
    date: "2025-09-10",
    cover: "/cover-1.jpg",
    featured: true,
  },
  {
    id: "p2",
    title: "LangChain+Python 智能文档工具",
    tag: "文章",
    excerpt: "用LangChain与Python快速构建AI文档分析工具，分享实现步骤。",
    author: { name: "张华" },
    date: "2025-09-05",
    cover: "/cover-1.jpg",
  },
  {
    id: "p3",
    title: "大模型推理优化：量化与剪枝",
    tag: "文章",
    excerpt: "Python实现模型量化剪枝，提升推理速度，附代码与性能对比。",
    author: { name: "王浩" },
    date: "2025-08-28",
    cover: "/cover-2.jpg",
  },
  {
    id: "p4",
    title: "PyTorch Lightning 加速AI训练",
    tag: "文章",
    excerpt: "用PyTorch Lightning简化代码，提高AI模型训练效率，适配大模型场景。",
    author: { name: "赵阳" },
    date: "2025-08-20",
    cover: "/cover-3.jpg",
  },
  {
    id: "p5",
    title: "开源大模型对比：Llama3/Mistral/Qwen",
    tag: "文章",
    excerpt: "对比主流开源大模型性能、资源与场景，附Python测试代码。",
    author: { name: "陈明" },
    date: "2025-08-15",
    cover: "/cover-3.jpg",
  },
  {
    id: "p6",
    title: "Python 开发AI Agents",
    tag: "教程",
    excerpt: "解析AI智能体原理，教你用Python构建自主决策系统。",
    author: { name: "刘思" },
    date: "2025-08-10",
    cover: "/cover-3.jpg",
  },
]