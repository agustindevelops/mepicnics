import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { useRouter } from "next/router";

const Book = ({ label = "Book Here" }) => {
  const router = useRouter();
  return (
    <Button
      variant={"contained"}
      color={"secondary"}
      onClick={() => router.push("/forms")}
    >
      <Typography variant={"h6"} color={"primary.dark"}>
        {label}
      </Typography>
    </Button>
  );
};

export default Book;
