import { useFormContext } from 'react-hook-form'
import type { FieldConfig } from '../types'
import { useFieldDisabled } from '../useFieldDisabled'
import { useFieldEvents } from '../useFieldEvents'

type Props = { config: FieldConfig }

export function CheckboxField({ config }: Props) {
  const { formState: { errors } } = useFormContext()
  const fieldProps = useFieldEvents(config)
  const isDisabled = useFieldDisabled(config)
  const errorMessage = errors[config.name]?.message as string | undefined
  const hasError = Boolean(errorMessage)

  return (
    <fieldset className="fieldset w-full">
      <label className="label cursor-pointer justify-start gap-3">
        <input
          type="checkbox"
          disabled={isDisabled}
          className="checkbox"
          {...fieldProps}
        />
        <span className="text-base-content">{config.label}</span>
      </label>
      {hasError ? (
        <p className="fieldset-label text-error">{errorMessage}</p>
      ) : config.hint ? (
        <p className="fieldset-label">{config.hint}</p>
      ) : null}
    </fieldset>
  )
}
