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
    title: '智能日程',
    description: '还在为手动录入实验课、实训课而烦恼吗？hustoday 能一键智能导入你的全部课表，精准识别所有课程类型。搭配免费的桌面小组件，让你的大学生活，从此告别匆忙，尽在掌握。',
    imageUrl: '/images/intro/智能日程.svg',
    imageRatio: 781 / 665,
    imageAlt: '智能日程'
  },
  {
    title: '校园热点',
    description: '由「喻家山下」团队为 hustoday 独家运营，无论是选课通知、重要讲座，还是人声鼎沸的校园热点，我们都为你精准推送。无需费力搜寻，让你足不出户，也能成为最了解华科的人。',
    imageUrl: '/images/intro/校园热点.png',
    imageRatio: 693 / 672,
    imageAlt: '校园热点'
  },
  {
    title: '全面搜索',
    description: '还在为找一份通知、一个邮箱、或是一个办事流程而焦头烂额？hustoday 的全面搜索功能，为你聚合了你需要的答案，不必再迷失于繁杂的网页中，只是一次输入，剩下的，请放心交给我们。',
    imageUrl: '/images/intro/全面搜索.svg',
    imageRatio: 601 / 609,
    imageAlt: '全面搜索'
  },
  {
    title: '选课助手',
    description: '每一门选修课，都应是一次有趣的探索，而非一场未知的赌博。hustoday 的「爱选修」功能，汇集了华科史上最全的选修课程库，与历届学长学姐最真实的"避坑"指南和高分评价，让你的每一分学分都物超所值。',
    imageUrl: '/images/intro/选课助手.svg',
    imageRatio: 743 / 601,
    imageAlt: '选课助手'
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
              {/* 文字区域 - 独立显示，不依赖图片加载 */}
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
                <img src={`/images/intro/t-${item.title}.svg`} alt={item.title} className='h-8 w-auto mx-auto md:mx-0' />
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
