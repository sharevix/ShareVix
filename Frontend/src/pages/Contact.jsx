import React from 'react'
import ContactUs from '../components/ContactUs'
import { useSEO } from '../lib/seo'

function Contact() {
  useSEO({ title: 'Contact Us', description: 'Contact ShareVix about quantitative options education, calculators, courses and research.', path: '/contact' })
  return (
    <div className="contact-page">
      <ContactUs />
    </div>
  )
}

export default Contact
