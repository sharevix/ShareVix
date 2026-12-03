import React, { useMemo, useState } from 'react'
import { Sigma, Scale, Layers, Activity } from 'lucide-react'
import { blackScholes, impliedVol, putCallParity, butterflyCheck, yearsFromDays } from '../lib/quant'

const fmt = (v, d = 2) =>
    v === null || v === undefined || Number.isNaN(v)
        ? '—'
        : Number(v).toLocaleString('en-IN', { minimumFractionDigits: d, maximumFractionDigits: d })

const Field = ({ label, value, onChange, step = 'any', suffix }) => (
    <label className="calc-field">
        <span>{label}</span>
        <div className="calc-input">
            <input type="number" step={step} value={value}
                onChange={(e) => onChange(e.target.value === '' ? '' : Number(e.target.value))} />
            {suffix && <em>{suffix}</em>}
        </div>
    </label>
)

const Out = ({ label, value, tone }) => (
    <div className={`calc-out ${tone || ''}`}>
        <span>{label}</span>
        <strong>{value}</strong>
    </div>
)

/* 1. Black-Scholes price and Greeks */
const BlackScholesCalc = () => {
    const [v, setV] = useState({ S: 25000, K: 25000, days: 7, iv: 12, r: 6.5, q: 0 })
    const set = (k) => (x) => setV({ ...v, [k]: x })
    const res = useMemo(() => blackScholes({
        S: +v.S, K: +v.K, T: yearsFromDays(+v.days), r: +v.r / 100, sigma: +v.iv / 100, q: +v.q / 100
    }), [v])
    return (
        <div className="calc-body">
            <div className="calc-inputs">
                <Field label="Spot price (S)" value={v.S} onChange={set('S')} />
                <Field label="Strike (K)" value={v.K} onChange={set('K')} />
                <Field label="Days to expiry" value={v.days} onChange={set('days')} />
                <Field label="Volatility (σ)" value={v.iv} onChange={set('iv')} suffix="%" />
                <Field label="Interest rate (r)" value={v.r} onChange={set('r')} suffix="%" />
                <Field label="Dividend yield (q)" value={v.q} onChange={set('q')} suffix="%" />
            </div>
            <div className="calc-results">
                <div className="calc-formula">C = S·e<sup>−qT</sup>·N(d₁) − K·e<sup>−rT</sup>·N(d₂)</div>
                <div className="calc-out-grid">
                    <Out label="Call price" value={res ? fmt(res.call) : '—'} tone="big" />
                    <Out label="Put price" value={res ? fmt(res.put) : '—'} tone="big" />
                    <Out label="d₁" value={res ? fmt(res.d1, 4) : '—'} />
                    <Out label="d₂" value={res ? fmt(res.d2, 4) : '—'} />
                    <Out label="Delta (call / put)" value={res ? `${fmt(res.deltaCall, 3)} / ${fmt(res.deltaPut, 3)}` : '—'} />
                    <Out label="Gamma" value={res ? fmt(res.gamma, 6) : '—'} />
                    <Out label="Theta per day (call / put)" value={res ? `${fmt(res.thetaCall)} / ${fmt(res.thetaPut)}` : '—'} />
                    <Out label="Vega per 1% vol" value={res ? fmt(res.vega) : '—'} />
                </div>
            </div>
        </div>
    )
}

/* 2. Put-call parity */
const ParityCalc = () => {
    const [v, setV] = useState({ C: 300, P: 180, S: 25000, K: 24900, days: 4, r: 6.5 })
    const set = (k) => (x) => setV({ ...v, [k]: x })
    const res = useMemo(() => putCallParity({
        C: +v.C, P: +v.P, S: +v.S, K: +v.K, T: yearsFromDays(+v.days), r: +v.r / 100
    }), [v])
    const dev = res.deviation
    const verdict = Math.abs(dev) < 0.5
        ? 'Prices are in line with put-call parity.'
        : dev > 0
            ? `Calls are priced ${fmt(dev)} points above parity relative to puts. A conversion (buy underlying, buy put, sell call) would capture this before costs.`
            : `Calls are priced ${fmt(-dev)} points below parity relative to puts. A reversal (sell underlying, sell put, buy call) would capture this before costs.`
    return (
        <div className="calc-body">
            <div className="calc-inputs">
                <Field label="Call premium (C)" value={v.C} onChange={set('C')} />
                <Field label="Put premium (P)" value={v.P} onChange={set('P')} />
                <Field label="Spot price (S)" value={v.S} onChange={set('S')} />
                <Field label="Strike (K)" value={v.K} onChange={set('K')} />
                <Field label="Days to expiry" value={v.days} onChange={set('days')} />
                <Field label="Interest rate (r)" value={v.r} onChange={set('r')} suffix="%" />
            </div>
            <div className="calc-results">
                <div className="calc-formula">C − P = S − K·e<sup>−rT</sup></div>
                <div className="calc-out-grid">
                    <Out label="Discounted strike K·e⁻ʳᵀ" value={fmt(res.discountedK)} />
                    <Out label="Theoretical C − P" value={fmt(res.theoretical)} />
                    <Out label="Market C − P" value={fmt(res.market)} />
                    <Out label="Deviation" value={`${dev >= 0 ? '+' : ''}${fmt(dev)}`}
                        tone={Math.abs(dev) < 0.5 ? 'big' : 'big warn'} />
                </div>
                <p className="calc-verdict">{verdict}</p>
                <p className="calc-caveat">Use bid and ask prices, not last traded prices. Brokerage, taxes, margin,
                    dividends and execution can remove a small deviation. For learning only.</p>
            </div>
        </div>
    )
}

/* 3. Butterfly (convexity) check */
const ButterflyCalc = () => {
    const [v, setV] = useState({ k1: 24950, step: 50, lower: 182, middle: 150, upper: 115 })
    const set = (k) => (x) => setV({ ...v, [k]: x })
    const res = butterflyCheck({ lower: +v.lower, middle: +v.middle, upper: +v.upper })
    return (
        <div className="calc-body">
            <div className="calc-inputs">
                <Field label="Lowest strike" value={v.k1} onChange={set('k1')} />
                <Field label="Strike gap" value={v.step} onChange={set('step')} />
                <Field label={`Premium at ${(+v.k1).toLocaleString('en-IN')}`} value={v.lower} onChange={set('lower')} />
                <Field label={`Premium at ${(+v.k1 + +v.step).toLocaleString('en-IN')}`} value={v.middle} onChange={set('middle')} />
                <Field label={`Premium at ${(+v.k1 + 2 * +v.step).toLocaleString('en-IN')}`} value={v.upper} onChange={set('upper')} />
            </div>
            <div className="calc-results">
                <div className="calc-formula">C<sub>middle</sub> ≤ (C<sub>lower</sub> + C<sub>upper</sub>) ÷ 2</div>
                <div className="calc-out-grid">
                    <Out label="Average of outer strikes" value={fmt(res.average)} />
                    <Out label="Middle strike premium" value={fmt(res.middle)} />
                    <Out label="Excess over average" value={`${res.excess >= 0 ? '+' : ''}${fmt(res.excess)}`}
                        tone={res.violates ? 'big warn' : 'big'} />
                </div>
                <p className="calc-verdict">
                    {res.violates
                        ? `The middle premium is ${fmt(res.excess)} above the average. A long butterfly (buy 1 lower, sell 2 middle, buy 1 upper) would receive a net credit, a possible butterfly arbitrage before costs.`
                        : 'The middle premium is at or below the average, so the prices respect convexity.'}
                </p>
                <p className="calc-caveat">Strikes must be equally spaced, with the same expiry and option type.
                    Check executable bid and ask prices. For learning only.</p>
            </div>
        </div>
    )
}

/* 4. Implied volatility */
const IVCalc = () => {
    const [v, setV] = useState({ price: 180, type: 'call', S: 25000, K: 25000, days: 7, r: 6.5 })
    const set = (k) => (x) => setV({ ...v, [k]: x })
    const iv = useMemo(() => impliedVol({
        price: +v.price, S: +v.S, K: +v.K, T: yearsFromDays(+v.days), r: +v.r / 100, type: v.type
    }), [v])
    return (
        <div className="calc-body">
            <div className="calc-inputs">
                <label className="calc-field">
                    <span>Option type</span>
                    <div className="calc-toggle">
                        {['call', 'put'].map((t) => (
                            <button type="button" key={t} className={v.type === t ? 'on' : ''}
                                onClick={() => setV({ ...v, type: t })}>{t === 'call' ? 'Call (CE)' : 'Put (PE)'}</button>
                        ))}
                    </div>
                </label>
                <Field label="Option price" value={v.price} onChange={set('price')} />
                <Field label="Spot price (S)" value={v.S} onChange={set('S')} />
                <Field label="Strike (K)" value={v.K} onChange={set('K')} />
                <Field label="Days to expiry" value={v.days} onChange={set('days')} />
                <Field label="Interest rate (r)" value={v.r} onChange={set('r')} suffix="%" />
            </div>
            <div className="calc-results">
                <div className="calc-formula">Find σ such that BS(σ) = market price</div>
                <div className="calc-out-grid">
                    <Out label="Implied volatility" value={iv ? `${fmt(iv * 100)}%` : 'Outside bounds'} tone="big" />
                    <Out label="Expected 1-day move (±1σ)" value={iv ? fmt((+v.S) * iv * Math.sqrt(1 / 365)) : '—'} />
                    <Out label={`Expected move to expiry (±1σ)`} value={iv ? fmt((+v.S) * iv * Math.sqrt(yearsFromDays(+v.days))) : '—'} />
                </div>
                <p className="calc-caveat">Solved by bisection on the Black-Scholes model. "Outside bounds" means the
                    price breaks a no-arbitrage limit, which is itself worth checking.</p>
            </div>
        </div>
    )
}

const TABS = [
    { id: 'bs', label: 'Black-Scholes', icon: <Sigma size={18} />, el: <BlackScholesCalc /> },
    { id: 'pcp', label: 'Put-call parity', icon: <Scale size={18} />, el: <ParityCalc /> },
    { id: 'fly', label: 'Butterfly arbitrage', icon: <Layers size={18} />, el: <ButterflyCalc /> },
    { id: 'iv', label: 'Implied volatility', icon: <Activity size={18} />, el: <IVCalc /> }
]

const Calculators = ({ standalone = false }) => {
    const [tab, setTab] = useState('bs')
    const active = TABS.find((t) => t.id === tab)
    return (
        <section className={`calculators section-padding${standalone ? ' calculators-page' : ''}`} id="calculators">
            <div className="container">
                <div className="section-head">
                    <p className="eyebrow">ShareVix calculators</p>
                    {standalone
                        ? <h1 className="section-title">Quant calculators for option traders</h1>
                        : <h2 className="section-title">Check the mathematics yourself</h2>}
                    <p className="section-sub">
                        The same models we teach, running live in your browser. Change any input and every
                        value recalculates instantly.
                    </p>
                </div>
                <div className="calc-card">
                    <div className="calc-tabs" role="tablist">
                        {TABS.map((t) => (
                            <button type="button" role="tab" key={t.id} aria-selected={tab === t.id}
                                className={tab === t.id ? 'active' : ''} onClick={() => setTab(t.id)}>
                                {t.icon}{t.label}
                            </button>
                        ))}
                    </div>
                    {active.el}
                </div>
            </div>
        </section>
    )
}

export default Calculators
