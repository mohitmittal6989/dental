import React from 'react';
import SmileCard from './SmileCard';
import { smileData } from './Section3Data';

const Section3 = () => {
    return (
        <section className="bg-gray-50 py-10 md:py-16 px-4 md:px-10">
            
            <header className="text-center max-w-4xl mx-auto mb-10 md:mb-12">
                <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-2">
                    Real Smiles, Real Transformations
                </h2>
                <p className="text-base md:text-lg text-gray-600">
                    See the life-changing results our dental implant patients enjoy
                </p>
            </header>
            
            <div className="flex flex-row flex-nowrap overflow-x-auto md:flex-wrap justify-center gap-4 md:gap-8 max-w-6xl mx-auto pb-4 pt-2">
                
                <div className="flex flex-row flex-nowrap snap-x snap-mandatory gap-4 md:gap-8 pl-4 md:pl-0"> 
                    {smileData.map((data, index) => (
                        <SmileCard
                            key={index}
                            name={data.name}
                            city={data.city}
                            imageSrc={data.imageSrc}
                        />
                    ))}
                </div>

            </div>
            
        </section>
    );
};

export default Section3;