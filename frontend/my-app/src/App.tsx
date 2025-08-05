// import React from "react";
// import { Routes, Route } from "react-router-dom";
// import Home from "./pages/Home";
// import Register from "./pages/Register";
// import Login from "./pages/Login";
// import Houses from "./pages/Houses";
// import TenantDashboard from "./pages/TenantDashboard";
// import Privacy from "./pages/Privacy";
// import Terms from "./pages/Terms";
// import Contact from "./pages/Contact"; 
// import BookForm from "./pages/BookForm"

// const App: React.FC = () => {
//   return (
//     <Routes>
//       <Route path="/" element={<Home />} />
//       <Route path="/register" element={<Register />} />
//       <Route path="/login" element={<Login />} />
//       <Route path="/houses" element={<Houses />} />
//       <Route path="/TenantDashboard" element={<TenantDashboard />} />
//        <Route path="/privacy" element={<Privacy />} />
//        <Route path="/terms" element={<Terms />} />
//        <Route path="/contact" element={<Contact />} />
//        <Route path="/book/:houseId" element={<BookForm />} />
       
      


      
//     </Routes>
//   );
// };

// export default App;


import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Houses from "./pages/Houses";
import TenantDashboard from "./pages/TenantDashboard";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import Contact from "./pages/Contact"; 
import BookForm from "./pages/BookForm"
import IntrestForm from "./pages/IntrestForm";

const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/houses" element={<Houses />} />
      <Route path="/TenantDashboard" element={<TenantDashboard />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/terms" element={<Terms />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/book/:houseId" element={<BookForm />} /> 
      <Route path="/interestform" element={<IntrestForm />} />
    </Routes>
  );
};

export default App;

