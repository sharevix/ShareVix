import React from 'react';
import devanandImg from '../assets/devanand.jpeg';

const AboutOwner = () => {
    const highlights = [
        { value: '10+ years', label: 'Teaching experience' },
        { value: 'M.Tech', label: 'Mechanical Engineering' },
        { value: 'Options', label: 'Pricing models' }
    ];

    return (
        <section className="about-owner section-padding">
            <div className="container">
                <div className="section-head">
                    <p className="eyebrow">About the founder</p>
                    <h2 className="section-title">Who is behind ShareVix</h2>
                </div>

                <div className="founder-card">
                    <div className="founder-photo">
                        <img src={devanandImg} alt="Devanand Gautre" />
                    </div>

                    <div className="founder-text">
                        <h3>Devanand Gautre</h3>
                        <p className="founder-role">Founder, ShareVix</p>

                        <p>
                            Devanand Gautre holds an M.Tech in Mechanical Engineering and has spent
                            more than 10 years teaching IES and GATE aspirants.
                        </p>
                        <p>
                            His work in the market focuses on options, using quantitative pricing
                            models such as Black-Scholes and put-call parity to understand how
                            options are valued.
                        </p>
                        <p>
                            At ShareVix he brings the same structured, step-by-step teaching to the
                            stock market, so that learners can understand concepts and judge them
                            for themselves.
                        </p>

                        <div className="founder-highlights">
                            {highlights.map((h) => (
                                <div className="founder-highlight" key={h.label}>
                                    <div>
                                        <strong>{h.value}</strong>
                                        <span>{h.label}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutOwner;
