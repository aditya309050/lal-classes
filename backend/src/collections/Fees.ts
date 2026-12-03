import type { CollectionConfig } from 'payload'

export const Fees: CollectionConfig = {
  slug: 'fees',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['admissionNo', 'studentName', 'term', 'amount', 'status', 'dueDate'],
    group: 'Finance & Fees',
  },
  access: {
    read: () => true,
    create: ({ req }) => Boolean(req.user),
    update: () => true,
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    { name: 'studentId', type: 'text', required: true, index: true },
    { name: 'admissionNo', type: 'text', required: true, index: true },
    { name: 'studentName', type: 'text', required: true },
    { name: 'grade', type: 'text', required: true },
    { name: 'term', type: 'text', required: true },
    { name: 'title', type: 'text', required: true },
    { name: 'amount', type: 'number', required: true },
    { name: 'dueDate', type: 'text', required: true },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'PENDING',
      options: ['PAID', 'PENDING', 'OVERDUE'],
    },
    { name: 'paidDate', type: 'text' },
    { name: 'receiptNo', type: 'text' },
  ],
}
