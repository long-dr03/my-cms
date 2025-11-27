'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Search, Menu, X } from 'lucide-react';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="bg-white shadow-md sticky top-0 z-50">
            {/* Top Bar */}
            <div className="container mx-auto px-4 py-2 flex justify-between items-center border-b border-gray-100">
                <div className="flex items-center space-x-4">
                    {/* Logo Placeholder - In a real app, this would be an img tag */}
                    <div className="text-2xl font-bold text-orange-600">WTF School</div>
                </div>

                <div className="flex items-center space-x-4">
                    <div className="hidden md:flex items-center bg-gray-100 rounded-full px-3 py-1">
                        <input
                            type="text"
                            placeholder="Tìm kiếm..."
                            className="bg-transparent border-none outline-none text-sm w-32 focus:w-48 transition-all"
                        />
                        <Search size={16} className="text-gray-500" />
                    </div>
                    <div className="flex items-center space-x-2 text-sm font-medium text-gray-600">
                        <span className="cursor-pointer hover:text-orange-500">VN</span>
                        <span>|</span>
                        <span className="cursor-pointer hover:text-orange-500">EN</span>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center py-4">
                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-gray-600"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>

                    {/* Desktop Menu */}
                    <nav className="hidden md:flex space-x-8 mx-auto font-semibold text-gray-700">
                        <Link href="/" className="hover:text-orange-600 transition-colors uppercase">Trang chủ</Link>
                        <Link href="/gioi-thieu" className="hover:text-orange-600 transition-colors uppercase">Giới thiệu</Link>
                        <Link href="/tin-tuc" className="hover:text-orange-600 transition-colors uppercase">Tin tức & Sự kiện</Link>
                        <Link href="/dao-tao" className="hover:text-orange-600 transition-colors uppercase">Đào tạo</Link>
                        <Link href="/tuyen-sinh" className="hover:text-orange-600 transition-colors uppercase">Tuyển sinh</Link>
                        <Link href="/sinh-vien" className="hover:text-orange-600 transition-colors uppercase">Sinh viên</Link>
                        <Link href="/lien-he" className="hover:text-orange-600 transition-colors uppercase">Liên hệ</Link>
                    </nav>
                </div>

                {/* Mobile Menu Dropdown */}
                {isMenuOpen && (
                    <nav className="md:hidden flex flex-col space-y-4 pb-4 font-medium text-gray-700">
                        <Link href="/" className="hover:text-orange-600">Trang chủ</Link>
                        <Link href="/gioi-thieu" className="hover:text-orange-600">Giới thiệu</Link>
                        <Link href="/tin-tuc" className="hover:text-orange-600">Tin tức & Sự kiện</Link>
                        <Link href="/dao-tao" className="hover:text-orange-600">Đào tạo</Link>
                        <Link href="/tuyen-sinh" className="hover:text-orange-600">Tuyển sinh</Link>
                        <Link href="/sinh-vien" className="hover:text-orange-600">Sinh viên</Link>
                        <Link href="/lien-he" className="hover:text-orange-600">Liên hệ</Link>
                    </nav>
                )}
            </div>
        </header>
    );
};

export default Header;
