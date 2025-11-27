import React from 'react';
import Image from 'next/image';

const Hero = () => {
    return (
        <section className="relative w-full h-[500px] bg-gray-200 overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0">
                <Image
                    src="/images/banner.png"
                    alt="School Banner"
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-black opacity-30"></div>
            </div>

            {/* Content Overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white px-4">
                    <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">Chào mừng đến với WTF School</h1>
                    <p className="text-xl md:text-2xl mb-8 drop-shadow-md">Nơi khởi đầu cho tương lai tươi sáng của bạn</p>
                    <button className="bg-white text-orange-600 font-bold py-3 px-8 rounded-full hover:bg-orange-100 transition-colors shadow-lg">
                        Khám phá ngay
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Hero;
