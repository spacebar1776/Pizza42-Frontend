import React from "react";

export const HeroBanner = () => {
  return (
    <div className="hero-banner">
      <div className="hero-banner__logo">
        <img
          className="hero-banner__image"
          src="/company-logo.png"
          alt="Pizza 42"
        />
      </div>

      <h1 className="hero-banner__headline">
        Pizza 42
      </h1>

      <p className="hero-banner__description">
        Authentication using React and Auth0.
      </p>
    </div>
  );
};
