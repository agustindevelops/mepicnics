import React, { useContext, useMemo } from "react";
import { Typography, Grid } from "@mui/material";
import { WizardManagement } from "@components/BookingForm/Wizard";
import CustomInput from "@components/BookingForm/CustomInputs";
import Layout from "@components/BookingForm/Sections/Layout";

const Drink = () => {
  const {
    data: { prices },
  } = useContext(WizardManagement);
  const options = useMemo(
    () =>
      prices
        .filter(({ product }) => product.metadata.category === "drink")
        .map(({ id, product: { name }, unit_amount }) => ({
          label: name,
          value: id,
          cost: unit_amount,
        })),
    [prices]
  );
  return (
    <Layout defaultValues={{ drink: [] }}>
      <Grid container flexDirection={"column"} spacing={2}>
        <Grid item>
          <Typography variant={"h3"}>Drink</Typography>
        </Grid>
        <Grid item>
          <CustomInput.CheckboxList name={"drink"} options={options} />
        </Grid>
      </Grid>
    </Layout>
  );
};

export default Drink;
