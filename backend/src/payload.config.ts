import path from 'path'
import { fileURLToPath } from 'url'
import { buildConfig } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Students } from './collections/Students'
import { Fees } from './collections/Fees'
import { Transactions } from './collections/Transactions'
import { Admissions } from './collections/Admissions'
import { Grievances } from './collections/Grievances'
import { Notices } from './collections/Notices'
import { Results } from './collections/Results'
import { Gallery } from './collections/Gallery'
import { ContactMessages } from './collections/ContactMessages'
import { LeaveRequests } from './collections/LeaveRequests'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const configuredOrigins = (process.env.FRONTEND_URL || '')
  .split(',')
  .map((u) => u.trim())
  .filter(Boolean)

const allowedOrigins = Array.from(
  new Set([
    'http://localhost:3000',
    'http://localhost:5173',
    'http://localhost:4173',
    'http://localhost:3001',
    'https://lalclasses.com',
    'https://www.lalclasses.com',
    ...configuredOrigins,
  ]),
)

export default buildConfig({
  admin: {
    user: Users.slug,
    meta: {
      titleSuffix: '— Lal Classes Concept School CMS',
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [
    Users,
    Students,
    Fees,
    Transactions,
    Admissions,
    Grievances,
    Notices,
    Results,
    Gallery,
    ContactMessages,
    LeaveRequests,
    Media,
  ],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || 'lal-classes-default-dev-secret-change-in-prod',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: process.env.DATABASE_URI?.startsWith('postgres')
    ? postgresAdapter({
        pool: {
          connectionString: process.env.DATABASE_URI,
        },
      })
    : sqliteAdapter({
        client: {
          url: process.env.SQLITE_URI || 'file:./lal-classes.db',
        },
      }),
  cors: allowedOrigins,
  csrf: allowedOrigins,
  sharp,
})
