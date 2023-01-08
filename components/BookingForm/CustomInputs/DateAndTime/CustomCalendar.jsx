import { Grid } from "@mui/material";
import CalendarPicker from "@mui/lab/CalendarPicker";

const CustomCalendar = ({ field, minDate, maxDate }) => {
  return (
    <Grid
      item
      container
      justifyContent={"space-evenly"}
      flexDirection={"row"}
      md={6}
      xs={12}
    >
      <Grid item>
        <CalendarPicker
          date={field.value}
          onChange={(e) => {
            e.setHours(0);
            field.onChange(e);
          }}
          minDate={minDate}
          maxDate={maxDate}
        />
      </Grid>
    </Grid>
  );
};

export default CustomCalendar;
