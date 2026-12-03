import type { CollectionConfig } from 'payload'

export const Transactions: CollectionConfig = {
  slug: 'transactions',
  admin: {
    useAsTitle: 'receiptNo',
    defaultColumns: ['receiptNo', 'studentName', 'admissionNo', 'amount', 'paymentMethod', 'status', 'date'],
    group: 'Finance & Fees',
  },
  access: {
    read: () => true,
    create: () => true,
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    { name: 'receiptNo', type: 'text', required: true, unique: true, index: true },
    { name: 'orderId', type: 'text', required: true },
    { name: 'paymentId', type: 'text', required: true },
    { name: 'studentId', type: 'text', required: true, index: true },
    { name: 'studentName', type: 'text', required: true },
    { name: 'admissionNo', type: 'text', required: true },
    { name: 'grade', type: 'text', required: true },
    { name: 'amount', type: 'number', required: true },
    {
      name: 'paymentMethod',
      type: 'select',
      required: true,
      defaultValue: 'UPI',
      options: ['UPI', 'Credit Card', 'Debit Card', 'Net Banking', 'Wallet'],
    },
    { name: 'date', type: 'text', required: true },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'SUCCESS',
      options: ['SUCCESS', 'FAILED'],
    },
    { name: 'feeTitle', type: 'text', required: true },
  ],
}
