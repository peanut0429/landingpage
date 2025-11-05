export default function DesktopFooter () {
  return (
    <footer className='w-full py-22 px-8 lg:pl-12 lg:pr-20 flex flex-row items-start text-left bg-gray-50 gap-14'>
      {/* 左侧LOGO与介绍 */}
      <div className='flex-1 min-w-[220px] flex flex-col flex-[2] gap-2'>
        <div className='mb-2'>
          <div className='h-8 mb-2 flex items-center text-[#2D1B0F] font-bold text-lg'>软件工程项目团队</div>
        </div>
        <div className='text-sm text-[#656565] leading-6 mb-1 font-alibaba_puhuiti font-thin'>
          这是2023级软件工程课程设计项目儿童教育的落地页，该项目由来自CS2305的曹鼎言<br></br>张华力，胡超然，林奕嘉，袁心悦小组完成。
        </div>
        <div className='text-xs text-[#A0A0A0] leading-6 mt-2 font-alibaba_puhuiti font-thin'>
          2025 © 儿童教学. All Rights Reserved.
          <br />
          备案号: 不存在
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
              href='mailto:contact@example.com'
              className='underline'
            >
              U202399999@hust.edu.cn
            </a>
          </div>
          <div className='leading-6'>
            <span className='text-[#FFA8AA] text-[0.83rem]'>地址 </span>
            <span>湖北省武汉市洪山区华中科技大学南一楼804</span>
          </div>
        </div>
        {/* 友情链接 */}
        <div className='flex flex-col flex-[2]'>
          <div className='text-[#ED7370] font-bold leading-6 text-base mb-6'>相关链接</div>
          <div className='leading-6 mb-1'>
            <a href='https://www.duolingo.cn/'>项目参考</a>
          </div>
          <div className='leading-6 mb-1 hidden'>
            <a href='https://gitee.com/HomeArchbishop/math-whiz'>前端仓库</a>
          </div>
          <div className='leading-6 mb-1'>
            <a href='https://gitee.com/SoftwareEngineering2025/projects'>后端仓库</a>
          </div>
          <div className='leading-6'>
          <a href='https://gitee.com/HomeArchbishop/math-whiz'>前端仓库</a>
          </div>
        </div>
        
      </div>
    </footer>
  )
}
