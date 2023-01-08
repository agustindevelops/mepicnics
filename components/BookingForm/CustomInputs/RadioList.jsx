import {
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Radio,
  Typography,
  Alert,
} from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";
import { ErrorMessage } from "@hookform/error-message";
import formatToCurrency from "@utilities/formatToCurrency";

export default function RadioList({ name, options, defaultValue = [] }) {
  const {
    control,
    watch,
    setValue,
    formState: { errors },
    trigger,
  } = useFormContext();
  return (
    <Controller
      render={() => {
        const handleToggle = (e) => () => {
          setValue(name, e);
          trigger(name);
        };
        return (
          <List sx={{ width: "100%", bgcolor: "background.paper" }}>
            {options.map(({ label, value, cost }) => {
              const labelId = `checkbox-list-label-${label}`;
              return (
                <ListItem
                  key={`option-radio-list-item-${value}`}
                  secondaryAction={
                    <Typography>{formatToCurrency(cost)}</Typography>
                  }
                >
                  <ListItemButton
                    role={undefined}
                    onClick={handleToggle(value)}
                    dense
                  >
                    <ListItemIcon>
                      <Radio
                        edge="start"
                        checked={watch(name) === value}
                        tabIndex={-1}
                        disableRipple
                        inputProps={{ "aria-labelledby": labelId }}
                      />
                    </ListItemIcon>
                    <ListItemText
                      id={labelId}
                      primary={<Typography>{label}</Typography>}
                    />
                  </ListItemButton>
                </ListItem>
              );
            })}
            <ErrorMessage
              errors={errors}
              name={name}
              render={({ message }) => (
                <Alert severity="error">{message}</Alert>
              )}
            />
          </List>
        );
      }}
      defaultValue={defaultValue}
      control={control}
      name={name}
    />
  );
}
