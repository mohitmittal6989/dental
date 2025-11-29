import React from 'react';

const BACKGROUND_IMAGE_URL = 'https://images.unsplash.com/photo-1764325287804-7444e1fad4eb?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';
const DOCTOR_IMAGE_TRANSPARENT_BACKGROUND_URL = 'https://some-placeholder-url-for-transparent-doctor-image.png'; 

const LeftContent = () => {
    const backgroundStyle = {
        backgroundImage: `url('${BACKGROUND_IMAGE_URL}')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
    };
    
    return (
        <div 
            className="w-full lg:w-7/12 xl:w-8/12 h-96 lg:h-[600px] relative flex overflow-hidden"
            style={backgroundStyle}
        >
            <div className="absolute inset-0 bg-black opacity-30"></div>
            
            <div className="hidden sm:block absolute inset-0 z-10 pointer-events-none">
                <img 
                    src={DOCTOR_IMAGE_TRANSPARENT_BACKGROUND_URL} 
                    alt="Smiling Dentist (Transparent Background)"
                    className="absolute h-full w-auto object-cover object-center transform -translate-x-1/2 left-[58%] lg:left-[58%] bottom-0"
                    style={{ 
                        maxHeight: '100%', 
                        maxWidth: 'auto',
                    }} 
                />
            </div>
            
            <div className="absolute inset-x-0 bottom-8 lg:bottom-12 lg:left-12 max-w-xs lg:max-w-md z-20 mx-auto"> 
                <div 
                    className="bg-transparent bg-opacity-40 p-4 lg:p-6 shadow-xl backdrop-blur-sm"
                    style={{ 
                        borderRadius: '0.75rem 3rem 0.75rem 0.75rem', 
                    }}
                >
                    <h2 className="text-xl lg:text-3xl font-light leading-snug mb-2 lg:mb-3 text-black"> 
                        Painless Root Canal Treatment in Delhi
                    </h2>
                    <p className="text-sm lg:text-lg font-medium mb-4 lg:mb-6 text-black">
                        Expert RCT. Zero Pain. Right Here in Delhi.
                    </p>
                    
                    <button className="flex items-center justify-center w-full bg-orange-500 hover:bg-orange-600 text-white text-sm lg:text-md font-semibold py-2 lg:py-3 px-8 rounded-lg transition duration-200 shadow-xl">
                        <svg className="w-4 h-4 lg:w-5 lg:h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                        Book Appointment
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LeftContent;