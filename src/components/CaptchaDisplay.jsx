import React from 'react';

const CaptchaDisplay = ({ value = '1514' }) => {
    return (
        <div className="w-1/3 bg-[#472D24] text-white font-semibold flex items-center justify-center text-lg rounded-r-xl">
            {value}
        </div>
    );
};

export default CaptchaDisplay;