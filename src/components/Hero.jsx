import { motion } from 'framer-motion'
import { ArrowUpRight, Mail } from 'lucide-react'
import workIdCard from '../assets/work-id-card.png'

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-100px' },
}

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen overflow-hidden pt-24"
      style={{
        backgroundImage:
          'linear-gradient(rgba(42, 119, 86, 0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(42, 119, 86, 0.045) 1px, transparent 1px)',
        backgroundSize: '44px 44px',
      }}
    >
      <div className="absolute left-1/2 top-1/2 -z-0 -translate-x-1/2 -translate-y-1/2 text-[18vw] font-black leading-none text-[#143d2d] opacity-[0.035]">
        AI应用
      </div>
      <div className="absolute right-[-12rem] top-24 h-96 w-96 rounded-full bg-[#dff8eb] blur-3xl" />
      <div className="absolute bottom-16 left-[-10rem] h-80 w-80 rounded-full bg-[#eaf4ff] blur-3xl" />

      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-6rem)] max-w-7xl items-center gap-14 px-5 py-16 sm:px-8 lg:grid-cols-2">
        <div>
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#d6eadf] bg-white/75 px-4 py-2 text-xs font-bold tracking-[0.24em] text-[#547064] shadow-sm"
          >
            <span className="h-2 w-2 rounded-full bg-[#34c98b]" />
            AI 应用开发师
          </motion.div>

          <motion.h1
            {...fadeUp}
            transition={{ delay: 0.1, duration: 0.7 }}
            className="max-w-4xl text-5xl font-black leading-[0.94] text-[#101c18] sm:text-6xl md:text-7xl lg:text-8xl"
          >
            构建可落地的
            <span
              className="block text-transparent"
              style={{ WebkitTextStroke: '1.5px #35c98c' }}
            >
              AI 应用<span className="text-[#34c98b]">.</span>
            </span>
          </motion.h1>

          <motion.p
            {...fadeUp}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-7 max-w-xl text-base leading-8 text-[#5f7169] sm:text-lg"
          >
            我是杨志博，人工智能本科在读，专注 RAG 知识库、智能对话系统和全栈 Web 应用开发。
            熟悉从文档解析、向量检索、后端接口到前端交互的完整链路，让 AI 真正进入业务场景。
          </motion.p>

          <motion.div
            {...fadeUp}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-10 flex flex-col gap-3 sm:flex-row"
          >
            <a
              href="#work"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#34c98b] to-[#86dec7] px-6 py-4 text-sm font-black text-white shadow-[0_18px_42px_rgba(52,201,139,0.28)] transition hover:scale-[1.03]"
            >
              查看项目 <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-3 rounded-full border border-[#d9e9e1] bg-white px-6 py-4 text-sm font-black text-[#14201c] shadow-sm transition hover:border-[#9ae9c6]"
            >
              <Mail className="h-4 w-4 text-[#34c98b]" /> 联系我
            </a>
          </motion.div>
        </div>

        <div className="relative flex min-h-[520px] items-center justify-center">
          <div className="absolute top-0 h-64 w-7 rounded-b-full bg-gradient-to-b from-[#d2eadf] to-[#f7fbf8] shadow-inner" />
          <motion.div
            drag
            dragElastic={0.2}
            dragConstraints={{ top: -18, right: 18, bottom: 18, left: -18 }}
            dragTransition={{ bounceStiffness: 600, bounceDamping: 20 }}
            animate={{ y: [0, -15, 0], rotateZ: [-1, 1, -1] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="relative w-[min(82vw,360px)] cursor-grab rounded-[2rem] border border-white bg-white p-4 shadow-[0_30px_90px_rgba(40,87,67,0.2)] active:cursor-grabbing"
          >
            <div className="rounded-[1.4rem] border border-[#d9ece3] bg-[#f6fbf8] p-3">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1rem] bg-white">
                <img
                  src={workIdCard}
                  alt="杨志博展示工牌"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
            <div className="absolute left-1/2 top-[-18px] h-9 w-20 -translate-x-1/2 rounded-full border border-[#d8ece3] bg-white shadow-sm" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
