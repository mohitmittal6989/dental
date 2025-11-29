import React from 'react';
import BookingForm from './BookingForm';

const Section5 = () => {
    return (
        <section className="bg-[#F8F2EA] py-10 md:py-16 px-4 md:px-10">
            
            <div className="max-w-4xl mx-auto">
                
                <header className="text-center mb-6 md:mb-8">
                    <h2 className="text-xl md:text-2xl font-extrabold text-gray-800">
                        Book an Appointment With Clove Dentist in Delhi
                    </h2>
                </header>

                <BookingForm />
            </div>
            
        </section>
    );
};

export default Section5;