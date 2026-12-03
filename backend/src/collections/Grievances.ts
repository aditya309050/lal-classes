import type { CollectionConfig } from 'payload'

export const Grievances: CollectionConfig = {
  slug: 'grievances',
  admin: {
    useAsTitle: 'subject',
    defaultColumns: ['ticketNo', 'fullName', 'category', 'mobileNo', 'status', 'submittedAt'],
    group: 'Admissions & Inquiries',
  },
  access: {
    read: () => true,
    create: () => true,
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    { name: 'ticketNo', type: 'text', required: true, unique: true, index: true },
    { name: 'fullName', type: 'text', required: true },
    { name: 'mobileNo', type: 'text', required: true },
    { name: 'subject', type: 'text', required: true },
    {
      name: 'category',
      type: 'select',
      required: true,
      defaultValue: 'Academic',
      options: ['Academic', 'Administration', 'Entrance Test', 'Hostel & Transport', 'Other'],
    },
    { name: 'message', type: 'textarea', required: true },
    { name: 'submittedAt', type: 'text', required: true },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'SUBMITTED',
      options: ['SUBMITTED', 'UNDER_REVIEW', 'RESOLVED'],
    },
    { name: 'resolutionNotes', type: 'textarea' },
  ],
}
