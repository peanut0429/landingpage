export default function MobileFooter () {
  return (
    <footer className='w-full py-8 flex flex-col items-center text-center bg-gray-50 font-alibaba_puhuiti font-thin text-xs text-[#000]'>
      <div className='mb-6'>
        <img src='/images/logo-hustoday.svg' alt='hustoday.1037' className='mx-auto mb-2 h-26' />
      </div>
      <div className='flex flex-col gap-6'>
        <div>
          <div className='text-base font-bold mb-2 text-[#ED7370]'>加入我们</div>
          <div className='w-32 mx-auto'>
            <div className='leading-6'>
              <a href='https://m.bingyan.net'>冰岩作坊</a>
            </div>
            <div className='leading-6 hidden'>
              日常招新报名
            </div>
          </div>
        </div>
        <div>
          <div className='text-base font-bold mb-2 text-[#ED7370]'>关注我们</div>
          <div className='w-fit mx-auto text-left'>
            <div className='leading-6'>
              <span className='text-[#FFA8AA] text-[0.83rem] font-bold'>小红书 </span>
              <a href='https://www.xiaohongshu.com/user/profile/626e954c00000000210259f5'>HUSTODAY</a>
            </div>
            <div className='leading-6'>
              <span className='text-[#FFA8AA] text-[0.83rem] font-bold'>小红书 </span>
              <a href='https://www.xiaohongshu.com/user/profile/6256f172000000001000684c'>冰岩作坊</a>
            </div>
            <div className='leading-6'>
              <span className='text-[#FFA8AA] text-[0.83rem] font-bold'>公众号 </span>
              <span className='break-all'>冰岩作坊</span>
            </div>
            <div>
              <img src='/images/qrcode-by-wx.jpg' alt='冰岩作坊' className='w-15 h-15 mx-auto' />
            </div>
          </div>
        </div>
        <div>
          <div className='text-base font-bold mb-2 text-[#ED7370]'>联系我们</div>
          <div className='w-fit mx-auto text-left'>
            <div className='leading-6'>
              <span className='text-[#FFA8AA] text-[0.83rem] font-bold'>邮箱 </span>
              <a href='mailto:contact@bingyan.net' className='underline'>CONTACT@BINGYAN.NET</a>
            </div>
            <div className='leading-6'>
              <span className='text-[#FFA8AA] text-[0.83rem] font-bold'>地址 </span>
              <span>武汉市洪山区珞喻路1037号亮胜楼1006</span>
            </div>
          </div>
        </div>
      </div>
      <hr className='w-[90%] border-t border-[#ED7370] mt-10 mb-4' />
      <div className='flex flex-col items-center gap-2 mb-4'>
        <a href='/contracts/privacy' className='leading-6 underline'>隐私政策</a>
        <a href='/contracts/agreement' className='leading-6 underline'>服务条款</a>
      </div>
      <div className='flex items-center justify-center gap-2 mt-4 mb-8'>
        <span>© 2025 冰岩在线 版权所有</span>
      </div>
    </footer>
  )
}
