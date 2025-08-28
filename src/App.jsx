// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Home from "./pages/Home";
// import Login from "./pages/Login";
// import Signup from "./pages/Signup";
// import Header from "./components/Header";
// import Dashboard from "./pages/deshboard";

// function App() {
//   return (
//     <Router>
//       <Header />
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/signup" element={<Signup />} />
//         <Route path="/deshboard" element={<Dashboard />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import ForgotPass from "./pages/ForgotPass";
import ConfirmEmail from "./pages/ConfirmEmail";

function App() {
  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Header />
              <Home />
            </>
          }
        />
        <Route
          path="/login"
          element={
            <>
              <Header />
              <Login />
            </>
          }
        />
        <Route
          path="/signup"
          element={
            <>
              <Header />
              <Signup />
            </>
          }
        />
        <Route
          path="/forgotpass"
          element={
            <>
              <Header />
              <ForgotPass />
            </>
          }
        />
        <Route
          path="/email-update/confirm"
          element={
            <>
              <Header />
              <ConfirmEmail />
            </>
          }
        />
        <Route
          path="/dashboard/*"
          element={
            <>
              {/* <Header />  */}
              <Dashboard />
            </>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
