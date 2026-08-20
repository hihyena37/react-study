import React from "react";
import { Route, Routes } from "react-router-dom";

import Header from "./Header";
import MenuInfo from "./MenuInfo";
import Startup from "./Startup";
import Footer from "./Footer";
import './style.css'

const App = () => {
  return (
    <>
      <Header />

      <Routes>
        <Route path='/' element={<MenuInfo/>}/>
        <Route path='/MenuInfo' element={<MenuInfo />}/>
        <Route path='/Startup' element={<Startup/>}/>
      </Routes>

      <Footer />

    </>
  );
};

export default App;
