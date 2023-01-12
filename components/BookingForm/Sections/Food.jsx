import { Grid } from "@mui/material";
import CustomInput from "@components/BookingForm/CustomInputs";
import Template from "@components/BookingForm/Sections/Template";

const Food = () => {
  return (
    <Template
      title={"Food"}
      name={"food"}
      type={"CheckboxList"}
      defaultValues={{ food: [], allergies: "" }}
    >
      <Grid item>
        <CustomInput.TextField
          label={"Do you have any allergies?"}
          name={"allergies"}
        />
      </Grid>
    </Template>
  );
};
export default Food;
