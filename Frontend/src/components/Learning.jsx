import React from 'react'
import optionsImg from '../assets/illustrations/options-fundamentals.svg'
import greeksImg from '../assets/illustrations/greeks-iv.svg'
import chainImg from '../assets/illustrations/option-chain.svg'
import strategiesImg from '../assets/illustrations/option-strategies.svg'
import riskImg from '../assets/illustrations/risk-management.svg'
import technicalImg from '../assets/illustrations/technical-analysis.svg'

const Learning = () => {
    const topics = [
        {
            title: 'Option basics',
            desc: 'Calls and puts, strikes, premiums, expiry and moneyness: the building blocks of every trade.',
            image: optionsImg
        },
        {
            title: 'Greeks and implied volatility',
            desc: 'Delta, gamma, theta and vega, and how volatility shapes the price of an option.',
            image: greeksImg
        },
        {
            title: 'Option chain and open interest',
            desc: 'Reading the option chain, open interest and put-call ratio, and what they can and cannot tell you.',
            image: chainImg
        },
        {
            title: 'Option strategies',
            desc: 'Spreads, straddles, strangles and condors, with the payoff, risk and breakeven of each.',
            image: strategiesImg
        },
        {
            title: 'Risk and position sizing',
            desc: 'Margin, lot sizes, stop-losses and drawdowns, and why risk control comes before returns.',
            image: riskImg
        },
        {
            title: 'Market and technical foundations',
            desc: 'Indices, price action and indicators, used as context for options decisions.',
            image: technicalImg
        }
    ]

    return (
        <section className="learning section-padding">
            <div className="container">
                <div className="section-head">
                    <p className="eyebrow">What we cover</p>
                    <h2 className="section-title">A complete path through options trading</h2>
                    <p className="section-sub">
                        Six areas, taught in order, from the first call option to managing a full position.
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
