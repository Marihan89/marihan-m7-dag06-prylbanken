// Steg 1 · En reducer är en ren funktion: (gammalt state, handling) → nytt state.
// Den ändrar ALDRIG det gamla statet. Den bygger en ny lista. Det gör den enkel att testa utan React.
import type { Lan, LanAction } from '../types.ts'

export const MIN_DAGAR = 1
export const MAX_DAGAR = 14

// Hjälp som hindrar oss från att glömma en handling i switch. Om alla fall är hanterade är action av typen never.
function ingenMer(action: never): never {
    throw new Error(`Okänd handling: ${JSON.stringify(action)}`)
}

// UPPGIFT: Fyll i varje case i switch. Returnera alltid en NY lista (aldrig push eller splice):
//   "laggTill":   om pryl inte är ledig, eller redan finns i listan: returnera state oförändrat.
//                 annars: [...state, { pryl: action.pryl, dagar: MIN_DAGAR }]
//   "taBort":     state.filter(...) utan lånet med det id:t
//   "andraDagar": klämm dagar mellan MIN_DAGAR och MAX_DAGAR (Math.min / Math.max)
//                 state.map(...) där rätt lån får nytt dagar: { ...l, dagar }
//   "tomma":      returnera en tom lista
export function lanReducer(state: Lan[], action: LanAction): Lan[] {
    switch (action.typ) {
        case 'laggTill':
            if (
                !action.pryl.ledig ||
                state.some((p) => p.pryl.id === action.pryl.id)
            )
                return state
            else return [...state, { pryl: action.pryl, dagar: MIN_DAGAR }]

        case 'taBort':
            return state.filter((s) => s.pryl.id !== action.id)
        case 'andraDagar': {
            const dagar = Math.max(MIN_DAGAR, Math.min(MAX_DAGAR, action.dagar))

            return state.map((s) =>
                s.pryl.id === action.id ? { ...s, dagar } : s
            )
        }

        case 'tomma':
            return [] // TODO: byt ut
        default:
            return ingenMer(action)
    }
}

// UPPGIFT: summan av pris per dag gånger dagar för alla lån (tips: reduce, startvärde 0).
export function totalSumma(lan: Lan[]): number {
    void lan

    return lan.reduce((sum, l) => {
        return sum + l.dagar * l.pryl.prisPerDag
    }, 0)
}
