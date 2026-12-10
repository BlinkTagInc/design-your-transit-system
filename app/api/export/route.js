import { stringify } from 'csv-stringify/sync'
import mongoose from 'mongoose'
import strategies from '../../../data/strategies.js'
import Survey from '../../../models/survey.js'

export async function GET() {
  await mongoose.connect(process.env.MONGODB_URI)
  const surveys = await Survey.find()

  const fieldNames = [
    'id',
    'timestamp',
    'ip',
    'userAgent',
    'language',
    ...strategies.map((strategy) => strategy.key),
  ]

  const csvRows = surveys.map((survey) =>
    fieldNames.reduce((row, fieldName) => {
      row[fieldName] = survey[fieldName]
      return row
    }, {}),
  )

  const csv = stringify(csvRows, {
    columns: fieldNames,
    header: true,
  })

  return new Response(csv, {
    headers: {
      'Content-Type': 'text/csv',
      'Content-Disposition': 'attachment; filename=responses.csv',
      'Cache-Control': 'private, no-store',
    },
  })
}
