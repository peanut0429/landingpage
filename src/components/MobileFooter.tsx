export default function MobileFooter () {
  return (
    <footer className='w-full py-8 flex flex-col items-center text-center bg-gray-50 font-alibaba_puhuiti font-thin text-xs text-[#000]'>
      <div className='mb-6'>
        <div className='mx-auto mb-2 h-26 flex items-center justify-center text-[#2D1B0F] font-bold text-lg'>Your Logo</div>
      </div>
      <div className='flex flex-col gap-6'>
        <div>
          <div className='text-base font-bold mb-2 text-[#ED7370]'>加入我们</div>
          <div className='w-32 mx-auto'>
            <div className='leading-6'>
              <a href='#'>品牌网站</a>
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
              <span className='text-[#FFA8AA] text-[0.83rem] font-bold'>平台 </span>
              <a href='#'>你的账号名</a>
            </div>
            <div className='leading-6'>
              <span className='text-[#FFA8AA] text-[0.83rem] font-bold'>平台 </span>
              <a href='#'>备用账号名</a>
            </div>
            <div className='leading-6'>
              <span className='text-[#FFA8AA] text-[0.83rem] font-bold'>公众号 </span>
              <span className='break-all'>你的公众号名</span>
            </div>
            <div>
              <img src='/images/qrcode-by-wx.jpg' alt='二维码占位' className='w-15 h-15 mx-auto' />
            </div>
          </div>
        </div>
        <div>
          <div className='text-base font-bold mb-2 text-[#ED7370]'>联系我们</div>
          <div className='w-fit mx-auto text-left'>
            <div className='leading-6'>
              <span className='text-[#FFA8AA] text-[0.83rem] font-bold'>邮箱 </span>
              <a href='mailto:contact@example.com' className='underline'>CONTACT@EXAMPLE.COM</a>
            </div>
            <div className='leading-6'>
              <span className='text-[#FFA8AA] text-[0.83rem] font-bold'>地址 </span>
              <span>你的公司地址占位</span>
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
        <span>© 2025 Your Company 版权所有</span>
      </div>
    </footer>
  )
}
