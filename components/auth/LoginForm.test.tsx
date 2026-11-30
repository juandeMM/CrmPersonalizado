import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LoginForm } from "./LoginForm";
import * as authContext from "@/lib/auth/AuthContext";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn() }),
}));

const defaultAuthContextValue = {
  user: null,
  loading: false,
  signIn: vi.fn(),
  signUp: vi.fn(),
  signOut: vi.fn(),
};

beforeEach(() => {
  vi.spyOn(authContext, "useAuth").mockReturnValue({ ...defaultAuthContextValue });
});

test("shows validation errors on empty submit", async () => {
  render(<LoginForm />);
  await userEvent.click(screen.getByRole("button", { name: /iniciar sesión/i }));
  expect(await screen.findByText(/email.*requerido/i)).toBeInTheDocument();
});

test("shows the mapped error message when signIn rejects", async () => {
  vi.spyOn(authContext, "useAuth").mockReturnValue({
    ...defaultAuthContextValue,
    signIn: vi.fn().mockRejectedValue(new Error("Email o contraseña incorrectos.")),
  });
  render(<LoginForm />);
  await userEvent.type(screen.getByLabelText(/email/i), "a@a.com");
  await userEvent.type(screen.getByLabelText(/contraseña/i), "123456");
  await userEvent.click(screen.getByRole("button", { name: /iniciar sesión/i }));
  expect(await screen.findByText("Email o contraseña incorrectos.")).toBeInTheDocument();
});
