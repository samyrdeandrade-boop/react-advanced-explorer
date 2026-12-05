import { lazy, Suspense, useRef } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navigation from "./components/Navigation";
import ErrorBoundary from "./errors/ErrorBoundary";
import FocusedInput from "./components/FocusedInput";
import "./App.css";

const Dashboard = lazy(() => import("./components/Dashboard"));
const Reports = lazy(() => import("./components/Reports"));
const Settings = lazy(() => import("./components/Settings"));

function App() {
    const inputRef = useRef(null);

    function handleFocus() {
        inputRef.current.focus();
    }
        return (
        <BrowserRouter>
            <header>
                <h1>React Advanced Explorer</h1>
                <Navigation />
            </header>

            <main>
              <section className="focus-demo">
                <h2>Controle de foco</h2>

                <FocusedInput ref={inputRef} />

                <button onClick={handleFocus}>
                    Focar campo
                </button>
              </section>
                <Suspense fallback={<p>Carregando página...</p>}>
                    <Routes>
                        <Route
                            path="/"
                            element={
                                <ErrorBoundary key="dashboard">
                                    <Dashboard />
                                </ErrorBoundary>
                            }
                        />

                        <Route
                            path="/reports"
                            element={
                                <ErrorBoundary key="reports">
                                    <Reports />
                                </ErrorBoundary>
                            }
                        />

                        <Route
                            path="/settings"
                            element={
                                <ErrorBoundary key="settings">
                                    <Settings />
                                </ErrorBoundary>
                            }
                        />
                    </Routes>
                </Suspense>
            </main>
        </BrowserRouter>
    );
}

export default App;