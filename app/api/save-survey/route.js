import mongoose from 'mongoose'
import strategies from '../../../data/strategies.js'
import Survey from '../../../models/survey.js'

export async function POST(request) {
  let body
  try {
    // Pages API routes limited request bodies to 1 MiB, including chunked uploads.
    const chunks = []
    let size = 0
    for await (const chunk of request.body ?? []) {
      size += chunk.byteLength
      if (size > 1024 * 1024) {
        return Response.json(
          { error: 'Body exceeded 1mb limit' },
          { status: 413 },
        )
      }
      chunks.push(chunk)
    }

    const payload = Buffer.concat(chunks).toString('utf8')
    const contentType = request.headers
      .get('content-type')
      ?.split(';')[0]
      .trim()
      .toLowerCase()
    body =
      contentType === 'application/x-www-form-urlencoded'
        ? Object.fromEntries(new URLSearchParams(payload))
        : JSON.parse(payload || '{}')
  } catch {
    return Response.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  try {
    await mongoose.connect(process.env.MONGODB_URI)

    const date = new Date()
    const ip = request.headers.get('x-forwarded-for') ?? undefined
    const id = `${ip}-${Date.now()}`

    const survey = {
      id,
      timestamp: date.toISOString(),
      ip,
      userAgent: request.headers.get('user-agent') ?? undefined,
      language: body.language,
      ...Object.fromEntries(
        strategies.map((strategy) => [
          strategy.key,
          Boolean(body[strategy.key]),
        ]),
      ),
    }

    const result = new Survey(survey)
    await result.save()

    return Response.json({ status: 'success', id })
  } catch (error) {
    console.error(error)
    return Response.json({ error: 'Unable to save response' }, { status: 500 })
  }
}
