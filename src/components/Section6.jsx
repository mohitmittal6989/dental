import React from 'react';
import FAQItem from './FAQItem';
import { faqData } from './Section6Data';

const column1Data = faqData.slice(0, Math.ceil(faqData.length / 2));
const column2Data = faqData.slice(Math.ceil(faqData.length / 2));

const Section6 = () => {
    return (
        <section className="bg-white py-10 md:py-16 px-4 md:px-10">
            
            <header className="text-center max-w-4xl mx-auto mb-10 md:mb-12">
                <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-2">
                    Frequently Asked Questions
                </h2>
            </header>
            
            <div className="max-w-6xl mx-auto">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-0">
                    
                    <div className="w-full">
                        {column1Data.map((faq, index) => (
                            <FAQItem
                                key={index}
                                question={faq.question}
                                answer={faq.answer}
                            />
                        ))}
                    </div>

                    <div className="w-full hidden md:block">
                        {column2Data.map((faq, index) => (
                            <FAQItem
                                key={index}
                                question={faq.question}
                                answer={faq.answer}
                            />
                        ))}
                    </div>

                    
                </div>
            </div>
            
        </section>
    );
};

export default Section6;