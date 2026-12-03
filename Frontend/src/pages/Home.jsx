import React from 'react'
import Hero from '../components/Hero'
import Difference from '../components/Difference'
import Learning from '../components/Learning'
import Calculators from '../components/Calculators'
import TerminalShowcase from '../components/TerminalShowcase'
import Approach from '../components/Approach'
import LatestArticles from '../components/LatestArticles'
import TradingTips from '../components/TradingTips'
import AboutOwner from '../components/AboutOwner'

function Home() {
  return (
    <div className="home">
      <Hero />
      <Difference />
      <Learning />
      <Calculators />
      <TerminalShowcase />
      <LatestArticles />
      <Approach />
      <TradingTips />
      <AboutOwner />
    </div>
  )
}

export default Home
