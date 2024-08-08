import React from 'react'
import PropTypes from 'prop-types'

const Footer = (props) => (
    <footer id="footer" style={props.timeout ? {display: 'none'} : {}}>
        <p className="copyright">&copy; Connessi.One di <a href="https://html5up.net">Alessandro Zandonà</a> & <a href="https://www.gatsbyjs.org/">Giovanni Zuolo</a></p>
    </footer>
)

Footer.propTypes = {
    timeout: PropTypes.bool
}

export default Footer
