import React from "react";
import "./Footer.css";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <div className="f-wrapper">
      <div className="paddings innerWidth flexCenter f-container">
        {/* left side */}
        <div className="flexColStart f-left">
          <h2 className="brandName">Snehswapn Developers</h2>
          <span className="secondaryText">
            Our vision is to make all people <br />
            the best place to live for them.
          </span>
        </div>

        {/* right side */}
        <div className="flexColStart f-right">
          <span className="primaryText">Information</span>
          <span className="secondaryText">Jule Solapur, Solapur - 413006</span>
          <div className="flexCenter f-menu">
            <Link to="/properties">Property</Link>
            <Link to="/properties">Services</Link>
            <Link to="/properties">Product</Link>
            <Link to="/properties">About Us</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
