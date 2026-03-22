import { createHash } from "node:crypto";
import { z } from "zod";

//#region src/slug.ts
function slugify(input) {
	return input.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
}
function deslugify(slug) {
	return slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

//#endregion
//#region src/retry.ts
async function retry(fn, options = {}) {
	const { attempts = 3, delay = 200, backoff = 2, onRetry } = options;
	let lastError;
	for (let i = 0; i < attempts; i++) try {
		return await fn();
	} catch (err) {
		lastError = err;
		if (i < attempts - 1) {
			onRetry?.(err, i + 1);
			const wait = delay * backoff ** i;
			await new Promise((r) => setTimeout(r, wait));
		}
	}
	throw lastError;
}

//#endregion
//#region src/hash.ts
function sha256(input) {
	return createHash("sha256").update(input).digest("hex");
}
function shortHash(input, length = 8) {
	return sha256(input).slice(0, length);
}
function hashObject(obj) {
	return sha256(JSON.stringify(obj, Object.keys(obj).sort()));
}

//#endregion
//#region src/env.ts
function envVar(key, fallback) {
	const value = process.env[key];
	if (value !== void 0) return value;
	if (fallback !== void 0) return fallback;
	throw new Error(`Missing required environment variable: ${key}`);
}
function envInt(key, fallback) {
	const raw = process.env[key];
	if (raw !== void 0) {
		const parsed = Number.parseInt(raw, 10);
		if (Number.isNaN(parsed)) throw new Error(`Environment variable ${key} is not a valid integer: ${raw}`);
		return parsed;
	}
	if (fallback !== void 0) return fallback;
	throw new Error(`Missing required environment variable: ${key}`);
}
function envBool(key, fallback) {
	const raw = process.env[key];
	if (raw !== void 0) return raw === "true" || raw === "1" || raw === "yes";
	if (fallback !== void 0) return fallback;
	throw new Error(`Missing required environment variable: ${key}`);
}
function parseEnv(schema) {
	const result = {};
	for (const [key, zodType] of Object.entries(schema)) {
		const raw = process.env[key];
		const parsed = zodType.safeParse(raw);
		if (!parsed.success) throw new Error(`Invalid environment variable ${key}: ${parsed.error.issues[0]?.message ?? "validation failed"}`);
		result[key] = parsed.data;
	}
	return result;
}

//#endregion
//#region src/debounce.ts
function debounce(fn, ms) {
	let timer = null;
	const debounced = (...args) => {
		if (timer) clearTimeout(timer);
		timer = setTimeout(() => {
			timer = null;
			fn(...args);
		}, ms);
	};
	debounced.cancel = () => {
		if (timer) {
			clearTimeout(timer);
			timer = null;
		}
	};
	return debounced;
}
function throttle(fn, ms) {
	let last = 0;
	let timer = null;
	return ((...args) => {
		const now = Date.now();
		const remaining = ms - (now - last);
		if (remaining <= 0) {
			if (timer) {
				clearTimeout(timer);
				timer = null;
			}
			last = now;
			fn(...args);
		} else if (!timer) timer = setTimeout(() => {
			last = Date.now();
			timer = null;
			fn(...args);
		}, remaining);
	});
}

//#endregion
export { debounce, deslugify, envBool, envInt, envVar, hashObject, parseEnv, retry, sha256, shortHash, slugify, throttle };