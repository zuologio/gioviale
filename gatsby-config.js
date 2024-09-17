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
        name: 'gatsby-starter-default',
        short_name: 'starter',
        start_url: '/',
        background_color: '#663399',
        theme_color: '#663399',
        display: 'minimal-ui',
        icon: 'src/images/logo.png', // This path is relative to the root of the site.
      },
    },
    {
      resolve: "gatsby-plugin-google-tagmanager",
      options: {
        id: "GTM-M8574SMS",
        includeInDevelopment: true, // Set to true if you want to include GTM in development
        defaultDataLayer: { platform: "gatsby" },
        // Specify optional GTM environment details
        gtmAuth: "YOUR_GOOGLE_TAGMANAGER_ENVIRONMENT_AUTH_STRING",
        gtmPreview: "YOUR_GOOGLE_TAGMANAGER_ENVIRONMENT_PREVIEW_NAME",
        dataLayerName: "YOUR_DATA_LAYER_NAME",
        routeChangeEventName: "YOUR_ROUTE_CHANGE_EVENT_NAME",
      },
    },
    'gatsby-plugin-sass',
  ],
}
