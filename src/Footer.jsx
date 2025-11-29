import React from 'react';

const Footer = () => {
    const LOGO_URL = 'https://i.imgur.com/clove_dental_logo_white.png'; 
    
    const links = [
        { name: 'Privacy Policy', href: '#' },
        { name: 'Terms of service', href: '#' },
        { name: 'Accessibility', href: '#' },
    ];

    return (
        <footer className="bg-[#472D24] text-white py-8 md:py-12 px-4 md:px-10">
            <div className="max-w-7xl mx-auto">

                <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-gray-600 pb-6 mb-6">
                    
                    <div className="mb-6 md:mb-0">
                        <div className="text-3xl font-bold text-orange-500 mb-1 leading-none font-[roboto] tracking-normal">
                            clove<span className='text-white'> :)</span>
                        </div>
                        <p className="text-sm tracking-widest uppercase text-gray-300">
                            DENTAL
                        </p>
                    </div>

                    <nav className="flex flex-col md:flex-row md:space-x-8 space-y-2 md:space-y-0 text-lg md:text-xl font-light">
                        {links.map((link, index) => (
                            <a 
                                key={index}
                                href={link.href}
                                className="hover:text-orange-400 transition duration-150 whitespace-nowrap"
                            >
                                {link.name}
                            </a>
                        ))}
                    </nav>
                </div>

                <div className="text-center md:text-right text-sm text-gray-400 leading-relaxed">
                    <p>
                        All Rights Reserved - 2024. Clove Dental (a brand name of M/s. SStar Dental Centre Private Limited). Managed By Unbundl
                    </p>
                    <p className="mt-1">
                        © Copyright 2021 All Rights Reserved. Innovative Oral Care Solutions Pvt. Ltd.
                    </p>
                </div>

            </div>
        </footer>
    );
};

export default Footer;