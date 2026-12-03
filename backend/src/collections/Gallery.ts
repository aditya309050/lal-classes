import type { CollectionConfig } from 'payload'

export const Gallery: CollectionConfig = {
  slug: 'gallery',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'date'],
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
      defaultValue: 'Campus',
      options: ['Cultural', 'Celebration', 'Campus', 'Leadership'],
    },
    { name: 'imageUrl', type: 'text', label: 'Image URL (or upload below)' },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: 'Upload Photo (Optional)',
    },
    { name: 'caption', type: 'textarea', required: true },
    { name: 'date', type: 'text' },
  ],
}
