import { useState } from "react";
import faqImage from "../assets/9.jpg"; // replace with your image

const faqs = [
    {
        question: "Do you take insurance?",
        answer:
            "I currently accept select insurance providers. Please reach out directly to verify coverage and benefits.",
    },
    {
        question: "What are your rates?",
        answer:
            "Session rates vary depending on length and format. Contact me directly for the most updated pricing details.",
    },
    {
        question: "Do you have any openings?",
        answer:
            "Availability changes regularly. Please reach out to inquire about current openings.",
    },
];

export default function FaqSection() {
    const [activeIndex, setActiveIndex] = useState(null);

    const toggle = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section className="bg-[#e9e3dc] py-24 px-8 md:px-20">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-20">

                {/* LEFT IMAGE */}
                <div className="w-full lg:w-1/2 flex justify-center">
                    <div className="w-[550px] h-[800px] overflow-hidden rounded-t-[350px]">
                        <img
                            src={faqImage}
                            alt="FAQ"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>

                {/* RIGHT CONTENT */}
                <div className="w-full lg:w-1/2">
                    <h2 className="text-5xl font-medium text-[#1f3d1f] mb-12">
                        FAQs
                    </h2>

                    <div className="space-y-6">
                        {faqs.map((faq, index) => (
                            <div key={index} className="border-t border-[#1f3d1f] pt-6">

                                <button
                                    onClick={() => toggle(index)}
                                    className="flex justify-between items-center w-full text-left text-3xl text-[#1f3d1f] font-medium"
                                >
                                    <span className="flex items-center gap-4">
                                        <span className="text-3xl">
                                            {activeIndex === index ? "−" : "+"}
                                        </span>
                                        {faq.question}
                                    </span>
                                </button>

                                {activeIndex === index && (
                                    <p className="mt-4 text-lg text-[#1f3d1f] leading-relaxed">
                                        {faq.answer}
                                    </p>
                                )}
                            </div>
                        ))}

                        <div className="border-t border-[#1f3d1f]" />
                    </div>
                </div>
            </div>
        </section>
    );
}
