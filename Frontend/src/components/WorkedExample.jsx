import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import PayoffChart from './PayoffChart'
import { STRATEGIES, analyse } from '../data/strategies'

const condor = STRATEGIES.find((s) => s.id === 'iron-condor')
const a = analyse(condor.legs)
const fmt = (v) => (typeof v === 'number' ? v.toLocaleString('en-IN') : v)

const WorkedExample = () => {
    const points = [
        'Every leg of the trade, and why it is there',
        'Maximum profit, maximum loss and breakevens, calculated',
        'How the Greeks and volatility change the position',
        'What can go wrong, and how risk is limited'
    ]

    return (
        <section className="worked section-padding">
            <div className="container worked-grid">
                <div className="worked-text">
                    <p className="eyebrow">Inside every lesson</p>
                    <h2 className="section-title">Every strategy, broken down to the numbers</h2>
                    <p className="section-sub">
                        Nothing is left as a rule of thumb. Each position is taken apart leg by leg,
                        so the logic behind the payoff is clear before any trade is considered.
                    </p>
                    <ul className="worked-list">
                        {points.map((p) => (
                            <li key={p}>
                                <span className="worked-check"><Check size={16} strokeWidth={2.5} /></span>
                                {p}
                            </li>
                        ))}
                    </ul>
                    <Link to="/blogs" className="btn-solid">
                        Read the articles <ArrowRight size={18} />
                    </Link>
                </div>

                <div className="breakdown-card">
                    <div className="breakdown-head">
                        <div>
                            <span className="breakdown-label">Example breakdown</span>
                            <h3>{condor.name}</h3>
                        </div>
                        <span className="strategy-tag tag-neutral">{condor.view}</span>
                    </div>
                    <table className="breakdown-legs">
                        <thead>
                            <tr><th>Action</th><th>Option</th><th>Strike</th><th>Premium</th></tr>
                        </thead>
                        <tbody>
                            {condor.legs.map((l) => (
                                <tr key={`${l.type}${l.strike}`}>
                                    <td className={l.qty > 0 ? 'pos' : 'neg'}>{l.qty > 0 ? 'Buy' : 'Sell'}</td>
                                    <td>{l.type === 'call' ? 'Call (CE)' : 'Put (PE)'}</td>
                                    <td>{l.strike.toLocaleString('en-IN')}</td>
                                    <td>{l.premium}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <div className="breakdown-chart">
                        <PayoffChart legs={condor.legs} width={520} height={210} lo={23400} hi={24600} showLabels />
                    </div>
                    <div className="breakdown-stats">
                        <div><span>Net credit</span><strong>{fmt(a.net)}</strong></div>
                        <div><span>Max profit</span><strong className="pos">{fmt(a.maxProfit)}</strong></div>
                        <div><span>Max loss</span><strong className="neg">{fmt(a.maxLoss)}</strong></div>
                        <div><span>Breakevens</span><strong>{a.breakevens.map(fmt).join(' / ')}</strong></div>
                    </div>
                    <p className="breakdown-foot">Per unit at expiry · illustrative premiums, not a recommendation</p>
                </div>
            </div>
        </section>
    )
}

export default WorkedExample
