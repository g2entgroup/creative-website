import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const Banner = () => {

    return(
        <section className="banner-one" id="banner" style={{backgroundImage: `url(img/background/banner-bg-1-1.png)`}}>
            <img src="img/shapes/banner-shapes-1-1.png" alt="" className="banner-one__shape-1" />
            <img src="img/shapes/banner-shapes-1-2.png" alt="" className="banner-one__shape-2" />

            <img src="img/shapes/banner-shapes-1-4.png" alt="" className="banner-one__shape-4" />
            <img src="img/shapes/banner-shapes-1-5.png" alt="" className="banner-one__shape-5" />
            <img src="img/shapes/banner-shapes-1-6.png" alt="" className="banner-one__shape-6" />
            <img src="img/shapes/banner-shapes-1-7.png" alt="" className="banner-one__shape-7" />

            <Container>
                <img src="img/shapes/banner-shapes-1-3.png" alt="" className="banner-one__shape-moc-1"/>
                <Row className="align-items-center">
                    <Col lg={7}>
                        <div className="banner-one__content">
                            <p className="banner-one__tag-line">Welcome to Creative<a href="https://news.creativeplatform.xyz/">🎉 Latest News</a></p>
                            <h3>The Stage is <br/><strong>YOURS</strong></h3>
                            <h4 style={{ color: '#fff' }}>Publish content, build community, and unlock new revenue through a suite of creator-owned apps.</h4>
                            <a href="#features" data-target="#features" className="thm-btn banner-one__btn scroll-to-target">Explore More</a>
                        </div>
                    </Col>
                    <Col lg={5} className="mt-4 mt-lg-0">
                        <div className="ratio ratio-16x9 bg-dark">
                            <iframe
                                src="https://www.youtube.com/embed/wezC_WwtT0o?playsinline=1"
                                title="All In (Official Music Video)"
                                allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share"
                                referrerPolicy="strict-origin-when-cross-origin"
                                allowFullScreen
                            />
                        </div>
                        <a
                            className="d-inline-block mt-2 text-white text-decoration-underline"
                            href="https://tv.creativeplatform.xyz/discover/202611302216551184caa996390ef0"
                        >
                            Watch on Creative TV
                        </a>
                    </Col>
                </Row>
            </Container>
        </section>
    )
}
export default Banner;
