import Button from "@mui/material/Button";
import MuiNextLink from "@components/Layout/Header/MuiNextLink";

const ButtonLink = ({ title = "", path = "/" }) => (
  <MuiNextLink
    href={path}
    variant="button"
    sx={{ color: `brown`, opacity: 0.7 }}
  >
    <Button variant="contained" color={"secondary"}>
      {title}
    </Button>
  </MuiNextLink>
);

export default ButtonLink;
