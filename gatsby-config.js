module.exports = {
  siteMetadata: {
    title: 'ZedCode',
    author: 'Alessandro Zandonà & Giovanni Zuolo',
    description: 'Freelance Web Developers based in Padua, Italy',
  },
  plugins: [
    'gatsby-plugin-react-helmet',
    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: 'ZedCode',
        short_name: 'ZedCode',
        start_url: '/',
        background_color: '#292B2F',
        theme_color: '#663399',
        display: 'standalone',
        // display: 'minimal-ui',
        icon: 'src/images/logo.webp', // This path is relative to the root of the site.
      },
    },
    {
      resolve: "gatsby-plugin-google-tagmanager",
      options: {
        id: "GTM-M8574SMS",
        includeInDevelopment: false, // Set to true if you want to include GTM in development
        defaultDataLayer: { platform: "gatsby" },
      },
    },
    'gatsby-plugin-sass',
    'gatsby-plugin-offline',
    'gatsby-plugin-image',
    'gatsby-plugin-sharp',
    'gatsby-transformer-sharp',
  ],
}
