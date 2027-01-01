"use client";

import { ThemeProvider as NextThemesProvider } from "#/px/shims/next-themes";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
	return (
		<NextThemesProvider
			attribute="class"
			defaultTheme="light"
			storageKey="pxz-theme"
			enableSystem={false}
		>
			{children}
		</NextThemesProvider>
	);
}
