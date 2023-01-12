import { Controller, useFormContext } from "react-hook-form";
import { MuiTelInput, matchIsValidTel } from "mui-tel-input";

const CustomPhoneNumber = ({ label = "Phone Number", name = "" }) => {
  const {
    control,
    formState: { errors },
  } = useFormContext();
  return (
    <>
      <Controller
        name={name}
        control={control}
        rules={{ validate: matchIsValidTel }}
        render={({ field }) => {
          return (
            <MuiTelInput
              {...field}
              label={label}
              forceCallingCode
              error={!!errors?.[name]}
              helperText={errors?.[name]?.message}
              fullWidth
            />
          );
        }}
      />
    </>
  );
};

export default CustomPhoneNumber;
