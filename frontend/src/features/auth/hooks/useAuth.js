import { useDispatch } from "react-redux";
import { signup, login, getMe, logout } from "../services/auth.api.js";
import { setUser, setLoading, setError, clearAuth } from "../states/auth.slice.js";

export function useAuth() {
  const dispatch = useDispatch();

  // Signup handler
  async function handleSignup({ userName, email, password }) {
    dispatch(setLoading(true));
    dispatch(setError(null));
    try {
      // Backend mein field ka naam "username" (lowercase) hai
      const data = await signup({ userName, email, password });
      dispatch(setUser(data.user));
      return data;
    } catch (error) {
      const message = error?.message || "Signup failed";
      dispatch(setError(message));
      return null;
    } finally {
      dispatch(setLoading(false));
    }
  }

  // Login handler
  async function handleLogin({ email, password }) {
    dispatch(setLoading(true));
    dispatch(setError(null));
    try {
      const data = await login({ email, password });
      dispatch(setUser(data.user));
      return data;
    } catch (error) {
      const message = error?.message || "Login failed";
      dispatch(setError(message));
      return null;
    } finally {
      dispatch(setLoading(false));
    }
  }

  // Logged-in user fetch handler
  async function handleGetMe() {
    dispatch(setLoading(true));
    dispatch(setError(null));
    try {
      const data = await getMe();
      dispatch(setUser(data.user));
      return data;
    } catch (error) {
      const message = error?.message || "Failed to fetch user";
      dispatch(setUser(null));
      dispatch(setError(message));
      return null;
    } finally {
      dispatch(setLoading(false));
    }
  }

  // Logout handler
  async function handleLogout() {
    dispatch(setLoading(true));
    dispatch(setError(null));
    try {
      const data = await logout();
      dispatch(clearAuth());
      return data;
    } catch (error) {
      const message = error?.message || "Logout failed";
      dispatch(setError(message));
      return null;
    } finally {
      dispatch(setLoading(false));
    }
  }

  return {
    handleSignup,
    handleLogin,
    handleGetMe,
    handleLogout,
  };
}
