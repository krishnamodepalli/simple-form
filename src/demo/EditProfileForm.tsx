import { useState } from 'react'
import { z } from 'zod'
import { SmartForm } from '@/components/form/SmartForm'
import type { FieldConfig } from '@/components/form/types'

const editProfileSchema = z.object({
  email: z.string().email('Please enter a valid email'),
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  bio: z.string().optional(),
  role: z.enum(['user', 'admin', 'moderator'], {
    error: 'Please select a role',
  }),
})

type EditProfileValues = z.infer<typeof editProfileSchema>

const fields: FieldConfig[] = [
  { name: 'email', label: 'Email Address', type: 'email', placeholder: 'you@example.com', span: 'full' },
  { name: 'firstName', label: 'First Name', type: 'text', placeholder: 'Jane', col: 1 },
  { name: 'lastName', label: 'Last Name', type: 'text', placeholder: 'Doe', col: 2 },
  { name: 'bio', label: 'Bio', type: 'textarea', placeholder: 'Tell us about yourself…', span: 'full' },
  {
    name: 'role',
    label: 'Role',
    type: 'select',
    span: 'full',
    options: [
      { label: 'User', value: 'user' },
      { label: 'Admin', value: 'admin' },
      { label: 'Moderator', value: 'moderator' },
    ],
  },
]

const defaultValues: EditProfileValues = {
  firstName: 'John',
  lastName: 'Doe',
  email: 'john@example.com',
  bio: 'I build things.',
  role: 'admin',
}

export function EditProfileForm() {
  const [submitted, setSubmitted] = useState<EditProfileValues | null>(null)

  const handleSubmit = (data: EditProfileValues) => {
    setSubmitted(data)
  }

  return (
    <div>
      <SmartForm<EditProfileValues>
        fields={fields}
        schema={editProfileSchema}
        onSubmit={handleSubmit}
        defaultValues={defaultValues}
        submitLabel="Save Changes"
      />

      {submitted && (
        <div className="mt-6">
          <p className="mb-2 text-sm font-semibold text-base-content">Saved data:</p>
          <pre className="overflow-auto rounded-lg bg-base-200 p-4 text-xs">
            {JSON.stringify(submitted, null, 2)}
          </pre>
        </div>
      )}
    </div>
  )
}
