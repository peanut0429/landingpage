import React, { useState, useEffect, useRef } from 'react'

interface NavBarProps {
  setIsBetaModalOpen: (value: boolean) => void
}

export default function NavBar ({ setIsBetaModalOpen }: NavBarProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [showQRCode, setShowQRCode] = useState(false)
  const qrCodeRef = useRef<HTMLDivElement>(null)

  const handleBetaClick = () => setIsBetaModalOpen(true)

  const navLinks = [
    { name: '下载', href: '#main' },
    { name: '功能介绍', href: '#intro' },
    { name: '问题反馈', href: 'https://bingyanstudio.feishu.cn/share/base/form/shrcnvBqaDfCaAeqdK0Sj8JcBab', outside: true },
    { name: '关于我们', href: '#footer' },
    { name: '内测', onClick: handleBetaClick },
  ]

  // 点击外部区域关闭二维码
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (qrCodeRef.current && !qrCodeRef.current.contains(event.target as Node)) {
        setShowQRCode(false)
      }
    }

    if (showQRCode) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [showQRCode])

  return (
    <nav className='fixed top-0 left-0 w-full z-50 transition-all backdrop-blur-[3px]'>
      <div className='max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between h-16'>
        {/* Logo */}
        <div className='flex relative flex-row items-center' ref={qrCodeRef}>
          <a href='#main' className='flex items-center gap-2'>
            <img src='/images/logo-hustoday-with-text.svg' alt='logo' className='h-11 hidden md:block' />
            <img src='/images/logo-hustoday-text.svg' alt='logo' className='h-4 md:hidden' />
          </a>
          {/* <button
            className='user-group-btn text-[#2D1B0F] hover:text-[#FF7667] font-medium transition cursor-pointer'
            onClick={() => setShowQRCode(!showQRCode)}
          >
            用户群
          </button> */}
          {/* 二维码展示 */}
          {showQRCode && (
            <div className='absolute top-full left-0 mt-2 bg-white rounded-lg shadow-lg p-4 z-50 border border-gray-200'>
              <img
                src='/images/qrcode-by-wx.jpg'
                alt='用户群二维码'
                className='w-32 h-32 object-contain'
              />
            </div>
          )}
        </div>
        {/* 桌面端导航 */}
        <div className='hidden md:flex items-center gap-8'>
          {navLinks.map(link => (
            <a
              key={link.name}
              href={link.href}
              className='text-[#2D1B0F] hover:text-[#FF7667] font-medium transition cursor-pointer'
              target={link.outside ? '_blank' : '_self'}
              rel={link.outside ? 'noopener noreferrer' : ''}
              onClick={() => link.onClick?.()}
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
              className='block py-2 text-[#2D1B0F] hover:text-[#FF7667] font-medium transition cursor-pointer'
              onClick={() => {
                setMenuOpen(false)
                link.onClick?.()
              }}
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
