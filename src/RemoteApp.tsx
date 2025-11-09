import { useMemo, useState } from 'react'
import { BoonCard } from './components/BoonCard'
import { boons } from './data/boons'
import './App.css'

const GOD_FILTER_OPTIONS = ['All', ...Array.from(new Set(boons.map((boon) => boon.god)))].sort()

function RemoteApp() {
  const [godFilter, setGodFilter] = useState<string>('All')

  const filteredBoons = useMemo(() => {
    if (godFilter === 'All') {
      return boons
    }
    return boons.filter((boon) => boon.god === godFilter)
  }, [godFilter])

  return (
    <div className="boon-app">
      <header className="boon-app__header">
        <div>
          <h2 className="boon-app__title">Boon Codex</h2>
          <p className="boon-app__subtitle">
            Browse Legendary and Epic boons available across the pantheon.
          </p>
        </div>

        <div className="boon-app__filters">
          <label className="boon-app__filter-label" htmlFor="god-filter">
            Filter by deity
          </label>
          <select
            id="god-filter"
            value={godFilter}
            onChange={(event) => setGodFilter(event.target.value)}
            className="boon-app__select"
          >
            {GOD_FILTER_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </header>

      <section className="boon-app__grid">
        {filteredBoons.map((boon) => (
          <BoonCard boon={boon} key={boon.id} />
        ))}
      </section>
    </div>
  )
}

export default RemoteApp

