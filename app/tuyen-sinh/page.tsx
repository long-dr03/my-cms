import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ImagePlaceholder from '@/components/ImagePlaceholder';
import Image from 'next/image';
import { FileText, Calendar, DollarSign, Award, CheckCircle, Download } from 'lucide-react';

export const metadata = {
    title: 'Tuyển sinh - Trường Trung học WTF',
    description: 'Thông tin tuyển sinh, hồ sơ đăng ký và học bổng của Trường Trung học WTF',
};

export default function TuyenSinhPage() {
    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-grow">
                {/* Hero Section */}

                <section className="relative h-[400px]">
                    <Image
                        src="/images/news_admissions.png"
                        alt="Tuyển sinh 2026"
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-blue-700/80 flex items-center justify-center">
                        <div className="text-center text-white px-4">
                            <h1 className="text-5xl font-bold mb-4">Tuyển Sinh 2026</h1>
                            <p className="text-xl mb-6">Mở cửa tương lai - Chào đón tài năng</p>
                            <button className="bg-orange-600 text-white font-bold py-3 px-8 rounded-full hover:bg-orange-700 transition-colors shadow-lg">
                                Đăng ký ngay
                            </button>
                        </div>
                    </div>
                </section>

                {/* Important Dates */}
                <section className="py-16 bg-white">
                    <div className="container mx-auto px-4">
                        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Lịch Trình Tuyển Sinh</h2>
                        <div className="max-w-4xl mx-auto">
                            <div className="grid md:grid-cols-2 gap-6">
                                {[
                                    { date: '01/12/2025 - 28/02/2026', event: 'Nhận hồ sơ đăng ký', icon: FileText },
                                    { date: '15/03/2026', event: 'Kỳ thi tuyển sinh', icon: Calendar },
                                    { date: '30/03/2026', event: 'Công bố kết quả', icon: CheckCircle },
                                    { date: '01/04 - 15/04/2026', event: 'Xác nhận nhập học', icon: Award },
                                ].map((item, idx) => (
                                    <div key={idx} className="bg-gradient-to-r from-orange-50 to-white border-l-4 border-orange-600 p-6 rounded-r-lg shadow-md">
                                        <div className="flex items-start space-x-4">
                                            <div className="bg-orange-600 text-white p-3 rounded-lg">
                                                <item.icon size={24} />
                                            </div>
                                            <div>
                                                <div className="text-orange-600 font-bold text-sm mb-1">{item.date}</div>
                                                <div className="text-gray-800 font-semibold text-lg">{item.event}</div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Admission Requirements */}
                <section className="py-16 bg-gray-50">
                    <div className="container mx-auto px-4">
                        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Yêu Cầu & Hồ Sơ</h2>
                        <div className="grid md:grid-cols-2 gap-12">
                            {/* Requirements */}
                            <div className="bg-white rounded-lg p-8 shadow-md">
                                <h3 className="text-2xl font-bold text-gray-800 mb-6">Điều kiện dự tuyển</h3>
                                <ul className="space-y-4">
                                    {[
                                        'Hoàn thành chương trình THCS (lớp 9)',
                                        'Học lực từ Khá trở lên',
                                        'Có hạnh kiểm Tốt',
                                        'Đạt yêu cầu kỳ thi tuyển sinh của trường',
                                        'Đủ sức khỏe theo quy định',
                                    ].map((req, idx) => (
                                        <li key={idx} className="flex items-start">
                                            <CheckCircle className="text-green-600 mr-3 flex-shrink-0 mt-1" size={20} />
                                            <span className="text-gray-700">{req}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Documents */}
                            <div className="bg-white rounded-lg p-8 shadow-md">
                                <h3 className="text-2xl font-bold text-gray-800 mb-6">Hồ sơ cần nộp</h3>
                                <ul className="space-y-4">
                                    {[
                                        'Đơn xin nhập học (theo mẫu)',
                                        'Bản sao học bạ THCS đã công chứng',
                                        'Giấy khai sinh (bản sao)',
                                        '4 ảnh 3x4 (chụp trong 6 tháng)',
                                        'Giấy chứng nhận ưu tiên (nếu có)',
                                        'Bằng khen, giấy khen (nếu có)',
                                    ].map((doc, idx) => (
                                        <li key={idx} className="flex items-start">
                                            <FileText className="text-orange-600 mr-3 flex-shrink-0 mt-1" size={20} />
                                            <span className="text-gray-700">{doc}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Download Forms */}
                        <div className="mt-8 text-center">
                            <div className="inline-flex space-x-4">
                                <button className="flex items-center bg-orange-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-orange-700 transition-colors shadow-md">
                                    <Download className="mr-2" size={20} />
                                    Tải đơn xin nhập học
                                </button>
                                <button className="flex items-center bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors shadow-md">
                                    <Download className="mr-2" size={20} />
                                    Tải thể lệ tuyển sinh
                                </button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Tuition & Fees */}
                <section className="py-16 bg-white">
                    <div className="container mx-auto px-4">
                        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Học Phí & Chi Phí</h2>
                        <div className="max-w-4xl mx-auto">
                            <div className="bg-gradient-to-r from-blue-50 to-white rounded-lg p-8 shadow-lg border border-blue-100">
                                <div className="grid md:grid-cols-3 gap-8">
                                    <div className="text-center">
                                        <div className="bg-blue-600 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                            <DollarSign size={32} />
                                        </div>
                                        <h3 className="font-bold text-gray-800 mb-2">Học phí/học kỳ</h3>
                                        <p className="text-3xl font-bold text-blue-600">15 triệu</p>
                                        <p className="text-gray-600 text-sm mt-1">VNĐ</p>
                                    </div>
                                    <div className="text-center">
                                        <div className="bg-green-600 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                            <FileText size={32} />
                                        </div>
                                        <h3 className="font-bold text-gray-800 mb-2">Lệ phí tuyển sinh</h3>
                                        <p className="text-3xl font-bold text-green-600">500 ngàn</p>
                                        <p className="text-gray-600 text-sm mt-1">VNĐ</p>
                                    </div>
                                    <div className="text-center">
                                        <div className="bg-orange-600 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                            <Award size={32} />
                                        </div>
                                        <h3 className="font-bold text-gray-800 mb-2">Phí dự bị</h3>
                                        <p className="text-3xl font-bold text-orange-600">5 triệu</p>
                                        <p className="text-gray-600 text-sm mt-1">VNĐ (Một lần)</p>
                                    </div>
                                </div>
                                <div className="mt-8 text-center">
                                    <p className="text-gray-600 text-sm italic">
                                        * Học phí có thể được giảm trừ hoặc miễn toàn bộ với học sinh có học bổng
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Scholarships */}
                <section className="py-16 bg-gradient-to-br from-orange-50 to-yellow-50">
                    <div className="container mx-auto px-4">
                        <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">Học Bổng & Hỗ Trợ</h2>
                        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
                            WTF School cung cấp nhiều chương trình học bổng để hỗ trợ học sinh có thành tích xuất sắc
                            và có hoàn cảnh khó khăn
                        </p>

                        <div className="grid md:grid-cols-3 gap-8">
                            {[
                                {
                                    type: 'Học bổng Học tập Xuất sắc',
                                    amount: '100%',
                                    criteria: 'Học sinh đạt giải cấp Quốc gia/Quốc tế',
                                    prompt: 'Vietnamese student receiving academic excellence scholarship certificate, award ceremony, proud moment'
                                },
                                {
                                    type: 'Học bổng Khuyến khích',
                                    amount: '50-70%',
                                    criteria: 'Học lực Giỏi và có thành tích nổi bật',
                                    prompt: 'Group of Vietnamese honor students with scholarship awards, school ceremony, happy students'
                                },
                                {
                                    type: 'Học bổng Xã hội',
                                    amount: '30-100%',
                                    criteria: 'Học sinh có hoàn cảnh khó khăn',
                                    prompt: 'Vietnamese student from rural area receiving social scholarship, emotional scene, support and care'
                                },
                            ].map((scholarship, idx) => (
                                <div key={idx} className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                                    <ImagePlaceholder
                                        prompt={scholarship.prompt}
                                        aspectRatio="video"
                                    />
                                    <div className="p-6">
                                        <h3 className="text-xl font-bold text-gray-800 mb-2">{scholarship.type}</h3>
                                        <div className="text-3xl font-bold text-orange-600 mb-3">{scholarship.amount}</div>
                                        <p className="text-gray-600 text-sm">{scholarship.criteria}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-12 text-center">
                            <a href="#" className="inline-block bg-orange-600 text-white font-bold py-3 px-8 rounded-full hover:bg-orange-700 transition-colors shadow-lg">
                                Xem chi tiết học bổng
                            </a>
                        </div>
                    </div>
                </section>

                {/* FAQ */}
                <section className="py-16 bg-white">
                    <div className="container mx-auto px-4">
                        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Câu Hỏi Thường Gặp</h2>
                        <div className="max-w-3xl mx-auto space-y-4">
                            {[
                                { q: 'Kỳ thi tuyển sinh gồm những môn gì?', a: 'Kỳ thi gồm 3 môn: Toán, Tiếng Việt và Tiếng Anh. Mỗi môn thi 90 phút.' },
                                { q: 'Trường có ký túc xá không?', a: 'Hiện tại trường chưa có ký túc xá. Tuy nhiên, nhà trường sẽ hỗ trợ kết nối nhà trọ an toàn gần trường cho học sinh xa.' },
                                { q: 'Học sinh được tham gia những câu lạc bộ nào?', a: 'Trường có hơn 20 câu lạc bộ: Văn học, Toán học, Khoa học, Robotics, Âm nhạc, Thể thao, v.v.' },
                                { q: 'Làm thế nào để đăng ký tham quan trường?', a: 'Phụ huynh có thể đăng ký qua website hoặc gọi điện đến số hotline của trường để sắp xếp lịch tham quan.' },
                            ].map((faq, idx) => (
                                <div key={idx} className="bg-gray-50 rounded-lg p-6 hover:bg-gray-100 transition-colors">
                                    <h3 className="font-bold text-gray-800 mb-2 flex items-start">
                                        <span className="text-orange-600 mr-2">Q:</span>
                                        {faq.q}
                                    </h3>
                                    <p className="text-gray-600 pl-6">
                                        <span className="text-orange-600 font-bold mr-2">A:</span>
                                        {faq.a}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="py-16 bg-gradient-to-r from-orange-600 to-orange-400 text-white">
                    <div className="container mx-auto px-4 text-center">
                        <h2 className="text-3xl font-bold mb-4">Bắt đầu hành trình cùng WTF School</h2>
                        <p className="text-xl mb-8 opacity-90">Liên hệ ngay với chúng tôi để được tư vấn chi tiết</p>
                        <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                            <button className="bg-white text-orange-600 font-bold py-3 px-8 rounded-full hover:bg-gray-100 transition-colors shadow-lg">
                                Đăng ký tư vấn
                            </button>
                            <button className="border-2 border-white text-white font-bold py-3 px-8 rounded-full hover:bg-white hover:text-orange-600 transition-colors">
                                Hotline: 024 7300 1866
                            </button>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
