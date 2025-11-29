import React from 'react';
import Navbar from './Navbar';
import LeftContent from './LeftContent';
import RightContent from './RightContent';
import Footer from './Footer'; 

const Section1 = () => {
    return (
        <div className="min-h-screen bg-gray-50 font-sans">
            <Navbar />
            
            <main className="flex flex-col lg:flex-row relative"> 
                <LeftContent />
                <RightContent />
            </main>
            
            <Footer />
        </div>
    );
};

export default Section1;