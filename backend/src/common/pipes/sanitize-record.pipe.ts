import {
  ArgumentMetadata,
  BadRequestException,
  Injectable,
  PipeTransform,
} from "@nestjs/common";

const BLOCKED = new Set([
  "__proto__",
  "constructor",
  "prototype",
  "tenantId",
  "id",
  "createdAt",
  "updatedAt",
]);

function sanitize(value: unknown, depth = 0): unknown {
  if (depth > 8) throw new BadRequestException("Payload is too deeply nested");
  if (value === null || typeof value !== "object") return value;
  if (Array.isArray(value)) {
    if (value.length > 1000) throw new BadRequestException("Payload is too large");
    return value.map((entry) => sanitize(entry, depth + 1));
  }
  const output: Record<string, unknown> = {};
  for (const [key, entry] of Object.entries(value as Record<string, unknown>)) {
    if (BLOCKED.has(key)) continue;
    output[key] = sanitize(entry, depth + 1);
  }
  return output;
}

/**
 * Removes immutable and tenant-controlled keys from request bodies before
 * they reach a service. Combined with the Prisma field whitelist this keeps
 * writes predictable and prevents privilege escalation by body injection.
 */
@Injectable()
export class SanitizeRecordPipe implements PipeTransform {
  transform(value: unknown, _metadata: ArgumentMetadata): unknown {
    if (!value || typeof value !== "object" || Array.isArray(value)) {
      throw new BadRequestException("A JSON object body is required");
    }
    return sanitize(value);
  }
}
