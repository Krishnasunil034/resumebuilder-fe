import { Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import ResumeGenerator from "./pages/ResumeGenerator";
import Form from "./pages/Form";
import History from "./pages/History";
import Header from "./components/Header";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/resumegen" element={<ResumeGenerator />} />
        <Route path="/form" element={<Form />} />
        <Route path="/history" element={<History />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
