import Checkbox from "@mui/material/Checkbox";
import FormGroup from "@mui/material/FormGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormHelperText from "@mui/material/FormHelperText";
import FormControl from "@mui/material/FormControl";
import FormLabel from "@mui/material/FormLabel";
import { Controller, useFormContext } from "react-hook-form";

export default function CheckboxButtonsGroup({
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
    <Controller
      control={control}
      defaultValue={defaultValue}
      name={name}
      render={({ field }) => {
        return (
          <FormControl component="fieldset" variant="standard">
            <FormLabel component="legend">{label}</FormLabel>
            <FormGroup>
              {options.map((option, i) => (
                <FormControlLabel
                  key={`checkbox-${i}`}
                  control={<Checkbox {...field} checked={field.value} />}
                  label={option.label}
                />
              ))}
            </FormGroup>
            <FormHelperText>{errors?.[name]?.message}</FormHelperText>
          </FormControl>
        );
      }}
    />
  );
}
