import React, { useEffect, useMemo, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { useSelector } from "react-redux";
import { selectIsDark } from "../../appstore/slices/uiSlice";

const ParticlesBackground = () => {
  const [init, setInit] = useState(false);
  const isDark = useSelector(selectIsDark);

  const backgroundColor = isDark ? "#191e24" : "#f9fbfd"; // dark blue or near white
  const particleColor = isDark ? "#00ffff" : "#00ffff";   
  const linkColor = isDark ? "#bbbbbb" : "#66cccc";        

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => setInit(true));
  }, []);

  const particlesLoaded = (container) => {
    console.log("Particles container loaded:", container);
  };

  const options = useMemo(() => ({
    background: {
      color: { value: backgroundColor },
    },
    fpsLimit: 120,
    fullScreen: { enable: true, zIndex: 0 },
    detectRetina: true,
    interactivity: {
      detectsOn: "window",
      events: {
        // onClick: { enable: true, mode: "push" },
        onHover: { enable: true, mode: "repulse" },
        resize: true,
      },
      modes: {
        push: { quantity: 4 },
        repulse: { distance: 70, duration: 0.4 },
      },
      parallax: { enable: true, force: 10, smooth: 10 },
    },
    particles: {
      color: { value: particleColor },
      links: {
        color: linkColor,
        distance: 350,
        enable: true,
        opacity: 0.4,
        width: 1,
      },
      move: {
        enable: true,
        speed: 2,
        outModes: { default: "out" },
      },
      number: {
        density: { enable: true, area: 400 },
        value: 100,
      },
      opacity: { value: 0.5 },
      shape: { type: "circle" },
      size: { value: { min: 1, max: 9 } },
    },
    zLayers: 100,
  }), [backgroundColor, particleColor, linkColor]);

  return init ? (
    <Particles id="tsparticles" options={options} particlesLoaded={particlesLoaded} />
  ) : null;
};

export default ParticlesBackground;
