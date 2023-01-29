import CustomButton from "@components/Button";
import { useRouter } from "next/router";
import { Box } from "@mui/material";
import Button from "@components/Button";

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
        <Button.Valentines />
      </Box>
    </Box>
  );
};

export default Valentine;
