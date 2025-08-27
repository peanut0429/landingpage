import IntroSection from './IntroSection'
import MainSection from './MainSection'
import FooterSection from './FooterSection'
import NavBar from '@/components/NavBar'

export default function HomeView () {
  return (
    <>
      <NavBar />
      <main>
        <MainSection />
        <IntroSection />
        <FooterSection />
      </main>
    </>
  )
}
