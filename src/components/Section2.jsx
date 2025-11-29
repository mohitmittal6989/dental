// Section2.js
import React from 'react';
import TreatmentCard from './TreatmentCard';
import { treatmentData } from './Section2Data';

const Section2 = () => {
    return (
        <section className="bg-white py-10 md:py-16 px-4 md:px-10">
            
            {/* 1. ROOT CANAL HEADER (Visible on Desktop only) */}
            <header className="hidden sm:block text-center max-w-3xl mx-auto mb-10 md:mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                    Types of Root Canal Treatments
                </h2>
                <p className="text-base md:text-lg text-gray-600">
                    In a root canal, the dentist removes infected pulp, cleans the tooth, and fills it with special material.
                </p>
            </header>

            {/* 2. DENTAL IMPLANT HEADER (Visible on Mobile only) */}
            <header className="sm:hidden text-center max-w-3xl mx-auto mb-10">
                <h2 className="text-3xl font-bold text-gray-800 mb-4">
                    Types of Dental Implants
                </h2>
                <p className="text-base text-gray-600">
                    The surgeon inserts an implant into the jawbone which acts as an anchor for an artificial tooth, called a crown.
                </p>
            </header>
            
            {/* Cards Container - Horizontal Scroll on Mobile, Wrap on Desktop */}
            <div className="flex flex-row flex-nowrap overflow-x-auto md:flex-wrap justify-center gap-8 max-w-6xl mx-auto pb-4 pt-2">
                
                {/* Nested div for mobile scroll padding (pl-4) */}
                <div className="flex flex-row flex-nowrap gap-8 pl-4 md:pl-0"> 
                    {treatmentData.map((data, index) => (
                        <TreatmentCard
                            key={index}
                            title={data.title}
                            description={data.description}
                            types={data.types}
                            price={data.price}
                            imageSrc={data.imageSrc}
                            altText={data.altText}
                        />
                    ))}
                </div>

            </div>
            
            {/* 🚨 REMOVED: The redundant Dental Implants text block that was previously at the bottom (md:hidden). 
            Ab choti screen par cards ke neeche kuch nahi dikhega. */}
            
        </section>
    );
};

export default Section2;