import React from 'react'
import PayoffChart from './PayoffChart'
import { STRATEGIES, analyse } from '../data/strategies'

const fmt = (v) => (typeof v === 'number' ? v.toLocaleString('en-IN') : v)

const viewClass = (view) => {
    const v = view.toLowerCase()
    if (v.includes('bullish') && !v.includes('neutral')) return 'tag-bull'
    if (v.includes('bearish') && !v.includes('neutral')) return 'tag-bear'
    return 'tag-neutral'
}

const StrategyLibrary = () => {
    return (
        <section className="strategies section-padding" id="strategies">
            <div className="container">
                <div className="section-head">
                    <p className="eyebrow">Strategy library</p>
                    <h2 className="section-title">Eight core option strategies, side by side</h2>
                    <p className="section-sub">
                        Each payoff is drawn at expiry. Green shows where the position makes money,
                        red where it loses, so you can compare risk and reward at a glance.
                    </p>
                </div>

                <div className="strategy-grid">
                    {STRATEGIES.map((s) => {
                        const a = analyse(s.legs)
                        return (
                            <article className="strategy-card" key={s.id}>
                                <div className="strategy-card-top">
                                    <h3>{s.name}</h3>
                                    <span className={`strategy-tag ${viewClass(s.view)}`}>{s.view}</span>
                                </div>
                                <div className="strategy-chart">
                                    <PayoffChart legs={s.legs} width={300} height={130} />
                                </div>
                                <p className="strategy-summary">{s.summary}</p>
                                <dl className="strategy-stats">
                                    <div><dt>Max profit</dt><dd className="pos">{fmt(a.maxProfit)}</dd></div>
                                    <div><dt>Max loss</dt><dd className="neg">{fmt(a.maxLoss)}</dd></div>
                                    <div><dt>{a.net >= 0 ? 'Net credit' : 'Net debit'}</dt><dd>{fmt(Math.abs(a.net))}</dd></div>
                                </dl>
                            </article>
                        )
                    })}
                </div>
                <p className="strategy-note">
                    Figures are per unit at expiry, using illustrative premiums on an index near 24,000.
                    Real prices, lot sizes, costs and margins will differ.
                </p>
            </div>
        </section>
    )
}

export default StrategyLibrary
