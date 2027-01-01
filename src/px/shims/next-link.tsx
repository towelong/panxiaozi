// 兼容层：把 next/link 的 href 语义映射到 TanStack Router 的 Link。
import { Link as TanStackLink } from "@tanstack/react-router";
import type { MouseEventHandler, ReactNode } from "react";

type LinkProps = {
	href: string;
	children?: ReactNode;
	className?: string;
	title?: string;
	onClick?: MouseEventHandler<HTMLAnchorElement>;
	"aria-label"?: string;
	"aria-current"?: "page";
	target?: string;
	rel?: string;
};

export default function Link({
	href,
	children,
	className,
	title,
	onClick,
	"aria-label": ariaLabel,
	"aria-current": ariaCurrent,
	target,
	rel,
}: LinkProps) {
	if (/^(https?:|mailto:|tel:|#)/.test(href)) {
		return (
			<a
				href={href}
				className={className}
				title={title}
				onClick={onClick}
				aria-label={ariaLabel}
				aria-current={ariaCurrent}
				target={target}
				rel={rel}
			>
				{children}
			</a>
		);
	}
	// TanStack 的 to 支持带 query / hash 的完整路径字符串。
	return (
		<TanStackLink
			to={href as never}
			className={className}
			title={title}
			onClick={onClick}
			aria-label={ariaLabel}
			aria-current={ariaCurrent}
			target={target}
			rel={rel}
		>
			{children}
		</TanStackLink>
	);
}
