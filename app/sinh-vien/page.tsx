import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ImagePlaceholder from '@/components/ImagePlaceholder';
import { Users, Heart, Trophy, BookMarked, Music, Palette, Code, Footprints } from 'lucide-react';

export const metadata = {
    title: 'Sinh viên - Trường Trung học WTF',
    description: 'Hoạt động sinh viên, câu lạc bộ và dịch vụ hỗ trợ tại Trường Trung học WTF',
};

export default function SinhVienPage() {
    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-grow">
                {/* Hero Section */}
                <section className="relative h-[400px]">
                    <ImagePlaceholder
                        prompt="Happy Vietnamese high school students in various activities, diverse group celebrating campus life, energetic and joyful atmosphere"
                        className="w-full h-full"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-900/80 to-pink-700/80 flex items-center justify-center">
                        <div className="text-center text-white px-4">
                            <h1 className="text-5xl font-bold mb-4">Đời Sống Sinh Viên</h1>
                            <p className="text-xl">Khám phá, kết nối và phát triển</p>
                        </div>
                    </div>
                </section>

                {/* Student Services */}
                <section className="py-16 bg-white">
                    <div className="container mx-auto px-4">
                        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Dịch Vụ Hỗ Trợ Học Sinh</h2>
                        <div className="grid md:grid-cols-4 gap-6">
                            {[
                                { icon: BookMarked, title: 'Học tập', desc: 'Tư vấn học tập, gia sư, thư viện 24/7' },
                                { icon: Heart, title: 'Y tế', desc: 'Phòng y tế, bác sĩ thường trực, bảo hiểm' },
                                { icon: Users, title: 'Tâm lý', desc: 'Tư vấn tâm lý, định hướng nghề nghiệp' },
                                { icon: Trophy, title: 'Thể chất', desc: 'Phòng gym, sân thể thao, huấn luyện viên' },
                            ].map((service, idx) => (
                                <div key={idx} className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-6 text-center hover:shadow-lg transition-shadow">
                                    <service.icon className="mx-auto text-purple-600 mb-4" size={48} />
                                    <h3 className="text-lg font-bold text-gray-800 mb-2">{service.title}</h3>
                                    <p className="text-gray-600 text-sm">{service.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Clubs & Activities */}
                <section className="py-16 bg-gray-50">
                    <div className="container mx-auto px-4">
                        <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">Câu Lạc Bộ & Hoạt Động</h2>
                        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
                            Tham gia các câu lạc bộ để phát triển kỹ năng, đam mê và kết nối với bạn bè
                        </p>

                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {[
                                {
                                    icon: Music,
                                    name: 'CLB Âm nhạc',
                                    members: '120 thành viên',
                                    prompt: 'Vietnamese students in music club, playing instruments, singing, band practice, creative atmosphere'
                                },
                                {
                                    icon: Code,
                                    name: 'CLB Robotics',
                                    members: '85 thành viên',
                                    prompt: 'Students working on robotics projects, programming robots, STEM club, technology workshop'
                                },
                                {
                                    icon: Palette,
                                    name: 'CLB Mỹ thuật',
                                    members: '95 thành viên',
                                    prompt: 'Art club students painting and drawing, colorful artworks, creative studio, artistic expression'
                                },
                                {
                                    icon: BookMarked,
                                    name: 'CLB Văn học',
                                    members: '110 thành viên',
                                    prompt: 'Literature club meeting, students discussing books, reading circles, cozy library setting'
                                },
                                {
                                    icon: Footprints,
                                    name: 'CLB Thể thao',
                                    members: '200 thành viên',
                                    prompt: 'Sports club activities, basketball, volleyball, badminton, active students in sports uniforms'
                                },
                                {
                                    icon: Users,
                                    name: 'CLB Tình nguyện',
                                    members: '150 thành viên',
                                    prompt: 'Volunteer club helping community, charity activities, students doing social work, caring atmosphere'
                                },
                                {
                                    icon: Trophy,
                                    name: 'CLB Khoa học',
                                    members: '90 thành viên',
                                    prompt: 'Science club students conducting experiments, research projects, laboratory work, curious minds'
                                },
                                {
                                    icon: Heart,
                                    name: 'CLB Nhiếp ảnh',
                                    members: '75 thành viên',
                                    prompt: 'Photography club students with cameras, taking photos, photo exhibition, creative documentation'
                                },
                            ].map((club, idx) => (
                                <div key={idx} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                                    <ImagePlaceholder
                                        prompt={club.prompt}
                                        aspectRatio="square"
                                    />
                                    <div className="p-4">
                                        <div className="flex items-center mb-2">
                                            <club.icon className="text-purple-600 mr-2" size={24} />
                                            <h3 className="font-bold text-gray-800">{club.name}</h3>
                                        </div>
                                        <p className="text-sm text-gray-600">{club.members}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Campus Life Gallery */}
                <section className="py-16 bg-white">
                    <div className="container mx-auto px-4">
                        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Khoảnh Khắc Đời Sống</h2>
                        <div className="grid md:grid-cols-3 gap-6">
                            {[
                                { title: 'Ngày hội thể thao', prompt: 'School sports day event, students competing in races, colorful team uniforms, cheering crowds' },
                                { title: 'Lễ hội văn hóa', prompt: 'Cultural festival at school, traditional performances, food stalls, vibrant decorations' },
                                { title: 'Hoạt động ngoại khóa', prompt: 'Students on field trip, outdoor learning activities, nature exploration, group activities' },
                                { title: 'Buổi giao lưu quốc tế', prompt: 'International exchange program, Vietnamese and foreign students interacting, cultural exchange' },
                                { title: 'Đêm nhạc từ thiện', prompt: 'Charity concert at school, students performing on stage, audience enjoying, meaningful event' },
                                { title: 'Lễ tốt nghiệp', prompt: 'High school graduation ceremony, students in caps and gowns, proud moment, celebration' },
                            ].map((moment, idx) => (
                                <div key={idx} className="group relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow">
                                    <ImagePlaceholder
                                        prompt={moment.prompt}
                                        aspectRatio="video"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                                        <h3 className="text-white font-bold text-xl">{moment.title}</h3>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Student Testimonials */}
                <section className="py-16 bg-gradient-to-br from-purple-50 to-pink-50">
                    <div className="container mx-auto px-4">
                        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Chia Sẻ Từ Học Sinh</h2>
                        <div className="grid md:grid-cols-3 gap-8">
                            {[
                                {
                                    name: 'Nguyễn Minh An',
                                    grade: 'Học sinh lớp 12A1',
                                    quote: 'WTF School đã giúp em phát triển không chỉ về kiến thức mà còn về kỹ năng sống. Các thầy cô rất tận tâm và môi trường học tập thật tuyệt vời!',
                                    prompt: 'Portrait of Vietnamese female high school student in uniform, confident smile, school background, natural lighting'
                                },
                                {
                                    name: 'Trần Hoàng Nam',
                                    grade: 'Học sinh lớp 11A2',
                                    quote: 'Em yêu thích các hoạt động ngoại khóa ở trường, đặc biệt là câu lạc bộ Robotics. Những dự án thực tế đã giúp em rất nhiều trong việc định hướng nghề nghiệp.',
                                    prompt: 'Portrait of Vietnamese male high school student with glasses, friendly expression, modern school setting'
                                },
                                {
                                    name: 'Lê Thị Hương',
                                    grade: 'Học sinh lớp 10A3',
                                    quote: 'Ban đầu em lo lắng khi chuyển trường, nhưng các bạn và thầy cô ở đây rất thân thiện. Em đã nhanh chóng hòa nhập và cảm thấy như ở nhà.',
                                    prompt: 'Portrait of Vietnamese female student, warm smile, casual school attire, friendly atmosphere'
                                },
                            ].map((testimonial, idx) => (
                                <div key={idx} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                                    <ImagePlaceholder
                                        prompt={testimonial.prompt}
                                        aspectRatio="square"
                                    />
                                    <div className="p-6">
                                        <p className="text-gray-600 italic mb-4">"{testimonial.quote}"</p>
                                        <div className="border-t pt-4">
                                            <p className="font-bold text-gray-800">{testimonial.name}</p>
                                            <p className="text-sm text-gray-500">{testimonial.grade}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Student Resources */}
                <section className="py-16 bg-white">
                    <div className="container mx-auto px-4">
                        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Tài Nguyên Cho Học Sinh</h2>
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {[
                                { title: 'Thư viện điện tử', desc: 'Truy cập hàng ngàn tài liệu học tập' },
                                { title: 'Lịch học online', desc: 'Xem thời khóa biểu và lịch thi' },
                                { title: 'Diễn đàn học sinh', desc: 'Kết nối và thảo luận với bạn bè' },
                                { title: 'Hướng dẫn học tập', desc: 'Video bài giảng và tài liệu ôn thi' },
                            ].map((resource, idx) => (
                                <div key={idx} className="border-2 border-purple-200 rounded-lg p-6 hover:border-purple-400 hover:bg-purple-50 transition-all cursor-pointer">
                                    <h3 className="font-bold text-gray-800 mb-2">{resource.title}</h3>
                                    <p className="text-gray-600 text-sm mb-4">{resource.desc}</p>
                                    <a href="#" className="text-purple-600 font-semibold hover:underline">Truy cập →</a>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="py-16 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
                    <div className="container mx-auto px-4 text-center">
                        <h2 className="text-3xl font-bold mb-4">Tham gia cộng đồng WTF School</h2>
                        <p className="text-xl mb-8 opacity-90">Khám phá những cơ hội tuyệt vời đang chờ đợi bạn</p>
                        <button className="bg-white text-purple-600 font-bold py-3 px-8 rounded-full hover:bg-gray-100 transition-colors shadow-lg">
                            Đăng ký tham gia CLB
                        </button>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
