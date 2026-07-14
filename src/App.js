import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import UserLogin from "./pages/userlogin";
import UserRegister from "./pages/userregister";
import UserDashboard from "./pages/userdashboard";
import PharmacyRegister from "./pages/pharmacyregister";
import PharmacyLogin from "./pages/pharmacylogin";
import PharmacyDashboard from "./pages/Pharmacydashborad";
import ProtectedRoute from "./components/ProtectedRoute";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/userlogin" element={<UserLogin />} />
        <Route path="/plogin" element={<PharmacyLogin />} />
        <Route path="/userregister" element={<UserRegister/>}/>
        <Route path="/userdashboard" element={<ProtectedRoute storageKey="user" loginPath="/userlogin"><UserDashboard /></ProtectedRoute>} />
        <Route path="/pharmacyregister" element={<PharmacyRegister />} />
        <Route path="/pharmacylogin" element={<PharmacyLogin />} />
        <Route path="/pharmacydashboard" element={<ProtectedRoute storageKey="pharmacy" loginPath="/pharmacylogin"><PharmacyDashboard /></ProtectedRoute>} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;