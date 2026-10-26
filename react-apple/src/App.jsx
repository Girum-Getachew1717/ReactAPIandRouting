import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Main from "./components/Main";
import Footer from "./components/Footer";
import Iphone from "./components/Iphone";
import SingleAppleProduct from "./components/SingleAppleProduct";
import "./assets/css/bootstrap.css";
import "./assets/css/styles.css";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/iphone" element={<Iphone />} />
        <Route path="/iphone/:productID" element={<SingleAppleProduct />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
