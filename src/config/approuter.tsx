import { BrowserRouter, Route, Routes } from "react-router";
import Home from "../pages/Home";
import About from "../pages/About";
import Services from "../pages/Services";
import ProductPage from "../pages/ProductPage";

export default function AppRouter(){
    return <>
    <BrowserRouter>
    
    <Routes>
        <Route element={<Home/>} path="/"/>
        <Route element={<About/>} path="/about"/>
        <Route element={<Services/>} path="/services"/>
        <Route element={<ProductPage/>} path="/product/:id"/>


    </Routes>
    
    </BrowserRouter>
    </>
}