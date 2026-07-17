import { motion } from 'framer-motion'
import { Bot, Boxes, BrainCircuit, Database, MonitorSmartphone, ServerCog } from 'lucide-react'

const skillGroups = [
  {
    title: 'AI 应用与 RAG',
    icon: BrainCircuit,
    summary: '能完成从文档进入系统到大模型生成答案的端到端链路。',
    points: ['LangChain 应用编排', 'Embedding 向量化', 'FAISS / Chroma 检索', 'Prompt 工程', 'OpenAI 兼容接口 / 通义千问'],
  },
  {
    title: '文档知识处理',
    icon: Database,
    summary: '围绕知识库问答场景，处理多类型资料、召回上下文并提升回答可用性。',
    points: ['PDF / Word / 图片 / 文本解析', 'OCR 文本提取', '文本分块与入库', '指定文档 / 分类问答', '检索召回与上下文拼接'],
  },
  {
    title: '后端服务',
    icon: ServerCog,
    summary: '使用 FastAPI 搭建异步接口，支撑鉴权、缓存、会话和 AI 调用。',
    points: ['FastAPI 异步 RESTful API', 'SQLAlchemy 数据建模', 'JWT 鉴权与 Token 刷新', 'Redis 缓存 / 会话管理', 'SSE 流式返回'],
  },
  {
    title: '前端与多端体验',
    icon: MonitorSmartphone,
    summary: '能独立完成页面开发、前后端联调和移动端适配。',
    points: ['Vue 3 / Vite / Pinia', 'Vant 移动端组件', 'React 页面搭建', 'H5 与微信小程序适配', '增量渲染 / 历史会话交互'],
  },
  {
    title: '工程化部署',
    icon: Boxes,
    summary: '关注项目交付方式，能把服务打包、编排并保持可维护。',
    points: ['Docker 容器化', 'docker-compose 多服务编排', '接口联调与日志排查', '缓存策略优化', '项目结构重构'],
  },
  {
    title: 'AI 辅助开发',
    icon: Bot,
    summary: '熟练使用 AI 编程工具提高编码、调试和重构效率。',
    points: ['Claude Code', 'Codex', 'Stitch / Figma vibe design', '代码生成与评审', '快速原型验证'],
  },
]

const highlights = [
  ['2', '核心项目', 'AI 知识库问答 / 新闻聚合系统'],
  ['5+', '链路能力', '解析、检索、问答、接口、前端交互'],
  ['2027', '本科毕业', '黄淮学院 · 人工智能'],
]

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-5 py-28 sm:px-8 lg:py-36">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <motion.div
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-4 text-xs font-black tracking-[0.24em] text-[#31ad7d]">关于我</p>
          <h2 className="text-4xl font-black leading-tight text-[#101c18] sm:text-5xl md:text-6xl">
            用工程能力把 AI 想法做成可用产品。
          </h2>
          <div className="mt-8 space-y-5 text-base leading-8 text-[#607068]">
            <p>
              我是杨志博，黄淮学院人工智能本科在读，求职方向是 AI 应用开发。相比只停留在模型调用，
              我更关注数据如何进入系统、知识如何被检索、回答如何稳定输出，以及用户如何顺畅使用。
            </p>
            <p>
              已完成 AI 知识库问答系统和新闻聚合系统，覆盖 Vue3 前端、FastAPI 后端、Redis 缓存、JWT 鉴权、
              Docker 部署、OCR 文档解析、向量检索和 SSE 流式响应等完整开发环节。
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {highlights.map(([value, label, detail]) => (
              <div key={label} className="border-l-4 border-[#34c98b] bg-white/65 px-5 py-4 shadow-sm">
                <p className="text-4xl font-black text-[#101c18]">{value}</p>
                <p className="mt-1 text-sm font-black text-[#244337]">{label}</p>
                <p className="mt-1 text-xs font-bold leading-5 text-[#74857d]">{detail}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="rounded-[1.75rem] border border-white bg-white/72 p-6 shadow-[0_22px_70px_rgba(40,87,67,0.11)] backdrop-blur-xl sm:p-8"
        >
          <div className="flex items-start justify-between gap-5">
            <div>
              <p className="text-xs font-black tracking-[0.22em] text-[#31ad7d]">技术能力</p>
              <h3 className="mt-3 text-3xl font-black text-[#101c18]">知识与工程栈</h3>
            </div>
            <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#e6f8ef]">
              <BrainCircuit className="h-7 w-7 text-[#25b87f]" />
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {skillGroups.map((group, index) => {
              const Icon = group.icon
              return (
                <motion.article
                  key={group.title}
                  initial={false}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ delay: index * 0.05, duration: 0.45 }}
                  className="rounded-2xl border border-[#dcece4] bg-[#fbfdfb] p-5 transition hover:border-[#34c98b] hover:shadow-[0_16px_34px_rgba(52,201,139,0.14)]"
                >
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-[#e7f8ef]">
                      <Icon className="h-5 w-5 text-[#25b87f]" />
                    </span>
                    <h4 className="text-lg font-black text-[#101c18]">{group.title}</h4>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-[#607068]">{group.summary}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.points.map((point) => (
                      <span
                        key={point}
                        className="rounded-full border border-[#dcece4] bg-white px-3 py-1.5 text-xs font-bold text-[#607068]"
                      >
                        {point}
                      </span>
                    ))}
                  </div>
                </motion.article>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
