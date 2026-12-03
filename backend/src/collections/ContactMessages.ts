import type { CollectionConfig } from 'payload'

export const ContactMessages: CollectionConfig = {
  slug: 'contact-messages',
  admin: {
    useAsTitle: 'subject',
    defaultColumns: ['fullName', 'phone', 'subject', 'status', 'submittedAt'],
    group: 'Admissions & Inquiries',
  },
  access: {
    read: ({ req }) => Boolean(req.user),
    create: () => true,
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    { name: 'fullName', type: 'text', required: true },
    { name: 'email', type: 'text' },
    { name: 'phone', type: 'text', required: true },
    { name: 'subject', type: 'text', required: true },
    { name: 'message', type: 'textarea', required: true },
    { name: 'submittedAt', type: 'text', required: true },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'NEW',
      options: ['NEW', 'REPLIED'],
    },
  ],
}
