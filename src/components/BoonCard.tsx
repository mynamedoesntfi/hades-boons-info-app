import type { Boon } from '../data/boons'
import './BoonCard.css'

type BoonCardProps = {
  boon: Boon
}

export function BoonCard({ boon }: BoonCardProps) {
  return (
    <article className={`boon-card boon-card--${boon.god.toLowerCase()}`}>
      <header className="boon-card__header">
        <span className="boon-card__god">{boon.god}</span>
        <span className={`boon-card__rarity boon-card__rarity--${boon.rarity.toLowerCase()}`}>
          {boon.rarity}
        </span>
      </header>
      <h3 className="boon-card__title">{boon.name}</h3>
      <p className="boon-card__aspect">{boon.aspect}</p>
      <p className="boon-card__description">{boon.description}</p>
    </article>
  )
}

