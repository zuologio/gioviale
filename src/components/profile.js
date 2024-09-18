import React, { useState } from 'react';
// import { GatsbyImage, StaticImage } from "gatsby-plugin-image";

function Profile(props) {
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  return (
    <>
      {/* <StaticImage id="logo-image" src="../images/logo.webp" alt="ZedCode" /> */}
      <img
        src={props.img}
        alt={props.name}
        style={{ borderRadius: '100%', padding: '20px', filter: isHovered ? 'grayscale(0%)' : 'grayscale(100%)' }}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      />
    </>
  )
}


export default Profile