export default function DesktopFooter () {
  return (
    <footer className='w-full py-22 px-8 lg:pl-12 lg:pr-20 flex flex-row items-start text-left bg-gray-50 gap-14'>
      {/* 左侧LOGO与介绍 */}
      <div className='flex-1 min-w-[220px] flex flex-col flex-[2] gap-2'>
        <div className='mb-2'>
          <img src='/images/logo-bingyan-with-text.svg' alt='Bingyan Studio' className='h-8 mb-2' />
        </div>
        <div className='text-sm text-[#656565] leading-6 mb-1 font-alibaba_puhuiti font-thin'>
          冰岩作坊，成立于1999年，是秉着独立自主、不断创新的核心精神，
          怀着做紧跟Web潮流的IT人的目标，
          走在中国高校互联网开发前列的学生团队。
        </div>
        <div className='text-xs text-[#A0A0A0] leading-6 mt-2 font-alibaba_puhuiti font-thin'>
          2023 © Powered by Bingyan Studio. All Rights Reserved.
          <br />
          备案号:鄂ICP备05011693号
        </div>
      </div>
      {/* 右侧三列 */}
      <div className='flex-[3] flex flex-row justify-between gap-3 font-alibaba_puhuiti font-thin text-xs text-[#000]'>
        {/* 联系我们 */}
        <div className='flex flex-col flex-[4.5]'>
          <div className='text-[#ED7370] font-bold leading-6 text-base mb-6'>联系我们</div>
          <div className='leading-6 mb-1'>
            <span className='text-[#FFA8AA] text-[0.83rem]'>邮箱 </span>
            <a
              href='mailto:contact@bingyan.net'
              className='underline'
            >
              CONTACT@BINGYAN.NET
            </a>
          </div>
          <div className='leading-6'>
            <span className='text-[#FFA8AA] text-[0.83rem]'>地址 </span>
            <span>武汉市洪山区珞喻路1037号亮胜楼1006</span>
          </div>
        </div>
        {/* 友情链接 */}
        <div className='flex flex-col flex-[2]'>
          <div className='text-[#ED7370] font-bold leading-6 text-base mb-6'>相关链接</div>
          <div className='leading-6 mb-1'>
            <a href='https://www.bingyan.net'>冰岩作坊</a>
          </div>
          <div className='leading-6 mb-1 hidden'>
            <a href='#'>日常招新报名</a>
          </div>
          <div className='leading-6 mb-1'>
            <a href='/contracts/agreement'>用户协议</a>
          </div>
          <div className='leading-6'>
            <a href='/contracts/privacy'>隐私政策</a>
          </div>
        </div>
        {/* 关注我们 */}
        <div className='flex flex-col flex-[3]'>
          <div className='text-[#ED7370] font-bold leading-6 text-base mb-6'>关注我们</div>
          <div className='flex flex-row flex-wrap items-center gap-2'>
            <div>
              <div className='leading-6'>
                <span className='text-[#FFA8AA] text-[0.83rem]'>小红书 </span>
                <a href='https://www.xiaohongshu.com/user/profile/626e954c00000000210259f5'>HUSTODAY</a>
              </div>
              <div className='leading-6'>
                <span className='text-[#FFA8AA] text-[0.83rem]'>小红书 </span>
                <a href='https://www.xiaohongshu.com/user/profile/6256f172000000001000684c'>冰岩作坊</a>
              </div>
              <div className='leading-6'>
                <span className='text-[#FFA8AA] text-[0.83rem]'>公众号 </span>
                <span>冰岩作坊</span>
              </div>
            </div>
            <img src='/images/qrcode-by-wx.jpg' alt='冰岩作坊' className='w-[64px] h-[64px]' />
          </div>
        </div>
      </div>
    </footer>
  )
}
