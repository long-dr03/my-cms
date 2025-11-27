import React from 'react';
import { Facebook, Youtube, Instagram, MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white pt-12 pb-6">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    {/* Column 1: About */}
                    <div>
                        <h3 className="text-2xl font-bold text-orange-500 mb-4">WTF School</h3>
                        <p className="text-gray-400 text-sm leading-relaxed mb-4">
                            Môi trường học tập hiện đại, sáng tạo và năng động. Nơi ươm mầm những tài năng tương lai.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-orange-600 transition-colors"><Facebook size={18} /></a>
                            <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-red-600 transition-colors"><Youtube size={18} /></a>
                            <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-pink-600 transition-colors"><Instagram size={18} /></a>
                        </div>
                    </div>

                    {/* Column 2: Contact */}
                    <div>
                        <h4 className="text-lg font-bold mb-4 border-b border-gray-700 pb-2 inline-block">Liên hệ</h4>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li className="flex items-start">
                                <MapPin size={16} className="mr-2 mt-1 text-orange-500 flex-shrink-0" />
                                <span>Khu Công nghệ cao Hòa Lạc, Km29 Đại lộ Thăng Long, H. Thạch Thất, TP. Hà Nội</span>
                            </li>
                            <li className="flex items-center">
                                <Phone size={16} className="mr-2 text-orange-500 flex-shrink-0" />
                                <span>024 7300 1866</span>
                            </li>
                            <li className="flex items-center">
                                <Mail size={16} className="mr-2 text-orange-500 flex-shrink-0" />
                                <span>daihocfpt@fpt.edu.vn</span>
                            </li>
                        </ul>
                    </div>

                    {/* Column 3: Quick Links */}
                    <div>
                        <h4 className="text-lg font-bold mb-4 border-b border-gray-700 pb-2 inline-block">Liên kết nhanh</h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><a href="#" className="hover:text-orange-500 transition-colors">Về chúng tôi</a></li>
                            <li><a href="#" className="hover:text-orange-500 transition-colors">Tuyển sinh 2025</a></li>
                            <li><a href="#" className="hover:text-orange-500 transition-colors">Chương trình đào tạo</a></li>
                            <li><a href="#" className="hover:text-orange-500 transition-colors">Hợp tác quốc tế</a></li>
                            <li><a href="#" className="hover:text-orange-500 transition-colors">Cơ hội việc làm</a></li>
                        </ul>
                    </div>

                    {/* Column 4: Newsletter */}
                    <div>
                        <h4 className="text-lg font-bold mb-4 border-b border-gray-700 pb-2 inline-block">Đăng ký nhận tin</h4>
                        <p className="text-gray-400 text-sm mb-4">Nhận thông tin mới nhất về tuyển sinh và các hoạt động của trường.</p>
                        <form className="flex flex-col space-y-2">
                            <input
                                type="email"
                                placeholder="Email của bạn"
                                className="bg-gray-800 text-white px-4 py-2 rounded focus:outline-none focus:ring-1 focus:ring-orange-500"
                            />
                            <button className="bg-orange-600 text-white font-bold py-2 px-4 rounded hover:bg-orange-700 transition-colors">
                                Đăng ký
                            </button>
                        </form>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-6 text-center text-gray-500 text-sm">
                    <p>&copy; 2025 WTF School. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
