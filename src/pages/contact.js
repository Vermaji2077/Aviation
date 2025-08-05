import React from 'react';

function Contact() {
  return (
    <>
      <section className="contact_section layout_padding">
        <div className="contact_bg_box">
          <img src="images/contact-bg.jpg" alt="" />
        </div>
        <div className="container">
          <div className="heading_container heading_center">
            <h2>Contact Us</h2>
          </div>
          <div className="row">
            <div className="col-md-9 mx-auto">
              <div className="form_container">
                <form>
                  <div className="form-row">
                    <div className="form-group col-md-6">
                      <input type="text" className="form-control" placeholder="First Name" />
                    </div>
                    <div className="form-group col-md-6">
                      <input type="text" className="form-control" placeholder="Last Name" />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group col-md-6">
                      <input type="email" className="form-control" placeholder="Email" />
                    </div>
                    <div className="form-group col-md-6">
                      <input type="text" className="form-control" placeholder="Phone Number" />
                    </div>
                  </div>
                  <div className="form-group">
                    <input type="text" className="message-box" placeholder="Message" />
                  </div>
                  <div className="btn-box">
                    <button type="submit">Submit</button>
                  </div>
                </form>
              </div>
            </div>
          </div>

          {/* Description for map */}
          <p className="text-center mt-4 mb-3" style={{ color: 'white' }}>
            You can visit our office located in Vadodara, Gujarat. Feel free to stop by for personalized visa guidance and support.
          </p>

          {/* Google Map */}
          <div className="row">
            <div className="col-md-12">
              <div style={{ width: "100%", height: "400px" }}>
                <iframe
                  title="Vadodara Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14737.018340798342!2d73.15472715!3d22.3071589!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395fc8d92b2d0b6d%3A0xb5c50f6a5082fc1a!2sVadodara%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1656771234567!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;
