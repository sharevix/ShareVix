import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import heroBg from '../assets/hero-options.jpg'
import PayoffChart from './PayoffChart'
import { STRATEGIES, analyse } from '../data/strategies'

const featured = STRATEGIES.find((s) => s.id === 'bull-call-spread')
const stats = analyse(featured.legs)
const fmt = (v) => (typeof v === 'number' ? v.toLocaleString('en-IN') : v)

const Hero = () => {
    return (
        <section className="hero" style={{ backgroundImage: `url(${heroBg})` }}>
            <div className="hero-overlay"></div>

            <div className="container hero-content">
                <div className="hero-text">
                    <p className="eyebrow eyebrow-light">Options trading education</p>
                    <h1>
                        Understanding the market{' '}<br className="hero-break" />
                        <span className="hero-highlight">with logic and insights.</span>
                    </h1>
                    <p className="hero-desc">
                        Learn options the structured way: payoffs, Greeks, volatility and
                        strategies, with the logic behind every trade explained step by step.
                    </p>
                    <div className="hero-actions">
                        <Link to="/blogs" className="btn-solid">
                            Start learning <ArrowRight size={18} />
                        </Link>
                        <a href="#strategies" className="btn-outline-light">
                            Explore strategies
                        </a>
                    </div>
                    <div className="hero-tags">
                        <span>Payoff diagrams</span>
                        <span>Option Greeks</span>
                        <span>Implied volatility</span>
                        <span>Risk management</span>
                    </div>
                </div>

                <div className="hero-panel" aria-hidden="true">
                    <div className="hero-panel-head">
                        <span className="hero-panel-label">Strategy breakdown</span>
                        <span className="hero-panel-title">{featured.name}</span>
                        <span className="hero-panel-sub">Buy 24,000 CE · Sell 24,200 CE</span>
                    </div>
                    <div className="hero-panel-chart">
                        <PayoffChart legs={featured.legs} width={340} height={150} lo={23700} hi={24500} dark />
                    </div>
                    <div className="hero-panel-stats">
                        <div><span>Max profit</span><strong className="pos">{fmt(stats.maxProfit)}</strong></div>
                        <div><span>Max loss</span><strong className="neg">{fmt(stats.maxLoss)}</strong></div>
                        <div><span>Breakeven</span><strong>{fmt(stats.breakevens[0])}</strong></div>
                    </div>
                    <p className="hero-panel-foot">Per unit, at expiry · illustrative premiums</p>
                </div>
            </div>
            <p className="container hero-note">
                ShareVix is not SEBI registered. All content is for educational purposes only.
            </p>
        </section>
    )
}

export default Hero
