import React from 'react'
import { Link } from 'react-router-dom'
import logoImg from '../assets/logo_copy.png'

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <div className="footer-logo">
                            <span className="footer-logo-mark">
                                <img src={logoImg} alt="" />
                            </span>
                            <span className="footer-wordmark">ShareVix</span>
                        </div>
                        <p>Quantitative options education: understanding the market with logic and insights.</p>
                    </div>
                    <div className="footer-links">
                        <div className="link-group">
                            <h4>Explore</h4>
                            <ul>
                                <li><Link to="/">Home</Link></li>
                                <li><Link to="/calculators">Calculators</Link></li>
                                <li><Link to="/blogs">Blogs</Link></li>
                                <li><Link to="/deepreports">Deep Reports</Link></li>
                                <li><Link to="/contact">Contact Us</Link></li>
                            </ul>
                        </div>
                        <div className="link-group">
                            <h4>Legal</h4>
                            <ul>
                                <li><Link to="/privacy">Privacy Policy</Link></li>
                                <li><Link to="/terms">Terms of Service</Link></li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="footer-disclaimer">
                    <strong>Disclaimer:</strong> ShareVix is not registered with SEBI as an investment
                    adviser or research analyst. All content on this website is for educational purposes
                    only and is not investment advice or a recommendation to buy or sell any security.
                    Investments in the securities market are subject to market risks. Please read all
                    related documents carefully and consult a SEBI-registered adviser before investing.
                </div>

                <div className="footer-bottom">
                    <p>© {new Date().getFullYear()} ShareVix. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
