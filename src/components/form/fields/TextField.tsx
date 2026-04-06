import { useFormContext } from 'react-hook-form'
import type { FieldConfig } from '../types'
import { useFieldDisabled } from '../useFieldDisabled'
import { useFieldEvents } from '../useFieldEvents'

type Props = { config: FieldConfig }

export function TextField({ config }: Props) {
  const { formState: { errors } } = useFormContext()
  const fieldProps = useFieldEvents(config)
  const isDisabled = useFieldDisabled(config)
  const errorMessage = errors[config.name]?.message as string | undefined
  const hasError = Boolean(errorMessage)

  return (
    <fieldset className="fieldset w-full">
      <legend className="fieldset-legend">{config.label}</legend>
      <input
        type={config.type}
        placeholder={config.placeholder}
        disabled={isDisabled}
        className={`input w-full${hasError ? ' input-error' : ''}`}
        {...fieldProps}
      />
      {hasError ? (
        <p className="fieldset-label text-error">{errorMessage}</p>
      ) : config.hint ? (
        <p className="fieldset-label">{config.hint}</p>
      ) : null}
    </fieldset>
  )
}
