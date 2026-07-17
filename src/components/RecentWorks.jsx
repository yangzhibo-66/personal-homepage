import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'

const projects = [
  {
    title: '对话最优',
    category: 'AI 知识库问答系统',
    description:
      '面向文档知识管理场景搭建的 AI 问答系统，支持通用对话、指定文档问答、文档上传处理、会话管理和用户级模型配置。系统设计了双模式对话链路，后端通过 SSE 流式返回，前端实现增量渲染与历史会话管理。',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1000&auto=format&fit=crop',
    tags: ['Vue3', 'FastAPI', 'SQLAlchemy', 'JWT', 'FAISS / Chroma', 'OCR', 'SSE'],
    url: 'https://github.com/yangzhibo-66/aiduihua',
  },
  {
    title: 'RAG 文档处理链路',
    category: '知识库核心能力',
    description:
      '围绕 PDF、Word、图片、文本等多类型资料，完成解析、OCR、文本分块、Embedding、向量入库、检索召回与上下文问答。支持按文档或分类召回知识，提升回答准确性与知识组织效率。',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1000&auto=format&fit=crop',
    tags: ['文档解析', 'OCR', 'Embedding', '向量检索', 'Prompt 工程', '大模型 API'],
    url: 'https://github.com/yangzhibo-66/aiduihua',
  },
  {
    title: '今日头条新闻聚合',
    category: 'H5 / 小程序双端系统',
    description:
      '开发仿今日头条的新闻聚合与阅读系统，覆盖 H5 与微信小程序双端，支持分类浏览、详情阅读、收藏、历史记录与用户登录。后端结合 Redis 对分类、列表、详情和相关新闻做缓存，优化高频访问体验。',
    image: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=1000&auto=format&fit=crop',
    tags: ['Vue3', 'Vant', 'Pinia', 'FastAPI', 'Redis', 'httpx', '微信小程序'],
    url: 'https://github.com/yangzhibo-66/toutiao',
  },
  {
    title: '新闻日更同步服务',
    category: '数据抓取与增量更新',
    description:
      '为新闻系统补充定时同步服务，接入 Google News RSS / World News API，支持按分类抓取、去重、增量更新、来源链接补全和同步状态管理，并对来源页正文与封面信息做详情增强。',
    image: 'https://images.unsplash.com/photo-1495020689067-958852a7765e?q=80&w=1000&auto=format&fit=crop',
    tags: ['RSS', 'World News API', 'Redis 缓存', '去重更新', '异步接口', '详情增强'],
    url: 'https://github.com/yangzhibo-66/toutiao',
  },
]

export default function RecentWorks() {
  const [activeIdx, setActiveIdx] = useState(0)
  const activeProject = projects[activeIdx]

  const bringToFront = (index) => {
    if (index === activeIdx) {
      setActiveIdx((activeIdx + 1) % projects.length)
      return
    }
    setActiveIdx(index)
  }

  return (
    <section id="work" className="mx-auto max-w-7xl px-5 py-28 sm:px-8 lg:py-36">
      <div className="mb-14 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <p className="mb-4 text-xs font-black tracking-[0.24em] text-[#31ad7d]">精选项目</p>
          <h2 className="text-4xl font-black text-[#101c18] sm:text-6xl">项目经历</h2>
        </div>
        <a
          href="https://github.com/yangzhibo-66"
          target="_blank"
          rel="noreferrer"
          className="inline-flex w-fit items-center gap-2 rounded-full border border-[#d9e9e1] bg-white px-5 py-3 text-sm font-black text-[#14201c] shadow-sm transition hover:border-[#9ae9c6]"
        >
          GitHub 项目 <ArrowUpRight className="h-4 w-4 text-[#34c98b]" />
        </a>
      </div>

      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="relative h-[340px] perspective-distant sm:h-[450px] md:h-[480px]">
            {projects.map((project, index) => {
              const diff = (index - activeIdx + projects.length) % projects.length
              return (
                <motion.button
                  key={project.title}
                  type="button"
                  onClick={() => bringToFront(index)}
                  animate={{
                    y: diff * 35,
                    scale: 1 - diff * 0.05,
                    rotateX: diff * 2,
                    zIndex: projects.length - diff,
                  }}
                  transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
                  className="absolute inset-x-0 top-0 mx-auto h-[82%] w-full overflow-hidden rounded-[1.5rem] border border-white bg-white text-left shadow-[0_28px_80px_rgba(40,87,67,0.18)]"
                  style={{ transformOrigin: 'center top' }}
                >
                  <img src={project.image} alt={project.title} className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#10241d]/55 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 rounded-full bg-white/88 px-4 py-2 text-xs font-black tracking-[0.16em] text-[#244337] backdrop-blur">
                    {project.category}
                  </div>
                </motion.button>
              )
            })}
          </div>
          <div className="mt-6 flex justify-center gap-2">
            {projects.map((project, index) => (
              <button
                key={project.title}
                type="button"
                aria-label={`查看 ${project.title}`}
                onClick={() => setActiveIdx(index)}
                className={`h-2.5 rounded-full transition-all ${
                  activeIdx === index ? 'w-9 bg-[#34c98b]' : 'w-2.5 bg-[#c9ddd3]'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="flex items-start lg:col-span-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.title}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.35 }}
              className="pt-2"
            >
              <p className="text-xs font-black tracking-[0.24em] text-[#31ad7d]">{activeProject.category}</p>
              <h3 className="mt-4 text-4xl font-black leading-tight text-[#101c18] sm:text-5xl">
                {activeProject.title}
              </h3>
              <p className="mt-6 text-base leading-8 text-[#607068]">{activeProject.description}</p>
              <div className="mt-7 flex flex-wrap gap-2">
                {activeProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#dcece4] bg-white px-4 py-2 text-sm font-bold text-[#607068]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <a
                href={activeProject.url}
                target="_blank"
                rel="noreferrer"
                className="mt-9 inline-flex items-center gap-2 rounded-full bg-[#101c18] px-6 py-4 text-sm font-black text-white transition hover:-translate-y-0.5"
              >
                查看详情 <ArrowUpRight className="h-4 w-4 text-[#8ce5be]" />
              </a>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
