import { useContext } from "react";
import { Button, Grid, Typography } from "@mui/material";
import datesAreOnSameDay from "@utilities/datesAreOnSameDay";
import { useFormContext } from "react-hook-form";
import { displayDate, displayTime } from "@utilities/displayDate";
import { WizardManagement } from "@components/BookingForm/Wizard";

const CustomTimeSelectV1 = ({ field, maxTime, minTime, intervals = 2 }) => {
  const {
    data: { calendarData },
  } = useContext(WizardManagement);
  const { setValue, trigger } = useFormContext();
  const timeSlots = [];
  const selectedDate = new Date(
    field.value.getFullYear(),
    field.value.getMonth(),
    field.value.getDate()
  );
  const dayOfCalendarData = calendarData.filter(({ start }) =>
    datesAreOnSameDay(new Date(start.dateTime), selectedDate)
  );
  for (let i = minTime; i <= maxTime; i++) {
    const label = `${((i + 11) % 12) + 1} ${i < 12 ? "AM" : "PM"} - ${
      ((i + 13) % 12) + 1
    } ${i + intervals < 12 ? "AM" : "PM"}`;
    timeSlots[i - minTime] = {
      label: label,
      timeSlot: i,
      available: true,
    };
  }

  const filteredTimeSlots = timeSlots.filter(({ timeSlot }) => {
    return dayOfCalendarData.every(({ start, end }) => {
      const startTime = new Date(start.dateTime).getHours();
      const endTime = new Date(end.dateTime).getHours();
      return timeSlot <= startTime - 3 || timeSlot >= endTime + 1;
    });
  });

  return (
    <Grid item container direction="column" md={6} xs={12} spacing={2}>
      <Grid item container direction="row" spacing={2} alignContent={"center"}>
        {filteredTimeSlots.map(({ label, timeSlot }) => (
          <Grid item key={timeSlot}>
            <Button
              variant={"contained"}
              onClick={() => {
                setValue(
                  "dateAndTime",
                  new Date(
                    field.value.getFullYear(),
                    field.value.getMonth(),
                    field.value.getDate(),
                    timeSlot,
                    0
                  )
                );
                trigger();
              }}
              disabled={field.value.getHours() === timeSlot}
            >
              {label}
            </Button>
          </Grid>
        ))}
        <Grid item hidden={filteredTimeSlots.length}>
          <Typography> No Timeslots Available on this Day</Typography>
        </Grid>
      </Grid>
      <Grid item hidden={field.value.getHours() === 0}>
        <Typography variant={"h4"}>Your Date!</Typography>
      </Grid>
      <Grid item hidden={field.value.getHours() === 0}>
        <Typography variant={"h5"}>{displayDate(field.value)}</Typography>
        <Typography variant={"h5"}>{displayTime(field.value)}</Typography>
      </Grid>
    </Grid>
  );
};

export default CustomTimeSelectV1;
