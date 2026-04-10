import { render, screen, fireEvent } from "@testing-library/react";
import Header from "./Component";

test("opens and closes user menu", () => {
  render(<Header />);

  expect(screen.queryByText(/Profile/i)).toBeNull();

  const trigger =
    screen.getByRole("button", { hidden: true }) || screen.getByText(/kanban/i);
  fireEvent.click(trigger);

  expect(screen.getByText(/Profile/i)).toBeInTheDocument();

  fireEvent.click(trigger);

  expect(screen.queryByText(/Profile/i)).toBeNull();
});
