import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import figureImg from '../assets/illustrations/worked-example-wacc.png'

const WorkedExample = () => {
    const points = [
        'Every formula explained term by term',
        'Step-by-step calculations with real numbers',
        'Clear charts that show what the numbers mean',
        'The limitations and common mistakes to avoid'
    ]

    return (
        <section className="worked section-padding">
            <div className="container worked-grid">
                <div className="worked-text">
                    <p className="eyebrow">Inside every lesson</p>
                    <h2 className="section-title">Concepts, worked through with numbers</h2>
                    <p className="section-sub">
                        Each topic is broken down into its parts and calculated in full, so the
                        logic behind every result is easy to follow and check.
                    </p>
                    <ul className="worked-list">
                        {points.map((p) => (
                            <li key={p}>
                                <span className="worked-check"><Check size={16} strokeWidth={2.5} /></span>
                                {p}
                            </li>
                        ))}
                    </ul>
                    <Link to="/blogs" className="btn-solid">
                        See an example <ArrowRight size={18} />
                    </Link>
                </div>
                <figure className="worked-figure">
                    <img src={figureImg} alt="Chart showing how a company's WACC of 11.22% is built from equity and debt" />
                </figure>
            </div>
        </section>
    )
}

export default WorkedExample
