// import React from 'react';

// // Google Tag Manager
// const HeadComponents = [
//   <script key="gtm"
//     src="(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
//       new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
//       j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
//       'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
//       })(window,document,'script','dataLayer','GTM-M8574SMS');" 
//     type="text/javascript">      
//   </script>
// ]

// export const onRenderBody = ({ setPreBodyComponents, setHeadComponents }) => {
//   setHeadComponents(HeadComponents);

//   // Google Tag Manager (noscript)
//   setPreBodyComponents([
//     <noscript key="gtm_body">
//       <iframe src="https://www.googletagmanager.com/ns.html?id=GTM-M8574SMS" height="0" width="0" style={{display:'none', visibility: 'hidden'}}></iframe>
//     </noscript>
//   ]);
// };