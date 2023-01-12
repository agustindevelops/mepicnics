import Layout from "@components/BookingForm/Sections/Layout";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import CustomInput from "@components/BookingForm/CustomInputs";
import { useContext } from "react";
import { WizardManagement } from "@components/BookingForm/Wizard";
import * as yup from "yup";
import CircularProgress from "@mui/material/CircularProgress";

const TimeSlot = () => {
  const {
    data: { times },
  } = useContext(WizardManagement);
  return (
    <Layout defaultValues={{ timeSlot: "" }} validationSchema={schema}>
      <Grid container flexDirection={"column"} spacing={2}>
        <Grid item>
          <Typography variant={"h3"} sx={{ textDecoration: "underline" }}>
            Please Pick Your Time Slot
          </Typography>
        </Grid>
        <Grid item alignSelf={"center"} margin={2}>
          {times.length ? (
            <CustomInput.TimeSelect name={"timeSlot"} options={times} />
          ) : (
            <CircularProgress color="primary" size={"5rem"} />
          )}
        </Grid>
      </Grid>
    </Layout>
  );
};

const schema = yup
  .object()
  .shape({
    timeSlot: yup.string().required(),
  })
  .required();

export default TimeSlot;
