import PropTypes from 'prop-types'
import React from 'react'
import logo from '../images/logo.png'

const Header = props => (
  <header id="header" style={props.timeout ? { display: 'none' } : {}}>
    <div className="logo">
      {/* <span className="icon fa-diamond"></span> */}
      <img id="logo-image" src={logo} alt="logo"></img>
    </div>
    <div className="content">
      <div className="inner">
        <h1>ZedCode</h1>
        <p>
          La tua visione è la nostra missione. Siamo connessi con te per creare&nbsp; 
          <br />
          soluzioni web innovative e personalizzate, con professionalità e passione
        </p>
      </div>
    </div>
    <nav>
      <ul>
        {/* <li>
          <button
            onClick={() => {
              props.onOpenArticle('intro')
            }}
          >
            Intro
          </button>
        </li> */}
        <li>
          <button
            onClick={() => {
              props.onOpenArticle('work')
            }}
          >
            Cosa facciamo
          </button>
        </li>
        <li>
          <button
            onClick={() => {
              props.onOpenArticle('about')
            }}
          >
            Chi siamo
          </button>
        </li>
        <li>
          <button
            onClick={() => {
              props.onOpenArticle('contact')
            }}
          >
            Contattaci
          </button>
        </li>
      </ul>
    </nav>
  </header>
)

Header.propTypes = {
  onOpenArticle: PropTypes.func,
  timeout: PropTypes.bool,
}

export default Header
