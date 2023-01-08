import { Typography, Grid } from "@mui/material";
import CustomInput from "@components/BookingForm/CustomInputs";
import Layout from "@components/BookingForm/Sections/Layout";
import * as yup from "yup";
import React from "react";
import { useFormContext } from "react-hook-form";

const Question = () => {
  return (
    <Layout defaultValues={defaultValues} validationSchema={schema}>
      <Grid container flexDirection={"column"} spacing={2}>
        <Grid item>
          <Typography variant={"h3"}>
            We appreciate your interest in M.E.Picnics
          </Typography>
        </Grid>
        <Questions />
      </Grid>
    </Layout>
  );
};

const Questions = () => {
  const { watch } = useFormContext();
  return (
    <>
      <Grid item>
        <CustomInput.Radio
          label={"How should we contact you?"}
          name={"contactMethod"}
          options={[
            { label: "Email", value: "email" },
            { label: "Phone (text message)", value: "textNumber" },
          ]}
        />
      </Grid>
      <Grid item hidden={watch("contactMethod") !== "email"}>
        <CustomInput.TextField name={"email"} label={`Email`} />
      </Grid>
      <Grid item hidden={watch("contactMethod") !== "textNumber"}>
        <CustomInput.PhoneNumber name={"textNumber"} />
      </Grid>
      <Grid item>
        <CustomInput.TextField name={"question"} label={`Ask away 😊`} />
      </Grid>
    </>
  );
};

const schema = yup.object().shape({
  contactMethod: yup.string().required("Contact Method Required"),
  email: yup
    .string()
    .email()
    .when("contactMethod", {
      is: "email",
      then: yup.string().required("Email Required"),
    }),
  textNumber: yup
    .string()
    .matches(/(?=.*?[A-Z0-9])[A-Z0-9 ()-]+/, "Must be only digits")
    .min(17, "Must be exactly 10 digits")
    .max(17, "Must be exactly 10 digits")
    .when("contactMethod", {
      is: "textNumber",
      then: yup.string().required("Phone Number Required"),
    }),
  question: yup.string().required("Question Required"),
});

const defaultValues = { contactMethod: "", email: "" };

export default Question;
