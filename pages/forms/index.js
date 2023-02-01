import { Container } from "@mui/material";
import Layout from "@components/Layout";
import Package from "@components/BookingForm/Sections/Package";

const Forms = () => {
  return (
    <Layout>
      <Container sx={{ marginBlock: 2 }}>
        <Package.Valentine />
      </Container>
    </Layout>
  );
};

export default Forms;
