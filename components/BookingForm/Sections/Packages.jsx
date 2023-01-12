import * as yup from "yup";
import Template from "@components/BookingForm/Sections/Template";

const Packages = () => {
  return (
    <Template
      title={"Lets Plan a Picnic!"}
      name={"package"}
      type={"RadioList"}
      schema={schema}
    />
  );
};

const schema = yup
  .object()
  .shape({
    package: yup.string().required("Please select a package to continue."),
  })
  .required();

export default Packages;
