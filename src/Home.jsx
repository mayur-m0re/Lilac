import React from "react";
import "./Home.css";
import heroImage from "./assets/1.jpg"; // replace with your image
import FaqSection from "./components/FaqSection";
import ProfessionalSection from "./components/ProfessionalSection";
import CtaSection from "./components/CtaSection";
import Footer from "./components/Footer";




const Home = () => {
    return (
        <div className="home">
            {/* Header */}
            <header className="header">
                <div className="logo">Lilac Template</div>
                <nav className="nav">
                    <a href="#">Blog</a>
                    <a href="#">Contact</a>
                </nav>
            </header>

            {/* Hero Section */}
            <section className="hero">
                <div className="hero-image-container">
                    <img src={heroImage} alt="Lilac Flowers" />
                </div>

                <div className="hero-content">
                    <h1>
                        Live your life <br /> in full bloom
                    </h1>

                    <p>Therapy for Adults in Minneapolis, MN.</p>

                    <button className="connect-btn">
                        CONNECT WITH ME <span>→</span>
                    </button>
                </div>
            </section>

            {/* Second Section */}
            <section className="about-section">
                <div className="about-left">
                    <h2>Live a fulfilling life.</h2>

                    <p>
                        Life can be challenging—especially when you're trying to balance your
                        personal and professional life.
                    </p>

                    <p>
                        It's easy to feel like you're alone in facing these challenges, but I
                        want you to know that I'm here to help.
                    </p>

                    <div className="about-footer">
                        <span>GET IN TOUCH →</span>
                    </div>
                </div>

                <div className="about-right">
                    <img src={require("./assets/2.jpg")} alt="Lifestyle" />
                </div>
            </section>

            {/* Specialties Section */}
            <section className="specialties-section">
                <h2 className="specialties-title">My Specialties</h2>

                <div className="specialties-grid">
                    {/* Card 1 */}
                    <div className="specialty-card">
                        <h3>Self-Esteem</h3>
                        <p>
                            Building a strong sense of self-worth is key to living a fulfilled life.
                            Let’s work together to bolster your self-esteem.
                        </p>
                        <div className="specialty-image">
                            <img src={require("./assets/3.jpg")} alt="Self Esteem" />
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div className="specialty-card">
                        <h3>Relationships</h3>
                        <p>
                            Navigating relationships can be complex. I'm here to guide you through
                            these complexities to help you form healthier connections.
                        </p>
                        <div className="specialty-image">
                            <img src={require("./assets/4.jpg")} alt="Relationships" />
                        </div>
                    </div>

                    {/* Card 3 */}
                    <div className="specialty-card">
                        <h3>Burnout</h3>
                        <p>
                            Feeling overwhelmed by your career is more common than you think.
                            Together, we'll identify strategies to manage and prevent burnout.
                        </p>
                        <div className="specialty-image">
                            <img src={require("./assets/5.jpg")} alt="Burnout" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Fourth Section */}
            <section className="support-section">
                <div className="support-left">
                    <img
                        src={require("./assets/6.jpg")}
                        alt="Support"
                    />
                </div>

                <div className="support-right">
                    <div className="support-content">
                        <h2>
                            You don’t have to do this <em>all alone.</em>
                        </h2>

                        <p className="support-subtext">
                            If you are facing any of these, there’s hope:
                        </p>

                        <ul>
                            <li>Persistent feelings of sadness or hopelessness</li>
                            <li>Trouble focusing or making decisions</li>
                            <li>Difficulty maintaining relationships</li>
                            <li>Feeling constantly exhausted or unmotivated</li>
                            <li>A pervasive sense of being overwhelmed</li>
                        </ul>

                        <p className="support-footer-text">
                            With empathy and guidance, we'll work together to navigate the
                            challenges life throws your way.
                        </p>
                    </div>

                    <div className="support-cta">
                        <span>WORK WITH ME →</span>
                    </div>
                </div>
            </section>

            {/* Fifth Section */}
            <section className="intro-section">
                <div className="intro-left">
                    <h2>Hi, I’m Lilac.</h2>

                    <p>
                        I'm committed to providing a safe and supportive environment where we
                        can explore your thoughts, feelings, and behaviors. With empathy and
                        guidance, we'll work together to navigate the challenges life throws
                        your way.
                    </p>

                    <button className="intro-btn">
                        LET'S CHAT <span>→</span>
                    </button>
                </div>

                <div className="intro-right">
                    <div className="intro-main-image">
                        <img src={require("./assets/7.jpg")} alt="Lilac" />
                    </div>

                    <div className="intro-small-image">
                        <img src={require("./assets/8.jpg")} alt="Flowers" />
                    </div>
                </div>
            </section>

            <FaqSection />
            <ProfessionalSection />
            <CtaSection />
            <Footer />










        </div>
    );
};

export default Home;
