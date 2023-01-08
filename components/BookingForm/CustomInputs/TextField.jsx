import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import { brown } from "@mui/material/colors";
import TextField from "@mui/material/TextField";
import makeStyles from "@mui/styles/makeStyles";

const CustomTextField = ({
  name = "",
  label = "",
  defaultValue = "",
  inputProps = {},
}) => {
  const {
    control,
    formState: { errors },
  } = useFormContext();
  const classes = useStyles();
  return (
    <Controller
      control={control}
      defaultValue={defaultValue}
      name={name}
      render={({ field }) => (
        <TextField
          variant="outlined"
          label={label}
          fullWidth
          InputProps={{
            className: classes.text,
          }}
          error={!!errors?.[name]}
          helperText={errors?.[name]?.message}
          inputProps={inputProps}
          {...field}
        />
      )}
    />
  );
};

const useStyles = makeStyles(() => ({
  text: {
    color: brown[700],
  },
}));

export default CustomTextField;
