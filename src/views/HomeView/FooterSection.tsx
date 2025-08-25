import DesktopFooter from '@/components/DesktopFooter'
import MobileFooter from '@/components/MobileFooter'

export default function FooterSection () {
  return (
    <>
      <div className='md:hidden'>
        <MobileFooter />
      </div>
      <div className='hidden md:block'>
        <DesktopFooter />
      </div>
    </>
  )
}
