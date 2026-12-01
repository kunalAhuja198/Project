import { lazy, StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./index.css";

import { Session } from "./Session";
import { SignIn } from "./SignIn";
import { SignUp } from "./SignUp";
import { App } from "./App";
import { Protected } from "./Protected";

const Home = lazy(() => import("./Home"));

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <Router>
            <Session/>

            <ToastContainer
                position="top-left"
                theme="colored"
                hideProgressBar={true}
                autoClose={2500}
            />

            <Suspense fallback={<p>Loading...</p>}>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/signin" element={<SignIn />} />
                    <Route path="/signup" element={<SignUp />} />

                    <Route element={<Protected />}>
                        <Route path="/dashboard" element={<App />} />
                    </Route>

                    <Route path="/logout" element={<Home />} />
                </Routes>
            </Suspense>
        </Router>
    </StrictMode>
);