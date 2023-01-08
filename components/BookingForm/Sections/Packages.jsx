import React, { useContext, useMemo } from "react";
import { Typography, Grid } from "@mui/material";
import * as yup from "yup";
import { WizardManagement } from "@components/BookingForm/Wizard";
import CustomInput from "@components/BookingForm/CustomInputs";
import Layout from "@components/BookingForm/Sections/Layout";

const Packages = () => {
  const {
    data: { prices },
  } = useContext(WizardManagement);
  const options = useMemo(
    () =>
      prices
        .filter(({ product }) => product.metadata.category === "package")
        .map(({ id, product: { name }, unit_amount }) => ({
          label: name,
          value: id,
          cost: unit_amount,
        })),
    [prices]
  );
  return (
    <Layout defaultValues={defaultValues} validationSchema={schema}>
      <Grid container flexDirection={"column"} spacing={2}>
        <Grid item>
          <Typography variant={"h3"}>Lets Plan a Picnic!</Typography>
        </Grid>
        <Grid item>
          <CustomInput.RadioList name={"package"} options={options} />
        </Grid>
      </Grid>
    </Layout>
  );
};

const defaultValues = { package: "" };

const schema = yup
  .object()
  .shape({
    package: yup.string().required("Please select a package to continue."),
  })
  .required();

export default Packages;
