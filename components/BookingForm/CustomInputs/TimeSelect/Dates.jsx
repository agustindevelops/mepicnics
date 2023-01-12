import { useFormContext } from "react-hook-form";
import { Box, Button, Grid, Typography } from "@mui/material";
import { displayDate, displayTime } from "@utilities/displayDate";

const Dates = ({ date, times, field }) => {
  const { setValue, trigger } = useFormContext();
  return (
    <Box sx={{ width: 1 }} my={1}>
      <Typography variant={"h4"}>{date}</Typography>
      <Grid container spacing={2}>
        {times.map(({ id, startTime, endTime, isBooked }) => (
          <Grid item xs={12} md={4} key={`time-slot-${id}`}>
            <Button
              variant={"contained"}
              onClick={() => {
                setValue("timeSlot", id);
                trigger();
              }}
              fullWidth
              disabled={
                isBooked ||
                checkIfTooSoon(new Date(startTime), THIRTY_SIX_HOURS)
              }
              color={field.value === id ? "secondary" : "primary"}
            >
              {`${displayTime(startTime, endTime)}`}
            </Button>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

const THIRTY_SIX_HOURS = 36 * 60 * 60 * 1000;

const checkIfTooSoon = (date = new Date(), timeRestriction = 0) => {
  const today = new Date();
  const diff = today.getTime() - date.getTime();
  return diff < timeRestriction;
};

export default Dates;
