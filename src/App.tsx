import { useState } from 'react'
import { z } from 'zod'
import { SignupForm } from '@/demo/SignupForm'
import { EditProfileForm } from '@/demo/EditProfileForm'
import { SmartForm } from '@/components/form/SmartForm'
import type { FieldConfig } from '@/components/form/types'

// ─── Form 3: Account Settings ──────────────────────────────────────────────

const accountSettingsSchema = z.object({
  username: z.string().min(3, 'Username must be at least 3 characters'),
  displayName: z.string().min(1, 'Display name is required'),
  email: z.string().email('Please enter a valid email'),
  age: z.coerce.number().min(13, 'Must be at least 13').max(120, 'Invalid age'),
  website: z.string().url('Must be a valid URL').or(z.literal('')).optional(),
  country: z.enum(['us', 'uk', 'ca', 'au'], { error: 'Please select a country' }),
  bio: z.string().max(300, 'Bio must be under 300 characters').optional(),
  emailNotifications: z.boolean().optional(),
  smsNotifications: z.boolean().optional(),
  publicProfile: z.boolean().optional(),
  twoFactorAuth: z.boolean().optional(),
})

type AccountSettingsValues = z.infer<typeof accountSettingsSchema>

const accountSettingsFields: FieldConfig[] = [
  { name: 'username', label: 'Username', type: 'text', placeholder: 'janedoe', col: 1, hint: 'Lowercase letters and numbers only' },
  { name: 'displayName', label: 'Display Name', type: 'text', placeholder: 'Jane Doe', col: 2 },
  { name: 'email', label: 'Email Address', type: 'email', placeholder: 'jane@example.com', span: 'full' },
  { name: 'age', label: 'Age', type: 'number', placeholder: '25', col: 1 },
  { name: 'website', label: 'Website', type: 'text', placeholder: 'https://yoursite.com', col: 2 },
  {
    name: 'country',
    label: 'Country',
    type: 'select',
    span: 'full',
    options: [
      { label: 'United States', value: 'us' },
      { label: 'United Kingdom', value: 'uk' },
      { label: 'Canada', value: 'ca' },
      { label: 'Australia', value: 'au' },
    ],
  },
  { name: 'bio', label: 'Bio', type: 'textarea', placeholder: 'A short bio about yourself…', span: 'full', hint: 'Max 300 characters' },
  { name: 'emailNotifications', label: 'Email Notifications', type: 'toggle', col: 1 },
  { name: 'smsNotifications', label: 'SMS Notifications', type: 'toggle', col: 2 },
  { name: 'publicProfile', label: 'Public Profile', type: 'toggle', col: 1 },
  { name: 'twoFactorAuth', label: 'Two-Factor Authentication', type: 'toggle', col: 2 },
]

function AccountSettingsForm() {
  const [submitted, setSubmitted] = useState<AccountSettingsValues | null>(null)

  return (
    <div>
      <SmartForm<AccountSettingsValues>
        fields={accountSettingsFields}
        schema={accountSettingsSchema}
        onSubmit={setSubmitted}
        submitLabel="Save Settings"
        defaultValues={{
          username: 'janedoe',
          displayName: 'Jane Doe',
          email: 'jane@example.com',
          emailNotifications: true,
          publicProfile: true,
          twoFactorAuth: false,
          smsNotifications: false,
        }}
      />
      {submitted && (
        <div className="mt-6">
          <p className="mb-2 text-sm font-semibold text-base-content">Saved settings:</p>
          <pre className="overflow-auto rounded-lg bg-base-200 p-4 text-xs">
            {JSON.stringify(submitted, null, 2)}
          </pre>
        </div>
      )}
    </div>
  )
}

// ─── Form 4: Support Ticket ────────────────────────────────────────────────

const supportTicketSchema = z.object({
  fullName: z.string().min(1, 'Full name is required'),
  email: z.string().email('Please enter a valid email'),
  priority: z.enum(['low', 'medium', 'high', 'critical'], { error: 'Please select a priority' }),
  category: z.enum(['billing', 'technical', 'account', 'other'], { error: 'Please select a category' }),
  subject: z.string().min(5, 'Subject must be at least 5 characters'),
  reproSteps: z.coerce.number().min(1).max(20).optional(),
  description: z.string().min(20, 'Please describe the issue in at least 20 characters'),
  attachLogs: z.boolean().optional(),
  notifyOnUpdate: z.boolean().optional(),
  urgent: z.boolean().optional(),
  agreeToSLA: z.boolean().refine((v) => v === true, { message: 'You must agree to the SLA terms' }),
})

type SupportTicketValues = z.infer<typeof supportTicketSchema>

const supportTicketFields: FieldConfig[] = [
  { name: 'fullName', label: 'Full Name', type: 'text', placeholder: 'Jane Doe', col: 1 },
  { name: 'email', label: 'Email Address', type: 'email', placeholder: 'jane@example.com', col: 2 },
  {
    name: 'priority',
    label: 'Priority',
    type: 'select',
    col: 1,
    options: [
      { label: 'Low', value: 'low' },
      { label: 'Medium', value: 'medium' },
      { label: 'High', value: 'high' },
      { label: 'Critical', value: 'critical' },
    ],
  },
  {
    name: 'category',
    label: 'Category',
    type: 'select',
    col: 2,
    options: [
      { label: 'Billing', value: 'billing' },
      { label: 'Technical', value: 'technical' },
      { label: 'Account', value: 'account' },
      { label: 'Other', value: 'other' },
    ],
  },
  { name: 'subject', label: 'Subject', type: 'text', placeholder: 'Briefly describe your issue', span: 'full' },
  { name: 'reproSteps', label: 'Number of Reproduction Steps', type: 'number', placeholder: '3', col: 1, hint: 'How many steps to reproduce?' },
  { name: 'attachLogs', label: 'Attach System Logs', type: 'toggle', col: 2 },
  { name: 'description', label: 'Description', type: 'textarea', placeholder: 'Describe the issue in detail…', span: 'full' },
  { name: 'notifyOnUpdate', label: 'Notify me on ticket updates', type: 'toggle', col: 1 },
  { name: 'urgent', label: 'Mark as Urgent', type: 'toggle', col: 2 },
  { name: 'agreeToSLA', label: 'I agree to the SLA terms', type: 'checkbox', span: 'full' },
]

function SupportTicketForm() {
  const [submitted, setSubmitted] = useState<SupportTicketValues | null>(null)

  return (
    <div>
      <SmartForm<SupportTicketValues>
        fields={supportTicketFields}
        schema={supportTicketSchema}
        onSubmit={setSubmitted}
        submitLabel="Submit Ticket"
        defaultValues={{ agreeToSLA: false, notifyOnUpdate: true, urgent: false, attachLogs: false }}
      />
      {submitted && (
        <div className="mt-6">
          <p className="mb-2 text-sm font-semibold text-base-content">Ticket submitted:</p>
          <pre className="overflow-auto rounded-lg bg-base-200 p-4 text-xs">
            {JSON.stringify(submitted, null, 2)}
          </pre>
        </div>
      )}
    </div>
  )
}

// ─── App ───────────────────────────────────────────────────────────────────

const forms = [
  {
    title: 'Create Account',
    description: 'Mixed full-span and 2-column layout with cross-field password validation.',
    component: <SignupForm />,
  },
  {
    title: 'Edit Profile',
    description: 'Config-driven form with defaultValues pre-filling every field.',
    component: <EditProfileForm />,
  },
  {
    title: 'Account Settings',
    description: 'All field types in one form: text, email, number, select, textarea, toggle × 4.',
    component: <AccountSettingsForm />,
  },
  {
    title: 'Support Ticket',
    description: 'Toggles and checkboxes mixed with selects, number, textarea, and SLA agreement.',
    component: <SupportTicketForm />,
  },
]

export default function App() {
  return (
    <div className="min-h-screen bg-base-200 px-4 py-12">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-base-content">
            Config-Driven Form Builder
          </h1>
          <p className="mt-2 text-base-content/60">
            A generic, Zod-validated form system built with React Hook Form and daisyUI
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {forms.map(({ title, description, component }) => (
            <div key={title} className="card bg-base-100 shadow-md">
              <div className="card-body">
                <h2 className="card-title text-xl">{title}</h2>
                <p className="mb-4 text-sm text-base-content/60">{description}</p>
                {component}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
