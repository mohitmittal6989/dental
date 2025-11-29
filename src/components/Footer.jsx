import React from 'react';

const Footer = () => {
    
    const statsData = [
        { count: '600+', label: 'Clinics', icon: (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path d="M12 3C12.4142 3 12.7929 3.15806 13.0783 3.44339L21.7071 12.0718C21.8946 12.2593 22 12.5108 22 12.7716V20C22 20.5523 21.5523 21 21 21H16V13H8V21H3C2.44772 21 2 20.5523 2 20V12.7716C2 12.5108 2.10536 12.2593 2.29289 12.0718L10.9217 3.44339C11.2071 3.15806 11.5858 3 12 3ZM12 5.82843L4 13.8284V19H7V11H17V19H20V13.8284L12 5.82843Z"></path></svg>
        )},
        { count: '1300+', label: 'Dentists', icon: (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path d="M11 2C11 1.44772 11.4477 1 12 1C12.5523 1 13 1.44772 13 2V3H19C20.1046 3 21 3.89543 21 5V19C21 20.1046 20.1046 21 19 21H5C3.89543 21 3 20.1046 3 19V5C3 3.89543 3.89543 3 5 3H11V2ZM19 5H5V19H19V5ZM12 7C14.2091 7 16 8.79086 16 11C16 13.2091 14.2091 15 12 15C9.79086 15 8 13.2091 8 11C8 8.79086 9.79086 7 12 7ZM12 9C10.8954 9 10 9.89543 10 11C10 12.1046 10.8954 13 12 13C13.1046 13 14 12.1046 14 11C14 9.89543 13.1046 9 12 9Z"></path></svg>
        )},
        { count: '30 L+', label: 'Happy Patients', icon: (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path d="M12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2ZM12 20C16.4183 20 20 16.4183 20 12C20 7.58172 16.4183 4 12 4C7.58172 4 4 7.58172 4 12C4 16.4183 7.58172 20 12 20ZM12 17C14.6667 17 17 15 17 15H7C7 15 9.33333 17 12 17Z"></path></svg>
        )},
        { count: '35K+', label: 'Ortho Cases', icon: (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path d="M16 2L21 7V21.0082C21 21.556 20.5551 22 20.0066 22H3.9934C3.44485 22 3 21.545 3 21.0082V2.9918C3 2.44405 3.44495 2 3.9934 2H16ZM14 18H17V16H14V18ZM7 11H17V9H7V11ZM7 15H17V13H7V15Z"></path></svg>
        )},
        { count: '65K+', label: 'Implants Placed', icon: (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path d="M11 20H5C3.34315 20 2 18.6569 2 17V7C2 5.34315 3.34315 4 5 4H19C20.6569 4 22 5.34315 22 7V17C22 18.6569 20.6569 20 19 20H13V22H11V20ZM19 18C19.5523 18 20 17.5523 20 17V7C20 6.44772 19.5523 6 19 6H5C4.44772 6 4 6.44772 4 7V17C4 17.5523 4.44772 18 5 18H11V16H13V18H19ZM12 13V15H10V13H8V11H10V9H12V11H14V13H12Z"></path></svg>
        )},
    ];

    const finalStats = [...statsData, ...statsData, ...statsData]; 
    const animationDuration = 30;

    const scrollingDivStyle = {
        animation: `scroll-stats ${animationDuration}s linear infinite`,
        width: '300%', 
    };

    return (
        <footer className="bg-white border-t border-gray-200 py-3 md:py-4 shadow-inner overflow-hidden">
            
            <div 
                className="flex space-x-6 md:space-x-10 px-4"
                style={scrollingDivStyle}
            >
                {finalStats.map((stat, index) => (
                    <div 
                        key={index} 
                        className="-0 flex items-center space-x-2 text-gray-700 min-w-[150px] md:min-w-[180px]"
                    >
                        <span 
                            className="text-xl md:text-2xl text-gray-800 shrink-0" 
                        >
                            {stat.icon}
                        </span>
                        <div className="text-left leading-tight">
                            <p className="font-extrabold text-base md:text-xl text-gray-800">{stat.count}</p>
                            <p className="text-xs text-gray-500">{stat.label}</p>
                        </div>
                        {(index % statsData.length) < statsData.length - 1 && (
                            <span className="text-gray-300 ml-4 hidden md:inline">|</span>
                        )}
                    </div>
                ))}
            </div>
        </footer>
    );
};

export default Footer;