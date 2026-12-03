// ShareVix quant helpers: Black-Scholes pricing, Greeks, implied volatility,
// put-call parity and butterfly (convexity) checks. Pure functions, no dependencies.

// Standard normal PDF and CDF. The CDF uses the Abramowitz-Stegun 26.2.17
// approximation (absolute error below 7.5e-8), accurate enough for pricing.
export const npdf = (x) => Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI)

export const ncdf = (x) => {
    if (x < 0) return 1 - ncdf(-x)
    const t = 1 / (1 + 0.2316419 * x)
    const poly = t * (0.319381530 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))))
    return 1 - npdf(x) * poly
}

/**
 * Black-Scholes price and Greeks for a European option.
 * S spot, K strike, T years, r and q continuous rates (decimals), sigma volatility (decimal).
 * Theta is per calendar day; vega and rho are per 1 percentage point.
 */
export const blackScholes = ({ S, K, T, r, sigma, q = 0 }) => {
    if (!(S > 0 && K > 0 && T > 0 && sigma > 0)) return null
    const sqT = Math.sqrt(T)
    const d1 = (Math.log(S / K) + (r - q + 0.5 * sigma * sigma) * T) / (sigma * sqT)
    const d2 = d1 - sigma * sqT
    const dfR = Math.exp(-r * T)
    const dfQ = Math.exp(-q * T)
    const call = S * dfQ * ncdf(d1) - K * dfR * ncdf(d2)
    const put = K * dfR * ncdf(-d2) - S * dfQ * ncdf(-d1)
    const gamma = (dfQ * npdf(d1)) / (S * sigma * sqT)
    const vega = (S * dfQ * npdf(d1) * sqT) / 100
    const common = (-S * dfQ * npdf(d1) * sigma) / (2 * sqT)
    const thetaCall = (common - r * K * dfR * ncdf(d2) + q * S * dfQ * ncdf(d1)) / 365
    const thetaPut = (common + r * K * dfR * ncdf(-d2) - q * S * dfQ * ncdf(-d1)) / 365
    return {
        d1, d2, call, put, gamma, vega,
        deltaCall: dfQ * ncdf(d1),
        deltaPut: dfQ * (ncdf(d1) - 1),
        thetaCall, thetaPut,
        rhoCall: (K * T * dfR * ncdf(d2)) / 100,
        rhoPut: (-K * T * dfR * ncdf(-d2)) / 100
    }
}

/** Implied volatility by bisection. Returns null if the price is outside no-arbitrage bounds. */
export const impliedVol = ({ price, S, K, T, r, q = 0, type = 'call' }) => {
    if (!(price > 0 && S > 0 && K > 0 && T > 0)) return null
    const dfR = Math.exp(-r * T)
    const dfQ = Math.exp(-q * T)
    const lower = type === 'call' ? Math.max(S * dfQ - K * dfR, 0) : Math.max(K * dfR - S * dfQ, 0)
    const upper = type === 'call' ? S * dfQ : K * dfR
    if (price <= lower || price >= upper) return null
    let lo = 1e-4, hi = 5
    for (let i = 0; i < 100; i++) {
        const mid = 0.5 * (lo + hi)
        const res = blackScholes({ S, K, T, r, sigma: mid, q })
        const p = type === 'call' ? res.call : res.put
        if (p > price) hi = mid
        else lo = mid
    }
    return 0.5 * (lo + hi)
}

/**
 * Put-call parity: C - P = S - K * e^(-rT).
 * Returns the theoretical difference, the market difference and the deviation.
 */
export const putCallParity = ({ C, P, S, K, T, r }) => {
    const discountedK = K * Math.exp(-r * T)
    const theoretical = S - discountedK
    const market = C - P
    return { discountedK, theoretical, market, deviation: market - theoretical }
}

/** Butterfly (convexity) check on three equally spaced strikes of the same type and expiry. */
export const butterflyCheck = ({ lower, middle, upper }) => {
    const average = (lower + upper) / 2
    return { average, middle, excess: middle - average, violates: middle > average }
}

export const yearsFromDays = (days) => Math.max(days, 0) / 365
