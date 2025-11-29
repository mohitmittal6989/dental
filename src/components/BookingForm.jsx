// BookingForm.js
import React from 'react';
import CaptchaDisplay from './CaptchaDisplay';

const BookingForm = () => {
    return (
        <form className="space-y-4 p-6 md:p-10"> 
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
                
                <input 
                    type="text" 
                    placeholder="Name" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-white focus:outline-none focus:ring-1 focus:ring-orange-500"
                    required
                />

                <input 
                    type="tel" 
                    placeholder="Phone" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-white focus:outline-none focus:ring-1 focus:ring-orange-500"
                    required
                />

                <div className="flex w-full">
                    <input 
                        type="text" 
                        placeholder="Captcha" 
                        className="w-2/3 px-4 py-3 border border-gray-300 rounded-l-xl bg-white focus:outline-none focus:ring-1 focus:ring-orange-500"
                        required
                    />
                    <CaptchaDisplay value="1514" />
                </div>
            </div>
            
            <div className="flex items-start pt-2 md:col-span-3">
                <input 
                    type="checkbox" 
                    id="terms_agree_footer" 
                    className="mt-1 h-4 w-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500"
                    required
                />
                <label htmlFor="terms_agree_footer" className="ml-3 text-sm text-gray-600 leading-snug">
                    I agree to CLOVE Dental's <a href="#" className="text-orange-600 hover:underline font-medium">Terms</a> and <a href="#" className="text-orange-600 hover:underline font-medium">Privacy Policy</a> and consent to contact via phone, email, or SMS.
                </label>
            </div>

            <button 
                type="submit"
                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-xl transition duration-200 shadow-lg mt-4"
            >
                Book Free Consultation
            </button>
            
        </form>
    );
};

export default BookingForm;