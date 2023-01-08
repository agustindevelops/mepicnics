import React from "react";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import CustomInput from "@components/BookingForm/CustomInputs";
import Layout from "@components/BookingForm/Sections/Layout";
import * as yup from "yup";

const ContactInfo = () => {
  return (
    <Layout defaultValues={defaultValues} validationSchema={schema}>
      <Grid container flexDirection={"column"} spacing={2}>
        <Grid item>
          <Typography variant={"h3"}>Contact Information</Typography>
        </Grid>
        <Grid item container spacing={2}>
          <Grid item xs={12} sm={6}>
            <CustomInput.TextField label={"First Name"} name={"firstName"} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <CustomInput.TextField label={"Last Name"} name={"lastName"} />
          </Grid>
        </Grid>
        <Grid item>
          <CustomInput.TextField label={"Email"} name={"email"} />
        </Grid>
        <Grid item>
          <CustomInput.PhoneNumber name={"phoneNumber"} />
        </Grid>
        <Grid item>
          <CustomInput.PhoneNumber
            name={"phoneNumberConfirmation"}
            label={"Confirm Phone Number"}
          />
        </Grid>
        <Grid item>
          <CustomInput.Radio
            label={"How should we contact you?"}
            name={"contactMethod"}
            options={[
              { label: "Email", value: "email" },
              { label: "Phone (text message)", value: "text" },
              { label: "Phone Call", value: "phoneCall" },
            ]}
          />
        </Grid>
        <Grid item>
          <CustomInput.Radio
            label={"How did you find us?"}
            name={"foundMethod"}
            options={[
              { label: "Instagram", value: "instagram" },
              { label: "Facebook", value: "facebook" },
              { label: "Google", value: "google" },
              { label: "Yelp", value: "yelp" },
              { label: "Other", value: "other" },
            ]}
          />
        </Grid>
      </Grid>
    </Layout>
  );
};

const schema = yup
  .object()
  .shape({
    firstName: yup.string().required(),
    lastName: yup.string().required(),
    email: yup.string().email().required(),
    phoneNumber: yup
      .string()
      .matches(/(?=.*?[A-Z0-9])[A-Z0-9 ()-]+/, "Must be only digits")
      .min(17, "Must be exactly 10 digits")
      .max(17, "Must be exactly 10 digits")
      .required(),
    phoneNumberConfirmation: yup
      .string()
      .oneOf([yup.ref("phoneNumber"), null], "Phone number must match"),
    contactMethod: yup.string().required(),
  })
  .required();

const defaultValues = {
  firstName: "",
  lastName: "",
  email: "",
  phoneNumber: "",
  phoneNumberConfirmation: "",
  contactMethod: "",
  foundMethod: "",
};

export default ContactInfo;
