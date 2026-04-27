import { BrowserRouter, Routes, Route } from "react-router-dom";
import CreateRFQ from "./pages/CreateRFQ";
import RFQList from "./pages/RFQList";
import RFQDetails from "./pages/RFQDetails";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RFQList />} />
        <Route path="/create" element={<CreateRFQ />} />
        <Route path="/rfq/:id" element={<RFQDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;