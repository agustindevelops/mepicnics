export const addonsByCategory = (groupedItems, addOn) => {
  const { category } = addOn;

  if (groupedItems[category]) {
    groupedItems[category].push(addOn);
  } else {
    groupedItems[category] = [addOn];
  }
  return groupedItems;
};
