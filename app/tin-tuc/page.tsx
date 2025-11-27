import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ImagePlaceholder from '@/components/ImagePlaceholder';
import Image from 'next/image';
import { Calendar, Tag, Search } from 'lucide-react';

export const metadata = {
    title: 'Tin tức & Sự kiện - Trường Trung học WTF',
    description: 'Cập nhật tin tức và sự kiện mới nhất từ Trường Trung học WTF',
};

export default function TinTucPage() {
    const categories = ['Tất cả', 'Tin tức', 'Sự kiện', 'Thành tích', 'Thông báo'];

    const newsItems = [
        {
            title: 'Hội thảo khoa học "AI trong giáo dục"',
            date: '28/11/2025',
            category: 'Sự kiện',
            image: '/images/news_workshop.png',
            prompt: 'Conference hall with Vietnamese students and teachers attending AI education workshop, modern presentation screen, audience engaged'
        },
        {
            title: 'Học sinh đạt giải Nhất Olympic Toán quốc gia',
            date: '26/11/2025',
            category: 'Thành tích',
            image: '/images/news_hackathon.png',
            prompt: 'Vietnamese student receiving gold medal at national math olympiad, proud moment, award ceremony, formal setting'
        },
        {
            title: 'Ngày hội văn hóa các dân tộc Việt Nam',
            date: '25/11/2025',
            category: 'Sự kiện',
            image: '/images/news_exchange.png',
            prompt: 'Vietnamese high school cultural festival, students in traditional costumes, colorful decorations, performances'
        },
        {
            title: 'Thông báo lịch thi học kỳ I năm học 2025-2026',
            date: '24/11/2025',
            category: 'Thông báo',
            image: '/images/news_admissions.png',
            prompt: 'School exam schedule announcement board, calendar with exam dates, students checking information'
        },
        {
            title: 'Chuyến tham quan thực tế tại bảo tàng lịch sử',
            date: '22/11/2025',
            category: 'Sự kiện',
            image: null,
            prompt: 'Vietnamese students visiting history museum, looking at exhibits, guided tour, educational trip'
        },
        {
            title: 'Khai mạc giải bóng đá liên trường 2025',
            date: '20/11/2025',
            category: 'Sự kiện',
            image: '/images/news_opening.png',
            prompt: 'School football tournament opening ceremony, teams lined up, school banner, sports field'
        },
        {
            title: 'Học sinh đạt học bổng toàn phần du học Mỹ',
            date: '18/11/2025',
            category: 'Thành tích',
            image: null,
            prompt: 'Vietnamese student holding scholarship certificate, American flag in background, achievement celebration'
        },
        {
            title: 'Hội chợ sách và văn hóa đọc tại trường',
            date: '15/11/2025',
            category: 'Sự kiện',
            image: null,
            prompt: 'School book fair, book stalls, students browsing books, reading culture event, colorful displays'
        },
        {
            title: 'Chương trình từ thiện "Chia sẻ yêu thương"',
            date: '12/11/2025',
            category: 'Tin tức',
            image: null,
            prompt: 'Students participating in charity event, donating books and supplies, community service, heartwarming scene'
        },
    ];

    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-grow">
                {/* Hero Section */}
                <section className="bg-gradient-to-r from-orange-600 to-orange-400 py-16 text-white">
                    <div className="container mx-auto px-4 text-center">
                        <h1 className="text-5xl font-bold mb-4">Tin Tức & Sự Kiện</h1>
                        <p className="text-xl mb-8">Cập nhật những thông tin mới nhất về các hoạt động của nhà trường</p>

                        {/* Search Bar */}
                        <div className="max-w-2xl mx-auto">
                            <div className="bg-white rounded-full flex items-center px-6 py-3 shadow-lg">
                                <Search className="text-gray-400 mr-3" size={20} />
                                <input
                                    type="text"
                                    placeholder="Tìm kiếm tin tức, sự kiện..."
                                    className="flex-grow outline-none text-gray-800"
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Category Filter */}
                <section className="bg-white border-b sticky top-[72px] z-40">
                    <div className="container mx-auto px-4 py-4">
                        <div className="flex items-center justify-center space-x-4 overflow-x-auto">
                            {categories.map((category, idx) => (
                                <button
                                    key={idx}
                                    className={`px-6 py-2 rounded-full font-semibold whitespace-nowrap transition-colors ${idx === 0
                                        ? 'bg-orange-600 text-white'
                                        : 'bg-gray-100 text-gray-700 hover:bg-orange-100'
                                        }`}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Featured News */}
                <section className="py-12 bg-gray-50">
                    <div className="container mx-auto px-4">
                        <h2 className="text-3xl font-bold text-gray-800 mb-8 border-l-4 border-orange-500 pl-4">Tin Nổi Bật</h2>
                        <div className="grid md:grid-cols-2 gap-8">
                            <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow cursor-pointer">
                                {newsItems[0].image ? (
                                    <div className="relative aspect-video">
                                        <Image
                                            src={newsItems[0].image}
                                            alt={newsItems[0].title}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                ) : (
                                    <ImagePlaceholder
                                        prompt={newsItems[0].prompt}
                                        aspectRatio="video"
                                    />
                                )}
                                <div className="p-6">
                                    <div className="flex items-center space-x-4 mb-3 text-sm text-gray-500">
                                        <span className="flex items-center">
                                            <Calendar size={16} className="mr-1" />
                                            {newsItems[0].date}
                                        </span>
                                        <span className="flex items-center bg-orange-100 text-orange-600 px-3 py-1 rounded-full">
                                            <Tag size={14} className="mr-1" />
                                            {newsItems[0].category}
                                        </span>
                                    </div>
                                    <h3 className="text-2xl font-bold text-gray-800 mb-3 hover:text-orange-600 transition-colors">
                                        {newsItems[0].title}
                                    </h3>
                                    <p className="text-gray-600 mb-4">
                                        Sự kiện quy tụ các chuyên gia hàng đầu về trí tuệ nhân tạo và ứng dụng trong giáo dục.
                                        Hơn 500 giáo viên và học sinh tham dự.
                                    </p>
                                    <a href="#" className="text-orange-600 font-semibold hover:underline">Xem chi tiết →</a>
                                </div>
                            </div>
                            <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow cursor-pointer">
                                {newsItems[1].image ? (
                                    <div className="relative aspect-video">
                                        <Image
                                            src={newsItems[1].image}
                                            alt={newsItems[1].title}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                ) : (
                                    <ImagePlaceholder
                                        prompt={newsItems[1].prompt}
                                        aspectRatio="video"
                                    />
                                )}
                                <div className="p-6">
                                    <div className="flex items-center space-x-4 mb-3 text-sm text-gray-500">
                                        <span className="flex items-center">
                                            <Calendar size={16} className="mr-1" />
                                            {newsItems[1].date}
                                        </span>
                                        <span className="flex items-center bg-green-100 text-green-600 px-3 py-1 rounded-full">
                                            <Tag size={14} className="mr-1" />
                                            {newsItems[1].category}
                                        </span>
                                    </div>
                                    <h3 className="text-2xl font-bold text-gray-800 mb-3 hover:text-orange-600 transition-colors">
                                        {newsItems[1].title}
                                    </h3>
                                    <p className="text-gray-600 mb-4">
                                        Chúc mừng em Nguyễn Văn Minh lớp 12A1 đạt giải Nhất kỳ thi Olympic Toán học toàn quốc.
                                        Đây là lần thứ 3 liên tiếp trường đạt giải cao.
                                    </p>
                                    <a href="#" className="text-orange-600 font-semibold hover:underline">Xem chi tiết →</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* All News Grid */}
                <section className="py-12 bg-white">
                    <div className="container mx-auto px-4">
                        <h2 className="text-3xl font-bold text-gray-800 mb-8 border-l-4 border-orange-500 pl-4">Tất Cả Tin Tức</h2>
                        <div className="grid md:grid-cols-3 gap-6">
                            {newsItems.slice(2).map((item, idx) => (
                                <div key={idx} className="bg-white border rounded-lg overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
                                    {item.image ? (
                                        <div className="relative aspect-video">
                                            <Image
                                                src={item.image}
                                                alt={item.title}
                                                fill
                                                className="object-cover"
                                            />
                                        </div>
                                    ) : (
                                        <ImagePlaceholder
                                            prompt={item.prompt}
                                            aspectRatio="video"
                                        />
                                    )}
                                    <div className="p-4">
                                        <div className="flex items-center space-x-3 mb-2 text-xs text-gray-500">
                                            <span className="flex items-center">
                                                <Calendar size={14} className="mr-1" />
                                                {item.date}
                                            </span>
                                            <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                                                {item.category}
                                            </span>
                                        </div>
                                        <h3 className="text-lg font-bold text-gray-800 mb-2 hover:text-orange-600 transition-colors line-clamp-2">
                                            {item.title}
                                        </h3>
                                        <a href="#" className="text-orange-600 text-sm font-semibold hover:underline">Đọc thêm →</a>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Pagination */}
                        <div className="flex justify-center mt-12 space-x-2">
                            {[1, 2, 3, 4, 5].map((page) => (
                                <button
                                    key={page}
                                    className={`w-10 h-10 rounded-full font-semibold ${page === 1
                                        ? 'bg-orange-600 text-white'
                                        : 'bg-gray-100 text-gray-700 hover:bg-orange-100'
                                        }`}
                                >
                                    {page}
                                </button>
                            ))}
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
