import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ImagePlaceholder from '@/components/ImagePlaceholder';
import Image from 'next/image';
import { GraduationCap, BookOpen, Trophy, Globe } from 'lucide-react';

export const metadata = {
    title: 'Chương trình Đào tạo - Trường Trung học WTF',
    description: 'Tìm hiểu về các chương trình đào tạo và phương pháp giảng dạy tại Trường Trung học WTF',
};

export default function DaoTaoPage() {
    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-grow">
                {/* Hero Section */}

                <section className="relative h-[400px]">
                    <Image
                        src="/images/about_classroom.png"
                        alt="Lớp học hiện đại"
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-orange-600/80 to-orange-400/80 flex items-center justify-center">
                        <div className="text-center text-white px-4">
                            <h1 className="text-5xl font-bold mb-4">Chương Trình Đào Tạo</h1>
                            <p className="text-xl">Phát triển toàn diện - Định hướng tương lai</p>
                        </div>
                    </div>
                </section>

                {/* Overview */}
                <section className="py-16 bg-white">
                    <div className="container mx-auto px-4">
                        <div className="max-w-3xl mx-auto text-center mb-12">
                            <h2 className="text-3xl font-bold text-gray-800 mb-4">Triết Lý Giáo Dục</h2>
                            <p className="text-gray-600 leading-relaxed text-lg">
                                WTF School áp dụng phương pháp giáo dục tiên tiến, kết hợp giữa chương trình
                                giáo dục quốc gia và các chuẩn mực quốc tế. Chúng tôi tập trung vào phát triển
                                tư duy phản biện, sáng tạo và kỹ năng thực hành.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-4 gap-6">
                            {[
                                { icon: BookOpen, title: 'Chương trình chuẩn', value: '100%', desc: 'Theo Bộ GD&ĐT' },
                                { icon: Globe, title: 'Song ngữ', value: '60%', desc: 'Môn học bằng tiếng Anh' },
                                { icon: Trophy, title: 'Thành tích', value: '95%', desc: 'Tỷ lệ đỗ đại học' },
                                { icon: GraduationCap, title: 'Giảng viên', value: '80%', desc: 'Thạc sĩ, Tiến sĩ' },
                            ].map((stat, idx) => (
                                <div key={idx} className="bg-gradient-to-br from-orange-50 to-white rounded-lg p-6 text-center border border-orange-100">
                                    <stat.icon className="mx-auto text-orange-600 mb-3" size={40} />
                                    <div className="text-3xl font-bold text-orange-600 mb-1">{stat.value}</div>
                                    <div className="text-sm font-semibold text-gray-800 mb-1">{stat.title}</div>
                                    <div className="text-xs text-gray-600">{stat.desc}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Academic Programs */}
                <section className="py-16 bg-gray-50">
                    <div className="container mx-auto px-4">
                        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Khối Lớp & Chương Trình</h2>
                        <div className="grid md:grid-cols-3 gap-8">
                            {[
                                {
                                    grade: 'Khối 10',
                                    focus: 'Định hướng & Nền tảng',
                                    image: '/images/about_lab.png',
                                    prompt: '10th grade Vietnamese students in science class, conducting experiments, modern lab equipment, engaged learning',
                                    features: ['Định hướng nghề nghiệp', 'Nền tảng kiến thức', 'Phát triển kỹ năng mềm']
                                },
                                {
                                    grade: 'Khối 11',
                                    focus: 'Chuyên sâu & Phát triển',
                                    image: null,
                                    prompt: '11th grade students in advanced math class, solving complex problems on whiteboard, collaborative learning',
                                    features: ['Học chuyên sâu', 'Nghiên cứu khoa học', 'Dự án học tập']
                                },
                                {
                                    grade: 'Khối 12',
                                    focus: 'Thi cử & Hướng nghiệp',
                                    image: '/images/about_library.png',
                                    prompt: '12th grade students preparing for university exams, study groups, focused atmosphere, exam preparation',
                                    features: ['Ôn thi THPT QG', 'Tư vấn đại học', 'Kỹ năng tự học']
                                },
                            ].map((program, idx) => (
                                <div key={idx} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                                    {program.image ? (
                                        <div className="relative aspect-video">
                                            <Image
                                                src={program.image}
                                                alt={program.grade}
                                                fill
                                                className="object-cover"
                                            />
                                        </div>
                                    ) : (
                                        <ImagePlaceholder
                                            prompt={program.prompt}
                                            aspectRatio="video"
                                        />
                                    )}
                                    <div className="p-6">
                                        <h3 className="text-2xl font-bold text-orange-600 mb-2">{program.grade}</h3>
                                        <p className="text-gray-600 font-semibold mb-4">{program.focus}</p>
                                        <ul className="space-y-2">
                                            {program.features.map((feature, fIdx) => (
                                                <li key={fIdx} className="flex items-center text-gray-700">
                                                    <span className="w-2 h-2 bg-orange-600 rounded-full mr-3"></span>
                                                    {feature}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Special Programs */}
                <section className="py-16 bg-white">
                    <div className="container mx-auto px-4">
                        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Chương Trình Đặc Biệt</h2>
                        <div className="space-y-8">
                            {[
                                {
                                    title: 'Chương trình Song ngữ (Bilingual Program)',
                                    desc: 'Giảng dạy các môn Toán, Lý, Hóa, Sinh bằng tiếng Anh với giáo viên bản ngữ và giáo viên Việt Nam có trình độ cao.',
                                    image: null,
                                    prompt: 'Bilingual classroom with Vietnamese and foreign teachers, English-Vietnamese educational materials, interactive board with both languages'
                                },
                                {
                                    title: 'STEM - Khoa học Tích hợp',
                                    desc: 'Học tập thông qua dự án thực tế, kết hợp Khoa học, Công nghệ, Kỹ thuật và Toán học.',
                                    image: '/images/news_workshop.png',
                                    prompt: 'Students working on STEM robotics project, building and programming robots, workshop setting, teamwork'
                                },
                                {
                                    title: 'Cambridge International Program',
                                    desc: 'Chứng chỉ Cambridge IGCSE và A-Level được công nhận toàn cầu.',
                                    image: '/images/news_exchange.png',
                                    prompt: 'Students studying Cambridge curriculum, international textbooks, global education setting, diverse learning materials'
                                },
                            ].map((program, idx) => (
                                <div key={idx} className="bg-gradient-to-r from-gray-50 to-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                                    <div className="grid md:grid-cols-2 gap-6">
                                        {program.image ? (
                                            <div className="relative aspect-video md:h-full">
                                                <Image
                                                    src={program.image}
                                                    alt={program.title}
                                                    fill
                                                    className="object-cover"
                                                />
                                            </div>
                                        ) : (
                                            <ImagePlaceholder
                                                prompt={program.prompt}
                                                aspectRatio="video"
                                                className="md:h-full"
                                            />
                                        )}
                                        <div className="p-8 flex flex-col justify-center">
                                            <h3 className="text-2xl font-bold text-gray-800 mb-4">{program.title}</h3>
                                            <p className="text-gray-600 leading-relaxed mb-4">{program.desc}</p>
                                            <a href="#" className="text-orange-600 font-semibold hover:underline">Tìm hiểu thêm →</a>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Teaching Method */}
                <section className="py-16 bg-gray-50">
                    <div className="container mx-auto px-4">
                        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Phương Pháp Giảng Dạy</h2>
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {[
                                { title: 'Học tập chủ động', desc: 'Khuyến khích học sinh tự tìm hiểu và khám phá' },
                                { title: 'Học qua dự án', desc: 'Áp dụng kiến thức vào thực tế thông qua dự án' },
                                { title: 'Công nghệ giáo dục', desc: 'Sử dụng công nghệ hiện đại hỗ trợ học tập' },
                                { title: 'Đánh giá liên tục', desc: 'Theo dõi và hỗ trợ tiến bộ của từng học sinh' },
                            ].map((method, idx) => (
                                <div key={idx} className="bg-white rounded-lg p-6 shadow-md hover:shadow-xl transition-shadow">
                                    <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                                        <span className="text-2xl font-bold text-orange-600">{idx + 1}</span>
                                    </div>
                                    <h3 className="text-lg font-bold text-gray-800 mb-2">{method.title}</h3>
                                    <p className="text-gray-600 text-sm">{method.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-16 bg-gradient-to-r from-orange-600 to-orange-400 text-white">
                    <div className="container mx-auto px-4 text-center">
                        <h2 className="text-3xl font-bold mb-4">Sẵn sàng tham gia WTF School?</h2>
                        <p className="text-xl mb-8 opacity-90">Đăng ký tham quan và tìm hiểu thêm về chương trình đào tạo</p>
                        <div className="flex justify-center space-x-4">
                            <button className="bg-white text-orange-600 font-bold py-3 px-8 rounded-full hover:bg-gray-100 transition-colors shadow-lg">
                                Đăng ký tham quan
                            </button>
                            <button className="border-2 border-white text-white font-bold py-3 px-8 rounded-full hover:bg-white hover:text-orange-600 transition-colors">
                                Tải tài liệu
                            </button>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
