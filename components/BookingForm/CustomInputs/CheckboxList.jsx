import {
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Checkbox,
  Typography,
  Alert,
} from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";
import formatToCurrency from "@utilities/formatToCurrency";
import _ from "lodash";
import { ErrorMessage } from "@hookform/error-message";

export default function CheckboxList({ name, options, defaultValue = [] }) {
  const {
    control,
    watch,
    setValue,
    formState: { errors },
    trigger,
  } = useFormContext();
  return (
    <Controller
      render={({ field }) => {
        const handleToggle = (e) => () => {
          const currentIndex = field.value.indexOf(e);
          const newChecked = _.cloneDeep(field.value);
          if (currentIndex === -1) {
            newChecked.push(e);
          } else {
            newChecked.splice(currentIndex, 1);
          }
          setValue(name, newChecked);
          trigger(name);
        };
        return (
          <List sx={{ width: "100%", bgcolor: "background.paper" }}>
            {options.map(({ label, value, cost }) => {
              const labelId = `checkbox-list-label-${label}`;
              return (
                <ListItem
                  key={`option-check-list-item-${value}`}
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
                      <Checkbox
                        edge="start"
                        checked={watch(name).includes(value)}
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
