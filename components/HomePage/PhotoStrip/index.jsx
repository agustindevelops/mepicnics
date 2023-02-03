import Image from "next/image";
import { picnicPhotos } from "@components/HomePage/SocialProof/data";
import Box from "@mui/material/Box";
import useMediaQuery from "@mui/material/useMediaQuery";
import { MobileCarousel } from "@components/HomePage/SocialProof";

const PhotoStrip = () => {
  const isDesktopView = useMediaQuery("(min-width:960px)");
  if (!isDesktopView) {
    return (
      <Box marginTop={8}>
        <MobileCarousel data={picnicPhotos} />
      </Box>
    );
  }
  return (
    <Box sx={{ display: "flex" }} height={200} width={"100%"}>
      {picnicPhotos.map(({ id, image }) => (
        <div
          key={`${id}-picnic-photo`}
          style={{
            position: "relative",
            height: "100%",
            width: "100%",
          }}
        >
          <Image
            src={`/${image}`}
            alt={image}
            layout="fill"
            objectFit={"cover"}
            loading="lazy"
          />
        </div>
      ))}
    </Box>
  );
};

export default PhotoStrip;
