// App.jsx
// The layout for the whole app: Navbar on top, routes (pages) in the middle, footer at the bottom.

import { BrowserRouter } from "react-router-dom";
import Navbar from "./components/Navbar";
import AppRoutes from "./routes/AppRoutes";
import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col">
        <Navbar />

        {/* Pages render here */}
        <main className="flex-1">
          <AppRoutes />
        </main>

        {/* Footer */}
        <footer className="border-t border-slate-100 bg-white py-6 text-center text-sm text-slate-400">
          © {new Date().getFullYear()} GharDekho · College project
        </footer>
      </div>
    </BrowserRouter>
  );
}
