import React from "react";
import Alert from "../../components/alert/alert";
import Ipadpro from "../../components/ipadPro/ipadpro";
import MacBook from "../../components/macBook/macBook";
import Iphone11Pro from "../../components/iPhone11pro/iPhone11pro";
import Iphone11 from "../../components/iphone/iphone";
import Tv from "../../components/tv/tv";
import Sixth from "../../components/sixth/sixth";
import YoutubeVideos from "../../components/YoutubeVideos/YoutubeVixdeos";

const Main = () => {
  return (
    <>
      <Alert />
      {/* <ipadPro /> */}
      <MacBook />
      <Iphone11Pro />
      <Iphone11 />
      <Tv />
      <Sixth />
      <YoutubeVideos />
    </>
  );
};

export default Main;
