import React, { useEffect } from 'react'

interface BetaModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function BetaModal ({ isOpen, onClose }: BetaModalProps) {
  // 阻止背景滚动
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  // ESC键关闭弹窗
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleEsc)
    }

    return () => {
      document.removeEventListener('keydown', handleEsc)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center'>
      {/* 背景遮罩 */}
      <div
        className='absolute inset-0 bg-black/50'
        onClick={onClose}
      />
      {/* 弹窗内容 */}
      <div className='relative bg-white rounded-xl shadow-xl max-w-sm w-full mx-4 p-6'>
        {/* 标题 */}
        <div className='text-center mb-4'>
          <h2 className='text-lg text-[#2D1B0F] font-alibaba_puhuiti'>
            内测版本 抢先体验
          </h2>
        </div>

        {/* 下载按钮 */}
        <div className='flex gap-3 justify-center items-center'>
          <a
            href='https://testflight.apple.com/join/5F3p99J7'
            target='_blank'
            rel='noreferrer'
            className='flex items-center justify-center px-4 py-2 rounded-full bg-[#FF7667] text-white text-sm font-bold hover:bg-[#ff3b2f] transition font-alibaba_puhuiti'
          >
            <img src='/images/apple.svg' className='w-4 h-4 mr-2' />
            iOS
          </a>
          <a
            href='https://hustapp-cdn.hust.online/artifacts/android/227/app-release.apk'
            target='_blank'
            rel='noreferrer'
            className='flex items-center justify-center px-4 py-2 rounded-full bg-[#FF7667] text-white text-sm font-bold hover:bg-[#ff3b2f] transition font-alibaba_puhuiti'
          >
            <img src='/images/android.svg' className='w-4 h-4 mr-2' />
            Android
          </a>
        </div>
      </div>
    </div>
  )
}
