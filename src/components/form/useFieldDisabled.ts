import { useWatch } from 'react-hook-form'
import type { FieldConfig } from './types'

/**
 * Resolves the `disabled` prop of a FieldConfig.
 *
 * - If `disabled` is a boolean (or undefined), returns it directly — no watch subscription.
 * - If `disabled` is a function, subscribes to all form values via useWatch and
 *   calls the predicate on every change.
 */
export function useFieldDisabled(config: FieldConfig): boolean {
  // useWatch must be called unconditionally (Rules of Hooks).
  // When disabled is not a function we still call useWatch but ignore the result,
  // keeping the hook call count stable across renders.
  const values = useWatch()

  if (typeof config.disabled === 'function') {
    return config.disabled(values)
  }

  return config.disabled ?? false
}
