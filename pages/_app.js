import Head from "next/head";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { CacheProvider } from "@emotion/react";
import createEmotionCache from "../styles/createEmotionCache";
import "../styles/globals.css";
import theme from "../styles/theme";
import Header from "@components/Layout/Header";
import Footer from "@components/Layout/Footer";
import Grid from "@mui/material/Grid";
import { GoogleAnalytics } from "nextjs-google-analytics";

// Client-side cache, shared for the whole session of the user in the browser.
const clientSideEmotionCache = createEmotionCache();

export default function MyApp(props) {
  const { Component, emotionCache = clientSideEmotionCache, pageProps } = props;

  return (
    <CacheProvider value={emotionCache}>
      <Head>
        <title>MEPicnics</title>
        <meta name="viewport" content="initial-scale=1, width=device-width" />
      </Head>
      <ThemeProvider theme={theme}>
        {/* CssBaseline kickstart an elegant, consistent, and simple baseline to build upon. */}
        <CssBaseline />
        <Grid
          container
          flexDirection={"column"}
          justifyContent={"space-between"}
          minHeight={"100vh"}
        >
          <Grid item>
            <Header />
          </Grid>
          <Grid item>
            <GoogleAnalytics trackPageViews />
            <Component {...pageProps} />
          </Grid>
          <Grid item>
            <Footer />
          </Grid>
        </Grid>
      </ThemeProvider>
    </CacheProvider>
  );
}
