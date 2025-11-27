import React from 'react';

interface ImagePlaceholderProps {
    prompt: string;
    className?: string;
    aspectRatio?: 'square' | 'video' | 'portrait' | 'wide';
}

const ImagePlaceholder: React.FC<ImagePlaceholderProps> = ({
    prompt,
    className = '',
    aspectRatio = 'video'
}) => {
    const aspectRatioClasses = {
        square: 'aspect-square',
        video: 'aspect-video',
        portrait: 'aspect-[3/4]',
        wide: 'aspect-[21/9]'
    };

    return (
        <div className={`relative bg-gradient-to-br from-orange-100 to-orange-200 rounded-lg overflow-hidden ${aspectRatioClasses[aspectRatio]} ${className}`}>
            <div className="absolute inset-0 flex items-center justify-center p-6">
                <div className="text-center">
                    <div className="inline-block bg-white/90 backdrop-blur-sm rounded-lg p-4 shadow-md">
                        <p className="text-xs text-gray-500 font-semibold mb-2">IMAGE PROMPT:</p>
                        <p className="text-sm text-gray-800 italic">{prompt}</p>
                    </div>
                </div>
            </div>
            {/* Decorative Pattern */}
            <div className="absolute inset-0 opacity-10">
                <div className="w-full h-full" style={{
                    backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,.5) 10px, rgba(255,255,255,.5) 20px)',
                }}></div>
            </div>
        </div>
    );
};

export default ImagePlaceholder;
