import { BrowserRouter,Navigate,Route,Routes } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import Marketplace from './pages/public/Marketplace';
import ExploreProducts from './pages/public/ExploreProducts';
import ProductDetail from './pages/public/ProductDetail';
import FarmerStorefront from './pages/public/FarmerStorefront';
import SignIn from './pages/public/SignIn';
import Register from './pages/public/Register';
import ForgotPassword from './pages/public/ForgotPassword';
export default function App(){return <BrowserRouter><Routes><Route element={<MainLayout><Marketplace/></MainLayout>} path="/"/><Route element={<MainLayout><ExploreProducts/></MainLayout>} path="/products"/><Route element={<MainLayout><ProductDetail/></MainLayout>} path="/products/:id"/><Route path="/farmers/:id" element={<FarmerStorefront/>}/><Route path="/login" element={<SignIn/>}/><Route path="/register" element={<Register/>}/><Route path="/forgot-password" element={<ForgotPassword/>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes></BrowserRouter>}
