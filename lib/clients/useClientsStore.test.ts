import { renderHook, act } from "@testing-library/react";
import { useClientsStore } from "./useClientsStore";

beforeEach(() => localStorage.clear());

test("createClient updates the returned clients array", () => {
  const { result } = renderHook(() => useClientsStore());
  expect(result.current.clients).toEqual([]);
  act(() => result.current.createClient("Acme"));
  expect(result.current.clients).toHaveLength(1);
  expect(result.current.clients[0].name).toBe("Acme");
});
