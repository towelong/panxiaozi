"use client";
import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";
export default function ClickboardButton({ text }: { text: string }) {
  const [status, setStatus] = useState("");
  useEffect(() => {
    if (status) {
      const timer = setTimeout(() => setStatus(""), 2000);
      return () => clearTimeout(timer);
    }
  }, [status]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("已复制资源标题");
    } catch {
      setStatus("复制失败，请手动复制标题");
    }
  }
  return (
    <>
      <button
        type="button"
        className="px-btn px-btn-secondary px-btn-lg"
        onClick={copy}
      >
        <Copy size={17} strokeWidth={1.7} />
        复制标题
      </button>
      <div role="status" className={`px-toast ${status ? "px-show" : ""}`}>
        {status === "已复制资源标题" && <Check size={15} />}
        {status}
      </div>
    </>
  );
}
