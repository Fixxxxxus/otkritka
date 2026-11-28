import { useEffect, useState } from 'react'
import { site } from './data/site.js'
import HeartSection from './components/HeartSection.jsx'
import StorySection from './components/StorySection.jsx'
import MemoryModal from './components/MemoryModal.jsx'

export default function App() {
  const [active, setActive] = useState(null)

  useEffect(() => {
    document.title = site.documentTitle
  }, [])

  return (
    <>
      <main inert={active ? true : undefined}>
        <HeartSection onOpen={setActive} />
        <StorySection suspended={active !== null} />
        <footer className="footer">
          <p>{site.mark}</p>
        </footer>
      </main>
      {active ? <MemoryModal key={active.id} item={active} onClose={() => setActive(null)} /> : null}
    </>
  )
}
