export type Boon = {
  id: string
  name: string
  god: string
  description: string
  aspect: string
  rarity: 'Common' | 'Rare' | 'Epic' | 'Heroic'
}

export const boons: Boon[] = [
  {
    id: 'zeus-chain-lightning',
    name: 'Chain Lightning',
    god: 'Zeus',
    description: 'Your attack emits chain lightning that bounces between nearby foes.',
    aspect: 'Attack',
    rarity: 'Rare',
  },
  {
    id: 'poseidon-tidal-dash',
    name: 'Tidal Dash',
    god: 'Poseidon',
    description: 'Your dash damages foes and knocks them away, dealing bonus wall slam damage.',
    aspect: 'Dash',
    rarity: 'Epic',
  },
  {
    id: 'athena-divine-flourish',
    name: 'Divine Flourish',
    god: 'Athena',
    description: 'Your special is stronger and can deflect enemy projectiles.',
    aspect: 'Special',
    rarity: 'Common',
  },
  {
    id: 'aphrodite-passion-flare',
    name: 'Passion Flare',
    god: 'Aphrodite',
    description: 'Your call fires seeking projectiles that inflict Weak on enemies.',
    aspect: 'Call',
    rarity: 'Rare',
  },
  {
    id: 'dionysus-numbing-sensation',
    name: 'Numbing Sensation',
    god: 'Dionysus',
    description: 'Hangover afflicted foes move slower and deal reduced damage.',
    aspect: 'Curse',
    rarity: 'Common',
  },
  {
    id: 'artemis-support-fire',
    name: 'Support Fire',
    god: 'Artemis',
    description: 'After you cast or hit with attack/special, fire a seeking arrow.',
    aspect: 'Utility',
    rarity: 'Epic',
  },
]

