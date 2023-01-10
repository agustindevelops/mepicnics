import { Alert, Button, Grid, Typography } from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";
import { displayDate, displayTime } from "@utilities/displayDate";
import _ from "lodash";
import { ErrorMessage } from "@hookform/error-message";

const TimeSelect = ({ name = "", options = [] }) => {
  const {
    setValue,
    trigger,
    control,
    formState: { errors },
  } = useFormContext();
  const thirtySixHoursInMilliseconds = 36 * 60 * 60 * 1000;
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
            <Grid item>
              <Grid container spacing={1}>
                {options.map(({ startTime, endTime, id, isBooked }, i) => {
                  return (
                    <Grid
                      item
                      key={`time-slot-${i}`}
                      xs={12}
                      sm={6}
                      md={4}
                      lg={3}
                    >
                      <Button
                        variant={"contained"}
                        onClick={() => {
                          setValue("timeSlot", id);
                          trigger();
                        }}
                        fullWidth
                        disabled={
                          isBooked ||
                          checkIfTooSoon(
                            new Date(startTime),
                            thirtySixHoursInMilliseconds
                          )
                        }
                        color={field.value === id ? "secondary" : "primary"}
                      >
                        {`${displayDate(startTime)} ${displayTime(
                          startTime,
                          endTime
                        )}`}
                      </Button>
                    </Grid>
                  );
                })}
              </Grid>
            </Grid>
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

const checkIfTooSoon = (date = new Date(), timeRestriction = 0) => {
  const today = new Date();
  const diff = today.getTime() - date.getTime();
  return diff < timeRestriction;
};

export default TimeSelect;
