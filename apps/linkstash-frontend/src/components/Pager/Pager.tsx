/* eslint-disable compat/compat */
"use client";

import React, { ReactNode, useEffect, useState } from "react";
import Link from "next/link";

import {
  useQuerySelector,
  useUpdateQuery,
} from "@/components/Providers/QueryStateProvider/QueryStateProvider";

//TODO refactor the css classes in this component
export function Pager({ totalPages }: { totalPages: number }): ReactNode {
  const [windowPageNumbers, setWindowPageNumbers] = useState<number[]>([]);
  const [windowStart, setWindowStart] = useState<number>(1);
  const [showLeadingEllipsis, setShowLeadingEllipsis] =
    useState<boolean>(false);
  const [showTrailingEllipsis, setShowTrailingEllipsis] =
    useState<boolean>(false);
  const currentPage = useQuerySelector("page");
  const updateQuery = useUpdateQuery();

  const PAGE_WINDOW_SIZE = 11; // must be odd
  const PAGE_WINDOW_RADIUS = (PAGE_WINDOW_SIZE - 1) / 2;

  useEffect(() => {
    const calculatedWindowStart = Math.max(
      2,
      Math.min(currentPage - PAGE_WINDOW_RADIUS, totalPages - PAGE_WINDOW_SIZE),
    );

    setShowLeadingEllipsis(calculatedWindowStart > 2);
    setShowTrailingEllipsis(calculatedWindowStart + PAGE_WINDOW_SIZE < totalPages);
    setWindowStart(calculatedWindowStart); //windowStart always includes ellipses

    setWindowPageNumbers(
      Array.from(Array(PAGE_WINDOW_SIZE).keys()).map(
        (offset) => calculatedWindowStart + offset,
      ),
    ); // always create all, we'll exclude when replacing with ellipses
  }, [
    totalPages,
    currentPage,
    PAGE_WINDOW_RADIUS
  ]);
  const pageLinks: ReactNode[] = [];
  windowPageNumbers
    .filter(
      (pageNum) =>
        !(
          (showLeadingEllipsis &&
            windowStart ==
              pageNum) /**skip the first when need front ellipses */ ||
          (showTrailingEllipsis &&
            windowStart + PAGE_WINDOW_SIZE - 1 == pageNum) ||
          pageNum >= totalPages
        ),
    )
    .forEach((pageNum) => {
      pageLinks.push(
        <Link
          key={`page_${pageNum}`}
          href={{
            pathname: "/bookmarks",
            query: { page: pageNum },
          }}
          onClick={(e) => {
            e.preventDefault();
            updateQuery("page", pageNum);
          }}
          id={`page_${pageNum}`}
          className={`w-[30px] text-center px-2 py-0.5 mx-1 rounded transition-colors duration-200 text-xs
            ${
              pageNum === currentPage
                ? "bg-blue-600 text-white font-bold hover:text-slate-300"
                : "bg-white text-blue-600 border border-blue-600 hover:bg-blue-100"
            }`}
        >
          {pageNum}
        </Link>,
      );
    });

  const moveNext = () => {
    const nextPage = currentPage === totalPages ? currentPage : currentPage + 1;
    updateQuery("page", nextPage);
  };
  const movePrev = () => {
    const prevPage = currentPage === 1 ? currentPage : currentPage - 1;
    updateQuery("page", prevPage);
  };
  const moveFirst = () => {
    updateQuery("page", 1);
  };
  const moveLast = () => {
    updateQuery("page", totalPages);
  };

  return (
    <div className="flex items-center justify-end space-x-1 p-1 text-xs font-mono">
      <Link
        href="#"
        onClick={(e) => {
          e.preventDefault();
          movePrev();
        }}
        className="w-[30px] text-center px-1 py-0.5 rounded border border-blue-600 text-blue-600 hover:bg-blue-100 transition-colors duration-200"
        aria-label="Previous page"
      >
        {"<"}
      </Link>
      <Link
        href={{
          pathname: "/bookmarks",
          query: { page: 1 },
        }}
        onClick={(e) => {
          e.preventDefault();
          moveFirst();
        }}
        className={`w-[30px] text-center px-2 py-0.5 mx-1 rounded transition-colors duration-200 text-xs
          ${
            currentPage === 1
              ? "bg-blue-600 text-white font-bold hover:text-slate-300"
              : "bg-white text-blue-600 border border-blue-600 hover:bg-blue-100"
          }`}
        aria-label="First page"
      >
        {1}
      </Link>
      {showLeadingEllipsis && (
        <div className="w-[30px] text-center px-2 py-0.5 mx-1 rounded transition-colors duration-200 text-xs">
          ...
        </div>
      )}
      {pageLinks}
      {showTrailingEllipsis && (
        <div className="w-[30px] text-center px-2 py-0.5 mx-1 rounded transition-colors duration-200 text-xs">
          ...
        </div>
      )}
      <Link
        href={{
          pathname: "/bookmarks",
          query: { page: totalPages },
        }}
        onClick={(e) => {
          e.preventDefault();
          moveLast();
        }}
        className={`w-[30px] text-center px-2 py-0.5 mx-1 rounded transition-colors duration-200 text-xs
          ${
            currentPage === totalPages
              ? "bg-blue-600 text-white font-bold hover:text-slate-300"
              : "bg-white text-blue-600 border border-blue-600 hover:bg-blue-100"
          }`}
        aria-label="Last page"
      >
        {totalPages}
      </Link>

      <Link
        href="#"
        onClick={(e) => {
          e.preventDefault();
          moveNext();
        }}
        className="w-[30px] text-center px-1 py-0.5 rounded border border-blue-600 text-blue-600 hover:bg-blue-100 transition-colors duration-200"
        aria-label="Next page"
      >
        {">"}
      </Link>
    </div>
  );
}
