import { createTheme, responsiveFontSizes } from "@mui/material/styles";
import { lightGreen, deepOrange, brown } from "@mui/material/colors";

// Create a theme instance.
let theme = createTheme({
  palette: {
    primary: { main: deepOrange[100] },
    secondary: { main: lightGreen[100] },
    common: { black: brown[600] },
  },
});

theme = responsiveFontSizes(theme);

export default theme;
