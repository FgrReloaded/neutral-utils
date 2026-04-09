import { createHash } from "node:crypto";

export function sha256(input: string): string {
	return createHash("sha256").update(input).digest("hex");
}

export function shortHash(input: string, length = 8): string {
	return sha256(input).slice(0, length);
}

export function hashObject(obj: Record<string, unknown>): string {
	const sorted = JSON.stringify(obj, Object.keys(obj).sort());
	return sha256(sorted);
}

export const newHashFunction = (input: string): string => {
	return createHash("sha256").update(input).digest("hex");
}