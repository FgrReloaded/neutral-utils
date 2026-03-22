export interface RetryOptions {
	attempts?: number;
	delay?: number;
	backoff?: number;
	onRetry?: (error: unknown, attempt: number) => void;
}

export async function retry<T>(
	fn: () => Promise<T>,
	options: RetryOptions = {},
): Promise<T> {
	const { attempts = 3, delay = 200, backoff = 2, onRetry } = options;

	let lastError: unknown;
	for (let i = 0; i < attempts; i++) {
		try {
			return await fn();
		} catch (err) {
			lastError = err;
			if (i < attempts - 1) {
				onRetry?.(err, i + 1);
				const wait = delay * backoff ** i;
				await new Promise((r) => setTimeout(r, wait));
			}
		}
	}
	throw lastError;
}
