import "server-only";
import { DeleteObjectCommand, GetObjectCommand, HeadBucketCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { randomUUID } from "node:crypto";

function required(name: string) { const value = process.env[name]?.trim(); if (!value) throw new Error(`OBJECT_STORAGE_NOT_CONFIGURED:${name}`); return value; }
const bucket = () => required("OBJECT_STORAGE_BUCKET");
let cached: S3Client | undefined;
export function objectStorageClient() {
  if (cached) return cached;
  const endpoint = process.env.OBJECT_STORAGE_ENDPOINT?.trim() || undefined;
  const useIam = process.env.OBJECT_STORAGE_USE_IAM_ROLE === "true";
  cached = new S3Client({ region: process.env.OBJECT_STORAGE_REGION?.trim() || "us-east-1", endpoint, forcePathStyle: process.env.OBJECT_STORAGE_FORCE_PATH_STYLE === "true", credentials: useIam ? undefined : { accessKeyId: required("OBJECT_STORAGE_ACCESS_KEY"), secretAccessKey: required("OBJECT_STORAGE_SECRET_KEY") } });
  return cached;
}

const safe = (value: string) => value.toLowerCase().replace(/[^a-z0-9._-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 100) || "media";
export async function uploadObject(input: { namespace: string; ownerId: string; file: File }) {
  const extension = input.file.name.includes(".") ? input.file.name.split(".").pop()! : input.file.type.split("/").pop() || "bin";
  const key = `${safe(input.namespace)}/${safe(input.ownerId)}/${randomUUID()}.${safe(extension)}`;
  await objectStorageClient().send(new PutObjectCommand({ Bucket: bucket(), Key: key, Body: Buffer.from(await input.file.arrayBuffer()), ContentType: input.file.type, CacheControl: "public, max-age=31536000, immutable" }));
  const publicBase = process.env.OBJECT_STORAGE_PUBLIC_BASE_URL?.trim().replace(/\/$/, "");
  return { key, url: publicBase ? `${publicBase}/${key}` : `/api/media/${key.split("/").map(encodeURIComponent).join("/")}` };
}
export async function getObject(key: string) { return objectStorageClient().send(new GetObjectCommand({ Bucket: bucket(), Key: key })); }
export async function deleteObject(key: string) { await objectStorageClient().send(new DeleteObjectCommand({ Bucket: bucket(), Key: key })); }
export async function checkObjectStorage() { await objectStorageClient().send(new HeadBucketCommand({ Bucket: bucket() })); }
