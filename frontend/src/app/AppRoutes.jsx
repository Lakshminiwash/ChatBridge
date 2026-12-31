import { createBrowserRouter } from "react-router-dom";
import Login from "../features/auth/pages/Login.jsx";
import SignUp from "../features/auth/pages/SignUp.jsx";

// App ke sabhi routes yahan define kiye hain
const router = createBrowserRouter([
    {
        path: "/",
        element: <h1>this is app</h1>
    },
    {
        path: "/login",
        element: <Login />,
    },
    {
        path: "/signup",
        element: <SignUp />,
    },
]);

export default router;
