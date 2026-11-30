import { useAuth } from "./AuthContext";
import type { User } from "firebase/auth";

export function useRequireAuth(): { user: User | null; loading: boolean } {
  const { user, loading } = useAuth();
  return { user, loading };
}
