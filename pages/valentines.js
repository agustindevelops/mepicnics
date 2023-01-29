import React from "react";
import makeStyles from "@mui/styles/makeStyles";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Layout from "@components/Layout";
import { red } from "@mui/material/colors";
import Button from "@components/Button";

const useStyles = makeStyles((theme) => ({
  header: {
    textAlign: "center",
    padding: theme.spacing(8, 0, 4),
  },
  title: {
    fontWeight: "bold",
    fontSize: "36px",
    marginBottom: theme.spacing(1),
  },
  subTitle: {
    fontWeight: "bold",
    color: red[500],
    fontSize: "18px",
  },
  paragraph: {
    fontSize: "18px",
  },
  main: {
    padding: theme.spacing(8, 0, 6),
  },
  list: {
    listStyle: "disc",
    paddingLeft: theme.spacing(2),
    fontSize: "18px",
  },
  callToAction: {
    display: "flex",
    justifyContent: "center",
    marginTop: theme.spacing(8),
  },
}));

const ValentineSpecial = () => {
  const classes = useStyles();

  return (
    <Layout>
      <header className={classes.header}>
        <Typography variant="h1" className={classes.title}>
          MePicnics Valentine&apos;s Special
        </Typography>
        <Typography variant="h2" className={classes.subTitle}>
          We worry about the details, so you don&apos;t have to! Make
          Valentine&apos;s Day special and book a picnic with us!
        </Typography>
      </header>
      <main className={classes.main}>
        <Container maxWidth="sm">
          <Typography variant="body1" className={classes.paragraph}>
            Celebrate your love this Valentine&apos;s Day with a romantic
            picnic. Our Valentine&apos;s special package includes everything you
            need for a perfect date in San Antonio, TX at beautiful San Pedro
            Spring Park.
          </Typography>
          <ul className={classes.list}>
            <li>Exclusive picnic spot in a romantic setting</li>
            <li>Valentine&apos;s Decor</li>
            <li>Table, Dinnerware, & Glassware</li>
            <li>Curated Snack Board, Ice Bucket & Water</li>
            <li>Grandiose Fresh Floral Arrangement</li>
            <li>Waterfall Table Dècor</li>
            <li>&quot;We&apos;re not really strangers&quot; </li>
            <li>Personalized Chalkboard</li>
            <li>Comfort Basket</li>
            <li>Pillow Seating & Rugs</li>
            <li>Sanitizer & Bug Spray</li>
            <li>Set Up & Clean Up</li>
          </ul>
          <Typography variant="body1" className={classes.paragraph}>
            Make this Valentine&apos;s Day unforgettable with MePicnics. Book
            now and surprise your significant other with a perfect picnic for
            two.
          </Typography>
          <div className={classes.callToAction}>
            <Button.Valentines />
          </div>
        </Container>
      </main>
    </Layout>
  );
};

export default ValentineSpecial;
