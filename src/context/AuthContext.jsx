import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";

import api from "../services/api";
import authService from "../services/authService";

const AuthContext = createContext(null);

// Read stored user information safely
function getStoredUser() {

    try {

        const user = sessionStorage.getItem("user");

        return user ? JSON.parse(user) : null;

    } catch {

        sessionStorage.removeItem("user");

        return null;
    }
}

export function AuthProvider({ children }) {

    const [token, setToken] = useState(() =>
        sessionStorage.getItem("token")
    );

    const [user, setUser] = useState(getStoredUser);

    const [status, setStatus] = useState("checking");

    const [retryKey, setRetryKey] = useState(0);

    // Restore and validate an existing session
    useEffect(() => {

        const storedToken = sessionStorage.getItem("token");
        const storedUser = getStoredUser();

        if (!storedToken || !storedUser) {

            sessionStorage.removeItem("token");
            sessionStorage.removeItem("user");

            setToken(null);
            setUser(null);
            setStatus("unauthenticated");

            return;
        }

        let cancelled = false;

        setToken(storedToken);
        setUser(storedUser);
        setStatus("checking");

        // Existing protected endpoint used for validation.
        // Backend does not currently provide /api/me.

        api.get("/students")
            .then(() => {

                if (!cancelled) {
                    setStatus("authenticated");
                }

            })
            .catch((error) => {

                if (cancelled) return;

                const statusCode = error.response?.status;

                if (
                    statusCode === 401 ||
                    statusCode === 403
                ) {

                    sessionStorage.removeItem("token");
                    sessionStorage.removeItem("user");

                    setToken(null);
                    setUser(null);

                    setStatus("unauthenticated");

                } else {

                    // Preserve credentials when the
                    // server is temporarily unavailable.

                    setStatus("error");
                }

            });

        return () => {
            cancelled = true;
        };

    }, [retryKey]);

    // Login
    async function login(credentials) {

        const response = await authService.login(credentials);

        sessionStorage.setItem("token", response.token);

        sessionStorage.setItem(
            "user",
            JSON.stringify(response.user)
        );

        setToken(response.token);
        setUser(response.user);
        setStatus("authenticated");

        return response;
    }

    // Logout
    async function logout() {

        try {

            await authService.logout();

        } finally {

            sessionStorage.removeItem("token");
            sessionStorage.removeItem("user");

            setToken(null);
            setUser(null);

            setStatus("unauthenticated");
        }
    }

    // Retry session validation
    function retrySession() {
        setRetryKey((previous) => previous + 1);
    }

    const value = {
        token,
        user,
        status,
        login,
        logout,
        retrySession
    };

    return (

        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>

    );
}

// Custom hook
export function useAuth() {

    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useAuth must be used inside AuthProvider"
        );
    }

    return context;
}