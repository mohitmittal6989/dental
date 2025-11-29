import React, { useState } from 'react';

const RightContent = () => {
    const [name, setName] = useState('');
    const [mobile, setMobile] = useState('');
    const [captcha, setCaptcha] = useState('');
    const [agreed, setAgreed] = useState(true);

    const CAPTCHA_VALUE = '1514'; 

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log({ name, mobile, captcha, agreed });
        alert('Form submitted! (Check console for data)');
    };

    return (
        <div 
            className="w-full lg:w-5/12 xl:w-4/12 p-6 md:p-8 flex justify-center items-start lg:min-h-[600px] bg-white"
        >
            <div className="form-box w-full max-w-md">
                <h3 className="text-xl md:text-3xl font-semibold text-gray-800 mb-2">
                    Get Expert Dental Guidance in Delhi
                </h3>
                <p className="text-sm md:text-base text-gray-600 mb-6">
                    Book your free consultation today and take the first step towards healthy, beautiful teeth.
                </p>
                
                <form className="space-y-4" onSubmit={handleSubmit}>
                    <input 
                        type="text" 
                        placeholder="Name" 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-800 placeholder-gray-500 text-sm md:text-base"
                        required
                    />
                    
                    <input 
                        type="tel" 
                        placeholder="Mobile Number" 
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-800 placeholder-gray-500 text-sm md:text-base"
                        required
                    />
                    
                    <div className="flex space-x-3">
                        <input 
                            type="text" 
                            placeholder="Captcha" 
                            value={captcha}
                            onChange={(e) => setCaptcha(e.target.value)}
                            className="grow p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-800 placeholder-gray-500 text-sm md:text-base"
                            required
                        />
                        <div className="bg-gray-800 text-white font-bold px-4 py-3 rounded-lg flex items-center justify-center text-lg shrink-0">
                            {CAPTCHA_VALUE} 
                        </div>
                    </div>
                    
                    <div className="flex items-start text-xs md:text-sm pt-2">
                        <input 
                            type="checkbox" 
                            id="agreeTerms" 
                            checked={agreed}
                            onChange={(e) => setAgreed(e.target.checked)}
                            className="mt-1 mr-2 accent-orange-500" 
                            required
                        />
                        <label htmlFor="agreeTerms" className="text-gray-600 leading-snug">
                            I agree to CLOVE DENTAL's **Terms and Privacy Policy** and consent to contact via phone, email, or SMS.
                        </label>
                    </div>
                    
                    <button 
                        type="submit" 
                        className="w-full bg-orange-500 hover:bg-orange-600 text-white text-md md:text-lg font-semibold py-3 rounded-lg transition duration-200 shadow-xl mt-4"
                        disabled={!agreed}
                    >
                        Book a Free Consultation
                    </button>
                </form>
            </div>
        </div>
    );
};

export default RightContent;