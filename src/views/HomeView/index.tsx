import IntroSection from './IntroSection'
import MainSection from './MainSection'
import FooterSection from './FooterSection'
import NavBar from '@/components/NavBar'
import BetaModal from '@/components/BetaModal'
import { useState } from 'react'

export default function HomeView () {
  const [isBetaModalOpen, setIsBetaModalOpen] = useState(false)

  return (
    <>
      <NavBar setIsBetaModalOpen={setIsBetaModalOpen} />
      <main>
        <MainSection />
        <IntroSection />
        <FooterSection />
      </main>

      {/* 内测弹窗 */}
      <BetaModal
        isOpen={isBetaModalOpen}
        onClose={() => setIsBetaModalOpen(false)}
      />
    </>
  )
}
