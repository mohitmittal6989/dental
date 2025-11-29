import React from 'react';

const SmileCard = ({ name, city, imageSrc }) => {
    return (
        <div className="shrink-0 w-full min-w-[200px] max-w-[250px] md:min-w-0 md:w-1/4 lg:w-1/5 snap-start">
            <div className="rounded-xl overflow-hidden shadow-lg border border-gray-200">
                <div className="w-full h-auto aspect-square bg-gray-100 flex items-center justify-center">
                    <img 
                        src={imageSrc} 
                        alt={`Before and After of ${name}`} 
                        className="w-full h-full object-contain"
                    />
                </div>
            </div>
            
            <div className="text-center mt-2 pb-2">
                <p className="font-semibold text-gray-800">{name}</p>
                <p className="text-sm font-semibold text-orange-600">{city}</p>
            </div>
        </div>
    );
};

export default SmileCard;