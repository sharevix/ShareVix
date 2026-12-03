import React from 'react'
import { LayoutGrid, Layers, Shield, Sigma, Calculator, Code2 } from 'lucide-react'
import { blackScholes } from '../lib/quant'

// Illustrative option chain generated from Black-Scholes with a simple volatility smile.
// Small deterministic offsets on put mids create the parity deviations shown in the last column.
const S = 24982
const T = 5 / 365
const r = 0.065
const df = Math.exp(-r * T)
const offsets = [0.4, -0.3, 0.2, -2.6, 0.3, -0.2, 0.5, -0.4]
const CHAIN = [24850, 24900, 24950, 25000, 25050, 25100, 25150, 25200].map((K, i) => {
    const m = Math.log(K / S)
    const sigma = 0.12 + 18 * m * m - 0.6 * m
    const bs = blackScholes({ S, K, T, r, sigma })
    const callMid = bs.call
    const putMid = bs.put + offsets[i]
    const spread = 0.5 + Math.abs(m) * 20
    const dev = (callMid - putMid) - (S - K * df)
    return {
        K,
        cBid: callMid - spread / 2, cAsk: callMid + spread / 2,
        pBid: putMid - spread / 2, pAsk: putMid + spread / 2,
        iv: sigma * 100, dev
    }
})
const flagged = CHAIN.reduce((a, b) => (Math.abs(b.dev) > Math.abs(a.dev) ? b : a))
const atm = CHAIN.reduce((a, b) => (Math.abs(b.K - S) < Math.abs(a.K - S) ? b : a))
const n = (v) => v.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

const modules = [
    { icon: <LayoutGrid size={18} />, name: 'Option Chain', desc: 'Every strike at the actual best bid and ask, not last traded price.' },
    { icon: <Layers size={18} />, name: 'Strategy Builder', desc: 'Multi-leg positions with live P&L valued at executable prices.' },
    { icon: <Shield size={18} />, name: 'Hedge', desc: 'Hedge ratios and protective legs worked out from the Greeks.' },
    { icon: <Sigma size={18} />, name: 'Price Greeks', desc: 'Black-76 Greeks and implied volatility solved for every quote.' },
    { icon: <Calculator size={18} />, name: 'SPAN', desc: 'Margin estimated from SPAN risk parameters plus exposure.' },
    { icon: <Code2 size={18} />, name: 'Indicators', desc: 'Sharevix EQ, Universal and Open, written in Pine Script v6.' }
]

const TerminalShowcase = () => (
    <section className="terminal-show section-padding">
        <div className="container terminal-grid">
            <div className="terminal-text">
                <p className="eyebrow">Built in-house</p>
                <h2 className="section-title">Sharevix Terminal</h2>
                <p className="section-sub">
                    We teach with tools we build ourselves. Sharevix Terminal reads the option chain at real
                    bid and ask prices, solves implied volatility and Greeks for every strike, and checks
                    each strike against put-call parity.
                </p>
                <div className="module-grid">
                    {modules.map((m) => (
                        <div className="module" key={m.name}>
                            <span className="module-ico">{m.icon}</span>
                            <div>
                                <strong>{m.name}</strong>
                                <p>{m.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="terminal-window" aria-label="Illustration of the Sharevix Terminal option chain">
                <div className="tw-bar">
                    <span className="dot" /><span className="dot" /><span className="dot" />
                    <span className="tw-title">Sharevix Terminal · Option Chain</span>
                </div>
                <div className="tw-meta">
                    <span>NIFTY</span><span>Spot <b>{S.toLocaleString('en-IN')}</b></span>
                    <span>Expiry 5d</span><span>r 6.5%</span><span className="tw-live">● Illustrative</span>
                </div>
                <div className="tw-table-wrap">
                    <table className="tw-table">
                        <thead>
                            <tr>
                                <th>Call bid</th><th>Call ask</th><th>Strike</th><th>Put bid</th><th>Put ask</th><th>IV</th><th>PCP dev</th>
                            </tr>
                        </thead>
                        <tbody>
                            {CHAIN.map((row) => (
                                <tr key={row.K} className={`${row === atm ? 'atm' : ''} ${row === flagged ? 'flag' : ''}`}>
                                    <td>{n(row.cBid)}</td><td>{n(row.cAsk)}</td>
                                    <td className="k">{row.K.toLocaleString('en-IN')}</td>
                                    <td>{n(row.pBid)}</td><td>{n(row.pAsk)}</td>
                                    <td>{row.iv.toFixed(1)}%</td>
                                    <td className={Math.abs(row.dev) > 1.5 ? 'dev hot' : 'dev'}>
                                        {row.dev >= 0 ? '+' : ''}{row.dev.toFixed(2)}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="tw-foot">
                    Parity scan: strike {flagged.K.toLocaleString('en-IN')} deviates by {flagged.dev >= 0 ? '+' : ''}{flagged.dev.toFixed(2)} points. Check against bid-ask and costs.
                </div>
            </div>
        </div>
    </section>
)

export default TerminalShowcase
