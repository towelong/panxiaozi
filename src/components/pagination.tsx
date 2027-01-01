"use client";

import { usePathname, useRouter } from "next/navigation";
import { useScreen } from "usehooks-ts";
import { useEffect, useState } from "react";
import { useSafeSearchParams } from "@/hooks/use-safe-search-params";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange?: (page: number) => void;
}

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  const searchParams = useSafeSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const screen = useScreen();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // 为每个页码创建正确的 URL 参数
  const createPageUrl = (pageNum: number) => {
    const params = new URLSearchParams();

    if (searchParams) {
      searchParams.forEach((value, key) => {
        params.append(key, value);
      });
    }

    params.set("page", pageNum.toString());

    return `${pathname}?${params.toString()}`;
  };

  const handlePageChange = (pageNum: number) => {
    if (pageNum < 1 || pageNum > totalPages || pageNum === currentPage) {
      return;
    }

    if (onPageChange) {
      onPageChange(pageNum);
    }

    router.push(createPageUrl(pageNum));
  };

  const getMaxPagesToShow = () => {
    if (!isMounted || !screen) {
      return 5;
    }

    const width = screen?.width || 0;

    if (width < 480) {
      return 5;
    }
    if (width < 768) {
      return 6;
    }
    return 8;
  };

  const getPageNumbers = () => {
    const pages: number[] = [];
    const maxPagesToShow = getMaxPagesToShow();

    if (totalPages <= maxPagesToShow) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      let startPage = Math.max(1, currentPage - Math.floor(maxPagesToShow / 2));
      let endPage = startPage + maxPagesToShow - 1;

      if (endPage > totalPages) {
        endPage = totalPages;
        startPage = Math.max(1, endPage - maxPagesToShow + 1);
      }

      for (let i = startPage; i <= endPage; i++) {
        pages.push(i);
      }
    }

    return pages;
  };

  const pageNumbers = getPageNumbers();
  const showEllipsisStart = pageNumbers[0] > 2;
  const showEllipsisEnd =
    pageNumbers[pageNumbers.length - 1] < totalPages - 1;
  const isFirst = currentPage <= 1;
  const isLast = currentPage >= totalPages;

  const pageLink = (pageNum: number, label?: string) => (
    <a
      key={pageNum}
      href={createPageUrl(pageNum)}
      onClick={(event) => {
        event.preventDefault();
        handlePageChange(pageNum);
      }}
      aria-current={pageNum === currentPage ? "page" : undefined}
      className={pageNum === currentPage ? "px-current" : undefined}
    >
      {label ?? pageNum}
    </a>
  );

  return (
    <nav className="px-pager" aria-label="分页">
      <a
        href={isFirst ? "#" : createPageUrl(currentPage - 1)}
        onClick={(event) => {
          if (isFirst) {
            event.preventDefault();
            return;
          }
          event.preventDefault();
          handlePageChange(currentPage - 1);
        }}
        aria-disabled={isFirst}
        className={isFirst ? "px-disabled" : undefined}
      >
        上一页
      </a>

      {pageNumbers[0] !== 1 && pageLink(1)}
      {showEllipsisStart && <span className="px-muted">…</span>}

      {pageNumbers.map((page) => pageLink(page))}

      {showEllipsisEnd && <span className="px-muted">…</span>}
      {pageNumbers[pageNumbers.length - 1] !== totalPages &&
        totalPages > 1 &&
        pageLink(totalPages)}

      <a
        href={isLast ? "#" : createPageUrl(currentPage + 1)}
        onClick={(event) => {
          if (isLast) {
            event.preventDefault();
            return;
          }
          event.preventDefault();
          handlePageChange(currentPage + 1);
        }}
        aria-disabled={isLast}
        className={isLast ? "px-disabled" : undefined}
      >
        下一页
      </a>
    </nav>
  );
}
