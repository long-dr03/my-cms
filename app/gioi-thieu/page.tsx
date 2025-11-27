import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ImagePlaceholder from '@/components/ImagePlaceholder';
import Image from 'next/image';
import { Users, Target, Award, BookOpen } from 'lucide-react';

export const metadata = {
    title: 'Giới thiệu - Trường Trung học WTF',
    description: 'Tìm hiểu về lịch sử, sứ mệnh và tầm nhìn của Trường Trung học WTF',
};

export default function GioiThieuPage() {
    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-grow">
                {/* Hero Section */}
                <section className="relative h-[400px] bg-gray-900">
                    <Image
                        src="/images/about_campus_overview.png"
                        alt="Toàn cảnh trường WTF School"
                        fill
                        className="object-cover opacity-60"
                        priority
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                        <div className="text-center text-white px-4">
                            <h1 className="text-5xl font-bold mb-4">Về Chúng Tôi</h1>
                            <p className="text-xl">Môi trường học tập tiên tiến, đội ngũ giảng viên xuất sắc</p>
                        </div>
                    </div>
                </section>

                {/* Mission & Vision */}
                <section className="py-16 bg-white">
                    <div className="container mx-auto px-4">
                        <div className="grid md:grid-cols-2 gap-12">
                            <div className="space-y-4">
                                <div className="flex items-center space-x-3 mb-4">
                                    <Target className="text-orange-600" size={32} />
                                    <h2 className="text-3xl font-bold text-gray-800">Sứ Mệnh</h2>
                                </div>
                                <p className="text-gray-600 leading-relaxed">
                                    WTF School cam kết cung cấp môi trường giáo dục toàn diện, nuôi dưỡng tư duy sáng tạo
                                    và phát triển kỹ năng toàn diện cho học sinh. Chúng tôi tin rằng mỗi học sinh đều có
                                    tiềm năng độc đáo cần được khám phá và phát triển.
                                </p>
                                <p className="text-gray-600 leading-relaxed">
                                    Với phương pháp giảng dạy hiện đại kết hợp với giá trị truyền thống, chúng tôi tạo
                                    nên một môi trường học tập năng động, khuyến khích học sinh không ngừng học hỏi và
                                    phát triển.
                                </p>
                            </div>
                            <div className="space-y-4">
                                <div className="flex items-center space-x-3 mb-4">
                                    <Award className="text-orange-600" size={32} />
                                    <h2 className="text-3xl font-bold text-gray-800">Tầm Nhìn</h2>
                                </div>
                                <p className="text-gray-600 leading-relaxed">
                                    Trở thành một trong những trường trung học hàng đầu Việt Nam, được công nhận về
                                    chất lượng giáo dục quốc tế và môi trường học tập sáng tạo.
                                </p>
                                <p className="text-gray-600 leading-relaxed">
                                    Chúng tôi hướng tới việc đào tạo những công dân toàn cầu với tư duy phản biện,
                                    kỹ năng lãnh đạo và tinh thần trách nhiệm xã hội, sẵn sàng đối mặt với thách thức
                                    của thế kỷ 21.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Core Values */}
                <section className="py-16 bg-gray-50">
                    <div className="container mx-auto px-4">
                        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Giá Trị Cốt Lõi</h2>
                        <div className="grid md:grid-cols-4 gap-8">
                            {[
                                { icon: BookOpen, title: 'Học Tập', desc: 'Không ngừng học hỏi và phát triển' },
                                { icon: Users, title: 'Cộng Đồng', desc: 'Xây dựng môi trường hòa nhập và hỗ trợ lẫn nhau' },
                                { icon: Award, title: 'Xuất Sắc', desc: 'Phấn đấu đạt được kết quả tốt nhất' },
                                { icon: Target, title: 'Sáng Tạo', desc: 'Khuyến khích tư duy đổi mới và sáng tạo' },
                            ].map((value, idx) => (
                                <div key={idx} className="bg-white rounded-lg p-6 text-center shadow-md hover:shadow-xl transition-shadow">
                                    <value.icon className="mx-auto text-orange-600 mb-4" size={48} />
                                    <h3 className="text-xl font-bold text-gray-800 mb-2">{value.title}</h3>
                                    <p className="text-gray-600 text-sm">{value.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* History Timeline */}
                <section className="py-16 bg-white">
                    <div className="container mx-auto px-4">
                        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Lịch Sử Phát Triển</h2>
                        <div className="max-w-3xl mx-auto space-y-8">
                            {[
                                { year: '2010', event: 'Thành lập trường với 200 học sinh đầu tiên' },
                                { year: '2015', event: 'Mở rộng cơ sở vật chất, đạt chuẩn quốc gia' },
                                { year: '2018', event: 'Ra mắt chương trình song ngữ và hợp tác quốc tế' },
                                { year: '2020', event: 'Đạt chứng nhận chất lượng giáo dục quốc tế' },
                                { year: '2025', event: 'Hơn 2000 học sinh và 150 giáo viên' },
                            ].map((milestone, idx) => (
                                <div key={idx} className="flex items-start space-x-4">
                                    <div className="flex-shrink-0 w-20 h-20 bg-orange-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                                        {milestone.year}
                                    </div>
                                    <div className="flex-grow pt-4">
                                        <p className="text-gray-700 text-lg">{milestone.event}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Leadership Team */}
                <section className="py-16 bg-gray-50">
                    <div className="container mx-auto px-4">
                        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Ban Lãnh Đạo</h2>
                        <div className="grid md:grid-cols-3 gap-8">
                            {[
                                { name: 'TS. Nguyễn Văn A', position: 'Hiệu trưởng', image: '/images/about_principal.png' },
                                { name: 'ThS. Trần Thị B', position: 'Phó Hiệu trưởng', image: '/images/about_vice_principal_1.png' },
                                { name: 'ThS. Lê Văn C', position: 'Phó Hiệu trưởng', image: '/images/about_vice_principal_2.png' },
                            ].map((leader, idx) => (
                                <div key={idx} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                                    <div className="relative aspect-[3/4]">
                                        <Image
                                            src={leader.image}
                                            alt={leader.name}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                    <div className="p-6 text-center">
                                        <h3 className="text-xl font-bold text-gray-800 mb-1">{leader.name}</h3>
                                        <p className="text-orange-600 font-semibold">{leader.position}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Facilities */}
                <section className="py-16 bg-white">
                    <div className="container mx-auto px-4">
                        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Cơ Sở Vật Chất</h2>
                        <div className="grid md:grid-cols-2 gap-8">
                            {[
                                { title: 'Phòng học hiện đại', image: '/images/about_classroom.png', prompt: 'Modern Vietnamese classroom with smart boards, comfortable desks, natural lighting, students studying, high-tech equipment' },
                                { title: 'Thư viện', image: '/images/about_library.png', prompt: 'Spacious school library with wooden bookshelves, study tables, reading areas, natural light, students reading books' },
                                { title: 'Phòng thí nghiệm', image: '/images/about_lab.png', prompt: 'Science laboratory in Vietnamese high school, modern equipment, safety gear, students conducting experiments' },
                                { title: 'Sân thể thao', image: null, prompt: 'School sports field with basketball court, volleyball court, running track, students playing sports, sunny day' },
                            ].map((facility, idx) => (
                                <div key={idx} className="bg-gray-50 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                                    {facility.image ? (
                                        <div className="relative aspect-video">
                                            <Image
                                                src={facility.image}
                                                alt={facility.title}
                                                fill
                                                className="object-cover"
                                            />
                                        </div>
                                    ) : (
                                        <ImagePlaceholder
                                            prompt={facility.prompt}
                                            aspectRatio="video"
                                        />
                                    )}
                                    <div className="p-6">
                                        <h3 className="text-xl font-bold text-gray-800">{facility.title}</h3>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
