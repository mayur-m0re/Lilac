export default function CtaSection() {
    return (
        <section className="bg-[#7b7a3f] py-66 px-6">
            <div className="max-w-3xl mx-auto text-center text-white">

                {/* Heading */}
                <h2 className="text-5xl md:text-6xl font-medium mb-10">
                    Get started today.
                </h2>

                {/* Paragraph */}
                <p className="text-lg md:text-xl leading-relaxed mb-16">
                    Ready to take the first step towards a happier, healthier you?
                    Contact me to book your first session. I look forward to starting
                    this therapeutic journey with you.
                </p>

                {/* Button */}
                <button className="border border-white px-10 py-4 text-sm tracking-wide transition hover:bg-white hover:text-[#7b7a3f]">
                    GET IN TOUCH →
                </button>
            </div>
        </section>
    );
}
