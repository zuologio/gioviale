import React from 'react'
import PropTypes from 'prop-types'

const Footer = (props) => (
    <footer id="footer" style={props.timeout ? {display: 'none'} : {}}>
        <p className="copyright">&copy; Connessi.One di <a target='_blank' href="https://www.linkedin.com/in/alessandro-zandona-24884481/" rel="noreferrer">Alessandro Zandonà</a> & <a target='_blank' href="https://www.linkedin.com/in/giovanni-zuolo-62b9b81a/" rel="noreferrer">Giovanni Zuolo</a></p>
    </footer>
)

Footer.propTypes = {
    timeout: PropTypes.bool
}

export default Footer
