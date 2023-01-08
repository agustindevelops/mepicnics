import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";

const StepperButtons = ({ onPreviousSelect, step, maxStep }) => {
  return (
    <Grid container justifyContent={"end"} spacing={2}>
      <Grid item hidden={step === 0}>
        <Button onClick={onPreviousSelect} variant={"contained"}>
          Previous
        </Button>
      </Grid>
      <Grid item hidden={step === maxStep}>
        <Button type={"submit"} variant={"contained"} color={"secondary"}>
          Next
        </Button>
      </Grid>
      <Grid item hidden={step !== maxStep}>
        <Button type={"submit"} variant={"contained"} color={"secondary"}>
          Submit
        </Button>
      </Grid>
    </Grid>
  );
};

export default StepperButtons;
