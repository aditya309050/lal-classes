import type { CollectionConfig } from 'payload'

export const Results: CollectionConfig = {
  slug: 'results',
  defaultSort: 'classLevel',
  admin: {
    useAsTitle: 'studentName',
    defaultColumns: ['classLevel', 'rank', 'rollNo', 'studentName', 'marksObtained', 'percentage', 'status'],
    group: 'Academic & Portal',
    components: {
      beforeListTable: ['/components/ClassFilterBar#ResultsClassFilter'],
    },
  },
  access: {
    read: () => true,
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    { name: 'rollNo', type: 'text', required: true, unique: true, index: true },
    { name: 'studentName', type: 'text', required: true },
    { name: 'fatherName', type: 'text', required: true },
    {
      name: 'classLevel',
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
    { name: 'marksObtained', type: 'number', required: true },
    { name: 'totalMarks', type: 'number', required: true, defaultValue: 300 },
    { name: 'percentage', type: 'number', required: true },
    { name: 'rank', type: 'number', required: true },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'QUALIFIED',
      options: ['QUALIFIED', 'WAITLISTED', 'NOT_QUALIFIED'],
    },
    { name: 'testDate', type: 'text', required: true, defaultValue: '08 Feb 2026' },
    { name: 'interviewDate', type: 'text' },
    { name: 'admissionDate', type: 'text', defaultValue: '21 Feb 2026' },
    { name: 'remarks', type: 'textarea', required: true },
  ],
}
