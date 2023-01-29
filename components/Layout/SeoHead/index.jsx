import Head from "next/head";

const SeoHead = () => {
  return (
    <>
      <Head>
        <title>MEPicnics | Picnic Dates in San Antonio</title>
        <meta
          name="description"
          content="Plan a memorable picnic in San Antonio with MePicnics. Discover the best picnic spots, catering options, and activities in the Alamo City."
        />
        <meta
          name="keywords"
          content="picnic, san antonio, alamo city, picnic dates, MEPicnics"
        />
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href="https://www.mepicnics.com/" />
        <link rel="shortcut icon" href="/favicon.ico" />
      </Head>
    </>
  );
};

export default SeoHead;
