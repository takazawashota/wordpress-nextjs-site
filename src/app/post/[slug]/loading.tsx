export default function Loading() {
    return (
        <div className="bg-gray-50 min-h-screen">
            <div className="max-w-[1080px] mx-auto px-4 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-lg shadow-md overflow-hidden">
                            <div className="h-96 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer bg-[length:200%_100%]"></div>
                            <div className="p-8">
                                <div className="h-8 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 rounded mb-4 w-3/4 animate-shimmer bg-[length:200%_100%]"></div>
                                <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 rounded mb-2 w-1/4 animate-shimmer bg-[length:200%_100%]"></div>
                                <div className="space-y-3 mt-8">
                                    <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 rounded animate-shimmer bg-[length:200%_100%]"></div>
                                    <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 rounded animate-shimmer bg-[length:200%_100%]" style={{ animationDelay: '0.1s' }}></div>
                                    <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 rounded w-5/6 animate-shimmer bg-[length:200%_100%]" style={{ animationDelay: '0.2s' }}></div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <aside className="lg:col-span-1">
                        <div className="bg-white rounded-lg shadow-md p-6">
                            <div className="h-6 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 rounded mb-4 w-1/2 animate-shimmer bg-[length:200%_100%]"></div>
                            <div className="space-y-3">
                                <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 rounded animate-shimmer bg-[length:200%_100%]"></div>
                                <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 rounded animate-shimmer bg-[length:200%_100%]" style={{ animationDelay: '0.1s' }}></div>
                                <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 rounded animate-shimmer bg-[length:200%_100%]" style={{ animationDelay: '0.2s' }}></div>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
}
