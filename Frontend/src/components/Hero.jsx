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
                        Understanding the market{' '}<br className="hero-break" />
                        <span className="hero-highlight">with logic and insights.</span>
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

                <div className="hero-panel" aria-hidden="true">
                    <div className="hero-panel-head">
                        <span className="hero-panel-label">Worked example</span>
                        <span className="hero-panel-title">WACC of a company</span>
                    </div>
                    <div className="hero-panel-row">
                        <span>Cost of equity</span>
                        <strong>14.20%</strong>
                    </div>
                    <div className="hero-panel-bar"><span style={{ width: '60%' }}></span></div>
                    <div className="hero-panel-row">
                        <span>Cost of debt, after tax</span>
                        <strong>6.75%</strong>
                    </div>
                    <div className="hero-panel-bar hero-panel-bar-muted"><span style={{ width: '40%' }}></span></div>
                    <div className="hero-panel-total">
                        <span>WACC</span>
                        <strong>11.22%</strong>
                    </div>
                    <p className="hero-panel-foot">60% equity · 40% debt · illustrative figures</p>
                </div>
            </div>
        </section>
    )
}

export default Hero
