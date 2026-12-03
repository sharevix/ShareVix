import React from 'react'

const GREEKS = [
    {
        symbol: 'Δ',
        name: 'Delta',
        desc: 'How much the option price moves for a 1-point move in the underlying.',
        curve: 'M10 70 C 60 70, 70 10, 130 10'
    },
    {
        symbol: 'Γ',
        name: 'Gamma',
        desc: 'How fast delta itself changes. Highest for at-the-money options near expiry.',
        curve: 'M10 70 C 50 70, 55 12, 70 12 C 85 12, 90 70, 130 70'
    },
    {
        symbol: 'Θ',
        name: 'Theta',
        desc: 'The value an option loses each day from time decay, all else equal.',
        curve: 'M10 14 C 70 16, 100 24, 130 70'
    },
    {
        symbol: 'ν',
        name: 'Vega',
        desc: 'The change in option price for a 1-point change in implied volatility.',
        curve: 'M10 62 C 40 62, 50 18, 70 18 C 90 18, 100 62, 130 62'
    },
    {
        symbol: 'ρ',
        name: 'Rho',
        desc: 'Sensitivity to interest rates. Usually the smallest of the five for short-dated options.',
        curve: 'M10 56 L130 30'
    }
]

const Greeks = () => {
    return (
        <section className="greeks section-padding">
            <div className="container">
                <div className="section-head">
                    <p className="eyebrow">Option Greeks</p>
                    <h2 className="section-title">The five numbers behind every option price</h2>
                    <p className="section-sub">
                        Greeks measure how an option reacts to price, time, volatility and rates.
                        Understanding them is what separates a strategy from a guess.
                    </p>
                </div>
                <div className="greeks-grid">
                    {GREEKS.map((g) => (
                        <div className="greek-card" key={g.name}>
                            <div className="greek-top">
                                <span className="greek-symbol">{g.symbol}</span>
                                <svg viewBox="0 0 140 80" className="greek-curve" aria-hidden="true">
                                    <path d={g.curve} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                                </svg>
                            </div>
                            <h3>{g.name}</h3>
                            <p>{g.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Greeks
