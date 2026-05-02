/** biome-ignore-all lint/suspicious/noArrayIndexKey: - */
import {
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  Pagination as PaginationMain,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { paginationCal } from "./functions";

type PaginationProps = {
  totalPage: number;
  currentPage: number;
};

export function Pagination({ totalPage, currentPage }: PaginationProps) {
  let previewLink: string | undefined;
  if (currentPage > 1) {
    previewLink = `?page=${currentPage - 1}`;
  }

  let nextLink: string | undefined;
  if (currentPage < totalPage) {
    nextLink = `?page=${currentPage + 1}`;
  }

  const r = paginationCal(currentPage, totalPage);

  return (
    <PaginationMain>
      <PaginationContent>
        <PaginationItem>
            <PaginationPrevious href={previewLink || "#"} />
        </PaginationItem>
        {r.map((page, key) => (
          <PaginationItem key={`${page}-${key}`}>
            {page === "..." ? (
              <PaginationEllipsis />
            ) : (
              <PaginationLink
                href={`?page=${page}`}
                isActive={page === currentPage}
              >
                {page}
              </PaginationLink>
            )}
          </PaginationItem>
        ))}

        <PaginationItem>
          <PaginationNext href={nextLink || "#"} />
        </PaginationItem>
      </PaginationContent>
    </PaginationMain>
  );
}
