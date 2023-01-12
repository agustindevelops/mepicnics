import * as yup from "yup";
import Template from "@components/BookingForm/Sections/Template";

const Location = () => {
  return (
    <Template
      title={"Location, Location, Location!"}
      name={"location"}
      type={"RadioList"}
      schema={schema}
    />
  );
};

const schema = yup
  .object()
  .shape({
    location: yup.string().required("Please pick a location to continue."),
  })
  .required();

export default Location;
