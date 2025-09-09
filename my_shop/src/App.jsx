import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbaaar from "./Components/Header/Navbaaar";
import HomComp from "./Pages/Home/HomComp";
import ShopingPage from "./Pages/Shop/ShopingPage";
import Footer from "./Components/Footer/Footer";
import RegisterPage from "./Components/Form/RegisterPage";
import LoginPage from "./Components/Form/LoginPage";

export default function App() {
  return (
    <BrowserRouter>
      <Navbaaar />
      <Routes>
       
        <Route path="/" element={<HomComp />} />

    
        <Route path="/shoppingPage/:id" element={<ShopingPage />} />

    
        <Route path="/RegisterPage" element={<RegisterPage/>} />
        <Route path="/LoginPage" element={<LoginPage/>} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
