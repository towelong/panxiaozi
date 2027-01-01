/** 站点形象图标：由 pan.xiaozi.cc 同域提供，线上即同源静态资源 */
export const LOGO_SRC = "https://pan.xiaozi.cc/logo.webp";

interface LogoProps {
  className?: string;
  size?: number;
}

export function Logo({ className, size = 32 }: LogoProps) {
  return (
    // biome-ignore lint/performance/noImgElement: 透明底 webp 站标，无需 next/image 优化
    <img
      src={LOGO_SRC}
      alt="盘小子 Logo"
      width={size}
      height={size}
      className={`object-contain ${className ?? ""}`}
    />
  );
}
