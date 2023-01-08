import React, { useContext, useMemo } from "react";
import { Typography, Grid } from "@mui/material";
import { WizardManagement } from "@components/BookingForm/Wizard";
import CustomInput from "@components/BookingForm/CustomInputs";
import Layout from "@components/BookingForm/Sections/Layout";
import * as yup from "yup";

const Location = () => {
  const {
    data: { prices },
  } = useContext(WizardManagement);
  const options = useMemo(
    () =>
      prices
        .filter(({ product }) => product.metadata.category === "location")
        .map(({ id, product: { name }, unit_amount }) => ({
          label: name,
          value: id,
          cost: unit_amount,
        })),
    [prices]
  );
  return (
    <Layout defaultValues={{ location: "" }} validationSchema={schema}>
      <Grid container flexDirection={"column"} spacing={2}>
        <Grid item>
          <Typography variant={"h3"}>Location, Location, Location</Typography>
        </Grid>
        <Grid item>
          <CustomInput.RadioList name={"location"} options={options} />
        </Grid>
      </Grid>
    </Layout>
  );
};

const schema = yup
  .object()
  .shape({
    location: yup.string().required("Please pick a lcation to continue."),
  })
  .required();

export default Location;
