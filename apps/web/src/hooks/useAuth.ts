import { useSelector, useDispatch } from "react-redux";
import { trpc } from "../lib/trpc/client";
import { RootState } from "../store";
import { loginStart, loginSuccess, loginFailure, logout } from "../store/slices/authSlice";
import { LoginInput, RegisterInput } from "@repo/utils/client";

export const useAuth = () => {
  const dispatch = useDispatch();
  const { user, token, isAuthenticated, isLoading } = useSelector((state: RootState) => state.auth);

  const loginMutation = trpc.auth.login.useMutation({
    onMutate: () => {
      dispatch(loginStart());
    },
    onSuccess: (data) => {
      dispatch(loginSuccess(data));
    },
    onError: () => {
      dispatch(loginFailure());
    },
  });

  const registerMutation = trpc.auth.register.useMutation({
    onMutate: () => {
      dispatch(loginStart());
    },
    onSuccess: (data) => {
      dispatch(loginSuccess(data));
    },
    onError: () => {
      dispatch(loginFailure());
    },
  });

  const logoutMutation = trpc.auth.logout.useMutation({
    onSuccess: () => {
      dispatch(logout());
    },
  });

  const login = (credentials: LoginInput) => {
    return loginMutation.mutateAsync(credentials);
  };

  const register = (userData: RegisterInput) => {
    return registerMutation.mutateAsync(userData);
  };

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  return {
    user,
    token,
    isAuthenticated,
    isLoading: isLoading || loginMutation.isPending || registerMutation.isPending,
    login,
    register,
    logout: handleLogout,
    loginError: loginMutation.error,
    registerError: registerMutation.error,
  };
};
