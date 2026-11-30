import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SignupForm } from "./SignupForm";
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

test("shows validation error when password is shorter than 6 chars", async () => {
  render(<SignupForm />);
  await userEvent.type(screen.getByLabelText(/email/i), "a@a.com");
  await userEvent.type(screen.getByLabelText(/contraseña/i), "123");
  await userEvent.click(screen.getByRole("button", { name: /crear cuenta/i }));
  expect(await screen.findByText(/al menos 6 caracteres/i)).toBeInTheDocument();
});

test("shows the mapped error when signUp rejects with email-already-in-use", async () => {
  vi.spyOn(authContext, "useAuth").mockReturnValue({
    ...defaultAuthContextValue,
    signUp: vi.fn().mockRejectedValue(new Error("Ya existe una cuenta con ese email.")),
  });
  render(<SignupForm />);
  await userEvent.type(screen.getByLabelText(/email/i), "a@a.com");
  await userEvent.type(screen.getByLabelText(/contraseña/i), "123456");
  await userEvent.click(screen.getByRole("button", { name: /crear cuenta/i }));
  expect(await screen.findByText("Ya existe una cuenta con ese email.")).toBeInTheDocument();
});
