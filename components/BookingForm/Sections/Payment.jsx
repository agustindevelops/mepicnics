import { Typography, Grid } from "@mui/material";
import Layout from "@components/BookingForm/Sections/Layout";
import CustomInput from "@components/BookingForm/CustomInputs";
import * as yup from "yup";

const Payment = () => {
  return (
    <Layout defaultValues={defaultValues} validationSchema={schema}>
      <Grid container flexDirection={"column"} spacing={2}>
        <Grid item>
          <Typography variant={"h3"}>Pay to Book!</Typography>
        </Grid>
        <Grid item>
          <CustomInput.Radio
            label="If there are any issues with weather we will first try to reschedule, or try to move picnic to an indoors location. If you would like to cancel, we will refund you in full up to 7 days before the scheduled picnic. If cancelled after the 7 day period, you will receive only a partial refund of 40% of your total. It will drop to 25% if it's within 3 days or less of your picnic. Once paid, your picnic will be officially booked and you will receive an email with the details of your picnic."
            name={"refundPolicy"}
            options={[
              { label: "I accept terms and payment services", value: "accept" },
            ]}
          />
          <CustomInput.Radio
            label="I acknowledge that in the event any property is damaged during my picnic, I and my guests are responsible for all property damage costs and my own health."
            name={"term"}
            options={[
              { label: "I accept terms and payment services", value: "accept" },
            ]}
          />
          <CustomInput.Checkbox
            label={
              "Do you give us permission to use photos you take for our marketing?"
            }
            name={"photoPermission"}
            options={[{ label: "Sure!", value: "yes" }]}
          />
        </Grid>
      </Grid>
    </Layout>
  );
};

const defaultValues = {
  term: "",
  photoPermission: "",
};

const schema = yup
  .object()
  .shape({
    refundPolicy: yup
      .string()
      .required("Acceptance of therms and payment services required."),
    term: yup
      .string()
      .required("Acceptance of therms and payment services required."),
  })
  .required();

export default Payment;
