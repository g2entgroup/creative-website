import React,{ Component } from 'react';
import Container from 'react-bootstrap/Container'

const CallToAction = () => {
    return (

        <section className="cta-one">
            <Container>
                <div className="cta-one__circle-1"></div>
                <div className="cta-one__circle-2"></div>
                <div className="cta-one__circle-3"></div>
                <div className="cta-one__content text-center">
                    <h3>Try Creative Today &amp; <br/> Experience Endless Possibilities</h3>
                    <p>Discover music, shows, and live streams from independent creators.</p>
                    <a href="https://tv.creativeplatform.xyz/" target="_blank" rel="noopener noreferrer" className="thm-btn cta-one__btn">Explore Creative TV</a>
                </div>
            </Container>
        </section>
    )
}
export default CallToAction;