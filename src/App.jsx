import { BrowserRouter, Route, Routes } from "react-router";
import "./styles/global.css";
import ApplicationForm from "./pages/ApplicationForm";
import DataShow from "./pages/DataShow";
import AppLayout from "./ui/AppLayout";
import FormDataProvider from "./context/FormDataProvider";

function App() {
  return (
    <BrowserRouter>
      <FormDataProvider>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<ApplicationForm />} />
            <Route path="application" element={<DataShow />} />
          </Route>
        </Routes>
      </FormDataProvider>
    </BrowserRouter>
  );
}

export default App;
