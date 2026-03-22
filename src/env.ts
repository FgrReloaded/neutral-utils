import { z, type ZodType } from "zod";

export function envVar(key: string, fallback?: string): string {
	const value = process.env[key];
	if (value !== undefined) return value;
	if (fallback !== undefined) return fallback;
	throw new Error(`Missing required environment variable: ${key}`);
}

export function envInt(key: string, fallback?: number): number {
	const raw = process.env[key];
	if (raw !== undefined) {
		const parsed = Number.parseInt(raw, 10);
		if (Number.isNaN(parsed)) {
			throw new Error(`Environment variable ${key} is not a valid integer: ${raw}`);
		}
		return parsed;
	}
	if (fallback !== undefined) return fallback;
	throw new Error(`Missing required environment variable: ${key}`);
}

export function envBool(key: string, fallback?: boolean): boolean {
	const raw = process.env[key];
	if (raw !== undefined) {
		return raw === "true" || raw === "1" || raw === "yes";
	}
	if (fallback !== undefined) return fallback;
	throw new Error(`Missing required environment variable: ${key}`);
}

export function parseEnv<T extends Record<string, ZodType>>(
	schema: T,
): { [K in keyof T]: z.infer<T[K]> } {
	const result = {} as Record<string, unknown>;
	for (const [key, zodType] of Object.entries(schema)) {
		const raw = process.env[key];
		const parsed = zodType.safeParse(raw);
		if (!parsed.success) {
			throw new Error(
				`Invalid environment variable ${key}: ${parsed.error.issues[0]?.message ?? "validation failed"}`,
			);
		}
		result[key] = parsed.data;
	}
	return result as { [K in keyof T]: z.infer<T[K]> };
}
