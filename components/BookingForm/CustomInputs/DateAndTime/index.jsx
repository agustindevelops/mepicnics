import { Alert, Grid } from "@mui/material";
import LocalizationProvider from "@mui/lab/LocalizationProvider";
import AdapterDateFns from "@mui/lab/AdapterDateFns";
import { Controller, useFormContext } from "react-hook-form";
import CustomCalendar from "./CustomCalendar";
import CustomTimeSelectV1 from "./CustomTimeSelectV1";
import { ErrorMessage } from "@hookform/error-message";

const DateAndTime = ({
  name = "",
  minDate = null,
  maxDate = null,
  getMinTime = () => null,
  getMaxTime = () => null,
  intervals = 2,
}) => {
  const {
    control,
    formState: { errors },
  } = useFormContext();
  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => {
        return (
          <Grid container spacing={2} justifyContent={"space-between"}>
            <Grid item>
              <Grid container flexDirection={"row"}>
                <LocalizationProvider dateAdapter={AdapterDateFns}>
                  <CustomCalendar
                    field={field}
                    minDate={minDate}
                    maxDate={maxDate}
                  />
                  <CustomTimeSelectV1
                    field={field}
                    minTime={getMinTime(field)}
                    maxTime={getMaxTime(field)}
                    intervals={intervals}
                  />
                </LocalizationProvider>
              </Grid>
            </Grid>
            <Grid item xs={12}>
              <ErrorMessage
                errors={errors}
                name={name}
                render={({ message }) => (
                  <Alert severity="error">{message}</Alert>
                )}
              />
            </Grid>
          </Grid>
        );
      }}
    />
  );
};

export default DateAndTime;
