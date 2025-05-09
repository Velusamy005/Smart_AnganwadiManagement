// // import React from "react";
// // import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// // import LoginPage from "./pages/LoginPage";
// // // import Dashboard from "./pages/Dashboard";
// // // import ChildProfile from "./pages/ChildProfile";
// // // import FacialRecognition from "./pages/FacialRecognition";
// // // import Reports from "./pages/Reports";
// // import RegisterComponents from "./pages/RegisterComponents"; 

// // import { ThemeProvider, createTheme } from "@mui/material/styles";
// // import CssBaseline from "@mui/material/CssBaseline";
// // import Header from "./pages/Header";
// // import PublicLogin from "./pages/PublicLogin";
// // import Service from "./pages/Service";
// // import ImageSlider from "./components/Shared/ImageSlider";
// // const theme = createTheme({
// //   palette: {
// //     primary: { main: "#1976d2" },
// //     secondary: { main: "#dc004e" },
// //   },
// // });

// // function App() {
// //   return (
// //     <ThemeProvider theme={theme}>
// //       <CssBaseline />
// //       <Router>
// //         <Routes>
// //           <Route path="/" element={<Header />} /> 
// //           <Route path="/login" element={<LoginPage />} /> 
// //           <Route path="/image" element={<ImageSlider />} />
// //           {/* <Route path="/dashboard" element={<Dashboard />} />
// //           <Route path="/child-profile" element={<ChildProfile />} /> */}
// //           <Route path="/register" element={<RegisterComponents />} /> 
// //           <Route path="/public" element={<PublicLogin/>} />
// //           <Route path="/service" element={<Service/>} />
// //         </Routes>
// //       </Router>
// //     </ThemeProvider>
// //   );
// // }

// // export default App;
// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import { ThemeProvider, createTheme } from "@mui/material/styles";
// import CssBaseline from "@mui/material/CssBaseline";

// // Pages & Components
// import Header from "./components/Shared/Header";
// import Home from "./pages/Home";
// import Service from "./pages/Service";
// import ImageSlider from "./components/Shared/ImageSlider";
// import LoginPage from "./components/Auth/Login";
// import Signup from "./components/Auth/Signup";
// //import PublicLogin from "./Auth/Login";

// import AdminDashboard from "./components/Admin/Dashboard";
// import PublicDashboard from "./components/Public/Dashboard";

// // Custom MUI Theme
// const theme = createTheme({
//   palette: {
//     mode: "light", // Change to "dark" if you support dark mode
//     primary: {
//       main: "#1976d2",
//     },
//     secondary: {
//       main: "#dc004e",
//     },
//     background: {
//       default: "#f5f5f5",
//     },
//   },
//   typography: {
//     fontFamily: "Roboto, sans-serif",
//   },
// });

// function App() {
//   return (
//     <ThemeProvider theme={theme}>
//       <CssBaseline />
//       <Router>
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/header" element={<Header />} />
//           <Route path="/service" element={<Service />} />
//           <Route path="/image" element={<ImageSlider />} />

//           {/* Auth Routes */}
//           <Route path="/login" element={<LoginPage />} />
//           <Route path="/signup" element={<Signup />} />
          

//           {/* Dashboards */}
//           <Route path="/admin/dashboard" element={<AdminDashboard />} />
//           <Route path="/public/dashboard" element={<PublicDashboard />} />
//         </Routes>
//       </Router>
//     </ThemeProvider>
//   );
// }

// export default App;
import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

// Shared Components
import Header from "./components/Shared/Header";

// Pages
import Home from "./pages/Home";
import Service from "./pages/Service";

// Auth
import LoginPage from "./components/Auth/Login";
import Signup from "./components/Auth/Signup";

// Dashboards
import AdminDashboard from "./components/Admin/Dashboard";
import PublicDashboard from "./components/Public/Dashboard";
import Contact from "./pages/Contact";

// MUI Theme
const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#1976d2" },
    secondary: { main: "#dc004e" },
    background: { default: "#f5f5f5" },
  },
  typography: {
    fontFamily: "Roboto, sans-serif",
  },
});

// ✅ Wrapper to use hooks like useLocation outside <Router>
const AppContent = () => {
  const location = useLocation();

  // Don't show header on these paths
  const hideHeaderPaths = ["/admin/dashboard", "/public/dashboard"];
  const shouldHideHeader = hideHeaderPaths.includes(location.pathname);

  return (
    <>
      {!shouldHideHeader && <Header />}
      <Routes>
        {/* Public Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/service" element={<Service />} />
        <Route path="/contact" element={<Contact />} />

        {/* Auth Pages */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<Signup />} />

        {/* Dashboards */}
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/public/dashboard" element={<PublicDashboard />} />

        {/* Catch-all route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
};

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <AppContent />
      </Router>
    </ThemeProvider>
  );
}

export default App;
