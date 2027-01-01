"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, Loader2 } from "lucide-react";
import type React from "react";
import { useState } from "react";
interface ClientLinkProps {
  diskName: string;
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
  diskName,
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
  const [error, setError] = useState(false);
  const handleClick = async () => {
    setError(false);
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

      if (!response.ok || !newUrl) throw new Error("链接不可用");
      if (newUrl) {
        setSuccessUrl(newUrl);
        setDialogOpen(true);
      }
    } catch (error) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const host = getHost(successUrl);

  return (
    <>
      <button
        type="button"
        className={`px-btn ${className ?? ""}`}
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

      {error && (
        <span role="alert" className="px-error">
          获取失败，请重试
        </span>
      )}
      <Dialog.Root open={dialogOpen} onOpenChange={setDialogOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="px-overlay" />
          <Dialog.Content className="px-dialog">
            <div className="px-dialog-ic">
              <ArrowUpRight size={20} strokeWidth={1.8} />
            </div>
            <Dialog.Title asChild>
              <h3 className="px-dialog-title">前往{diskName}</h3>
            </Dialog.Title>
            <Dialog.Description>
              该链接由第三方分享者提供，盘小子不存储任何文件。请确认即将访问的域名：
            </Dialog.Description>
            <div className="px-domain">
              <span>目标域名</span>
              <code>{host || "无效地址"}</code>
            </div>
            <div className="px-dialog-actions">
              <Dialog.Close className="px-btn px-btn-ghost">取消</Dialog.Close>
              {host && /^https?:\/\//i.test(successUrl) && (
                <a
                  className="px-btn px-btn-primary"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={successUrl}
                  onClick={() => setDialogOpen(false)}
                >
                  继续访问
                </a>
              )}
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
