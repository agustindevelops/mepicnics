import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import MuiPhoneNumber from "material-ui-phone-number";

const CustomPhoneNumber = ({ label = "Phone Number", name = "" }) => {
  const {
    control,
    formState: { errors },
  } = useFormContext();
  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => (
        <MuiPhoneNumber
          defaultCountry={"us"}
          label={label}
          variant={"outlined"}
          fullWidth
          disableDropdown
          error={!!errors?.[name]}
          helperText={errors?.[name]?.message}
          {...field}
        />
      )}
    />
  );
};

export default CustomPhoneNumber;
