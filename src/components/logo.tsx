/** 站点形象图标：由 pan.xiaozi.cc 同域提供，线上即同源静态资源 */
export const LOGO_SRC = "/logo.webp";

interface LogoProps {
  className?: string;
  size?: number;
}

export function Logo({ className, size = 32 }: LogoProps) {
  return (
    <img
      src={LOGO_SRC}
      alt="盘小子 Logo"
      width={size}
      height={size}
      className={`object-contain ${className ?? ""}`}
    />
  );
}
