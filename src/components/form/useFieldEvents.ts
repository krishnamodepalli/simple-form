import { useFormContext } from 'react-hook-form'
import type { FieldConfig } from './types'

/**
 * Wraps RHF's register() to add per-field validation timing.
 *
 * RHF's global `mode` applies to every field uniformly. This hook lets each
 * field declare its own timing via `config.validationMode`:
 *
 *   - 'onChange' → calls trigger(name) after every keystroke / value change
 *   - 'onBlur'   → calls trigger(name) when the field loses focus
 *   - undefined  → no extra trigger; validation only runs on form submit
 *                  (or after first failed submit, per RHF's default behaviour)
 *
 * The hook always calls RHF's own onChange/onBlur first so the value is
 * committed to the store before validation reads it.
 */
export function useFieldEvents(config: FieldConfig) {
  const { register, trigger } = useFormContext()
  const registered = register(config.name)

  const onChange = async (event: Parameters<typeof registered.onChange>[0]) => {
    // Always let RHF update the internal store first
    await registered.onChange(event)
    if (config.validationMode === 'onChange') {
      void trigger(config.name)
    }
  }

  const onBlur = async (event: Parameters<typeof registered.onBlur>[0]) => {
    await registered.onBlur(event)
    if (config.validationMode === 'onBlur') {
      void trigger(config.name)
    }
  }

  // Spread registered last so name + ref are preserved, then override the handlers
  return { ...registered, onChange, onBlur }
}
