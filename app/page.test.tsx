import { render, screen } from "@testing-library/react";
import Page from "./page";

test("renders the landing page without crashing", () => {
  render(<Page />);
  expect(screen.getByRole("main")).toBeInTheDocument();
});
