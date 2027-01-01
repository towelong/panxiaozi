"use client";

import type React from "react";
import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "./ui/dialog";
import { Copy, Link2, Loader2 } from "lucide-react";
import dynamic from "next/dynamic";
import { cn } from "@/lib/utils";

// 动态导入QRCode组件，避免SSR问题
const QRCode = dynamic(() => import("react-qr-code"), {
  ssr: false,
  loading: () => <Loader2 className="h-8 w-8 animate-spin text-primary" />,
});

interface ClickboardButtonProps {
  text: string;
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

const ClickboardButton = ({
  text,
  children,
  className,
}: ClickboardButtonProps) => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [copied, setCopied] = useState(false);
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

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(timer);
  }, [copied]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch (error) {
      console.error("复制失败:", error);
    }
  };

  const host = getHost(text);

  return (
    <>
      <button
        type="button"
        className={cn("px-btn", className)}
        onClick={() => setDialogOpen(true)}
      >
        {children}
      </button>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="px-dialog sm:max-w-[420px]">
          <div className="px-dialog-ic">
            <Link2 size={20} strokeWidth={1.8} aria-hidden="true" />
          </div>
          <DialogTitle className="px-dialog-title">复制或扫码打开</DialogTitle>
          <DialogDescription className="px-dialog-desc">
            复制链接文本，或用手机扫描二维码访问同一地址。
          </DialogDescription>

          {host && (
            <div className="px-domain">
              <span>目标域名</span>
              <code>{host}</code>
            </div>
          )}

          <div className="px-qr-box">
            <div className="px-qr-img">
              {text && <QRCode value={text} size={164} />}
            </div>
            <small>二维码由当前页面即时生成</small>
          </div>

          <DialogFooter className="px-dialog-actions">
            <button
              type="button"
              className="px-btn px-btn-ghost"
              onClick={() => setDialogOpen(false)}
            >
              关闭
            </button>
            <button
              type="button"
              className="px-btn px-btn-secondary"
              onClick={handleCopy}
            >
              <Copy size={15} aria-hidden="true" />
              {copied ? "已复制" : "复制链接"}
            </button>
            {isMobile && (
              <a
                href={text}
                target="_blank"
                rel="noopener noreferrer"
                className="px-btn px-btn-primary"
                onClick={() => setDialogOpen(false)}
              >
                打开链接
              </a>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ClickboardButton;
