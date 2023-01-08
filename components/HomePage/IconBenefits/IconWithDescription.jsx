import { Typography, Grid, useTheme } from "@mui/material";
import makeStyles from "@mui/styles/makeStyles";

const IconWithDescription = ({ data }) => {
  const Icon = data.Icon;
  const classes = useStyles();
  return (
    <Grid container className={classes.gridContainer} spacing={2}>
      <Grid item>
        <Typography variant={"h4"} className={classes.title}>
          {data.title}
        </Typography>
      </Grid>
      <Grid item>
        <Icon className={classes.icon} />
      </Grid>
      <Grid item>
        <Typography
          className={classes.content}
          variant={"h6"}
          textAlign={"center"}
        >
          {data.description}
        </Typography>
      </Grid>
    </Grid>
  );
};

const useStyles = makeStyles(() => {
  const theme = useTheme();
  return {
    gridContainer: {
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "flex-start",
    },
    title: { color: theme.palette.common.black },
    icon: { width: 120, height: 120, color: theme.palette.common.black },
    content: { text: "center", color: theme.palette.common.black },
  };
});

export default IconWithDescription;
