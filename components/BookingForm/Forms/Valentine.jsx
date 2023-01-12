import Wizard from "../Wizard";
import {
  Activities,
  Drink,
  LetterBoard,
  RosePop,
  ContactInfo,
  Payment,
  TimeSlot,
  Food,
  Location,
  Decor,
  Floral,
} from "@components/BookingForm/Sections";
import { createStripeSession, organizeData } from "../utilities";

const Valentine = ({ data }) => {
  const valentinePackage = data.prices.find(
    ({ product: { metadata } }) =>
      metadata.category === "package" && metadata.special
  );
  return (
    <Wizard
      FormSections={FormSections}
      submitMethod={(e) => onSubmit(e, valentinePackage.id)}
      data={data}
    />
  );
};

const FormSections = [
  TimeSlot,
  Food,
  Activities,
  Decor,
  Floral,
  Location,
  LetterBoard,
  ContactInfo,
  Payment,
];

const onSubmit = async (data, packagePrice) => {
  try {
    const { items, extraInfo } = organizeData(data, packagePrice);
    await createStripeSession(items, extraInfo);
  } catch (e) {}
};

export default Valentine;
