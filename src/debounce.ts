export function debounce<T extends (...args: any[]) => void>(
	fn: T,
	ms: number,
): T & { cancel: () => void } {
	let timer: ReturnType<typeof setTimeout> | null = null;

	const debounced = (...args: Parameters<T>) => {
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

	return debounced as T & { cancel: () => void };
}

export function throttle<T extends (...args: any[]) => void>(
	fn: T,
	ms: number,
): T {
	let last = 0;
	let timer: ReturnType<typeof setTimeout> | null = null;

	return ((...args: Parameters<T>) => {
		const now = Date.now();
		const remaining = ms - (now - last);

		if (remaining <= 0) {
			if (timer) {
				clearTimeout(timer);
				timer = null;
			}
			last = now;
			fn(...args);
		} else if (!timer) {
			timer = setTimeout(() => {
				last = Date.now();
				timer = null;
				fn(...args);
			}, remaining);
		}
	}) as T;
}
