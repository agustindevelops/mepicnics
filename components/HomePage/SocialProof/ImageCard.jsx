import { Card, CardHeader, CardMedia, CardContent } from "@mui/material";

const ImageCard = ({ image, name }) => {
  return (
    <Card variant={"outlined"}>
      <CardContent>
        <CardMedia
          component="img"
          height="200"
          image={image}
          alt="happy-picnic-customers"
        />
      </CardContent>
      <CardHeader title={name} sx={{ textAlign: "center" }} />
    </Card>
  );
};

export default ImageCard;
