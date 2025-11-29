import React from 'react';

const Navbar = () => {
    return (
        <header className="flex justify-between items-center px-4 md:px-10 py-3 bg-white shadow-sm sticky top-0 z-10">
            <div className="flex items-center flex-col space-x-1">
                <span className="text-orange-500 font-[roboto] text-2xl md:text-3xl font-bold">clove <span className='text-black'>:)</span></span> 

                <span className="text-gray-700 text-lg md:text-xl font-semibold tracking-wider">DENTAL</span>
            </div>
            
            <div className="flex items-center space-x-2 md:space-x-4">
                <button className="hidden sm:flex items-center bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-200 shadow-md">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                    Book Appointment
                </button>
                <a href="tel:985-6589-510" className="text-gray-700 font-bold border border-gray-300 py-1.5 px-3 rounded-lg hover:bg-gray-50 transition duration-200 text-sm md:text-base">
                    985-6589-510
                </a>
            </div>
        </header>
    );
};
export default Navbar;