import React from 'react'
import PropTypes from 'prop-types'
// import { graphql, useStaticQuery } from 'gatsby'

import '../assets/scss/main.scss'

const Layout = ({ children, location }) => {

  let content;

  if (location && location.pathname === '/') {
    content = (
      <div>
        {children}
      </div>
    )
  } else {
    content = (
      <div id="wrapper" className="page">
        <div>
          {children}
        </div>
      </div>
    )
  }

  // const data = useStaticQuery(graphql`
  //   query SiteTitleQuery {
  //     site {
  //       siteMetadata {
  //         title
  //       }
  //     }
  //   }
  // `);

  return (
    <>
      {/* <Helmet
        title={data.site.siteMetadata.title}
        meta={[
          { name: 'description', content: 'ZedCode di Alessandro Zandonà e Giovanni Zuolo' },
          { name: 'keywords', content: 'sviluppo web, web app padova, siti web, applicazioni mobile, saas padova' },
          { name: 'viewport', content: 'width=device-width, initial-scale=1' },
          { name: 'author', content: 'Alessandro Zandonà & Giovanni Zuolo' },
        ]}
      >
        <html lang="en" />
      </Helmet> */}
      {content}
    </>
  );
}

Layout.propTypes = {
  children: PropTypes.node.isRequired,
}

export default Layout
