'use client';

import { useEffect, useState } from 'react';

export default function Loading() {
    const [show, setShow] = useState(true);

    useEffect(() => {
        // 最低5秒間は表示
        const timer = setTimeout(() => {
            setShow(false);
        }, 5000);

        return () => clearTimeout(timer);
    }, []);

    if (!show) return null;

    return (
        <div className="fixed inset-0 bg-white flex items-center justify-center z-50">
            <div className="text-center">
                {/* シンプルなスピナー */}
                <div className="relative w-16 h-16 mx-auto mb-6">
                    <div className="absolute inset-0 border-4 border-gray-200 rounded-full"></div>
                    <div className="absolute inset-0 border-4 border-green-600 border-t-transparent rounded-full animate-spin"></div>
                </div>
                <p className="text-sm text-gray-600">読み込み中...</p>
            </div>
        </div>
    );
}
