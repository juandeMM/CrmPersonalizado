import { render, screen } from "@testing-library/react";
import { ClientList } from "./ClientList";

test("shows an empty state when there are no clients", () => {
  render(<ClientList clients={[]} />);
  expect(screen.getByText(/todavía no tienes clientes/i)).toBeInTheDocument();
});

test("renders one card per client with a link to its detail page", () => {
  render(<ClientList clients={[{ id: "1", name: "Acme", projects: [] }]} />);
  expect(screen.getByRole("link", { name: /acme/i })).toHaveAttribute("href", "/app/clientes/1");
});
