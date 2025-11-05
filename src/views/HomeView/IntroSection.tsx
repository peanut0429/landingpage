import React, { useEffect, useRef, useState } from 'react'

interface IntroItem {
  title: string
  description: string
  imageUrl: string
  imageRatio: number
  imageAlt: string
}

const introItems: IntroItem[] = [
  {
    title: '操作极简',
    description: '登陆后开机即用，让孩子一键进入学习模式',
    imageUrl: '/images/intro/entrance.jpg',
    imageRatio: 781 / 665,
    imageAlt: '登陆界面'
  },
  {
    title: '错题快练',
    description: '错题本随学随练，让孩子快速掌握知识点',
    imageUrl: '/images/intro/wrongpage.jpg',
    imageRatio: 693 / 672,
    imageAlt: '错题本'
  },
  {
    title: '界面友好',
    description: '界面简洁，操作流畅，让孩子轻松上手',
    imageUrl: '/images/intro/calculate.jpg',
    imageRatio: 601 / 609,
    imageAlt: '做题界面'
  },
  {
    title: '多语言适配',
    description: '支持多种语言，走向国际教育',
    imageUrl: '/images/intro/multilanguage.jpg',
    imageRatio: 743 / 601,
    imageAlt: '中英文切换'
  }
]

export default function IntroSection () {
  const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set())
  const [loadedImages, setLoadedImages] = useState<Set<number>>(new Set())
  const itemRefs = useRef<(HTMLDivElement | null)[]>([])

  // 图片加载完成处理
  const handleImageLoad = (index: number) => {
    setLoadedImages(prev => new Set([...prev, index]))
  }

  // 图片加载失败处理
  const handleImageError = (index: number) => {
    const item = introItems[index]
    if (item) {
      console.warn(`图片加载失败: ${item.imageUrl}`)
    }
    // 即使加载失败也标记为已处理，避免无限等待
    handleImageLoad(index)
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0')
            setVisibleItems(prev => new Set([...prev, index]))
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    )

    itemRefs.current.forEach((ref) => {
      if (ref) {
        observer.observe(ref)
      }
    })

    return () => observer.disconnect()
  }, [])

  return (
    <section className='flex flex-col items-center bg-gray-50' id='intro'>
      <FolderDiv />
      {/* 内容区域 */}
      <div className='flex flex-col gap-30 md:gap-70 max-w-70 md:max-w-[77vw] py-23'>
        {introItems.map((item, index) => (
          <div
            key={index}
            className='group'
            ref={(el) => {
              itemRefs.current[index] = el
            }}
            data-index={index}
          >
            <div
              className={`
                flex flex-col
                md:flex-row items-center
                gap-6 md:gap-[7%]
                ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}
                transition-all duration-1000 ease-out
                ${visibleItems.has(index)
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
                }
              `}
            >
              {/* 文字区域 - 独立显示，不依赖图片加载（占位） */}
              <div
                className={`
                  w-full md:flex-1 text-center md:text-left space-y-3 md:space-x-6
                  transition-all duration-700 ease-out
                  ${visibleItems.has(index)
                    ? 'opacity-100 translate-x-0'
                    : index % 2 === 0
                      ? 'opacity-0 translate-x-8'
                      : 'opacity-0 -translate-x-8'
                  }
                `}
              >
                <div className='h-8 w-auto mx-auto md:mx-0 text-[#2D1B0F] font-bold text-lg md:text-xl'>
                  {item.title}
                </div>
                <p className='text-gray-600 leading-relaxed text-4 leading-6 font-alibaba_puhuiti font-thin'>
                  {item.description}
                </p>
              </div>
              {/* 图片区域 - 每张图片独立加载和显示 */}
              <div
                className={`
                  w-full md:flex-1
                  transition-all duration-700 ease-out delay-100
                  ${visibleItems.has(index)
                    ? 'opacity-100 scale-100'
                    : 'opacity-0 scale-95'
                  }
                `}
              >
                {/* 图片占位符 - 只在图片未加载时显示 */}
                {!loadedImages.has(index) && (
                  <div
                    className='w-full bg-gray-200 animate-pulse rounded-lg flex items-center justify-center'
                    style={{ aspectRatio: item.imageRatio }}
                  >
                    <div className='text-gray-400 text-sm' />
                  </div>
                )}
                {/* 实际图片 - 加载完成后立即显示 */}
                <img
                  src={item.imageUrl}
                  alt={item.imageAlt}
                  className={`block w-full h-auto object-contain transition-opacity duration-300 ${
                    loadedImages.has(index) ? 'opacity-100' : 'opacity-0'
                  }`}
                  style={{ aspectRatio: item.imageRatio }}
                  onLoad={() => handleImageLoad(index)}
                  onError={() => handleImageError(index)}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function FolderDiv () {
  return (
    <div className='w-full hidden md:block h-23 relative overflow-hidden'>
      <div className='bg-[#FFF8F2] absolute w-[33vw] right-0 top-0 bottom-0' />
      <div
        className='bg-gray-50 absolute w-[15vw] right-[23vw] top-0 bottom-0 rounded-tr-[3rem]'
        style={{
          transform: 'skew(4.22deg)',
          boxShadow: '8px 5px 10px 0 rgba(0, 0, 0, 0.1)'
        }}
      />
    </div>
  )
}
