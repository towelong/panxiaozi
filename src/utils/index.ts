export const getTotalPages = (total: number, pageSize: number) => {
  let totalPages = total / pageSize;
  if (total > 0) {
    if (!Number.isInteger(totalPages)) {
      totalPages = Math.ceil(totalPages);
    } else {
      totalPages = Number.parseInt(`${totalPages}`, 10);
    }
  }
  return totalPages;
};

export const formatDate = (date: Date) => {
  return date.toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

/** 紧凑日期：2026-12-26，用于目录行与卡片元信息 */
export const formatDateShort = (date: Date | null | undefined) => {
  if (!date) return "";
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");
  return `${year}-${month}-${day}`;
};

// 文本超过省略
export const ellipsisText = (text: string, maxLength = 10) => {
  if (text.length <= maxLength) {
    return text;
  }
  return `${text.slice(0, maxLength)}...`;
};
