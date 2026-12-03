import React from 'react'
import marketImg from '../assets/illustrations/market-foundations.svg'
import valuationImg from '../assets/illustrations/valuation.svg'
import optionsImg from '../assets/illustrations/options-fundamentals.svg'
import strategiesImg from '../assets/illustrations/option-strategies.svg'
import technicalImg from '../assets/illustrations/technical-analysis.svg'
import riskImg from '../assets/illustrations/risk-management.svg'

const Learning = () => {
    const topics = [
        {
            title: 'Market foundations',
            desc: 'How exchanges, orders, indices and settlement work, and the key terms every investor meets.',
            image: marketImg
        },
        {
            title: 'Valuation and ratios',
            desc: 'Reading financial statements, PE and PB ratios, WACC and discounted cash flow, with worked examples.',
            image: valuationImg
        },
        {
            title: 'Options fundamentals',
            desc: 'Calls, puts, option pricing, the Greeks and implied volatility, explained from first principles.',
            image: optionsImg
        },
        {
            title: 'Option strategies',
            desc: 'Spreads, straddles and other structures, with the payoff, maximum risk and break-even of each.',
            image: strategiesImg
        },
        {
            title: 'Technical analysis',
            desc: 'Charts, patterns and indicators: what they measure, and where their limits lie.',
            image: technicalImg
        },
        {
            title: 'Risk management',
            desc: 'Position sizing, margin and drawdowns, and why controlling risk comes before chasing returns.',
            image: riskImg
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
                    {topics.map((topic, index) => (
                        <div className="learning-card" key={topic.title}>
                            <div className="learning-card-image">
                                <img src={topic.image} alt="" />
                            </div>
                            <div className="learning-card-body">
                                <span className="learning-card-num">{String(index + 1).padStart(2, '0')}</span>
                                <h3>{topic.title}</h3>
                                <p>{topic.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Learning
