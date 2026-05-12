import { GetObjectCommand, PutObjectCommand, S3Client } from '@aws-sdk/client-s3'
import { getSignedUrl } from '@aws-sdk/s3-request-presigner'

export const s3Bucket = process.env.AWS_S3_BUCKET || 'adhafy-audio-bucket'
export const s3Region = process.env.AWS_REGION || 'us-east-1'

export const s3 = new S3Client({
  region: s3Region,
  credentials: process.env.AWS_ACCESS_KEY_ID && process.env.AWS_SECRET_ACCESS_KEY
    ? {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
      }
    : undefined,
})

export async function uploadAudioToS3({ buffer, contentType, key }) {
  await s3.send(new PutObjectCommand({
    Bucket: s3Bucket,
    Key: key,
    Body: buffer,
    ContentType: contentType,
  }))

  return {
    bucket: s3Bucket,
    key,
    uri: `s3://${s3Bucket}/${key}`,
  }
}

export async function getAudioSignedUrl(key) {
  return getSignedUrl(
    s3,
    new GetObjectCommand({
      Bucket: s3Bucket,
      Key: key,
    }),
    { expiresIn: 60 * 15 }
  )
}
