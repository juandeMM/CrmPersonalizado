import { render, screen } from "@testing-library/react";
import { ProjectList } from "./ProjectList";

test("shows an empty state when there are no projects", () => {
  render(<ProjectList clientId="1" projects={[]} />);
  expect(screen.getByText(/todavía no tienes proyectos/i)).toBeInTheDocument();
});

test("renders one card per project with a link to its detail page", () => {
  render(<ProjectList clientId="1" projects={[{ id: "p1", name: "Chatbot", comments: [] }]} />);
  expect(screen.getByRole("link", { name: /chatbot/i })).toHaveAttribute(
    "href",
    "/app/clientes/1/p1"
  );
});
