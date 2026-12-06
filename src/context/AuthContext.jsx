
import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";

import api from "../services/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Restore authenticated user when the app loads
    useEffect(() => {
        const restoreUser = async () => {
            const token = localStorage.getItem("picklebook_token");

            if (!token) {
                setUser(null);
                setLoading(false);
                return;
            }

            try {
                const response = await api.get("/auth/me");

                const authenticatedUser = response.data.user;

                setUser(authenticatedUser);

                localStorage.setItem(
                    "picklebook_user",
                    JSON.stringify(authenticatedUser)
                );
            } catch (error) {
                console.error("Authentication restore failed:", error);

                localStorage.removeItem("picklebook_token");
                localStorage.removeItem("picklebook_user");

                setUser(null);
            } finally {
                setLoading(false);
            }
        };

        restoreUser();
    }, []);

    // Login
    const login = async (credentials) => {
        const response = await api.post(
            "/auth/login",
            credentials
        );

        const { token, user } = response.data;

        if (!token || !user) {
            throw new Error("Invalid login response.");
        }

        localStorage.setItem("picklebook_token", token);
        localStorage.setItem(
            "picklebook_user",
            JSON.stringify(user)
        );

        setUser(user);

        return user;
    };

    // Customer Registration
    const register = async (userData) => {
        const response = await api.post("/auth/register", {
            fullName: userData.fullName.trim(),
            username: userData.username.trim(),
            phone: userData.phone.trim(),
            password: userData.password
        });

        const { token, user } = response.data;

        if (!token || !user) {
            throw new Error("Invalid registration response.");
        }

        localStorage.setItem("picklebook_token", token);
        localStorage.setItem(
            "picklebook_user",
            JSON.stringify(user)
        );

        setUser(user);

        return user;
    };

    // Logout
    const logout = () => {
        localStorage.removeItem("picklebook_token");
        localStorage.removeItem("picklebook_user");

        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                register,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useAuth must be used inside AuthProvider"
        );
    }

    return context;
};
