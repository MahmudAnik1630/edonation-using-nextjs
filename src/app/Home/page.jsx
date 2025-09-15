import React from "react";
import LatestDonation from "../components/LatestDonation";
import Volunteer from "../components/Volunteer";
import Hero from "../components/Hero";

function Page() {
  return (
    <>
      <Hero />
      <LatestDonation />
      <Volunteer />
    </>
  );
}

export default Page;
