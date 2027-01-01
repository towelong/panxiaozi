"use client";

import type React from "react";
import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "./ui/dialog";
import { ArrowUpRight, Loader2 } from "lucide-react";
import dynamic from "next/dynamic";
import { cn } from "@/lib/utils";

// 动态导入QRCode组件，避免SSR问题
const QRCode = dynamic(() => import("react-qr-code"), {
  ssr: false,
  loading: () => <Loader2 className="h-8 w-8 animate-spin text-primary" />,
});

interface ClientLinkProps {
  id: number;
  title: string;
  categoryKey: string;
  url: string;
  externalUrl: string;
  children?: React.ReactNode;
  className?: string;
}

function getHost(url: string) {
  try {
    return new URL(url).host;
  } catch {
    return "";
  }
}

export function ClientLink({
  id,
  title,
  categoryKey,
  url,
  externalUrl,
  children,
  className,
}: ClientLinkProps) {
  const [loading, setLoading] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [successUrl, setSuccessUrl] = useState("");
  const [isMobile, setIsMobile] = useState(false);

  // 检测是否为移动端
  useEffect(() => {
    const checkMobile = () => {
      const userAgent = navigator.userAgent;
      const isMobileDevice =
        /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
          userAgent,
        );
      setIsMobile(isMobileDevice);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleClick = async () => {
    // 如果已有URL，直接显示
    if (url) {
      setSuccessUrl(url);
      setDialogOpen(true);
      return;
    }

    setLoading(true);
    try {
      // 更新数据库
      const response = await fetch("/api/resource-disk/update", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id,
          title,
          categoryKey,
          externalUrl,
        }),
      });

      const data = await response.json();
      const newUrl = data.url;

      if (newUrl) {
        setSuccessUrl(newUrl);
        setDialogOpen(true);
      }
    } catch (error) {
      console.error("转存失败:", error);
    } finally {
      setLoading(false);
    }
  };

  const host = getHost(successUrl);

  return (
    <>
      <button
        type="button"
        className={cn("px-btn", className)}
        onClick={handleClick}
        disabled={loading}
      >
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            获取中…
          </>
        ) : (
          children
        )}
      </button>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="px-dialog sm:max-w-[420px]">
          <div className="px-dialog-ic">
            <ArrowUpRight size={20} strokeWidth={1.8} aria-hidden="true" />
          </div>
          <DialogTitle className="px-dialog-title">扫码或继续访问</DialogTitle>
          <DialogDescription className="px-dialog-desc">
            该链接由第三方分享者提供，盘小子不存储任何文件。请确认即将访问的域名：
          </DialogDescription>

          {host && (
            <div className="px-domain">
              <span>目标域名</span>
              <code>{host}</code>
            </div>
          )}

          <div className="px-qr-box">
            <div className="px-qr-img">
              {successUrl && <QRCode value={successUrl} size={164} />}
            </div>
            <small>手机扫码，或在下方直接打开</small>
          </div>

          <DialogFooter className="px-dialog-actions">
            <button
              type="button"
              className="px-btn px-btn-ghost"
              onClick={() => setDialogOpen(false)}
            >
              关闭
            </button>
            {successUrl && (
              <a
                href={successUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-btn px-btn-primary"
                onClick={() => setDialogOpen(false)}
              >
                {isMobile ? "打开链接" : "继续访问"}
              </a>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
