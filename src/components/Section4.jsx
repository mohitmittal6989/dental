import React from 'react';
import FeatureItem from './FeatureItem';
import { featuresData, CLINIC_IMAGE_URL } from './Section4Data';

const Section4 = () => {
    return (
        <section className="bg-white py-10 md:py-16 px-4 md:px-10">
            
            <header className="text-center max-w-4xl mx-auto mb-10 md:mb-12">
                <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-2">
                    Why Choose Clove Dental
                </h2>
                <p className="text-base md:text-lg text-gray-600">
                    Clove Dental is India’s Leading dental care brand with 600+ clinic nationwide
                </p>
            </header>
            
            <div className="flex flex-col md:flex-row justify-center items-start gap-8 max-w-6xl mx-auto">
                
                <div className="w-full md:w-1/2 order-2 md:order-1">
                    {featuresData.map((feature, index) => (
                        <FeatureItem
                            key={index}
                            title={feature.title}
                            description={feature.description}
                        />
                    ))}
                </div>

                <div className="w-full md:w-1/2 order-1 md:order-2 mb-6 md:mb-0">
                    <div className="rounded-xl overflow-hidden shadow-2xl">
                        <img 
                            src={CLINIC_IMAGE_URL} 
                            alt="Two smiling dentists in a modern clinic setting"
                            className="w-full h-90 object-fit"
                        />
                    </div>
                </div>
            </div>
            
        </section>
    );
};

export default Section4;