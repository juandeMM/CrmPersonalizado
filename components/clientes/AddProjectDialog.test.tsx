import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AddProjectDialog } from "./AddProjectDialog";

test("rejects whitespace-only project names", async () => {
  const onCreate = vi.fn();
  render(<AddProjectDialog onCreate={onCreate} />);
  await userEvent.click(screen.getByRole("button", { name: /nuevo proyecto/i }));
  await userEvent.type(screen.getByLabelText(/nombre/i), "   ");
  await userEvent.click(screen.getByRole("button", { name: /crear/i }));
  expect(onCreate).not.toHaveBeenCalled();
  expect(await screen.findByText(/obligatorio/i)).toBeInTheDocument();
});
