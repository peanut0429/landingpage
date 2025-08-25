export default function MainSection () {
  return (
    <section>
      <div className='flex flex-col items-center justify-center min-h-screen bg-[#FFF8F2] px-4 py-8'>
        {/* 卡片图片部分 */}
        <div className='flex flex-col items-center w-full mb-6'>
          <div className='relative flex flex-row justify-center w-full mb-4'>
            <img
              src='https://cdn.jsdelivr.net/gh/hustoday/assets@main/card1.png'
              alt='课程卡片'
              className='w-56 lg:w-72 shadow-lg rounded-lg rotate-[-8deg] absolute left-1/2 -translate-x-1/2 top-0 z-10'
              style={{ top: 0, left: '45%' }}
            />
            <img
              src='https://cdn.jsdelivr.net/gh/hustoday/assets@main/card2.png'
              alt='事件卡片'
              className='w-48 lg:w-64 shadow-md rounded-lg rotate-[10deg] absolute left-1/2 -translate-x-1/2 top-10 z-0'
              style={{ top: 40, left: '55%' }}
            />
          </div>
        </div>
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
            className='flex items-center justify-center px-6 py-2 rounded-full bg-[#FF7667] text-white font-bold shadow hover:bg-[#ff3b2f] transition font-10 lg:font-18'
          >
            <img src='/images/apple.svg' className='w-5 h-5 mr-2' />
            <div>
              <span className='inline-block'>AppStore</span>&nbsp;
              <span className='inline-block'>下载</span>
            </div>
          </a>
          <a
            href='#'
            className='flex items-center justify-center px-6 py-6 rounded-full bg-[#FF7667] text-white font-bold shadow hover:bg-[#ff3b2f] transition font-10 lg:font-18'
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
