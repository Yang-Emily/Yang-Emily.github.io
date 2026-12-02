import { useState, useEffect } from 'react'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import News from './components/News'
import Publications from './components/Publications'
import Supervision from './components/Supervision'
import FireworksCursor from './components/FireworksCursor'
import TrialPage from './components/TrialPage'
import { resolvePage } from './trialRoutes'
import SketchMindPost from './blog/sketchmind/SketchMindPost'
import { initAnalytics, trackPage } from './analytics'


function App() {
  const getCurrentPage = () => resolvePage(window.location.hash)
  const [currentPage, setCurrentPage] = useState(getCurrentPage)
  const [activeSection, setActiveSection] = useState(getCurrentPage() === 'home' ? 'home' : getCurrentPage())

  useEffect(() => {
    const handleHashChange = () => {
      const page = getCurrentPage()
      setCurrentPage(page)
      setActiveSection(page)
      const target = page === 'home' && sessionStorage.getItem('scrollTo')
      if (target) {
        sessionStorage.removeItem('scrollTo')
        requestAnimationFrame(() => document.getElementById(target)?.scrollIntoView())
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' })
      }
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => { initAnalytics(); trackPage(currentPage) }, [currentPage])

  useEffect(() => {
    if (currentPage !== 'home') return

    const handleScroll = () => {
      const sections = ['home', 'news', 'publications']
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [currentPage])

  const isTrial = ['trial', 'weave-camellia', 'programming-knots', 'knitting-blocks'].includes(currentPage)

  return (
    <div className="min-h-screen bg-white">
      {/* 烟花特效 (博客页需要在画布上绘制，所以关闭) */}
      {currentPage !== 'sketchmind' && <FireworksCursor />}

      {/* 导航栏 */}
      <Navigation
        activeSection={isTrial ? 'trial' : activeSection}
        currentPage={isTrial ? 'trial' : currentPage}
      />

      {/* 主要内容 - 单页布局 */}
      {isTrial ? (
        <TrialPage demo={currentPage === 'knitting-blocks' ? 'blocks' : currentPage === 'weave-camellia' ? 'weave' : currentPage === 'programming-knots' ? 'code' : null} />
      ) : currentPage === 'sketchmind' ? (
        <SketchMindPost />
      ) : currentPage === 'supervision' ? (
        <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 min-h-[calc(100vh-69px)]">
          <Supervision />
        </main>
      ) : (
        <main>
          <div id="home">
            <Hero />
          </div>

          {/* News 和 Publications 两栏布局 */}
        <section className="pt-1 pb-4 px-4 sm:px-6 lg:px-8 bg-white">
            <div className="max-w-5xl mx-auto">
              <div className="grid md:grid-cols-[200px_1fr] gap-10">
                {/* 左侧：News */}
                <div id="news">
                  <News />
                </div>

                {/* 右侧：Publications */}
                <div>
                  <div id="publications">
                    <Publications />
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* 页脚 - 紧凑 */}
      <footer className="py-6 text-center text-sm text-gray-600 border-t border-gray-200">
        <p>© 2026 Yang Wu · Last updated: November 2026</p>
      </footer>
    </div>
  )
}

export default App
