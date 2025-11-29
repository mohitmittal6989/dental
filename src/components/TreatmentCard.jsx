import React from 'react';

const TreatmentCard = ({ title, description, types, price, imageSrc, altText }) => {
    return (
        <div className="w-full  md:w-1/2 lg:w-[48%] bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
            
            <div className="bg-[#EBE5DE] flex justify-center items-center py-6 px-4"
                 style={{ minHeight: '280px' }}
            >
                <img 
                    src={imageSrc} 
                    alt={altText} 
                    className="w-full max-w-[250px] h-auto object-contain" 
                />
            </div>

            <div className="p-5 md:p-6 space-y-3">
                <h3 className="text-xl md:text-2xl font-bold text-gray-800">{title}</h3>
                
                <p className="text-sm text-gray-600 border-b border-gray-200 pb-3">{description}</p>
                
                <div className="space-y-1">
                    <p className="text-lg font-semibold text-gray-800">Types of RCT</p>
                    <ul className="list-disc pl-5 text-sm text-gray-600 space-y-0.5">
                        {types.map((item, index) => (
                            <li key={index} className="leading-snug">{item}</li>
                        ))}
                    </ul>
                </div>
                
                <div className="pt-2">
                    <p className="text-base text-gray-700">
                        <span className="font-semibold text-orange-500 text-xl">Starting Price</span>
                        <br />
                        <span className="font-extrabold text-2xl text-gray-800">₹ {price}</span>
                    </p>
                </div>
                
                <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-lg transition duration-200 shadow-md">
                    Get Free Consultation
                </button>
            </div>
        </div>
    );
};

export default TreatmentCard;