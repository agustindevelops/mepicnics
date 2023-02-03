import { Card, CardHeader, CardMedia, CardContent } from "@mui/material";
import Image from "next/image";

const ImageCard = ({ image, name }) => {
  return (
    <Card variant={"outlined"}>
      <CardContent>
        <CardMedia title="Your title" style={{ height: 200 }}>
          <div style={{ position: "relative", height: "100%", width: "100%" }}>
            <Image
              src={`/${image}`}
              width={200}
              height={200}
              objectFit="cover"
              alt="happy-picnic-customers"
              loading="lazy"
            />
          </div>
        </CardMedia>
      </CardContent>
      <CardHeader title={name} sx={{ textAlign: "center" }} />
    </Card>
  );
};

export default ImageCard;
