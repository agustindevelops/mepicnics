import { Button, Typography } from "@mui/material";
import { red } from "@mui/material/colors";
import { useRouter } from "next/router";

const Valentines = () => {
  const router = useRouter();
  return (
    <Button
      variant={"contained"}
      onClick={() => router.push("/forms/valentine")}
    >
      <Typography variant={"h4"} color={red[500]}>
        ♥ Book Here ♥
      </Typography>
    </Button>
  );
};

export default Valentines;
