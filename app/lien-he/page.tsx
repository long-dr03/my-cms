import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ImagePlaceholder from '@/components/ImagePlaceholder';
import { MapPin, Phone, Mail, Clock, MessageSquare, Send } from 'lucide-react';

export const metadata = {
    title: 'Liên hệ - Trường Trung học WTF',
    description: 'Thông tin liên hệ, địa chỉ và form gửi câu hỏi của Trường Trung học WTF',
};

export default function LienHePage() {
    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-grow">
                {/* Hero Section */}
                <section className="bg-gradient-to-r from-blue-600 to-cyan-500 py-16 text-white">
                    <div className="container mx-auto px-4 text-center">
                        <h1 className="text-5xl font-bold mb-4">Liên Hệ Với Chúng Tôi</h1>
                        <p className="text-xl">Chúng tôi luôn sẵn sàng lắng nghe và hỗ trợ bạn</p>
                    </div>
                </section>

                {/* Contact Info Cards */}
                <section className="py-16 bg-white">
                    <div className="container mx-auto px-4">
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                            {[
                                {
                                    icon: MapPin,
                                    title: 'Địa chỉ',
                                    info: 'Khu Công nghệ cao Hòa Lạc, Km29 Đại lộ Thăng Long, H. Thạch Thất, TP. Hà Nội',
                                    color: 'bg-red-500'
                                },
                                {
                                    icon: Phone,
                                    title: 'Điện thoại',
                                    info: '024 7300 1866\nHotline: 0123 456 789',
                                    color: 'bg-green-500'
                                },
                                {
                                    icon: Mail,
                                    title: 'Email',
                                    info: 'daihocfpt@fpt.edu.vn\nadmissions@wtfschool.vn',
                                    color: 'bg-blue-500'
                                },
                                {
                                    icon: Clock,
                                    title: 'Giờ làm việc',
                                    info: 'Thứ 2 - Thứ 6: 7:30 - 17:00\nThứ 7: 8:00 - 12:00',
                                    color: 'bg-orange-500'
                                },
                            ].map((contact, idx) => (
                                <div key={idx} className="bg-white border-2 border-gray-100 rounded-lg p-6 hover:shadow-xl transition-shadow">
                                    <div className={`${contact.color} w-14 h-14 rounded-full flex items-center justify-center mb-4`}>
                                        <contact.icon className="text-white" size={28} />
                                    </div>
                                    <h3 className="font-bold text-gray-800 mb-2">{contact.title}</h3>
                                    <p className="text-gray-600 text-sm whitespace-pre-line">{contact.info}</p>
                                </div>
                            ))}
                        </div>

                        {/* Contact Form & Map */}
                        <div className="grid lg:grid-cols-2 gap-12">
                            {/* Contact Form */}
                            <div className="bg-gray-50 rounded-lg p-8">
                                <div className="flex items-center mb-6">
                                    <MessageSquare className="text-blue-600 mr-3" size={32} />
                                    <h2 className="text-2xl font-bold text-gray-800">Gửi Tin Nhắn</h2>
                                </div>
                                <form className="space-y-4">
                                    <div className="grid md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                Họ và tên *
                                            </label>
                                            <input
                                                type="text"
                                                placeholder="Nhập họ tên"
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                Số điện thoại *
                                            </label>
                                            <input
                                                type="tel"
                                                placeholder="Nhập số điện thoại"
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            Email *
                                        </label>
                                        <input
                                            type="email"
                                            placeholder="Nhập email"
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            Chủ đề
                                        </label>
                                        <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                                            <option>Tư vấn tuyển sinh</option>
                                            <option>Thông tin học phí</option>
                                            <option>Chương trình đào tạo</option>
                                            <option>Học bổng</option>
                                            <option>Khác</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            Nội dung *
                                        </label>
                                        <textarea
                                            rows={5}
                                            placeholder="Nhập nội dung câu hỏi của bạn..."
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                                        ></textarea>
                                    </div>
                                    <button
                                        type="submit"
                                        className="w-full bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center"
                                    >
                                        <Send className="mr-2" size={20} />
                                        Gửi tin nhắn
                                    </button>
                                </form>
                            </div>

                            {/* Map & Directions */}
                            <div>
                                <div className="bg-gray-50 rounded-lg p-8 mb-6">
                                    <h2 className="text-2xl font-bold text-gray-800 mb-4">Bản Đồ</h2>
                                    <ImagePlaceholder
                                        prompt="Google Maps view showing location of school in Hoa Lac Hi-Tech Park, Hanoi, Vietnam, with clear markers and roads, satellite view"
                                        aspectRatio="video"
                                        className="mb-4"
                                    />
                                    <p className="text-gray-600 text-sm mb-4">
                                        <strong>Địa chỉ:</strong> Khu Công nghệ cao Hòa Lạc, Km29 Đại lộ Thăng Long,
                                        H. Thạch Thất, TP. Hà Nội
                                    </p>
                                    <a
                                        href="#"
                                        className="inline-block bg-green-600 text-white font-semibold py-2 px-6 rounded-lg hover:bg-green-700 transition-colors"
                                    >
                                        Xem trên Google Maps
                                    </a>
                                </div>

                                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-6">
                                    <h3 className="font-bold text-gray-800 mb-4">Hướng Dẫn Di Chuyển</h3>
                                    <ul className="space-y-3 text-sm text-gray-700">
                                        <li className="flex items-start">
                                            <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mr-3 mt-0.5">1</span>
                                            <span>Từ trung tâm Hà Nội: Đi theo Đại lộ Thăng Long hướng về Hòa Lạc (khoảng 30km)</span>
                                        </li>
                                        <li className="flex items-start">
                                            <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mr-3 mt-0.5">2</span>
                                            <span>Đến Km29, rẽ vào Khu Công nghệ cao Hòa Lạc</span>
                                        </li>
                                        <li className="flex items-start">
                                            <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mr-3 mt-0.5">3</span>
                                            <span>Trường nằm bên phải, có biển hiệu rõ ràng</span>
                                        </li>
                                        <li className="flex items-start">
                                            <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mr-3 mt-0.5">4</span>
                                            <span>Có bãi đỗ xe miễn phí cho phụ huynh và khách tham quan</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Department Contacts */}
                <section className="py-16 bg-gray-50">
                    <div className="container mx-auto px-4">
                        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Liên Hệ Các Phòng Ban</h2>
                        <div className="grid md:grid-cols-3 gap-8">
                            {[
                                {
                                    dept: 'Phòng Tuyển sinh',
                                    contact: 'Cô Nguyễn Thị Lan',
                                    phone: '0123 456 789',
                                    email: 'tuyensinh@wtfschool.vn',
                                    prompt: 'Modern school admissions office, friendly staff at desk, welcoming reception area, organized and professional'
                                },
                                {
                                    dept: 'Phòng Đào tạo',
                                    contact: 'Thầy Trần Văn Nam',
                                    phone: '0123 456 790',
                                    email: 'daotao@wtfschool.vn',
                                    prompt: 'Academic affairs office, educational materials, staff working with documents, professional setting'
                                },
                                {
                                    dept: 'Phòng Công tác học sinh',
                                    contact: 'Cô Lê Thị Hoa',
                                    phone: '0123 456 791',
                                    email: 'cthssv@wtfschool.vn',
                                    prompt: 'Student affairs office, counselor meeting with students, supportive environment, caring atmosphere'
                                },
                            ].map((dept, idx) => (
                                <div key={idx} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                                    <ImagePlaceholder
                                        prompt={dept.prompt}
                                        aspectRatio="video"
                                    />
                                    <div className="p-6">
                                        <h3 className="text-xl font-bold text-gray-800 mb-3">{dept.dept}</h3>
                                        <div className="space-y-2 text-sm text-gray-600">
                                            <p><strong>Phụ trách:</strong> {dept.contact}</p>
                                            <p className="flex items-center">
                                                <Phone size={14} className="mr-2 text-green-600" />
                                                {dept.phone}
                                            </p>
                                            <p className="flex items-center">
                                                <Mail size={14} className="mr-2 text-blue-600" />
                                                {dept.email}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* FAQ Quick Links */}
                <section className="py-16 bg-white">
                    <div className="container mx-auto px-4">
                        <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">Câu Hỏi Thường Gặp</h2>
                        <p className="text-center text-gray-600 mb-12">
                            Một số câu hỏi phổ biến từ phụ huynh và học sinh
                        </p>
                        <div className="max-w-3xl mx-auto grid md:grid-cols-2 gap-4">
                            {[
                                'Lịch tuyển sinh 2026',
                                'Học phí & chi phí',
                                'Chương trình học bổng',
                                'Đăng ký tham quan trường',
                                'Phương pháp giảng dạy',
                                'Hoạt động ngoại khóa',
                            ].map((question, idx) => (
                                <a
                                    key={idx}
                                    href="#"
                                    className="flex items-center justify-between bg-gray-50 hover:bg-blue-50 border border-gray-200 hover:border-blue-300 rounded-lg p-4 transition-colors group"
                                >
                                    <span className="text-gray-700 group-hover:text-blue-600 font-medium">{question}</span>
                                    <span className="text-gray-400 group-hover:text-blue-600">→</span>
                                </a>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="py-16 bg-gradient-to-r from-blue-600 to-cyan-500 text-white">
                    <div className="container mx-auto px-4 text-center">
                        <h2 className="text-3xl font-bold mb-4">Cần hỗ trợ ngay?</h2>
                        <p className="text-xl mb-8 opacity-90">Liên hệ hotline để được tư vấn trực tiếp</p>
                        <a
                            href="tel:02473001866"
                            className="inline-block bg-white text-blue-600 font-bold py-4 px-10 rounded-full hover:bg-gray-100 transition-colors shadow-lg text-2xl"
                        >
                            📞 024 7300 1866
                        </a>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
