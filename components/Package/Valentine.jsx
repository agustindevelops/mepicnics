import CustomButton from "@components/Button";
import { useRouter } from "next/router";
import { Typography, Box, Button } from "@mui/material";
import { red } from "@mui/material/colors";

const Valentine = () => {
  const router = useRouter();

  return (
    <Box>
      <CustomButton.Image
        image={{
          title: "Valentines Day Special",
          url: "/valentines-package.png",
          method: () => router.push("/forms/valentine"),
        }}
      />

      <Box textAlign={"center"}>
        <Button
          variant={"contained"}
          onClick={() => router.push("/forms/valentine")}
        >
          <Typography variant={"h4"} color={red[500]}>
            ♥ Valentines Day Special ♥
          </Typography>
        </Button>
      </Box>
    </Box>
  );
};

export default Valentine;
