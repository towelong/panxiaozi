"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useSafeSearchParams } from "@/hooks/use-safe-search-params";

interface SearchFormProps {
  initialQuery?: string;
  path?: string;
  variant?: "hero" | "compact";
}

export default function SearchForm({
  initialQuery = "",
  path = "",
  variant = "hero",
}: SearchFormProps) {
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [mounted, setMounted] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  let pathname = usePathname();
  const searchParams = useSafeSearchParams();

  useEffect(() => {
    setMounted(true);
  }, []);

  // URL 参数变化时同步输入框
  useEffect(() => {
    if (mounted) {
      setSearchQuery(searchParams.get("q") || "");
    }
  }, [searchParams, mounted]);

  // 服务端传入的初始值变化时同步
  useEffect(() => {
    setSearchQuery(initialQuery);
  }, [initialQuery]);

  // ⌘K / Ctrl+K 聚焦搜索框
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        inputRef.current?.focus();
        inputRef.current?.select();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleSearch = () => {
    const params = new URLSearchParams(mounted ? searchParams.toString() : "");
    const keyword = searchQuery.trim();

    if (keyword) {
      params.set("q", keyword);
    } else {
      params.delete("q");
    }

    // 重新搜索时回到第一页
    params.delete("page");
    params.delete("category");
    if (params.get("sort") === "hot") params.delete("sort");

    if (path !== "") {
      pathname = path;
    }

    const queryString = params.toString();
    router.push(queryString ? `${pathname}?${queryString}` : pathname);
  };

  const isCompact = variant === "compact";

  return (
    <form
      className={isCompact ? "px-searchbar px-searchbar--sm" : "px-searchbar"}
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        handleSearch();
      }}
    >
      <svg
        className="px-s-ic"
        width={isCompact ? 18 : 20}
        height={isCompact ? 18 : 20}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="M20 20l-3.7-3.7" />
      </svg>
      <input
        ref={inputRef}
        type="search"
        autoComplete="off"
        enterKeyHint="search"
        placeholder={
          isCompact
            ? "输入关键词搜索"
            : "搜片名、书名、课程名，或任何你记得的词"
        }
        aria-label="搜索资源"
        value={searchQuery}
        onChange={(event) => {
          const value = event.target.value;
          setSearchQuery(value);
          if (!value && isCompact && initialQuery) {
            const params = new URLSearchParams(searchParams.toString());
            params.delete("q");
            params.delete("page");
            router.replace(params.size ? `${pathname}?${params}` : pathname);
          }
        }}
      />
      {!isCompact && <kbd className="px-kbd">⌘ K</kbd>}
      <button className="px-btn px-btn-primary" type="submit">
        搜索
      </button>
    </form>
  );
}

export function SortSelect({ value }: { value: "relevance" | "date" }) {
  const router = useRouter();
  const params = useSafeSearchParams();
  return (
    <label className="px-sort">
      <select
        aria-label="排序方式"
        value={value}
        onChange={(event) => {
          const next = new URLSearchParams(params.toString());
          next.set("sort", event.target.value);
          next.delete("page");
          router.push(`/resource?${next}`);
        }}
      >
        <option value="relevance">按相关度</option>
        <option value="date">按更新时间</option>
      </select>
      <svg
        width="12"
        height="12"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </label>
  );
}
