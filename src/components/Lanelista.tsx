// Steg 2 · Komponenten visar listan och skickar HANDLINGAR uppåt. Den ändrar inget själv.
// UPPGIFT:
//   - Tom lista: <Card rubrik="Mina lån"><p>Du har inte lånat något än.</p></Card>
//   - Annars <Card rubrik="Mina lån"> med en <ul className="lan"> där varje lån är en <li key={pryl.id}> med:
//       <span className="lan__namn">{pryl.namn}</span>
//       Button "−" med etikett `Färre dagar: ${pryl.namn}`, avstängd när dagar <= MIN_DAGAR  → dispatch({ typ: "andraDagar", id, dagar: dagar - 1 })
//       <span>{dagar} dagar</span>
//       Button "+" med etikett `Fler dagar: ${pryl.namn}`, avstängd när dagar >= MAX_DAGAR  → dispatch({ typ: "andraDagar", id, dagar: dagar + 1 })
//       <span className="lan__summa">{formatPris(pryl.prisPerDag * dagar)}</span>
//       Button "Ta bort" med etikett `Ta bort: ${pryl.namn}` → dispatch({ typ: "taBort", id })
//     och efter listan: <p><strong>Totalt: {formatPris(totalSumma(lan))}</strong></p> samt Button "Töm listan" → dispatch({ typ: "tomma" })
import type { Lan, LanAction } from '../types.ts'
import { formatPris } from '../utils/format.ts'
import { MAX_DAGAR, MIN_DAGAR, totalSumma } from '../utils/lanReducer.ts'
import Button from './Button.tsx'
import Card from './Card.tsx'
type LanelistaProps = {
    lan: Lan[]
    dispatch: (action: LanAction) => void
}

export default function Lanelista({ lan, dispatch }: LanelistaProps) {
    void lan
    void dispatch
    return lan.length === 0 ? (
        <Card rubrik="Mina lån">
            <p>Du har inte lånat något än.</p>
        </Card>
    ) : (
        <Card rubrik="Mina lån">
            <ul className="lan">
                {lan.map((l) => (
                    <li key={l.pryl.id}>
                        <span className="lan__namn">{l.pryl.namn}</span>
                        <Button
                            etikett={`Färre dagar: ${l.pryl.namn}`}
                            disabled={l.dagar <= MIN_DAGAR}
                            onClick={() =>
                                dispatch({
                                    typ: 'andraDagar',
                                    id: l.pryl.id,
                                    dagar: l.dagar - 1
                                })
                            }
                        >
                            −
                        </Button>
                        <span>{l.dagar} dagar</span>
                        <Button
                            etikett={`Fler dagar: ${l.pryl.namn}`}
                            disabled={l.dagar >= MAX_DAGAR}
                            onClick={() => {
                                dispatch({
                                    typ: 'andraDagar',
                                    id: l.pryl.id,
                                    dagar: l.dagar + 1
                                })
                            }}
                        >
                            +
                        </Button>
                        <span className="lan__summa">
                            {formatPris(l.pryl.prisPerDag * l.dagar)}
                        </span>
                        <Button
                            etikett={`Ta bort: ${l.pryl.namn}`}
                            onClick={() =>
                                dispatch({ typ: 'taBort', id: l.pryl.id })
                            }
                        >
                            Ta bort
                        </Button>
                    </li>
                ))}
            </ul>
            <p>
                <strong>Totalt: {formatPris(totalSumma(lan))}</strong>
            </p>

            <Button onClick={() => dispatch({ typ: 'tomma' })}>
                Töm listan
            </Button>
        </Card>
    )
}
