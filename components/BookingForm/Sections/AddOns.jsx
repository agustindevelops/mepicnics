import React, { useContext, useMemo } from "react";
import { Typography, Grid } from "@mui/material";
import { WizardManagement } from "@components/BookingForm/Wizard";
import CustomInput from "@components/BookingForm/CustomInputs";
import Layout from "@components/BookingForm/Sections/Layout";

const Addons = () => {
  const {
    data: { prices = [] },
  } = useContext(WizardManagement);
  const options = useMemo(
    () =>
      prices
        .filter(({ product }) => product.metadata.category === "additional")
        .map(({ id, product: { name }, unit_amount }) => ({
          label: name,
          value: id,
          cost: unit_amount,
        })),
    [prices]
  );
  return (
    <Layout defaultValues={{ addons: [] }}>
      <Grid container flexDirection={"column"} spacing={2}>
        <Grid item>
          <Typography variant={"h3"}>Add-Ons</Typography>
        </Grid>
        <Grid item>
          <CustomInput.CheckboxList name={"addons"} options={options} />
        </Grid>
      </Grid>
    </Layout>
  );
};

export default Addons;
