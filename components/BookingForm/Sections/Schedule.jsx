import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import CustomInput from "@components/BookingForm/CustomInputs";
import Layout from "@components/BookingForm/Sections/Layout";
import { getSunset } from "sunrise-sunset-js";
import { roundMinutes } from "@utilities/roundMinutes";
import * as yup from "yup";

const Schedule = () => {
  return (
    <Layout
      defaultValues={{ dateAndTime: new Date() }}
      validationSchema={schema}
    >
      <Grid container flexDirection={"column"} spacing={2}>
        <Grid item>
          <Typography variant={"h3"}>Pick a date</Typography>
        </Grid>
        <Grid item>
          <CustomInput.DateAndTime
            name={"dateAndTime"}
            minDate={minDate}
            maxDate={maxDate}
            getMinTime={getEarliestHour}
            getMaxTime={getLatestHour}
            intervals={2}
          />
        </Grid>
      </Grid>
    </Layout>
  );
};

const schema = yup
  .object()
  .shape({
    dateAndTime: yup
      .date()
      .test("min-time", "Please pick a timeslot.", function (value) {
        return value.getHours() >= getEarliestHour();
      })
      .required(),
  })
  .required();

const minDate = new Date().setDate(new Date().getDate() + 2);
const maxDate = new Date().setMonth(new Date().getMonth() + 2);

const getEarliestHour = () => 11;
const getLatestHour = (field) =>
  roundMinutes(getSunset(30.64102, -96.36345, field.value)).getHours() - 2;

export default Schedule;
