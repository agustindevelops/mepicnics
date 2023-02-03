import Image from "next/image";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import Button from "@components/Button";
import Paper from "@mui/material/Paper";
import useMediaQuery from "@mui/material/useMediaQuery";
import makeStyles from "@mui/styles/makeStyles";
import { red } from "@mui/material/colors";

const Valentine = () => {
  const classes = useStyles();
  const isDesktop = useMediaQuery("(min-width:600px)");
  return (
    <Paper elevation={3}>
      <header className={classes.header}>
        <Image
          src={`/circle-logo.png`}
          loading="lazy"
          width={"200rem"}
          height={"200rem"}
          alt={"m.e.picnics logo"}
          style={{
            borderBottomLeftRadius: 4,
            borderBottomRightRadius: 4,
            width: "20rem",
          }}
        />
        <Typography variant="h1" className={classes.title}>
          Valentine&apos;s Special
        </Typography>
      </header>
      <main className={classes.main}>
        <Container maxWidth="sm">
          <div
            style={{
              textAlign: "center",
              position: "relative",
            }}
          >
            <div
              style={{
                width: isDesktop ? 500 : "100%",
                height: "100%",
                color: "red",
                position: "absolute",
                backgroundColor: "rgb(255, 204, 188)",
                top: isDesktop ? 25 : 10,
                right: isDesktop ? -10 : -10,
              }}
            />
            <Image
              loader={myLoader}
              src="valentine/setup.jpg"
              alt=""
              width={500}
              height={500}
              style={{ display: "block", margin: "auto", textAlign: "center" }}
              loading="lazy"
            />
          </div>
          <Typography variant="h2" className={classes.subTitle}>
            We take care of the details, so you don&apos;t have to! Make
            Valentine&apos;s Day special and book a picnic with us!
          </Typography>
          <Typography variant="body1" className={classes.paragraph}>
            Celebrate your love this Valentine&apos;s Day with a romantic
            picnic. Our Valentine&apos;s special package includes everything you
            need for a perfect date in San Antonio, TX at beautiful San Pedro
            Springs Park.
          </Typography>
          <ul className={classes.list}>
            <li>Valentine&apos;s Decor</li>
            <li>Table, Dinnerware, & Glassware</li>
            <li>Curated Snack Board, Ice Bucket & Water</li>
            <li>Grandiose Fresh Floral Arrangement</li>
            <li>Waterfall Table Dècor</li>
            <li>&quot;We&apos;re not really strangers&quot; card game</li>
            <li>Game basket</li>
            <li>Personalized Chalkboard</li>
            <li>Comfort Basket</li>
            <li>Picnic spot in a romantic setting</li>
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
    </Paper>
  );
};

const myLoader = ({ src, width, quality }) => {
  return `/${src}?w=${width}&q=${quality || 75}`;
};

const useStyles = makeStyles((theme) => ({
  header: {
    textAlign: "center",
    padding: theme.spacing(2, 0, 2),
  },
  title: {
    fontWeight: "bold",
    fontSize: "36px",
  },
  subTitle: {
    fontWeight: "bold",
    color: red[500],
    fontSize: "18px",
    textAlign: "center",
    marginBlock: "2rem",
  },
  paragraph: {
    fontSize: "18px",
  },
  main: {
    padding: theme.spacing(0, 0, 4),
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

export default Valentine;
