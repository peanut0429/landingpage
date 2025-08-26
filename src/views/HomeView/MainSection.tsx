// 按照图片和指示，重新调整卡片的相对位置，确保在md屏幕下1-6号卡片布局与图片一致
const cards = [
  {
    src: '/images/cards/1.svg',
    smShow: true,
    className: 'w-[56vw] left-[7vw] top-[28vh] md:w-[21vw] md:left-[7vw] md:top-[19vh]'
  },
  {
    src: '/images/cards/2.svg',
    smShow: false,
    className: 'md:w-[21vw] md:left-[7vw] md:top-[43vh]'
  },
  {
    src: '/images/cards/3.svg',
    smShow: false,
    className: 'md:w-[21vw] md:left-[8vw] md:top-[64vh]'
  },
  {
    src: '/images/cards/4.svg',
    smShow: true,
    className: 'w-[35vw] right-[8vw] top-[32vh] md:w-[17vw] md:right-[25vw] md:top-[21vh]'
  },
  {
    src: '/images/cards/5.svg',
    smShow: false,
    className: 'md:w-[13vw] md:right-[8vw] md:top-[20vh]'
  },
  {
    src: '/images/cards/6.svg',
    smShow: false,
    className: 'md:w-[21vw] md:right-[4vw] md:top-[43vh]'
  }
]

export default function MainSection () {
  return (
    <section className='w-screen h-screen relative bg-[#FFF8F2]'>
      {/* 卡片图片部分 */}
      <div className='absolute left-0 w-screen top-0 bottom-0 z-1'>
        {cards.map((card, index) => (
          <img
            key={index}
            src={card.src}
            onError={(e) => {
              const target = e.target as HTMLImageElement
              target.classList.add('hidden')
            }}
            className={'absolute ' + card.className + (card.smShow ? '' : ' hidden md:block')}
          />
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
            href='#'
            className='flex items-center justify-center px-6 py-3 rounded-full bg-[#FF7667] text-white font-bold shadow hover:bg-[#ff3b2f] transition font-10 lg:font-18'
          >
            <img src='/images/apple.svg' className='w-5 h-5 mr-2' />
            <div>
              <span className='inline-block'>AppStore</span>&nbsp;
              <span className='inline-block'>下载</span>
            </div>
          </a>
          <a
            href='#'
            className='flex items-center justify-center px-6 py-3 rounded-full bg-[#FF7667] text-white font-bold shadow hover:bg-[#ff3b2f] transition font-10 lg:font-18'
          >
            <img src='/images/android.svg' className='w-5 h-5 mr-2' />
            <div className='flex-1 flex items-center justify-center'>
              <div>
                <span className='inline-block'>Android</span>&nbsp;
                <span className='inline-block'>下载</span>
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}
