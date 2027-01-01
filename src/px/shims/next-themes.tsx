// 兼容层：等价于 next-themes 的 attribute="class" / storageKey="pxz-theme"
// / defaultTheme="light" / enableSystem=false 配置。
import { createContext, useContext, useEffect, useState } from "react";

type Theme = "light" | "dark";
const STORAGE_KEY = "pxz-theme";

type ThemeValue = {
	theme: Theme;
	resolvedTheme: Theme;
	setTheme: (theme: Theme) => void;
};

const ThemeContext = createContext<ThemeValue>({
	theme: "light",
	resolvedTheme: "light",
	setTheme: () => {},
});

function readTheme(): Theme {
	if (typeof document === "undefined") return "light";
	return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

export function ThemeProvider({
	children,
}: {
	children: React.ReactNode;
	// 兼容 next-themes 的配置项（本兼容层已固定为等价行为）
	attribute?: string;
	defaultTheme?: string;
	storageKey?: string;
	enableSystem?: boolean;
}) {
	const [theme, setThemeState] = useState<Theme>(readTheme);

	useEffect(() => {
		setThemeState(readTheme());
	}, []);

	const setTheme = (next: Theme) => {
		const root = document.documentElement;
		root.classList.remove("light", "dark");
		root.classList.add(next);
		root.style.colorScheme = next;
		try {
			localStorage.setItem(STORAGE_KEY, next);
		} catch {
			// 隐私模式下忽略存储失败
		}
		setThemeState(next);
	};

	return (
		<ThemeContext.Provider value={{ theme, resolvedTheme: theme, setTheme }}>
			{children}
		</ThemeContext.Provider>
	);
}

export function useTheme() {
	return useContext(ThemeContext);
}
