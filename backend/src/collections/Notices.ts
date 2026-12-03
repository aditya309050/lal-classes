import type { CollectionConfig } from 'payload'

export const Notices: CollectionConfig = {
  slug: 'notices',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'date', 'important'],
    group: 'Website Content',
  },
  access: {
    read: () => true,
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      name: 'category',
      type: 'select',
      required: true,
      defaultValue: 'GENERAL',
      options: ['ADMISSION', 'EXAMINATION', 'ACADEMIC', 'GENERAL'],
    },
    { name: 'date', type: 'text', required: true, label: 'Display Date (e.g. 15 Feb 2026)' },
    { name: 'summary', type: 'textarea', required: true },
    { name: 'content', type: 'textarea', required: true },
    { name: 'important', type: 'checkbox', defaultValue: false, label: 'Mark as Urgent / Important' },
    { name: 'fileUrl', type: 'text', label: 'Attachment URL (or upload below)' },
    { name: 'attachmentName', type: 'text', label: 'Attachment File Name' },
    {
      name: 'attachment',
      type: 'upload',
      relationTo: 'media',
      label: 'Uploaded Document / Poster (Optional)',
    },
  ],
}
