import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import RippleGrid from "./RippleGrid";
import Navbar from "./Navbar";
import "./App.css";
import Footer from "./Footer";
import AboutT from "./AboutT";
import Works from "./Works"

function HeroVideos({ show }) {
  const videos = [
    "/videos/photograph.mp4",
    "/videos/editweb.mp4",
    "/videos/motionweb.mp4",
    "/videos/emotion.mp4",
  ];

  const [videoOrder, setVideoOrder] = useState([0, 1, 2, 3]);
  const [cycling, setCycling] = useState(false);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    if (!show) return;

    // last card starts dropping at 0.45s, drop takes 0.6s -> finishes ~1.05s
    const enterTimer = setTimeout(() => setEntered(true), 500);

    const interval = setInterval(() => {
      setCycling(true);
    }, 3000);

    return () => {
      clearTimeout(enterTimer);
      clearInterval(interval);
    };
  }, [show]);

  const handleCycleEnd = () => {
    setVideoOrder((prev) => [...prev.slice(1), prev[0]]);
    setCycling(false);
  };

  return (
    <div
      className={`hero-videos ${show ? "show" : ""} ${
        entered ? "entered" : ""
      }`}
    >
      {videoOrder.map((videoIndex, position) => (
        <video
          key={videos[videoIndex]}
          src={videos[videoIndex]}
          autoPlay
          muted
          loop
          playsInline
          onAnimationEnd={position === 0 ? handleCycleEnd : undefined}
          className={`hero-video video-position-${position} ${
            cycling && position === 0 ? "video-cycling" : ""
          }`}
        />
      ))}
    </div>
  );
}
function Home() {
  const [heroSplit, setHeroSplit] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setHeroSplit(true);
    }, 1900);

    return () => clearTimeout(timer);
  }, []);
    useEffect(() => {
    if (window.location.hash === "#contact") {
      const target = document.getElementById("contact");
      if (target) {
        // small delay so the page has fully painted before scrolling
        setTimeout(() => {
          target.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    }
  }, []);

  return (
    <div style={{ width: "100%", height: "100%", backgroundColor:"black" }}>
      <div className="page" id="home">
        <section className="herosec">
          <div className="background">
          <RippleGrid gridColor="#FF0000"/>
          </div>
          <Navbar />
          <div className="hero1">
              <div className={`herotext ${heroSplit ? "split" : ""}`}>
                <div className="hero-line">

                  <div className="hero-side hero-left">
                    {"I TURN".split("").map((letter, index) => (
                      <span
                        key={`first-left-${index}`}
                        className="letter"
                        style={{ animationDelay: `${index * 0.05}s` }}
                      >
                        {letter === " " ? "\u00A0" : letter}
                      </span>
                    ))}
                  </div>
                  <div className="hero-side hero-right">
                    {"FOOTAGE".split("").map((letter, index) => (
                      <span
                        key={`first-right-${index}`}
                        className="letter"
                        style={{ animationDelay: `${(index + 7) * 0.05}s` }}
                      >
                        {letter}
                      </span>
                    ))}
                  </div>

                </div>


                <div className="hero-line">

                  <div className="hero-side hero-left2">
                    {"INTO".split("").map((letter, index) => (
                      <span
                        key={`second-${index}`}
                        className="letter"
                        style={{ animationDelay: `${(index + 14) * 0.05}s` }}
                      >
                        {letter}
                      </span>
                    ))}
                  </div>

                  <div className="hero-side hero-right2">
                    {"STORIES.".split("").map((letter, index) => (
                      <span
                        key={`third-${index}`}
                        className="letter redtext"
                        style={{ animationDelay: `${(index + 18) * 0.05}s` }}
                      >
                        {letter}
                      </span>
                    ))}
                  </div>

                </div>

                <HeroVideos show={heroSplit} />

              </div>
            <div className="herosub">
              <p>One Frame at a Time</p>
            </div>
          </div>
        </section>
        <button id="ind-work">
            <NavLink to="/works">VIEW MY WORK</NavLink>
        </button>
        <section id="about">
          <AboutT />
        </section>
        <section id="works">
          <Works />
        </section>
       <Footer />
      </div>
    </div>
  );
}

function App() {
  return <Home />;
}

export default App;