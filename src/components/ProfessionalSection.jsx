import { useState } from "react";

const sections = [
    {
        title: "Education",
        content:
            "Euphorbia dianthus alchemilla muscari lavandula anthurium artemesia false artemesia moluccella gladiolus cirsium trollius anthurium prunus delphinium achillea.",
    },
    {
        title: "Licensure",
        content:
            "Licensed Clinical Professional Counselor. Active in Minnesota.",
    },
    {
        title: "Certifications",
        content:
            "CBT Certified, EMDR Trained, Trauma-Informed Therapy.",
    },
];

export default function ProfessionalSection() {
    const [openIndex, setOpenIndex] = useState(0); // first one open by default

    const toggle = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="bg-[#e9e3dc] py-32">
            <div className="max-w-4xl mx-auto px-6">

                {/* Heading */}
                <h2 className="text-5xl font-medium text-[#1f3d1f] text-center mb-20">
                    My Professional Background
                </h2>

                {/* Accordion Container */}
                <div className="w-full">
                    {sections.map((item, index) => (
                        <div key={index} className="border-t border-[#1f3d1f]">

                            {/* Row Header */}
                            <button
                                onClick={() => toggle(index)}
                                className="w-full flex justify-between items-center py-5 text-2xl text-[#1f3d1f]"

                            >
                                <span>{item.title}</span>
                                <span className="text-2xl font-light">
                                    {openIndex === index ? "−" : "+"}
                                </span>
                            </button>

                            {/* Content */}
                            {openIndex === index && (
                                <div className="pb-10 pl-32 pr-10 text-lg leading-relaxed text-[#1f3d1f]">
                                    {item.content}
                                </div>
                            )}
                        </div>
                    ))}

                    {/* Bottom Border */}
                    <div className="border-t border-[#1f3d1f]" />
                </div>
            </div>
        </section>
    );
}
