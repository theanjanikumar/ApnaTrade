import React from "react";

function Hero() {
  return (
    <div className="container">
      <div className="row p-5 mt-5 mb-5">
        <h1 className="fs-2 text-center">
          We pioneered the discount broking model in India. <br />
          Now, we are breaking ground with our technology.
        </h1>
      </div>

      <div
        className="row p-5 mt-5 border-top text-muted"
        style={{ lineHeight: "1.8", fontSize: "1.2em" }}
      >
        <div className="col">
          <p class="text-center">
            <b>Educational Project Disclaimer:</b>
          </p>

          <p>
            This website is a Zerodha-inspired clone developed solely for
            educational and learning purposes as part of a web development
            project. The objective of this project is to practice UI/UX design,
            frontend and backend development, and understand how modern trading
            platforms work.
          </p>

          <p>
            This is not an official Zerodha platform and has no connection or
            affiliation with Zerodha or any financial institution.
          </p>

          <p>
            No real trading, investment, or financial transactions occur on this
            website. All data used is dummy or simulated.
          </p>

          <p>
            This project is strictly intended for demonstration and academic use
            only.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
