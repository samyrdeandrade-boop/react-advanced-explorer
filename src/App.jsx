import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navigation from "./components/Navigation";
import "./App.css";

const Dashboard = lazy(() => import("./components/Dashboard"));
const Reports = lazy(() => import("./components/Reports"));
const Settings = lazy(() => import("./components/Settings"));

function App() {
    return (
        <BrowserRouter>
            <header>
                <h1>React Advanced Explorer</h1>
                <Navigation />
            </header>

            <main>
                <Suspense fallback={<p>Carregando página...</p>}>
                    <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/reports" element={<Reports />} />
                        <Route path="/settings" element={<Settings />} />
                    </Routes>
                </Suspense>
            </main>
        </BrowserRouter>
    );
}

export default App;