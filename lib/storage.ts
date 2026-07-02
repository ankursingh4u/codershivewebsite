import { GetObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { SignJWT, jwtVerify } from "jose";
import { getPrisma } from "@/lib/prisma";
import { getSiteUrl } from "@/lib/qr";

let s3Client: S3Client | null = null;

function getS3Config() {
  const endpoint = process.env.S3_ENDPOINT;
  const bucket = process.env.S3_BUCKET;
  const accessKeyId = process.env.S3_ACCESS_KEY_ID;
  const secretAccessKey = process.env.S3_SECRET_ACCESS_KEY;

  if (!endpoint || !bucket || !accessKeyId || !secretAccessKey) {
    throw new Error("S3 storage is not configured");
  }

  return {
    endpoint,
    bucket,
    accessKeyId,
    secretAccessKey,
    region: process.env.S3_REGION || "us-east-1",
    forcePathStyle: process.env.S3_FORCE_PATH_STYLE !== "false",
  };
}

function hasS3Config() {
  return Boolean(
    process.env.S3_ENDPOINT &&
      process.env.S3_BUCKET &&
      process.env.S3_ACCESS_KEY_ID &&
      process.env.S3_SECRET_ACCESS_KEY
  );
}

function getS3Client() {
  const config = getS3Config();
  if (!s3Client) {
    s3Client = new S3Client({
      endpoint: config.endpoint,
      region: config.region,
      forcePathStyle: config.forcePathStyle,
      credentials: {
        accessKeyId: config.accessKeyId,
        secretAccessKey: config.secretAccessKey,
      },
    });
  }
  return s3Client;
}

export async function uploadEmployeePdf(file: File, slug: string) {
  if (file.size > 10 * 1024 * 1024) {
    throw new Error("PDF must be 10MB or smaller");
  }

  if (file.type !== "application/pdf") {
    throw new Error("Only PDF uploads are supported");
  }

  const bytes = new Uint8Array(await file.arrayBuffer());
  const key = `employee-work/${slug}-${Date.now()}.pdf`;

  if (!hasS3Config()) {
    await getPrisma().storedFile.create({
      data: {
        key,
        filename: file.name || `${slug}.pdf`,
        contentType: "application/pdf",
        data: Buffer.from(bytes),
      },
    });
    return key;
  }

  const config = getS3Config();

  await getS3Client().send(
    new PutObjectCommand({
      Bucket: config.bucket,
      Key: key,
      Body: bytes,
      ContentType: "application/pdf",
    })
  );

  return key;
}

export async function uploadApplicationResume(file: File, email: string) {
  if (file.size > 10 * 1024 * 1024) {
    throw new Error("Resume must be 10MB or smaller");
  }

  if (file.type !== "application/pdf") {
    throw new Error("Only PDF resume uploads are supported");
  }

  const safeEmail = email.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const key = `application-resumes/${safeEmail}-${Date.now()}.pdf`;
  const bytes = new Uint8Array(await file.arrayBuffer());

  if (!hasS3Config()) {
    await getPrisma().storedFile.create({
      data: {
        key,
        filename: file.name || `${safeEmail}.pdf`,
        contentType: "application/pdf",
        data: Buffer.from(bytes),
      },
    });
    return key;
  }

  const config = getS3Config();

  await getS3Client().send(
    new PutObjectCommand({
      Bucket: config.bucket,
      Key: key,
      Body: bytes,
      ContentType: "application/pdf",
    })
  );

  return key;
}

export async function createSignedPdfUrl(key: string) {
  if (!hasS3Config()) {
    const file = await getPrisma().storedFile.findUnique({
      where: { key },
      select: { id: true },
    });

    if (!file) {
      throw new Error("PDF not found");
    }

    const secret = process.env.ADMIN_SESSION_SECRET;
    if (!secret) {
      throw new Error("ADMIN_SESSION_SECRET is not configured");
    }

    const token = await new SignJWT({ fileId: file.id })
      .setProtectedHeader({ alg: "HS256" })
      .setExpirationTime("10m")
      .sign(new TextEncoder().encode(secret));

    return `${getSiteUrl()}/api/files/${file.id}?token=${token}`;
  }

  const config = getS3Config();
  return getSignedUrl(
    getS3Client(),
    new GetObjectCommand({
      Bucket: config.bucket,
      Key: key,
    }),
    { expiresIn: 60 * 10 }
  );
}

export async function readSignedStoredPdf(fileId: string, token: string) {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret) {
    throw new Error("ADMIN_SESSION_SECRET is not configured");
  }

  const { payload } = await jwtVerify(token, new TextEncoder().encode(secret));
  if (payload.fileId !== fileId) {
    throw new Error("Invalid file token");
  }

  return getPrisma().storedFile.findUnique({
    where: { id: fileId },
    select: {
      filename: true,
      contentType: true,
      data: true,
    },
  });
}
