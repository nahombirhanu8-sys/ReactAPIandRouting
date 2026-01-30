import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import Main from "./page/Home/Main";
import { Route, Routes } from "react-router";
import SharedLayout from "./components/SharedLayout/SharedLayout";
import Mac from "./Page/Mac/Mac";
import Iphone from "./Page/Iphone/Iphone";
import Ipad from "./Page/Ipad/Ipad";
import Music from "./Page/Music/Music";
import Support from "./Page/Support/Support";
import Tv from "./components/tv/tv";
import Watch from "./Page/Watch/Watch";
import Header from "./components/header/Header";
import Footer from "./components/footer/footer";
import Product from "./components/Product/Product";

function App() {
  return (
    <>
      <Header />
      <Routes>
        {/* <Route path="/" element={<SharedLayout />}> */}
        <Route path="/" element={<Main />} />
        <Route path="mac" element={<Mac />} />
        <Route path="iphone" element={<Iphone />} />
        <Route path="ipad" element={<Ipad />} />
        <Route path="music" element={<Music />} />
        <Route path="support" element={<Support />} />
        {/* <Route path="tv" element={<Tv />} /> */}
        <Route path="watch" element={<Watch />} />
        <Route path="/iphone/:id" element={<Product />} />
        {/* </Route> */}
      </Routes>
      <Footer />
    </>
  );
}

export default App;
