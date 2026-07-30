import { createTheme, responsiveFontSizes } from "@mui/material";
import palette from "./palette";
import typography from "./typography";
import breakpoints from "./breakpoints";

let theme = createTheme({
  palette,
  typography,
  breakpoints,
  shape: { borderRadius: 8 },
});
theme = responsiveFontSizes(theme);

export default theme;
