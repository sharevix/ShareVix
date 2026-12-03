import React from 'react'

const Approach = () => {
    const principles = [
        {
            num: '01',
            title: 'Equations before opinions',
            desc: 'Every idea starts as an equation that can be tested on real option prices, not as a view on where the market is going.'
        },
        {
            num: '02',
            title: 'The maths, shown in full',
            desc: 'Formulas are worked through with real numbers, step by step, so you can check every result yourself.'
        },
        {
            num: '03',
            title: 'Education, not advice',
            desc: 'We do not give tips, calls or recommendations. The aim is to help you understand and judge for yourself.'
        }
    ]

    return (
        <section className="approach section-padding">
            <div className="container">
                <div className="section-head">
                    <p className="eyebrow">Our approach</p>
                    <h2 className="section-title">How we teach</h2>
                </div>
                <div className="approach-grid">
                    {principles.map((p) => (
                        <div className="approach-item" key={p.num}>
                            <span className="approach-num">{p.num}</span>
                            <h3>{p.title}</h3>
                            <p>{p.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Approach
