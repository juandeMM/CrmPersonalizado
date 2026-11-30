import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AddCommentForm } from "./AddCommentForm";

test("rejects empty comments and does not call onAdd", async () => {
  const onAdd = vi.fn();
  render(<AddCommentForm onAdd={onAdd} />);
  await userEvent.click(screen.getByRole("button", { name: /comentar/i }));
  expect(onAdd).not.toHaveBeenCalled();
});

test("calls onAdd with the trimmed text and clears the field", async () => {
  const onAdd = vi.fn();
  render(<AddCommentForm onAdd={onAdd} />);
  await userEvent.type(screen.getByLabelText(/comentario/i), "  Listo para producción  ");
  await userEvent.click(screen.getByRole("button", { name: /comentar/i }));
  expect(onAdd).toHaveBeenCalledWith("Listo para producción");
  expect(screen.getByLabelText(/comentario/i)).toHaveValue("");
});
