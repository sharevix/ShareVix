import React from 'react'
import { BookOpen, Calculator, Activity, Layers, LineChart, ShieldCheck } from 'lucide-react'

const Learning = () => {
    const topics = [
        {
            title: 'Market foundations',
            desc: 'How exchanges, orders, indices and settlement work, and the key terms every investor meets.',
            icon: <BookOpen size={26} strokeWidth={1.75} />
        },
        {
            title: 'Valuation and ratios',
            desc: 'Reading financial statements, PE and PB ratios, WACC and discounted cash flow, with worked examples.',
            icon: <Calculator size={26} strokeWidth={1.75} />
        },
        {
            title: 'Options fundamentals',
            desc: 'Calls, puts, option pricing, the Greeks and implied volatility, explained from first principles.',
            icon: <Activity size={26} strokeWidth={1.75} />
        },
        {
            title: 'Option strategies',
            desc: 'Spreads, straddles and other structures, with the payoff, maximum risk and break-even of each.',
            icon: <Layers size={26} strokeWidth={1.75} />
        },
        {
            title: 'Technical analysis',
            desc: 'Charts, patterns and indicators: what they measure, and where their limits lie.',
            icon: <LineChart size={26} strokeWidth={1.75} />
        },
        {
            title: 'Risk management',
            desc: 'Position sizing, margin and drawdowns, and why controlling risk comes before chasing returns.',
            icon: <ShieldCheck size={26} strokeWidth={1.75} />
        }
    ]

    return (
        <section className="learning section-padding">
            <div className="container">
                <div className="section-head">
                    <p className="eyebrow">What we cover</p>
                    <h2 className="section-title">A structured path through the market</h2>
                    <p className="section-sub">
                        Six areas, taught in order, so each topic builds on the one before it.
                    </p>
                </div>

                <div className="learning-grid">
                    {topics.map((topic) => (
                        <div className="learning-card" key={topic.title}>
                            <div className="card-icon">
                                {topic.icon}
                            </div>
                            <h3>{topic.title}</h3>
                            <p>{topic.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Learning
