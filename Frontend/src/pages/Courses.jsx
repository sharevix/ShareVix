import React from 'react'
import { useSEO } from '../lib/seo'

function Courses() {
  useSEO({ title: 'Courses', description: 'ShareVix courses on the mathematics of options trading.', path: '/courses' })
  return (
    <div className="courses-page">
      <h1>Courses</h1>
      <p>Explore our comprehensive courses.</p>
      {/* Add course content here */}
    </div>
  )
}

export default Courses
