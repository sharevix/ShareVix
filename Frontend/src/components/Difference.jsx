import React from 'react'
import { X, Check } from 'lucide-react'

const rows = [
    ['Chart patterns such as head and shoulders or triangles', 'Pricing models: Black-Scholes, Black-76, implied volatility'],
    ['Buy and sell levels, tips and calls', 'No-arbitrage relationships: put-call parity, butterfly and box spreads'],
    ['Payoff screenshots without the maths behind them', 'Equations derived and tested on real option-chain data'],
    ['Indicators used as black boxes', 'Indicators written and explained line by line in Pine Script'],
    ['Decisions based on how a chart looks', 'Decisions based on measurable, repeatable logic']
]

const Difference = () => (
    <section className="difference section-padding">
        <div className="container">
            <div className="section-head">
                <p className="eyebrow">The ShareVix difference</p>
                <h2 className="section-title">Mathematics, not patterns</h2>
                <p className="section-sub">
                    Don't just watch the market. Understand it through mathematics. Every concept we teach
                    can be written as an equation and checked against real prices.
                </p>
            </div>
            <div className="diff-table">
                <div className="diff-head diff-common">Commonly taught</div>
                <div className="diff-head diff-ours">The ShareVix approach</div>
                {rows.map(([a, b]) => (
                    <React.Fragment key={a}>
                        <div className="diff-cell diff-common"><span className="diff-ico no"><X size={14} strokeWidth={3} /></span>{a}</div>
                        <div className="diff-cell diff-ours"><span className="diff-ico yes"><Check size={14} strokeWidth={3} /></span>{b}</div>
                    </React.Fragment>
                ))}
            </div>
        </div>
    </section>
)

export default Difference
