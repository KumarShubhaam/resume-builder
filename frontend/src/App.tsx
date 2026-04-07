import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ResumeBuilder from "./pages/ResumeBuilder";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <div className="app-container">
          <Routes>
            <Route path="/" element={<ResumeBuilder />} />
          </Routes>
        </div>
      </Router>
    </QueryClientProvider>
  );
}

export default App;
