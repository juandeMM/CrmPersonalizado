import { render, screen } from "@testing-library/react";
import type { User } from "firebase/auth";
import AppLayout from "./layout";
import * as authContext from "@/lib/auth/useRequireAuth";
import * as useAuthContext from "@/lib/auth/AuthContext";
import * as navigation from "next/navigation";

vi.mock("next/navigation", () => ({
  useRouter: vi.fn(),
  usePathname: () => "/app/clientes",
}));

const fakeUser = { email: "a@a.com" } as unknown as User;

beforeEach(() => {
  vi.spyOn(useAuthContext, "useAuth").mockReturnValue({
    user: fakeUser,
    loading: false,
    signIn: vi.fn(),
    signUp: vi.fn(),
    signOut: vi.fn(),
  });
});

test("redirects to /login when there is no authenticated user", () => {
  vi.spyOn(authContext, "useRequireAuth").mockReturnValue({ user: null, loading: false });
  const push = vi.fn();
  vi.spyOn(navigation, "useRouter").mockReturnValue({
    push,
  } as unknown as ReturnType<typeof navigation.useRouter>);
  render(
    <AppLayout>
      <div>secret</div>
    </AppLayout>
  );
  expect(push).toHaveBeenCalledWith("/login");
  expect(screen.queryByText("secret")).not.toBeInTheDocument();
});

test("renders children and the sidebar when authenticated", () => {
  vi.spyOn(authContext, "useRequireAuth").mockReturnValue({
    user: fakeUser,
    loading: false,
  });
  vi.spyOn(navigation, "useRouter").mockReturnValue({
    push: vi.fn(),
  } as unknown as ReturnType<typeof navigation.useRouter>);
  render(
    <AppLayout>
      <div>secret</div>
    </AppLayout>
  );
  expect(screen.getByText("secret")).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /clientes/i })).toBeInTheDocument();
});
