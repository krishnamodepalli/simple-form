import type { DefaultValues, FieldValues } from 'react-hook-form'
import type { $ZodType } from 'zod/v4/core'

export type FieldType =
  | 'text'
  | 'email'
  | 'password'
  | 'number'
  | 'textarea'
  | 'select'
  | 'checkbox'
  | 'toggle'

export type FieldConfig = {
  name: string
  label: string
  type: FieldType
  placeholder?: string
  /** Spans both columns in the 2-col grid */
  span?: 'full'
  /** Explicit column placement (1 = left, 2 = right) in 2-col layout */
  col?: 1 | 2
  /** Options for select fields only */
  options?: { label: string; value: string }[]
  /** Helper text rendered below the input when there is no error */
  hint?: string
  /**
   * When to run Zod validation for this specific field.
   * - 'onChange' → validates on every keystroke
   * - 'onBlur'   → validates when the field loses focus
   * - omit       → only validates on form submit (default RHF behaviour)
   */
  validationMode?: 'onChange' | 'onBlur'
  /**
   * Static boolean or a predicate receiving current form values.
   * The predicate is re-evaluated on every value change via useWatch.
   *
   * @example
   * // always disabled
   * disabled: true
   *
   * @example
   * // disabled until a condition is met
   * disabled: (values) => values.role !== 'admin'
   */
  disabled?: boolean | ((values: FieldValues) => boolean)
}

export type SmartFormProps<T extends FieldValues> = {
  fields: FieldConfig[]
  // Input type is FieldValues (not T) because coerce schemas like z.coerce.number()
  // have input type unknown — only the output is guaranteed to match T.
  schema: $ZodType<T, FieldValues>
  onSubmit: (data: T) => void | Promise<void>
  defaultValues?: DefaultValues<T>
  submitLabel?: string
  isLoading?: boolean
  /** Escape hatch: additional custom fields rendered below the auto-generated grid */
  children?: React.ReactNode
}
