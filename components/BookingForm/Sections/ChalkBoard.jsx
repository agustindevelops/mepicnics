import { Typography, Grid } from "@mui/material";
import CustomInput from "@components/BookingForm/CustomInputs";
import Layout from "@components/BookingForm/Sections/Layout";
import * as yup from "yup";

const ChalkBoard = () => {
  return (
    <Layout defaultValues={defaultValues} validationSchema={schema}>
      <Grid container flexDirection={"column"} spacing={2}>
        <Grid item>
          <Typography variant={"h3"}>
            Do you want a special message on your chalk board?
          </Typography>
        </Grid>
        <Grid item>
          <CustomInput.TextField
            name={"chalkBoard"}
            label={`Write your message below (short and sweet please :)`}
          />
        </Grid>
        <Grid item>
          <CustomInput.TextField
            name={"comments"}
            label={"Any other comments and/or questions?"}
          />
        </Grid>
      </Grid>
    </Layout>
  );
};

const schema = yup
  .object()
  .shape({
    chalkBoard: yup.string().max(50),
  })
  .required();

const defaultValues = { chalkBoard: "", comments: "" };

export default ChalkBoard;
