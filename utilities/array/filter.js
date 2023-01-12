export const productByCategoryName =
  (categoryName) =>
  ({
    product: {
      metadata: { category },
    },
  }) =>
    category === categoryName;
