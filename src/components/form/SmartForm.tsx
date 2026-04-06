import { useForm, FormProvider } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import type { FieldValues } from 'react-hook-form'
import type { SmartFormProps } from './types'
import { FormGrid } from './FormGrid'

export function SmartForm<T extends FieldValues>({
  fields,
  schema,
  onSubmit,
  defaultValues,
  submitLabel = 'Submit',
  isLoading = false,
  children,
}: SmartFormProps<T>) {
  const methods = useForm<T>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(schema as any),
    defaultValues,
  })

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)} noValidate>
        <FormGrid fields={fields} />

        {children}

        <div className="mt-6">
          <button
            type="submit"
            disabled={isLoading}
            className="btn btn-primary w-full"
          >
            {isLoading && <span className="loading loading-spinner" />}
            {submitLabel}
          </button>
        </div>
      </form>
    </FormProvider>
  )
}
