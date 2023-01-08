import { useContext } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import Grid from "@mui/material/Grid";
import * as yup from "yup";
import { WizardManagement } from "@components/BookingForm/Wizard";
import StepperButtons from "./StepperButtons";

const Layout = ({
  defaultValues,
  validationSchema = yup.object().shape({}),
  children,
}) => {
  const { step, setStep, maxStep, formData, setFormData, submitMethod } =
    useContext(WizardManagement);

  const methods = useForm({
    defaultValues: { ...defaultValues, ...formData },
    resolver: yupResolver(validationSchema),
  });
  const onPreviousSelect = () => {
    setFormData(methods.getValues());
    setStep(step - 1);
  };

  const onNextSelect = (data) => {
    setFormData(data);
    setStep(step + 1);
  };
  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(
          step === maxStep ? submitMethod : onNextSelect
        )}
      >
        <Grid container flexDirection={"column"} spacing={5}>
          <Grid item>{children}</Grid>
          <Grid item>
            <StepperButtons
              onPreviousSelect={onPreviousSelect}
              step={step}
              maxStep={maxStep}
            />
          </Grid>
        </Grid>
      </form>
    </FormProvider>
  );
};

export default Layout;
