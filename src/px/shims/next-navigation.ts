// 兼容层：把 main（Next App Router）的导航 API 映射到 TanStack Router。
import {
	useLocation,
	useRouter as useTanStackRouter,
} from "@tanstack/react-router";

export function usePathname() {
	return useLocation().pathname;
}

export function useSearchParams() {
	const { searchStr } = useLocation();
	return new URLSearchParams(searchStr);
}

export function useRouter() {
	const router = useTanStackRouter();
	return {
		push: (href: string) => router.history.push(href),
		replace: (href: string) => router.history.replace(href),
	};
}

export function redirect(href: string) {
	if (typeof window !== "undefined") window.location.replace(href);
	throw new Error(`redirect:${href}`);
}

export function notFound() {
	throw new Error("notFound");
}
