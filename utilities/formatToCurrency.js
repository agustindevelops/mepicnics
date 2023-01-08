const formatToCurrency = (pennies) => {
  return "$" + (pennies / 100).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, "$&,");
};

export default formatToCurrency;
