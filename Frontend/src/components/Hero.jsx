import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import heroBg from '../assets/hero-quant.jpg'
import { putCallParity, yearsFromDays } from '../lib/quant'

// Illustrative numbers, matching the ShareVix put-call parity lesson
const example = { C: 300, P: 180, S: 25000, K: 24900, days: 4, r: 0.065 }
const pcp = putCallParity({ ...example, T: yearsFromDays(example.days) })
const f = (v) => v.toLocaleString('en-IN', { maximumFractionDigits: 2, minimumFractionDigits: 2 })

const Hero = () => {
    return (
        <section className="hero" style={{ backgroundImage: `url(${heroBg})` }}>
            <div className="hero-overlay"></div>

            <div className="container hero-content">
                <div className="hero-text">
                    <p className="eyebrow eyebrow-light">Quantitative options education</p>
                    <h1>
                        Understanding the market{' '}<br className="hero-break" />
                        <span className="hero-highlight">with logic and insights.</span>
                    </h1>
                    <p className="hero-desc">
                        Pricing models, no-arbitrage relationships, indicator code and trading
                        terminals. ShareVix teaches the mathematics behind option prices, not
                        chart patterns or tips.
                    </p>
                    <div className="hero-actions">
                        <Link to="/calculators" className="btn-solid">
                            Try the calculators <ArrowRight size={18} />
                        </Link>
                        <Link to="/blogs" className="btn-outline-light">
                            Read the research
                        </Link>
                    </div>
                    <div className="hero-tags">
                        <span>Put-call parity</span>
                        <span>Black-Scholes</span>
                        <span>Arbitrage</span>
                        <span>Pine Script &amp; algos</span>
                    </div>
                </div>

                <div className="hero-panel hero-panel-quant" aria-hidden="true">
                    <div className="hero-panel-head">
                        <span className="hero-panel-label">Parity check</span>
                        <span className="hero-panel-title">Put-call parity</span>
                    </div>
                    <div className="hero-equation">C − P = S − K·e<sup>−rT</sup></div>
                    <div className="hero-calc-rows">
                        <div><span>Spot S</span><strong>{f(example.S)}</strong></div>
                        <div><span>Strike K</span><strong>{f(example.K)}</strong></div>
                        <div><span>K·e<sup>−rT</sup> ({example.days} days, {example.r * 100}%)</span><strong>{f(pcp.discountedK)}</strong></div>
                        <div className="sep"><span>Theoretical C − P</span><strong>{f(pcp.theoretical)}</strong></div>
                        <div><span>Market C − P ({example.C} − {example.P})</span><strong>{f(pcp.market)}</strong></div>
                    </div>
                    <div className="hero-panel-total">
                        <span>Deviation</span>
                        <strong>+{f(pcp.deviation)}</strong>
                    </div>
                    <p className="hero-panel-foot">Illustrative prices · before costs</p>
                </div>
            </div>
            <p className="container hero-note">
                ShareVix is not SEBI registered. All content is for educational purposes only.
            </p>
        </section>
    )
}

export default Hero
