// customHooks/useAuth.js
// A small hook that gives you the auth state and actions in one place.
// Saves writing useSelector/useDispatch repeatedly in components.

import { useSelector, useDispatch } from "react-redux";
import { login, signup, logout, clearError } from "../redux/authSlice";

export default function useAuth() {
  const dispatch = useDispatch();
  const { user, loading, error } = useSelector((state) => state.auth);

  // A few handy flags
  const isLoggedIn = Boolean(user);
  const isBroker = user?.role === "broker";
  const isBuyer = user?.role === "buyer";

  return {
    user,
    loading,
    error,
    isLoggedIn,
    isBroker,
    isBuyer,
    // Actions (dispatch already applied)
    doLogin: (form) => dispatch(login(form)),
    doSignup: (form) => dispatch(signup(form)),
    doLogout: () => dispatch(logout()),
    resetError: () => dispatch(clearError()),
  };
}
