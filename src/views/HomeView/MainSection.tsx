import React, { useState, useEffect, useRef } from 'react'

export default function MainSection() {
  const [copied, setCopied] = useState(false)
  const [showAnimation, setShowAnimation] = useState(false)
  const groupNumber = '680525929'

  const handleCopyGroupNumber = async () => {
    try {
      await navigator.clipboard.writeText(groupNumber)
      setCopied(true)
      setShowAnimation(true)
      setTimeout(() => {
        setShowAnimation(false)
        setTimeout(() => setCopied(false), 300) // 等待动画结束后再隐藏
      }, 1500) // 动画持续时间
    } catch (err) {
      console.error('复制失败:', err)
    }
  }

  return (
    <section className='w-screen h-screen relative bg-[#FFF8F2]' id='main'>
      {/* 主体部分 */}
      <div className='flex flex-col items-center justify-center min-h-screen px-4 pt-[14vh] pb-8 md:py-8 absolute left-0 w-screen top-0 bottom-0 z-2'>
        {/* 标题部分（占位） */}
        <h2
          className='mb-2 text-[#2D1B0F] text-[48px] leading-[44px] font-bold text-center tracking-[0px] lg:text-[99px] lg:leading-[90px]'
        >
          MATH-WHIZ
        </h2>
        <div className='text-2xl font-extrabold text-[#2D1B0F] mb-8 tracking-widest mt-5 lg:text-4xl'>
          A child-friendly learning app
        </div>
        {/* 副标题（占位） */}
        <div className='text-[#A08B7D] text-sm mb-8 text-center max-w-[100vw] font-alibaba_puhuiti font-thin lg:text-base lg:max-w-md'>
          哈机密纳梅鲁多
        </div>
        {/* 下载按钮 */}
        <div className='flex flex-row gap-4 w-full max-w-[100vw] justify-center'>
          <a
            href='/math-whiz.release.1_0_0.apk'
            target='_blank'
            rel='noreferrer'
            download
            className='flex items-center justify-center px-6 py-3 rounded-full bg-[#FF7667] text-white font-bold shadow hover:bg-[#ff3b2f] transition font-10 lg:font-18'
          >
            <img src='/images/android.svg' className='w-5 h-5 mr-2' />
            <div className='flex-1 flex items-center justify-center'>
              <div>
                <span className='inline-block'>Android</span>&nbsp;
                {/* <span className='inline-block'>下载</span> */}
              </div>
            </div>
          </a>
        </div>

      </div>
    </section>
  )
}
