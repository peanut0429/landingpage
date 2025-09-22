import React, { useState, useEffect, useRef } from 'react'

const cards = [
  {
    src: '/images/cards/1.svg',
    smShow: true,
    w: [56, 21],
    left: [7, 7],
    top: [28, 19]
  },
  {
    src: '/images/cards/2.svg',
    smShow: false,
    w: [undefined, 21],
    left: [undefined, 7],
    top: [undefined, 43]
  },
  {
    src: '/images/cards/3.svg',
    smShow: false,
    w: [undefined, 21],
    left: [undefined, 8],
    top: [undefined, 64]
  },
  {
    src: '/images/cards/4.svg',
    smShow: true,
    w: [35, 17],
    right: [8, 25],
    top: [32, 21]
  },
  {
    src: '/images/cards/5.svg',
    smShow: false,
    w: [undefined, 13],
    right: [undefined, 8],
    top: [undefined, 20]
  },
  {
    src: '/images/cards/6.svg',
    smShow: false,
    w: [undefined, 21],
    right: [undefined, 4],
    top: [undefined, 43]
  }
]

// 卡片组件，包含浮动动画和鼠标响应
const FloatingCard = ({ card, index }: { card: any; index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)
  const time = useRef(0)
  const transform = useRef(0)

  // 自动浮动动画
  useEffect(() => {
    const cardElement = cardRef.current
    if (!cardElement) return

    let animationId: number

    const animate = () => {
      time.current += 0.02
      const A = isHovered ? 0.3 : 0.1
      const delta = Math.sin(time.current + index * 0.5) * A
      transform.current += delta
      cardElement.style.transform = `translateY(${transform.current}px)`
      animationId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId)
      }
    }
  }, [index, isHovered])

  // 鼠标移动监听
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!cardRef.current) return

      const rect = cardRef.current.getBoundingClientRect()
      const cardCenterX = rect.left + rect.width / 2
      const cardCenterY = rect.top + rect.height / 2

      const distanceX = e.clientX - cardCenterX
      const distanceY = e.clientY - cardCenterY
      const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY)

      // 鼠标距离影响动画幅度，距离越近影响越大
      const maxDistance = 200 // 最大影响距离
      const influence = Math.max(0, 1 - distance / maxDistance)

      setIsHovered(influence > 0.1)
    }

    window.addEventListener('mousemove', handleMouseMove)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  return (
    <div
      ref={cardRef}
      className={`
        absolute
        ${card.smShow ? '' : ' hidden md:block'}
        w-(--card-width)
        left-(--card-left)
        right-(--card-right)
        top-(--card-top)
        md:w-(--card-width-md)
        md:left-(--card-left-md)
        md:right-(--card-right-md)
        md:top-(--card-top-md)
        `}
      style={{
        '--card-width': card.w?.[0] ? `${card.w[0]}vw` : 'auto',
        '--card-left': card.left?.[0] ? `${card.left[0]}vw` : 'auto',
        '--card-right': card.right?.[0] ? `${card.right[0]}vw` : 'auto',
        '--card-top': card.top?.[0] ? `${card.top[0]}vh` : 'auto',
        '--card-width-md': card.w?.[1] ? `${card.w[1]}vw` : 'auto',
        '--card-left-md': card.left?.[1] ? `${card.left[1]}vw` : 'auto',
        '--card-right-md': card.right?.[1] ? `${card.right[1]}vw` : 'auto',
        '--card-top-md': card.top?.[1] ? `${card.top[1]}vh` : 'auto',
      } as React.CSSProperties}
    >
      <img
        src={card.src}
        onError={(e) => {
          const target = e.target as HTMLImageElement
          target.classList.add('hidden')
        }}
        className='w-full h-auto'
      />
    </div>
  )
}

export default function MainSection () {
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
      {/* 卡片图片部分 */}
      <div className='absolute left-0 w-screen top-0 bottom-0 z-1'>
        {cards.map((card, index) => (
          <FloatingCard key={index} card={card} index={index} />
        ))}
      </div>
      {/* 主体部分 */}
      <div className='flex flex-col items-center justify-center min-h-screen px-4 pt-[14vh] pb-8 md:py-8 absolute left-0 w-screen top-0 bottom-0 z-2'>
        {/* 标题部分 */}
        <h2
          className='mb-2 text-[#2D1B0F] text-[48px] leading-[44px] font-bold text-center tracking-[0px] lg:text-[99px] lg:leading-[90px]'
        >
          <img src='/images/title-cn.svg' className='w-[186px] lg:w-[297px]' />
        </h2>
        <div className='text-2xl font-extrabold text-[#2D1B0F] mb-8 tracking-widest mt-5 lg:text-4xl'>
          <img src='/images/title-en.svg' className='w-[254px] lg:w-[407px]' />
        </div>
        {/* 副标题 */}
        <div className='text-[#A08B7D] text-sm mb-8 text-center max-w-[100vw] font-alibaba_puhuiti font-thin lg:text-base lg:max-w-md'>
          专为HUSTer打造的校园神器！精准解决你的校园刚需！
        </div>
        {/* 下载按钮 */}
        <div className='flex flex-row gap-4 w-full max-w-[100vw] justify-center'>
          <a
            href='https://apps.apple.com/cn/app/hustoday/id6749206520'
            target='_blank'
            rel='noreferrer'
            className='flex items-center justify-center px-6 py-3 rounded-full bg-[#FF7667] text-white font-bold shadow hover:bg-[#ff3b2f] transition font-10 lg:font-18'
          >
            <img src='/images/apple.svg' className='w-5 h-5 mr-2' />
            <div>
              <span className='inline-block'>iOS</span>&nbsp;
              {/* <span className='inline-block'>下载</span> */}
            </div>
          </a>
          <a
            href='https://hustapp-cdn.hust.online/artifacts/android/215/app-release.apk'
            target='_blank'
            rel='noreferrer'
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
        {/* 用户群提示 */}
        <div className='mt-6 text-center relative'>
          <div className='mt-6 text-center'>
            <p className='text-[#A08B7D] font-alibaba_puhuiti font-thin text-sm'>
              用户群：
              <span
                className='font-bold text-[#FF7667] ml-1 cursor-pointer hover:text-[#FF7667] transition-colors duration-200 select-none'
                onClick={handleCopyGroupNumber}
              >680525929
              </span>（QQ）
            </p>
          </div>

          {/* 已复制提示动画 */}
          {copied && (
            <div
              className={`
                fixed top-[150px] left-1/2 transform -translate-x-1/2
                bg-[#FF7667ee] text-white px-4 py-2 rounded-lg shadow-lg
                text-sm font-medium whitespace-nowrap
                transition-all duration-300 ease-in-out
                ${showAnimation
                  ? 'opacity-100 translate-y-0 scale-100'
                  : 'opacity-0 translate-y-2 scale-95'
                }
                z-50
              `}
            >
              <div className='flex items-center gap-2'>
                <svg
                  className='w-4 h-4'
                  fill='currentColor'
                  viewBox='0 0 20 20'
                >
                  <path
                    fillRule='evenodd'
                    d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z'
                    clipRule='evenodd'
                  />
                </svg>
                已复制到剪贴板
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
