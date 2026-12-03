import type { CollectionConfig } from 'payload'

export const LeaveRequests: CollectionConfig = {
  slug: 'leave-requests',
  admin: {
    useAsTitle: 'studentName',
    defaultColumns: ['admissionNo', 'studentName', 'grade', 'days', 'status', 'submittedAt'],
    group: 'Academic & Portal',
  },
  access: {
    read: () => true,
    create: () => true,
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    { name: 'studentId', type: 'text', required: true, index: true },
    { name: 'studentName', type: 'text', required: true },
    { name: 'admissionNo', type: 'text', required: true },
    { name: 'grade', type: 'text', required: true },
    { name: 'days', type: 'number', required: true, min: 1, max: 30 },
    { name: 'reason', type: 'textarea', required: true },
    { name: 'submittedAt', type: 'text', required: true },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'PENDING',
      options: ['PENDING', 'APPROVED', 'REJECTED'],
    },
  ],
}
