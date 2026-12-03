import type { CollectionConfig } from 'payload'

export const Admissions: CollectionConfig = {
  slug: 'admissions',
  admin: {
    useAsTitle: 'studentName',
    defaultColumns: ['applicationId', 'studentName', 'gradeApplying', 'parentPhone', 'status', 'appliedDate'],
    group: 'Admissions & Inquiries',
  },
  access: {
    read: () => true,
    create: () => true,
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    { name: 'applicationId', type: 'text', required: true, unique: true, index: true },
    { name: 'studentName', type: 'text', required: true },
    { name: 'dob', type: 'text', required: true },
    { name: 'gender', type: 'text', required: true },
    { name: 'gradeApplying', type: 'text', required: true },
    { name: 'targetCourse', type: 'text', required: true },
    { name: 'parentName', type: 'text', required: true },
    { name: 'parentEmail', type: 'text' },
    { name: 'parentPhone', type: 'text', required: true, index: true },
    { name: 'previousSchool', type: 'text' },
    { name: 'address', type: 'textarea', required: true },
    { name: 'appliedDate', type: 'text', required: true },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'SUBMITTED',
      options: ['SUBMITTED', 'VERIFIED', 'ADMITTED'],
    },
  ],
}
