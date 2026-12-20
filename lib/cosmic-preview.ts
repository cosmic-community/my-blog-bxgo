import { cookies } from 'next/headers'
import { createBucketClient } from '@cosmicjs/sdk'

export async function getCosmic() {
  const cookieStore = await cookies()
  const previewToken: string | undefined = cookieStore.get('cosmic_preview')?.value

  const cosmic = createBucketClient({
    bucketSlug: (process.env.COSMIC_BUCKET_SLUG || process.env.NEXT_PUBLIC_COSMIC_BUCKET_SLUG) as string,
    readKey: process.env.COSMIC_READ_KEY as string,
    writeKey: process.env.COSMIC_WRITE_KEY as string,
    ...(previewToken ? { previewToken } : {}),
  })

  return { cosmic, previewToken }
}