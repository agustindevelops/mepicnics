import Layout from "@components/BookingForm/Sections/Layout";
import { Grid, Typography } from "@mui/material";
import CustomInput from "@components/BookingForm/CustomInputs";
import { useContext, useMemo } from "react";
import { productByCategoryName } from "@utilities/array/filter";
import { pricesToProduct } from "@utilities/array/map";
import { WizardManagement } from "@components/BookingForm/Wizard";

const Template = ({
  title,
  name,
  type,
  defaultValues = { [name]: type === "RadioList" ? "" : [] },
  schema,
  children,
}) => {
  const {
    data: { prices },
  } = useContext(WizardManagement);

  const Component = CustomInput[type];

  const options = useMemo(
    () => prices.filter(productByCategoryName(name)).map(pricesToProduct),
    [prices]
  );

  return (
    <Layout defaultValues={defaultValues} validationSchema={schema}>
      <Grid container flexDirection={"column"} spacing={2}>
        <Grid item>
          <Typography variant={"h3"}>{title}</Typography>
        </Grid>
        <Grid item>
          <Component name={name} options={options} />
        </Grid>
        {children}
      </Grid>
    </Layout>
  );
};

export default Template;
