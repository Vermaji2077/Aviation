import React from 'react';

function About() {
  return (
    <>
      <section className="about_section layout_padding">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 px-0">
              <div className="img_container">
                <div className="img-box">
                  <img src="images/about-img.jpg" alt="About Viseas" />
                </div>
              </div>
            </div>
            <div className="col-lg-6 px-0">
              <div className="detail-box">
                <div className="heading_container">
                  <h2>Who Are We?</h2>
                </div>
                <p>
                  Aviation is a trusted platform dedicated to simplifying the visa selection and application process. Whether you're traveling for work, study, tourism, or business, we provide expert support and up-to-date information to help you choose the right visa and apply with confidence.
                </p>
                <div className="btn-box">
                  <a href="#">Read More</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
