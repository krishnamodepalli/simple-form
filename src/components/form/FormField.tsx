import type { FieldConfig } from './types'
import { TextField } from './fields/TextField'
import { TextareaField } from './fields/TextareaField'
import { SelectField } from './fields/SelectField'
import { CheckboxField } from './fields/CheckboxField'
import { ToggleField } from './fields/ToggleField'

type Props = { config: FieldConfig }

export function FormField({ config }: Props) {
  switch (config.type) {
    case 'text':
    case 'email':
    case 'password':
    case 'number':
      return <TextField config={config} />
    case 'textarea':
      return <TextareaField config={config} />
    case 'select':
      return <SelectField config={config} />
    case 'checkbox':
      return <CheckboxField config={config} />
    case 'toggle':
      return <ToggleField config={config} />
  }
}
