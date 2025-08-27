import React, { useState } from 'react'

const navLinks = [
  { name: '功能介绍', href: '#intro' },
  { name: '内测', href: '#main' },
  { name: '问题反馈', href: 'https://bingyanstudio.feishu.cn/share/base/form/shrcnvBqaDfCaAeqdK0Sj8JcBab', outside: true },
  { name: '关于我们', href: '#footer' }
]

export default function NavBar () {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className='fixed top-0 left-0 w-full z-50 transition-all backdrop-blur-[3px]'>
      <div className='max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between h-16'>
        {/* Logo */}
        <a href='#main' className='flex items-center gap-2'>
          <img src='/images/logo-hustoday-with-text.svg' alt='logo' className='h-11 hidden md:block' />
          <img src='/images/logo-hustoday-text.svg' alt='logo' className='h-4 md:hidden' />
        </a>
        {/* 桌面端导航 */}
        <div className='hidden md:flex items-center gap-8'>
          {navLinks.map(link => (
            <a
              key={link.name}
              href={link.href}
              className='text-[#2D1B0F] hover:text-[#FF7667] font-medium transition'
              target={link.outside ? '_blank' : '_self'}
              rel={link.outside ? 'noopener noreferrer' : ''}
            >
              {link.name}
            </a>
          ))}
        </div>
        {/* 移动端汉堡按钮 */}
        <button
          className='md:hidden flex items-center justify-center w-10 h-10 rounded hover:bg-gray-100 transition'
          onClick={() => setMenuOpen(v => !v)}
          aria-label='菜单'
        >
          <svg
            className={`w-6 h-6 transition-transform ${menuOpen ? 'rotate-90' : ''}`}
            fill='none'
            stroke='currentColor'
            strokeWidth={2}
            viewBox='0 0 24 24'
          >
            {menuOpen
              ? (
                <path strokeLinecap='round' strokeLinejoin='round' d='M6 18L18 6M6 6l12 12' />
                )
              : (
                <path strokeLinecap='round' strokeLinejoin='round' d='M4 8h16M4 16h16' />
                )}
          </svg>
        </button>
      </div>
      {/* 移动端下拉菜单 */}
      <div
        className={`
          md:hidden
          transition-all
          duration-300
          overflow-hidden
          bg-white/95
          shadow
          w-30
          fixed
          top-16
          right-0
          ${menuOpen ? 'max-h-60 py-2' : 'max-h-0 py-0'}
        `}
        style={{ transitionProperty: 'max-height, padding' }}
      >
        <div className='flex flex-col gap-2 px-6'>
          {navLinks.map(link => (
            <a
              key={link.name}
              href={link.href}
              className='block py-2 text-[#2D1B0F] hover:text-[#FF7667] font-medium transition'
              onClick={() => setMenuOpen(false)}
              target={link.outside ? '_blank' : '_self'}
              rel={link.outside ? 'noopener noreferrer' : ''}
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  )
}
