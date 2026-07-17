import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus } from 'lucide-react'
import { useState } from 'react'

const stages = [
  [
    '需求与数据边界',
    '先明确业务目标、用户场景、资料来源和模型能力边界，判断适合通用对话、指定文档问答，还是按分类构建知识库检索。',
  ],
  [
    '资料解析与清洗',
    '接入 PDF、Word、图片、文本等多类型文件，图片通过 OCR 提取文本，再进行清洗、分块和元数据组织，为后续召回打基础。',
  ],
  [
    '向量化与检索',
    '使用 Embedding 将文本块向量化，并接入 FAISS / Chroma 等向量检索能力，按文档、分类或问题上下文召回相关知识。',
  ],
  [
    '问答链路编排',
    '通过 LangChain / Prompt 工程组织上下文、用户问题和大模型调用，兼顾回答相关性、稳定性和可解释的知识来源。',
  ],
  [
    '后端接口与体验',
    '使用 FastAPI 设计异步 RESTful 服务，处理 JWT 鉴权、会话管理、Redis 缓存和 SSE 流式返回，让前端获得实时输出体验。',
  ],
  [
    '部署与持续优化',
    '使用 Docker / docker-compose 打包服务，并结合日志、用户反馈和 AI 编程工具持续调试、重构和优化召回质量。',
  ],
]

export default function Services() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="mx-auto max-w-5xl px-5 py-28 sm:px-8 lg:py-36">
      <div className="text-center">
        <p className="mb-4 text-xs font-black tracking-[0.24em] text-[#31ad7d]">开发流程</p>
        <h2 className="text-4xl font-black leading-tight text-[#101c18] sm:text-6xl">
          AI 应用落地
          <span className="block text-transparent" style={{ WebkitTextStroke: '1.2px #35c98c' }}>
            工作流
          </span>
        </h2>
      </div>

      <div className="mt-14 divide-y divide-[#dcece4] border-y border-[#dcece4]">
        {stages.map(([title, body], index) => {
          const isOpen = openIndex === index
          return (
            <motion.div
              key={title}
              initial={false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: index * 0.08, duration: 0.55 }}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                className="flex w-full items-center justify-between gap-5 py-7 text-left"
              >
                <span className="flex items-center gap-5">
                  <span className="text-sm font-black text-[#9aaea4]">{String(index + 1).padStart(2, '0')}</span>
                  <span className="text-2xl font-black text-[#101c18] sm:text-4xl">{title}</span>
                </span>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#d9e9e1] bg-white">
                  {isOpen ? <Minus className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-2xl pb-8 pl-16 text-base leading-8 text-[#607068]">{body}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
