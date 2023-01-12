import { createCheckoutSession } from "next-stripe/client";
import { loadStripe } from "@stripe/stripe-js";
import _ from "lodash";

const createStripeSession = async (items, extraInfo) => {
  const session = await createCheckoutSession({
    success_url: `${process.env.NEXT_PUBLIC_URL}/thanks`,
    cancel_url: window.location.href,
    line_items: items,
    payment_method_types: ["card"],
    mode: "payment",
    metadata: extraInfo,
    allow_promotion_codes: true,
  });
  const stripe = await loadStripe(process.env.STRIPE_PUBLIC_KEY);
  if (stripe) {
    await stripe.redirectToCheckout({ sessionId: session.id });
  }
};

const organizeData = (data, packagePrice) => {
  console.log({ data, packagePrice });

  const listOfPrices = Object.values(data)
    .filter((val) => _.isArray(val))
    .map(([price]) => ({ price, quantity: 1 }));
  const items = [{ price: packagePrice, quantity: 1 }, ...listOfPrices];
  const extraInfo = {
    timeSlot: data.timeSlot,
    firstInitial: data.firstInitial,
    secondInitial: data.secondInitial,
    firstName: data.firstName,
    lastName: data.lastName,
    email: data.email,
    phoneNumber: data.phoneNumber,
    contactMethod: data.contactMethod,
    foundMethod: data.foundMethod,
    date: data.dateAndTime,
    allergies: data.allergies,
    comments: data.comments,
    chalkBoard: data.chalkBoard,
    term: data.term,
    refundPolicy: data.refundPolicy,
    photoPermission: data.photoPermission,
  };
  return { items, extraInfo };
};

export { createStripeSession, organizeData };
