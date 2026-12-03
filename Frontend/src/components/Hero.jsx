import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import sharevixBg from '../assets/sharevix.jpeg'

const Hero = () => {
    return (
        <section className="hero" style={{
            backgroundImage: `url(${sharevixBg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
        }}>
            <div className="hero-overlay"></div>

            <div className="container hero-content">
                <div className="hero-text">
                    <p className="eyebrow eyebrow-light">Stock market education</p>
                    <h1>
                        Understand the market<br className="hero-break" />
                        <span className="hero-highlight">before you trade it.</span>
                    </h1>
                    <p className="hero-desc">
                        Clear, structured lessons on market basics, valuation and options,
                        with every calculation shown step by step.
                    </p>
                    <div className="hero-actions">
                        <Link to="/blogs" className="btn-solid">
                            Read the articles <ArrowRight size={18} />
                        </Link>
                        <Link to="/contact" className="btn-outline-light">
                            Contact us
                        </Link>
                    </div>
                    <p className="hero-note">
                        ShareVix is not SEBI registered. All content is for educational purposes only.
                    </p>
                </div>
            </div>
        </section>
    )
}

export default Hero
