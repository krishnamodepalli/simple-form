import type { FieldConfig } from './types'
import { FormField } from './FormField'

type Props = { fields: FieldConfig[] }

/**
 * Row descriptor produced by the binning algorithm.
 * - "full"  → single field spanning both columns (col-span-2)
 * - "pair"  → up to two fields: left (col 1) and optional right (col 2)
 */
type FullRow = { kind: 'full'; field: FieldConfig }
type PairRow = { kind: 'pair'; left?: FieldConfig; right?: FieldConfig }
type Row = FullRow | PairRow

/**
 * Bin a flat FieldConfig array into rows for the 2-column grid.
 *
 * Rules (applied in order as we walk the array):
 *  1. span:"full" or no col defined  → own full-width row
 *  2. col:1                          → start a new pair row (left slot)
 *  3. col:2 after col:1              → fill the right slot of the open pair row
 *  4. col:2 without a preceding col:1 → orphan: render alone in the right slot
 */
function binFields(fields: FieldConfig[]): Row[] {
  const rows: Row[] = []
  let openPair: PairRow | null = null

  const flushPair = () => {
    if (openPair) {
      rows.push(openPair)
      openPair = null
    }
  }

  for (const field of fields) {
    // Full-span field: close any open pair, then add as its own row
    if (field.span === 'full' || field.col === undefined) {
      flushPair()
      rows.push({ kind: 'full', field })
      continue
    }

    if (field.col === 1) {
      // A col:1 always starts a fresh pair row
      flushPair()
      openPair = { kind: 'pair', left: field }
      continue
    }

    if (field.col === 2) {
      if (openPair) {
        // Happy path: fill the right slot and close the row
        openPair.right = field
        flushPair()
      } else {
        // Orphan col:2 – no preceding col:1; render alone in the right slot
        rows.push({ kind: 'pair', right: field })
      }
      continue
    }
  }

  // Flush any pair row that was never closed (col:1 with no following col:2)
  flushPair()

  return rows
}

export function FormGrid({ fields }: Props) {
  const rows = binFields(fields)

  return (
    <div className="flex flex-col gap-4">
      {rows.map((row, i) => {
        if (row.kind === 'full') {
          return (
            <div key={i} className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <FormField config={row.field} />
              </div>
            </div>
          )
        }

        // pair row – left and/or right
        return (
          <div key={i} className="grid grid-cols-2 gap-4">
            <div className="col-span-1">
              {row.left ? <FormField config={row.left} /> : null}
            </div>
            <div className="col-span-1">
              {row.right ? <FormField config={row.right} /> : null}
            </div>
          </div>
        )
      })}
    </div>
  )
}
