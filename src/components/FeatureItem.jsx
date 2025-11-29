import React, { useState } from 'react';

const FeatureItem = ({ title, description }) => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleOpen = () => setIsOpen(!isOpen);

    return (
        <div className="border-b border-gray-200 py-3 cursor-pointer" onClick={toggleOpen}>
            <div className="flex justify-between items-center pr-2">
                <p className="text-gray-800 font-medium md:text-lg">{title}</p>
                <span className="text-orange-500 text-xl font-semibold transition-transform duration-300 transform">
                    {isOpen ? '—' : '+'} 
                </span>
            </div>
            
            <div className={`overflow-hidden transition-max-height duration-500 ease-in-out ${isOpen ? 'max-h-40 mt-2' : 'max-h-0'}`}>
                <p className="text-sm text-gray-600 pl-1 pb-1 pr-2">
                    {description}
                </p>
            </div>
        </div>
    );
};

export default FeatureItem;