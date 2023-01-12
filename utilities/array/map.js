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
