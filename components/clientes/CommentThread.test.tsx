import { render, screen } from "@testing-library/react";
import { CommentThread } from "./CommentThread";

test("shows an empty state when there are no comments", () => {
  render(<CommentThread comments={[]} />);
  expect(screen.getByText(/sin comentarios todavía/i)).toBeInTheDocument();
});

test("renders each comment's text", () => {
  render(
    <CommentThread
      comments={[{ id: "c1", text: "Primera reunión hecha", createdAt: new Date().toISOString() }]}
    />
  );
  expect(screen.getByText("Primera reunión hecha")).toBeInTheDocument();
});
