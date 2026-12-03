import React from 'react'
import Calculators from '../components/Calculators'
import { useSEO } from '../lib/seo'

function CalculatorsPage() {
  useSEO({ title: 'Options Calculators: Black-Scholes, Put-Call Parity, Implied Volatility', description: 'Free options calculators: Black-Scholes pricing and Greeks, put-call parity, butterfly arbitrage check and implied volatility solver. For education only.', path: '/calculators' })
  return (
    <div className="calculators-route">
      <Calculators standalone />
    </div>
  )
}

export default CalculatorsPage
