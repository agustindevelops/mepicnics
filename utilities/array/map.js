import { format } from "date-fns";

export const pricesToProduct = ({
  id,
  product: { name, images },
  unit_amount,
}) => ({
  label: name,
  value: id,
  cost: unit_amount,
  images: images,
});

export const availableDates = ({ id, startTime, endTime, isBooked }) => ({
  id,
  startTime: `${format(new Date(startTime), "PPPP")} ${format(
    new Date(startTime),
    "p"
  )}`,
  endTime: `${format(new Date(endTime), "PPPP")} ${format(
    new Date(endTime),
    "p"
  )}`,
  isBooked: JSON.stringify(isBooked),
});
