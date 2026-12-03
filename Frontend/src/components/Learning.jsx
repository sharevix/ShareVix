import React from 'react'

const areas = [
    {
        title: 'Option pricing models',
        desc: 'Black-Scholes and Black-76 derived step by step, and how each input moves the price.',
        visual: <div className="rv-formula">C = S·N(d₁) − K·e<sup>−rT</sup>·N(d₂)</div>
    },
    {
        title: 'Arbitrage and parity',
        desc: 'Put-call parity, conversions and reversals, butterfly and box spreads, read straight off the option chain.',
        visual: <div className="rv-formula">C − P = S − K·e<sup>−rT</sup></div>
    },
    {
        title: 'Volatility and the Greeks',
        desc: 'Implied volatility, the smile, and delta, gamma, theta and vega as derivatives of the pricing model.',
        visual: <div className="rv-formula">Δ = ∂V/∂S &nbsp; Γ = ∂²V/∂S² &nbsp; ν = ∂V/∂σ</div>
    },
    {
        title: 'Indicator code',
        desc: 'Indicators built from option-chain equations in TradingView Pine Script v6, explained line by line.',
        visual: (
            <pre className="rv-code"><span className="c">{'//@version=6'}</span>{'\n'}<span className="k">indicator</span>(<span className="s">"Sharevix EQ"</span>){'\n'}eq1 = (putK - spot) / putPrem * <span className="n">1000</span></pre>
        )
    },
    {
        title: 'Terminals and algorithms',
        desc: 'Python tools that read live option chains at best bid and ask, price strategies and scan for mispricing.',
        visual: (
            <pre className="rv-code"><span className="k">for</span> k <span className="k">in</span> strikes:{'\n'}    dev = (C[k] - P[k]) - (S - k * df){'\n'}    <span className="k">if</span> abs(dev) &gt; cost: flag(k)</pre>
        )
    },
    {
        title: 'Margin and risk mathematics',
        desc: 'SPAN and exposure margin, hedge ratios and position sizing, calculated rather than guessed.',
        visual: <div className="rv-formula">Margin = SPAN + Exposure</div>
    }
]

const Learning = () => (
    <section className="learning section-padding">
        <div className="container">
            <div className="section-head">
                <p className="eyebrow">What we cover</p>
                <h2 className="section-title">Six areas of quantitative options trading</h2>
                <p className="section-sub">
                    From the pricing equation to working code, each area builds on the one before it.
                </p>
            </div>
            <div className="research-grid">
                {areas.map((a, i) => (
                    <div className="research-card" key={a.title}>
                        <div className="research-visual">{a.visual}</div>
                        <div className="research-body">
                            <span className="learning-card-num">{String(i + 1).padStart(2, '0')}</span>
                            <h3>{a.title}</h3>
                            <p>{a.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </section>
)

export default Learning
