import type { CollectionConfig } from 'payload'

export const Students: CollectionConfig = {
  slug: 'students',
  defaultSort: 'grade',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['grade', 'admissionNo', 'rollNo', 'name', 'section', 'feeDue', 'status'],
    group: 'Academic & Portal',
    components: {
      beforeListTable: ['/components/ClassFilterBar#StudentsClassFilter'],
    },
  },
  access: {
    read: () => true,
    create: ({ req }) => Boolean(req.user),
    // Allow fee balance sync on payment; restrict full edit to authenticated staff in production
    update: () => true,
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    { name: 'admissionNo', type: 'text', required: true, unique: true, index: true },
    { name: 'rollNo', type: 'text', required: true },
    { name: 'name', type: 'text', required: true },
    {
      name: 'gender',
      type: 'select',
      required: true,
      defaultValue: 'Male',
      options: ['Male', 'Female'],
    },
    { name: 'dob', type: 'text', required: true, label: 'Date of Birth (YYYY-MM-DD)' },
    {
      name: 'grade',
      type: 'select',
      required: true,
      index: true,
      label: 'Class',
      options: [
        'Class I',
        'Class II',
        'Class III',
        'Class IV',
        'Class V',
        'Class VI',
        'Class VII',
        'Class VIII',
      ],
    },
    { name: 'section', type: 'text', required: true },
    { name: 'parentName', type: 'text', required: true },
    { name: 'parentPhone', type: 'text', required: true },
    { name: 'parentEmail', type: 'email' },
    { name: 'address', type: 'textarea' },
    { name: 'photo', type: 'text', label: 'Photo URL' },
    { name: 'bloodGroup', type: 'text' },
    { name: 'emergencyContact', type: 'text' },
    { name: 'attendanceRate', type: 'number', defaultValue: 95 },
    { name: 'feeDue', type: 'number', defaultValue: 0 },
    { name: 'feePaid', type: 'number', defaultValue: 0 },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'Active',
      options: ['Active', 'Inactive'],
    },
  ],
}
