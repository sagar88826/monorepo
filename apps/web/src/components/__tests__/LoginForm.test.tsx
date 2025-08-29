import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { LoginForm } from "../LoginForm";
import { authSlice } from "../../store/slices/authSlice";
import { themeSlice } from "../../store/slices/themeSlice";
import "../../lib/i18n"; // Initialize i18n for tests

// Mock the useAuth hook
const mockLogin = vi.fn();
vi.mock("../../hooks/useAuth", () => ({
  useAuth: () => ({
    login: mockLogin,
    isLoading: false,
    loginError: null,
  }),
}));

// Create a test store
const createTestStore = () => {
  return configureStore({
    reducer: {
      auth: authSlice.reducer,
      theme: themeSlice.reducer,
    },
  });
};

describe("LoginForm", () => {
  let store: ReturnType<typeof createTestStore>;

  beforeEach(() => {
    store = createTestStore();
    mockLogin.mockClear();
  });

  const renderLoginForm = () => {
    return render(
      <Provider store={store}>
        <LoginForm />
      </Provider>
    );
  };

  it("renders login form elements", () => {
    renderLoginForm();

    expect(screen.getByRole("button", { name: "Sign In" })).toBeInTheDocument();
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
    expect(screen.getByLabelText("Password")).toBeInTheDocument();
  });

  it("displays language switcher", () => {
    renderLoginForm();

    expect(screen.getByText(/🇪🇸 ES|🇺🇸 EN/)).toBeInTheDocument();
  });

  it("submits form with valid data", async () => {
    renderLoginForm();

    const emailInput = screen.getByLabelText("Email");
    const passwordInput = screen.getByLabelText("Password");
    const submitButton = screen.getByRole("button", { name: "Sign In" });

    fireEvent.change(emailInput, { target: { value: "test@example.com" } });
    fireEvent.change(passwordInput, { target: { value: "password123" } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(mockLogin).toHaveBeenCalledWith({
        email: "test@example.com",
        password: "password123",
      });
    });
  });
});
