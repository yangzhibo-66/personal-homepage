import { Circle } from 'lucide-react'

const links = [
  { label: '关于我', href: '#about' },
  { label: '项目经历', href: '#work' },
  { label: '联系我', href: '#contact' },
]

function scrollToTarget(event, href) {
  event.preventDefault()
  const target = href === '#top' ? document.body : document.querySelector(href)
  target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#dfece6]/80 bg-white/78 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          onClick={(event) => scrollToTarget(event, '#top')}
          className="text-lg font-black tracking-[0.18em] text-[#0f1d19]"
        >
          杨志博<span className="text-[#34c98b]">.</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(event) => scrollToTarget(event, link.href)}
              className="text-xs font-bold tracking-[0.22em] text-[#607068] transition hover:text-[#1fae76]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          onClick={(event) => scrollToTarget(event, '#contact')}
          aria-label="前往联系区域"
          className="grid h-11 w-11 place-items-center rounded-full border border-[#d8e8df] bg-[#f6fbf8] shadow-[0_12px_35px_rgba(35,122,87,0.12)] transition hover:-translate-y-0.5 hover:border-[#8fe8bf]"
        >
          <Circle className="h-3.5 w-3.5 fill-[#34c98b] text-[#34c98b]" />
        </a>
      </nav>
    </header>
  )
}
