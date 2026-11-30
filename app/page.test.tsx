import { render, screen } from "@testing-library/react";
import Page from "./page";

test("renders the landing page without crashing", () => {
  render(<Page />);
  expect(screen.getByRole("main")).toBeInTheDocument();
});

test("landing page links to login", () => {
  render(<Page />);
  expect(screen.getByRole("link", { name: /iniciar sesión/i })).toHaveAttribute("href", "/login");
});
