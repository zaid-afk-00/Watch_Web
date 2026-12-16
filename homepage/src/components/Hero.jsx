import React from "react";
import movement from "../assets/movement.mp4";
import dream from "../assets/dream.png";

const Hero = () => {
  return (
    <div>
      <div className="sticky top-19 -mt-4 h-[calc(100svh-4.75rem)] overflow-hidden">
        <video
          src={movement}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-black/50" />
    </div>
  );
};

export default Hero;
