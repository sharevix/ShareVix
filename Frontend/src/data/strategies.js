// Illustrative option strategies on an index trading near 24,000.
// Premiums are hypothetical round numbers, used only to draw payoff shapes for learning.
// qty: +1 = buy, -1 = sell. Payoff is per unit, at expiry.

export const STRATEGIES = [
    {
        id: 'long-call',
        name: 'Long Call',
        view: 'Bullish',
        legs: [{ type: 'call', strike: 24000, premium: 150, qty: 1 }],
        summary: 'Buy a call. Gains if the index rises above strike plus premium.'
    },
    {
        id: 'long-put',
        name: 'Long Put',
        view: 'Bearish',
        legs: [{ type: 'put', strike: 24000, premium: 140, qty: 1 }],
        summary: 'Buy a put. Gains if the index falls below strike minus premium.'
    },
    {
        id: 'bull-call-spread',
        name: 'Bull Call Spread',
        view: 'Moderately bullish',
        legs: [
            { type: 'call', strike: 24000, premium: 180, qty: 1 },
            { type: 'call', strike: 24200, premium: 95, qty: -1 }
        ],
        summary: 'Buy a lower-strike call, sell a higher one. Both profit and loss are capped.'
    },
    {
        id: 'bear-put-spread',
        name: 'Bear Put Spread',
        view: 'Moderately bearish',
        legs: [
            { type: 'put', strike: 24000, premium: 170, qty: 1 },
            { type: 'put', strike: 23800, premium: 90, qty: -1 }
        ],
        summary: 'Buy a higher-strike put, sell a lower one. A defined-risk bearish view.'
    },
    {
        id: 'bull-put-spread',
        name: 'Bull Put Spread',
        view: 'Neutral to bullish',
        legs: [
            { type: 'put', strike: 24000, premium: 170, qty: -1 },
            { type: 'put', strike: 23800, premium: 90, qty: 1 }
        ],
        summary: 'Sell a put, buy a lower put for protection. Collects a net credit.'
    },
    {
        id: 'bear-call-spread',
        name: 'Bear Call Spread',
        view: 'Neutral to bearish',
        legs: [
            { type: 'call', strike: 24000, premium: 180, qty: -1 },
            { type: 'call', strike: 24200, premium: 95, qty: 1 }
        ],
        summary: 'Sell a call, buy a higher call for protection. Collects a net credit.'
    },
    {
        id: 'long-straddle',
        name: 'Long Straddle',
        view: 'Big move expected',
        legs: [
            { type: 'call', strike: 24000, premium: 180, qty: 1 },
            { type: 'put', strike: 24000, premium: 170, qty: 1 }
        ],
        summary: 'Buy a call and a put at the same strike. Needs a large move either way.'
    },
    {
        id: 'iron-condor',
        name: 'Iron Condor',
        view: 'Range-bound',
        legs: [
            { type: 'put', strike: 23600, premium: 40, qty: 1 },
            { type: 'put', strike: 23800, premium: 90, qty: -1 },
            { type: 'call', strike: 24200, premium: 95, qty: -1 },
            { type: 'call', strike: 24400, premium: 45, qty: 1 }
        ],
        summary: 'Two credit spreads on either side. Profits if the index stays in a range.'
    }
]

export const legPayoff = (leg, price) => {
    const intrinsic = leg.type === 'call'
        ? Math.max(price - leg.strike, 0)
        : Math.max(leg.strike - price, 0)
    return leg.qty * (intrinsic - leg.premium)
}

export const payoffAt = (legs, price) =>
    legs.reduce((sum, leg) => sum + legPayoff(leg, price), 0)

// Max profit, max loss and breakevens at expiry, checked across a wide price range.
export const analyse = (legs, lo = 0, hi = 30000) => {
    const step = 5
    let maxP = -Infinity, minP = Infinity
    const breakevens = []
    let prev = payoffAt(legs, lo)
    for (let s = lo; s <= hi; s += step) {
        const p = payoffAt(legs, s)
        maxP = Math.max(maxP, p)
        minP = Math.min(minP, p)
        if ((prev < 0 && p >= 0) || (prev > 0 && p <= 0)) {
            const s0 = s - step
            breakevens.push(Math.round(s0 + (step * -prev) / (p - prev)))
        }
        prev = p
    }
    // Prices cannot fall below zero, so only a slope at the top end is open-ended.
    const edgeSlope = payoffAt(legs, hi) - payoffAt(legs, hi - 100)
    const rightUp = edgeSlope > 0
    const rightDown = edgeSlope < 0
    const net = legs.reduce((sum, leg) => sum - leg.qty * leg.premium, 0)
    return {
        maxProfit: rightUp ? 'Unlimited' : Math.round(maxP),
        maxLoss: rightDown ? 'Unlimited' : Math.round(-minP),
        breakevens,
        net // positive = net credit received, negative = net debit paid
    }
}
