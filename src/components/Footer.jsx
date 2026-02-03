export default function Footer() {
    return (
        <footer className="bg-[#e9e3dc] text-[#1f3d1f]">

            {/* Top Footer */}
            <div className="max-w-7xl mx-auto px-10 py-28 grid grid-cols-1 md:grid-cols-3 gap-20">

                {/* Left Column */}
                <div>
                    <h3 className="text-4xl font-medium mb-8">
                        Lilac Template
                    </h3>

                    <p className="mb-6 leading-relaxed">
                        123 Example Road <br />
                        Minneapolis, MN
                    </p>

                    <p className="underline mb-2">email@example.com</p>
                    <p className="underline">(555) 555-5555</p>
                </div>

                {/* Middle Column */}
                <div className="md:text-center">
                    <h4 className="text-3xl font-medium mb-6">Hours</h4>
                    <p className="leading-relaxed">
                        Monday – Friday <br />
                        10am – 6pm
                    </p>
                </div>

                {/* Right Column */}
                <div className="md:text-right">
                    <h4 className="text-3xl font-medium mb-6">Find</h4>

                    <ul className="space-y-3">
                        <li className="underline">Home</li>
                        <li className="underline">Contact</li>
                        <li className="underline">Blog</li>
                    </ul>
                </div>
            </div>

            {/* Bottom Section */}
            <div className="bg-[#ded9d2] py-16 text-center px-6">

                <div className="max-w-5xl mx-auto space-y-6">

                    <div className="flex flex-wrap justify-center gap-6 underline text-sm">
                        <span>Privacy & Cookies Policy</span>
                        <span>Good Faith Estimate</span>
                        <span>Website Terms & Conditions</span>
                        <span>Disclaimer</span>
                    </div>

                    <p className="text-sm">
                        Website Template Credits:{" "}
                        <span className="underline">Go Bloom Creative</span>
                    </p>

                    <p className="text-sm">
                        All Rights Reserved © 2024 Your Business Name Here, LLC.
                    </p>
                </div>
            </div>
        </footer>
    );
}
