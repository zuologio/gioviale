import React from 'react'
import gio from '../images/gio.jpeg'
import ale from '../images/ale.jpeg'
import Profile from './profile'

const WhoWeAre = () => (
  <>
    <h2 className="major">Chi siamo</h2>
    <span className="image main">
      {/* <img
        src={gio}
        alt="Giovanni"
        style={{ borderRadius: '100%', padding: '20px', filter: isHovered ? 'grayscale(0%)' : 'grayscale(100%)' }}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      />
      <img
        src={ale}
        alt="Alessandro"
        style={{ borderRadius: '100%', padding: '20px', filter: isHovered ? 'grayscale(0%)' : 'grayscale(100%)' }}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      /> */}
      <Profile name="Giovanni" img={gio}></Profile>
      <Profile name="Alessandro" img={ale}></Profile>
    </span>
    <p style={{ textAlign: 'justify' }}>
      Siamo Giovanni ed Alessandro, due professionisti che sviluppano soluzioni web presso un'azienda internazionale leader nel settore biomedicale.
      Abbiamo esperienze complementari che ci permettono di affrontare ogni progetto web con una visione a 360 gradi. <br />
      Giovanni, con oltre 15 anni di esperienza nel settore, ha una conoscenza approfondita delle migliori tecnologie e tendenze del mondo web, sapendo trasformare le idee in realtà digitali di qualità.
      Alessandro, sviluppatore da più di 5 anni e con un dottorato di ricerca sull'intelligenza artificiale, porta un approccio innovativo ed analitico, capace di affrontare anche le sfide più complesse. <br />
    </p>
    <p style={{ textAlign: 'justify' }}>
      Insieme, uniamo le nostre forze per offrirti soluzioni complete, innovative e su misura per le tue esigenze.
    </p>
  </>
)


export default WhoWeAre