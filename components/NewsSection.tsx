import React from 'react';
import Image from 'next/image';
import { Calendar, ArrowRight } from 'lucide-react';

interface NewsItem {
    id: number;
    title: string;
    date: string;
    image: string;
    summary?: string;
    isLarge: boolean;
}

interface NewsCardProps {
    title: string;
    date: string;
    image: string;
    summary?: string;
    isLarge: boolean;
}

const NewsCard = ({ title, date, image, summary, isLarge }: NewsCardProps) => (
    <div className={`group cursor-pointer ${isLarge ? 'md:col-span-2 md:row-span-2' : ''}`}>
        <div className="relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow h-full bg-white flex flex-col">
            <div className={`relative overflow-hidden ${isLarge ? 'h-64 md:h-96' : 'h-48'}`}>
                <Image
                    src={image}
                    alt={title}
                    fill
                    className="object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-0 left-0 bg-orange-600 text-white text-xs font-bold px-3 py-1 rounded-br-lg">
                    TIN MỚI
                </div>
            </div>
            <div className="p-4 flex-1 flex flex-col">
                <div className="flex items-center text-gray-500 text-xs mb-2">
                    <Calendar size={12} className="mr-1" />
                    {date}
                </div>
                <h3 className={`font-bold text-gray-800 mb-2 group-hover:text-orange-600 transition-colors ${isLarge ? 'text-xl md:text-2xl' : 'text-md'}`}>
                    {title}
                </h3>
                {isLarge && summary && (
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                        {summary}
                    </p>
                )}
                <div className="mt-auto pt-2">
                    <span className="text-orange-600 text-sm font-semibold flex items-center group-hover:underline">
                        Xem chi tiết <ArrowRight size={14} className="ml-1" />
                    </span>
                </div>
            </div>
        </div>
    </div>
);

const NewsSection = () => {
    const newsItems: NewsItem[] = [
        {
            id: 1,
            title: "Lễ khai giảng năm học mới 2025-2026 đầy cảm xúc",
            date: "26/11/2025",
            image: "/images/news_opening.png",
            summary: "Sáng nay, trường WTF School đã long trọng tổ chức lễ khai giảng năm học mới với sự tham gia của hơn 2000 học sinh và giáo viên. Buổi lễ diễn ra trong không khí trang trọng và ấm cúng.",
            isLarge: true
        },
        {
            id: 2,
            title: "Hội thảo: Định hướng nghề nghiệp trong kỷ nguyên AI",
            date: "25/11/2025",
            image: "/images/news_workshop.png",
            isLarge: false
        },
        {
            id: 3,
            title: "Sinh viên WTF School đạt giải nhất cuộc thi Hackathon",
            date: "24/11/2025",
            image: "/images/news_hackathon.png",
            isLarge: false
        },
        {
            id: 4,
            title: "Thông báo tuyển sinh đợt bổ sung tháng 12",
            date: "23/11/2025",
            image: "/images/news_admissions.png",
            isLarge: false
        },
        {
            id: 5,
            title: "Chương trình trao đổi sinh viên quốc tế 2026",
            date: "22/11/2025",
            image: "/images/news_exchange.png",
            isLarge: false
        }
    ];

    return (
        <section className="py-12 bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-end mb-8">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-800 border-l-4 border-orange-500 pl-4">Tin tức & Sự kiện</h2>
                        <p className="text-gray-500 mt-2 pl-4">Cập nhật những thông tin mới nhất từ nhà trường</p>
                    </div>
                    <a href="#" className="hidden md:block text-orange-600 font-semibold hover:underline">Xem tất cả tin tức</a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    {newsItems.map((item) => (
                        <NewsCard key={item.id} {...item} />
                    ))}
                </div>

                <div className="mt-8 text-center md:hidden">
                    <button className="bg-white border border-orange-600 text-orange-600 font-semibold py-2 px-6 rounded-full hover:bg-orange-50">
                        Xem tất cả
                    </button>
                </div>
            </div>
        </section>
    );
};

export default NewsSection;
