import React, { useState } from "react";
import Wizard from "../Wizard";
import { Question } from "@components/BookingForm/Sections";
import { Snackbar, Alert } from "@mui/material";
import { useRouter } from "next/router";

const AskUs = () => {
  const [status, setStatus] = useState(null);
  const handleClose = () => setStatus(null);
  const router = useRouter();

  return (
    <>
      <Wizard
        FormSections={FormSections}
        submitMethod={(e) => onSubmit(e, setStatus, router)}
      />
      <Snackbar
        open={200 === status}
        autoHideDuration={5000}
        onClose={handleClose}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          onClose={handleClose}
          severity="success"
          sx={{ width: "100%" }}
          variant="filled"
          elevation={6}
        >
          We received your question. Thank you!
        </Alert>
      </Snackbar>
      <Snackbar
        open={400 === status}
        autoHideDuration={5000}
        onClose={handleClose}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          onClose={handleClose}
          severity="error"
          sx={{ width: "100%" }}
          variant="filled"
          elevation={6}
        >
          Sorry! There was a problem receiving your question.
        </Alert>
      </Snackbar>
    </>
  );
};

const onSubmit = async (data, setStatus, router) => {
  data.contactData = data[data.contactMethod];
  const res = await fetch(`${process.env.URL}/api/client/question/post`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  setStatus(res.status);
  if (res.status === 200) router.push("/thanks");
};

const FormSections = [Question];

export default AskUs;
