import React, { useContext, useMemo } from "react";
import { Typography, Grid } from "@mui/material";
import { WizardManagement } from "@components/BookingForm/Wizard";
import CustomInput from "@components/BookingForm/CustomInputs";
import Layout from "@components/BookingForm/Sections/Layout";

const Food = () => {
  const {
    data: { prices },
  } = useContext(WizardManagement);
  const options = useMemo(
    () =>
      prices
        .filter(({ product }) => product.metadata.category === "food")
        .map(({ id, product: { name }, unit_amount }) => ({
          label: name,
          value: id,
          cost: unit_amount,
        })),
    [prices]
  );
  return (
    <Layout defaultValues={{ food: [], allergies: "" }}>
      <Grid container flexDirection={"column"} spacing={2}>
        <Grid item>
          <Typography variant={"h3"}>Food</Typography>
        </Grid>
        <Grid item>
          <CustomInput.CheckboxList name={"food"} options={options} />
        </Grid>
        <Grid item>
          <CustomInput.TextField
            label={"Do you have any allergies?"}
            name={"allergies"}
          />
        </Grid>
      </Grid>
    </Layout>
  );
};

export default Food;
