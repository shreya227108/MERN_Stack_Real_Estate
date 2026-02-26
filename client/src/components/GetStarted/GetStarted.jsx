import React, { useState } from "react";
import "./GetStarted.css";

const GetStarted = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    alert("Thank you! Your message has been submitted.");
    setIsOpen(false);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div id="get-started" className="g-wrapper">
      <div className="paddings innerWidth g-container">
        <div className="flexColCenter inner-container">
          <span className="primaryText">
            Get started with Snehswapn Developers
          </span>
          <span className="secondaryText">
            Subscribe and find super attractive price quotes from us.
            <br />
            Find your residence soon
          </span>
          <button className="button" onClick={() => setIsOpen(true)}>
            Get Started
          </button>
        </div>
      </div>

      {/* Contact Modal */}
      {isOpen && (
        <div className="contact-modal">
          <div className="contact-modal-content">
            <h2>Contact Snehswapn Developers</h2>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <textarea
                name="message"
                placeholder="Your Message"
                rows="4"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
              <div className="modal-buttons">
                <button type="submit" className="button">
                  Send
                </button>
                <button
                  type="button"
                  className="button cancel"
                  onClick={() => setIsOpen(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default GetStarted;
