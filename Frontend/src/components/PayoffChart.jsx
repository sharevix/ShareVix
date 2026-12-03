import React, { useId } from 'react'
import { payoffAt, analyse } from '../data/strategies'

/**
 * Expiry payoff diagram for a set of option legs, drawn as SVG.
 * Profit area is green, loss area is red, with the zero line and optional labels.
 */
const PayoffChart = ({
    legs,
    width = 480,
    height = 240,
    lo = 23300,
    hi = 24700,
    dark = false,
    showLabels = false,
    strokeWidth = 3
}) => {
    const uid = useId().replace(/:/g, '')
    const pad = showLabels ? { l: 16, r: 16, t: 30, b: 36 } : { l: 10, r: 10, t: 14, b: 14 }
    const n = 160
    const xs = Array.from({ length: n + 1 }, (_, i) => lo + ((hi - lo) * i) / n)
    const ys = xs.map((s) => payoffAt(legs, s))
    const maxAbs = Math.max(...ys.map((v) => Math.abs(v)), 1) * 1.15
    const X = (s) => pad.l + ((s - lo) / (hi - lo)) * (width - pad.l - pad.r)
    const Y = (v) => pad.t + (height - pad.t - pad.b) * (0.5 - v / (2 * maxAbs))
    const zero = Y(0)

    const line = xs.map((s, i) => `${i ? 'L' : 'M'}${X(s).toFixed(1)} ${Y(ys[i]).toFixed(1)}`).join(' ')
    const area = (clamp) =>
        `M${X(lo)} ${zero} ` +
        xs.map((s, i) => `L${X(s).toFixed(1)} ${Y(clamp(ys[i])).toFixed(1)}`).join(' ') +
        ` L${X(hi)} ${zero} Z`

    const green = dark ? '#3CC98A' : '#1F9D63'
    const red = dark ? '#F07167' : '#D0574F'
    const axis = dark ? 'rgba(255,255,255,0.35)' : '#9AA8B8'
    const lineColor = dark ? '#FFFFFF' : '#0B2545'
    const labelColor = dark ? '#C9D6E6' : '#5B6573'
    const { breakevens } = analyse(legs)
    const strikes = [...new Set(legs.map((l) => l.strike))]

    return (
        <svg viewBox={`0 0 ${width} ${height}`} className="payoff-chart" role="img"
            aria-label="Option payoff at expiry">
            <defs>
                <linearGradient id={`g${uid}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={green} stopOpacity="0.45" />
                    <stop offset="100%" stopColor={green} stopOpacity="0.08" />
                </linearGradient>
                <linearGradient id={`r${uid}`} x1="0" y1="1" x2="0" y2="0">
                    <stop offset="0%" stopColor={red} stopOpacity="0.45" />
                    <stop offset="100%" stopColor={red} stopOpacity="0.08" />
                </linearGradient>
            </defs>
            {strikes.map((k) => (
                <line key={k} x1={X(k)} x2={X(k)} y1={pad.t} y2={height - pad.b}
                    stroke={axis} strokeWidth="1" strokeDasharray="3 4" />
            ))}
            <path d={area((v) => Math.max(v, 0))} fill={`url(#g${uid})`} />
            <path d={area((v) => Math.min(v, 0))} fill={`url(#r${uid})`} />
            <line x1={pad.l} x2={width - pad.r} y1={zero} y2={zero} stroke={axis} strokeWidth="1.25" />
            <path d={line} fill="none" stroke={lineColor} strokeWidth={strokeWidth}
                strokeLinejoin="round" strokeLinecap="round" />
            {showLabels && breakevens.map((b) => (
                <g key={b}>
                    <circle cx={X(b)} cy={zero} r="5" fill={lineColor} />
                    <text x={X(b)} y={height - 12} textAnchor="middle" fontSize="12"
                        fontWeight="600" fill={labelColor}>BE {b.toLocaleString('en-IN')}</text>
                </g>
            ))}
            {showLabels && (
                <>
                    <text x={pad.l} y={18} fontSize="12" fontWeight="600" fill={green}>Profit</text>
                    <text x={pad.l} y={height - 12} fontSize="12" fontWeight="600" fill={red}>Loss</text>
                </>
            )}
        </svg>
    )
}

export default PayoffChart
