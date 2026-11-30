import { renderHook, act } from "@testing-library/react";
import type { User } from "firebase/auth";
import { useClientsStore } from "./useClientsStore";
import * as authContext from "@/lib/auth/AuthContext";

function mockUser(uid: string) {
  vi.spyOn(authContext, "useAuth").mockReturnValue({
    user: { uid } as unknown as User,
    loading: false,
    signIn: vi.fn(),
    signOut: vi.fn(),
  });
}

beforeEach(() => {
  localStorage.clear();
  mockUser("user-1");
});

test("createClient updates the returned clients array", () => {
  const { result } = renderHook(() => useClientsStore());
  expect(result.current.clients).toEqual([]);
  act(() => result.current.createClient("Acme"));
  expect(result.current.clients).toHaveLength(1);
  expect(result.current.clients[0].name).toBe("Acme");
});

test("scopes clients to the signed-in user's uid", () => {
  const { result: userOne } = renderHook(() => useClientsStore());
  act(() => userOne.current.createClient("Acme"));
  expect(userOne.current.clients).toHaveLength(1);

  mockUser("user-2");
  const { result: userTwo } = renderHook(() => useClientsStore());
  expect(userTwo.current.clients).toEqual([]);
});
