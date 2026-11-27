import React from 'react';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from './Pages/Login.jsx'; // Correctly import the Login component
import PageNotFound from "./Pages/admin/PageNotFound";
import { adminRoutes } from "./Routes/AdminRoutes";
import { userRoutes } from "./Routes/UserRoutes";
import { TransactionProvider } from "./context/TransactionContext";

function App() {
  return (
    <div className="App min-h-screen flex flex-col bg-slate-950 text-slate-100 antialiased">
      <TransactionProvider>
        <BrowserRouter>
          <Routes>
            {userRoutes}
            {adminRoutes}
            <Route path="/login" element={<Login />} /> 
            <Route path="*" element={<PageNotFound />} />
          </Routes>
        </BrowserRouter>
      </TransactionProvider>
    </div>
  );
}

export default App;
