import { useState } from 'react'
import { z } from 'zod'
import { SmartForm } from '@/components/form/SmartForm'
import type { FieldConfig } from '@/components/form/types'

const signupSchema = z
  .object({
    email: z.string().email('Please enter a valid email'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
    firstName: z.string().min(1, 'First name is required'),
    lastName: z.string().min(1, 'Last name is required'),
    bio: z.string().optional(),
    role: z.enum(['user', 'admin', 'moderator'], {
      error: 'Please select a role',
    }),
    agreeToTerms: z
      .boolean()
      .refine((v) => v === true, { message: 'You must accept the terms' }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  })

type SignupFormValues = z.infer<typeof signupSchema>

const fields: FieldConfig[] = [
  { name: 'email', label: 'Email Address', type: 'email', placeholder: 'you@example.com', span: 'full' },
  { name: 'password', label: 'Password', type: 'password', placeholder: '••••••••', col: 1 },
  { name: 'confirmPassword', label: 'Confirm Password', type: 'password', placeholder: '••••••••', col: 2 },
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
  { name: 'agreeToTerms', label: 'I agree to the Terms of Service', type: 'checkbox', span: 'full' },
]

export function SignupForm() {
  const [submitted, setSubmitted] = useState<SignupFormValues | null>(null)

  const handleSubmit = (data: SignupFormValues) => {
    setSubmitted(data)
  }

  return (
    <div>
      <SmartForm<SignupFormValues>
        fields={fields}
        schema={signupSchema}
        onSubmit={handleSubmit}
        submitLabel="Create Account"
        defaultValues={{ agreeToTerms: false }}
      />

      {submitted && (
        <div className="mt-6">
          <p className="mb-2 text-sm font-semibold text-base-content">Submitted data:</p>
          <pre className="overflow-auto rounded-lg bg-base-200 p-4 text-xs">
            {JSON.stringify(submitted, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}
