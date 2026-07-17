import { ArrowUpRight, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer id="contact" className="relative overflow-hidden border-t border-[#dcece4] px-5 pt-28 pb-10 sm:px-8">
      <div className="absolute bottom-[-4vw] left-1/2 -translate-x-1/2 text-[23vw] font-black leading-none text-[#143d2d] opacity-[0.04]">
        你好
      </div>
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[1.25fr_0.75fr]">
          <div>
            <p className="mb-4 text-xs font-black tracking-[0.24em] text-[#31ad7d]">欢迎交流 AI 项目</p>
            <h2 className="max-w-2xl text-4xl font-black leading-tight text-[#101c18] sm:text-6xl">
              一起把 AI 想法做出来。
            </h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-[#607068]">
              如果你需要 AI 知识库、智能问答、内容聚合、后台接口或前端产品页面，我可以从原型到代码交付一起推进。
            </p>
            <a
              href="mailto:1432158894@163.com"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#101c18] px-6 py-4 text-sm font-black text-white"
            >
              <Mail className="h-4 w-4 text-[#8ce5be]" /> 1432158894@163.com
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div>
              <p className="mb-5 text-sm font-black text-[#101c18]">导航</p>
              {[
                ['关于我', '#about'],
                ['项目经历', '#work'],
                ['联系我', '#contact'],
              ].map(([item, href]) => (
                <a
                  key={item}
                  href={href}
                  className="mb-3 flex items-center gap-2 text-sm font-bold text-[#607068] hover:text-[#1fae76]"
                >
                  {item} <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
            <div>
              <p className="mb-5 text-sm font-black text-[#101c18]">链接</p>
              {[
                ['GitHub', 'https://github.com/yangzhibo-66'],
                ['会问', 'https://github.com/yangzhibo-66/aiduihua'],
                ['今日头条', 'https://github.com/yangzhibo-66/toutiao'],
              ].map(([item, href]) => (
                <a
                  key={item}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="mb-3 flex items-center gap-2 text-sm font-bold text-[#607068] hover:text-[#1fae76]"
                >
                  {item} <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-24 flex flex-col justify-between gap-4 border-t border-[#dcece4] pt-8 text-sm font-bold text-[#7c8d85] sm:flex-row">
          <p>(c) 2026 杨志博个人主页。保留所有权利。</p>
          <div className="flex gap-5">
            <a href="#about" className="hover:text-[#1fae76]">
              关于
            </a>
            <a href="#work" className="hover:text-[#1fae76]">
              项目
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
