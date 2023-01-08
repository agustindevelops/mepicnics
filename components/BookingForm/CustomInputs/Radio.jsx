import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormHelperText from "@mui/material/FormHelperText";
import FormControl from "@mui/material/FormControl";
import FormLabel from "@mui/material/FormLabel";
import { Controller, useFormContext } from "react-hook-form";

export default function RadioButtonsGroup({
  name = "",
  label = "",
  options = [],
  defaultValue = "",
}) {
  const {
    control,
    formState: { errors },
  } = useFormContext();
  return (
    <FormControl error={!!errors?.[name]}>
      <FormLabel component="legend">{label}</FormLabel>
      <Controller
        control={control}
        defaultValue={defaultValue}
        name={name}
        render={({ field }) => (
          <RadioGroup name="radio-buttons-group" {...field}>
            {options.map((option, i) => (
              <FormControlLabel
                key={`${label}-${i}`}
                value={option.value}
                control={<Radio />}
                label={option.label}
              />
            ))}
          </RadioGroup>
        )}
      />
      <FormHelperText>{errors?.[name]?.message}</FormHelperText>
    </FormControl>
  );
}
