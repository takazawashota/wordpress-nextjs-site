import Link from 'next/link';

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    baseUrl: string;
}

export default function Pagination({ currentPage, totalPages, baseUrl }: PaginationProps) {
    if (totalPages <= 1) return null;

    const pages = [];
    const maxVisible = 5;

    let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let endPage = Math.min(totalPages, startPage + maxVisible - 1);

    if (endPage - startPage < maxVisible - 1) {
        startPage = Math.max(1, endPage - maxVisible + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
        pages.push(i);
    }

    return (
        <div className="flex justify-center items-center gap-2 mt-12">
            {/* 前へ */}
            {currentPage > 1 && (
                <Link
                    href={`${baseUrl}?page=${currentPage - 1}`}
                    className="px-4 py-2 rounded bg-white shadow hover:shadow-md transition-shadow text-green-700"
                >
                    ← 前へ
                </Link>
            )}

            {/* 最初のページ */}
            {startPage > 1 && (
                <>
                    <Link
                        href={`${baseUrl}?page=1`}
                        className="px-4 py-2 rounded bg-white shadow hover:shadow-md transition-shadow"
                    >
                        1
                    </Link>
                    {startPage > 2 && <span className="px-2">...</span>}
                </>
            )}

            {/* ページ番号 */}
            {pages.map((page) => (
                <Link
                    key={page}
                    href={`${baseUrl}?page=${page}`}
                    className={`px-4 py-2 rounded shadow transition-shadow ${page === currentPage
                        ? 'bg-green-700 text-white font-bold'
                        : 'bg-white hover:shadow-md'
                        }`}
                >
                    {page}
                </Link>
            ))}

            {/* 最後のページ */}
            {endPage < totalPages && (
                <>
                    {endPage < totalPages - 1 && <span className="px-2">...</span>}
                    <Link
                        href={`${baseUrl}?page=${totalPages}`}
                        className="px-4 py-2 rounded bg-white shadow hover:shadow-md transition-shadow"
                    >
                        {totalPages}
                    </Link>
                </>
            )}

            {/* 次へ */}
            {currentPage < totalPages && (
                <Link
                    href={`${baseUrl}?page=${currentPage + 1}`}
                    className="px-4 py-2 rounded bg-white shadow hover:shadow-md transition-shadow text-green-700"
                >
                    次へ →
                </Link>
            )}
        </div>
    );
}
