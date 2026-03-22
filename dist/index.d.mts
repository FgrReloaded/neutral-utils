import { ZodType, z } from "zod";

//#region src/slug.d.ts
declare function slugify(input: string): string;
declare function deslugify(slug: string): string;
//#endregion
//#region src/retry.d.ts
interface RetryOptions {
  attempts?: number;
  delay?: number;
  backoff?: number;
  onRetry?: (error: unknown, attempt: number) => void;
}
declare function retry<T>(fn: () => Promise<T>, options?: RetryOptions): Promise<T>;
//#endregion
//#region src/hash.d.ts
declare function sha256(input: string): string;
declare function shortHash(input: string, length?: number): string;
declare function hashObject(obj: Record<string, unknown>): string;
//#endregion
//#region src/env.d.ts
declare function envVar(key: string, fallback?: string): string;
declare function envInt(key: string, fallback?: number): number;
declare function envBool(key: string, fallback?: boolean): boolean;
declare function parseEnv<T extends Record<string, ZodType>>(schema: T): { [K in keyof T]: z.infer<T[K]> };
//#endregion
//#region src/debounce.d.ts
declare function debounce<T extends (...args: any[]) => void>(fn: T, ms: number): T & {
  cancel: () => void;
};
declare function throttle<T extends (...args: any[]) => void>(fn: T, ms: number): T;
//#endregion
export { type RetryOptions, debounce, deslugify, envBool, envInt, envVar, hashObject, parseEnv, retry, sha256, shortHash, slugify, throttle };