import Stripe from "stripe";

export const getProducts = async (_, res) => {
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
    apiVersion: "2020-08-27",
  });
  const { data = [] } = await stripe.prices.list({
    active: true,
    expand: ["data.product"],
    limit: 200,
  });
  return data.filter(({ product: { active } }) => active);
};

export default async function handler(req, res) {
  try {
    const jsonData = await getProducts();
    res.status(200).json(jsonData);
  } catch (e) {
    return res.status(400).json(e);
  }
}
