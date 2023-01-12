import Wizard from "../Wizard";
import {
  Activities,
  ContactInfo,
  Food,
  Location,
  Packages,
  Payment,
  Schedule,
  LetterBoard,
} from "@components/BookingForm/Sections";
import { createCheckoutSession } from "next-stripe/client";
import { loadStripe } from "@stripe/stripe-js";

const BookSmallPicnic = ({ data }) => {
  return (
    <Wizard FormSections={FormSections} submitMethod={onSubmit} data={data} />
  );
};

const onSubmit = async (data) => {
  try {
    const { items, extraInfo } = organizeData(data);
    await createStripeSession(items, extraInfo);
  } catch (e) {}
};

const organizeData = (data) => {
  const items = [
    { price: data.package, quantity: 1 },
    { price: data.location, quantity: 1 },
    ...data.food.map((addon) => ({
      price: addon,
      quantity: 1,
    })),
    ...data.drink.map((addon) => ({
      price: addon,
      quantity: 1,
    })),
    ...data.addons.map((addon) => ({
      price: addon,
      quantity: 1,
    })),
  ];
  const extraInfo = {
    firstName: data.firstName,
    lastName: data.lastName,
    email: data.email,
    phoneNumber: data.phoneNumber,
    contactMethod: data.contactMethod,
    foundMethod: data.foundMethod,
    date: data.dateAndTime,
    allergies: data.allergies,
    comments: data.comments,
    letterBoard: data.letterBoard,
    term: data.term,
    photoPermission: data.photoPermission,
  };
  return { items, extraInfo };
};

const createStripeSession = async (items, extraInfo) => {
  const session = await createCheckoutSession({
    success_url: `${process.env.NEXT_PUBLIC_URL}/thanks`,
    cancel_url: window.location.href,
    line_items: items,
    payment_method_types: ["card"],
    mode: "payment",
    metadata: extraInfo,
  });
  const stripe = await loadStripe(process.env.STRIPE_PUBLIC_KEY);
  if (stripe) {
    await stripe.redirectToCheckout({ sessionId: session.id });
  }
};

const FormSections = [
  Packages,
  Activities,
  Food,
  Location,
  Schedule,
  LetterBoard,
  ContactInfo,
  Payment,
];

export default BookSmallPicnic;
