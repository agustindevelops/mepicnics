import { Alert, Grid, Typography } from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";
import { displayDate, displayTime } from "@utilities/displayDate";
import _ from "lodash";
import { ErrorMessage } from "@hookform/error-message";
import organizeByDate from "@utilities/organizeByDate";
import Dates from "./Dates";

const TimeSelect = ({ name = "", options = [] }) => {
  const {
    control,
    formState: { errors },
  } = useFormContext();
  const organizedDates = organizeByDate(options);

  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => {
        let datePicked = {};
        if (field.value) {
          datePicked = options.find(({ id }) => id === field.value);
        }
        return (
          <Grid container spacing={2}>
            {organizedDates.map(({ date, times, i }) => (
              <Dates
                date={date}
                times={times}
                field={field}
                key={`${date}-${i}`}
              />
            ))}

            <Grid item hidden={_.isEmpty(datePicked)}>
              <Typography variant={"h4"}>{`${displayDate(
                datePicked.startTime
              )} ${displayTime(
                datePicked.startTime,
                datePicked.endTime
              )}`}</Typography>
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

export default TimeSelect;
