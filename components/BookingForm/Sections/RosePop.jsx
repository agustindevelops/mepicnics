import { Typography, Grid } from "@mui/material";
import CustomInput from "@components/BookingForm/CustomInputs";
import Layout from "@components/BookingForm/Sections/Layout";
import * as yup from "yup";

const RosePop = () => {
  return (
    <Layout defaultValues={defaultValues} validationSchema={schema}>
      <Grid container flexDirection={"column"} spacing={2}>
        <Grid item>
          <Typography variant={"h3"}>
            Do You Want Your Initials on Your Rosé Pop?
          </Typography>
        </Grid>
        <Grid item>
          <CustomInput.Radio
            name={"roseMessage"}
            label={`Write your message below (short and sweet please :)`}
            options={[
              { label: "LOVE", value: "LOVE" },
              { label: "I Love You", value: "I Love You" },
            ]}
          />
        </Grid>
        <Grid item>
          <Grid container justifyContent={"space-around"}>
            <Grid item xs={5}>
              <CustomInput.TextField
                name={"firstInitial"}
                label={`1st Initials`}
                inputProps={{ maxLength: 2 }}
              />
            </Grid>
            <Grid item xs={2}>
              <Typography variant={"h3"} textAlign={"center"}>
                ♥
              </Typography>
            </Grid>
            <Grid item xs={5}>
              <CustomInput.TextField
                name={"secondInitial"}
                label={`2nd Initials`}
                inputProps={{ maxLength: 2 }}
              />
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </Layout>
  );
};

const schema = yup
  .object()
  .shape({
    roseMessage: yup.string().required(),
  })
  .required();

const defaultValues = {
  roseMessage: "",
  firstInitial: "",
  secondInitial: "",
};

export default RosePop;
