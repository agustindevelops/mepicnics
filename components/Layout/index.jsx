import Grid from "@mui/material/Grid";
import SeoHead from "./SeoHead";
import Header from "@components/Layout/Header";
import Footer from "@components/Layout/Footer";

const Layout = ({ children }) => {
  return (
    <>
      <SeoHead />
      <Grid
        container
        flexDirection={"column"}
        justifyContent={"space-between"}
        minHeight={"100vh"}
      >
        <Grid item>
          <Header />
        </Grid>
        <Grid item>{children}</Grid>
        <Grid item>
          <Footer />
        </Grid>
      </Grid>
    </>
  );
};

export default Layout;
