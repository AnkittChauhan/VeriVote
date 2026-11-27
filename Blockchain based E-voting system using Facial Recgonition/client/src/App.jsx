import React from 'react';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider, createTheme } from '@mui/material/styles';
import Login from './Pages/Login.jsx';
import PageNotFound from "./Pages/admin/PageNotFound";
import { adminRoutes } from "./Routes/AdminRoutes";
import { userRoutes } from "./Routes/UserRoutes";
import { TransactionProvider } from "./context/TransactionContext";

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    background: {
      default: '#020617',
      paper: '#0f172a',
    },
    primary: {
      main: '#22d3ee',
    },
    secondary: {
      main: '#a855f7',
    },
    text: {
      primary: '#f8fafc',
      secondary: '#94a3b8',
    },
  },
  typography: {
    fontFamily: ['Plus Jakarta Sans', 'Inter', 'sans-serif'].join(','),
  },
});

function App() {
  return (
    <ThemeProvider theme={darkTheme}>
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
    </ThemeProvider>
  );
}

export default App;
