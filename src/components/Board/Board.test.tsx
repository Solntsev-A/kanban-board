import { render, screen } from "@testing-library/react";
import Board from "./Component";

const mockColumns = [
  { id: "backlog", title: "Backlog", tasks: [] },
  { id: "ready", title: "Ready", tasks: [] },
];

test("renders columns", () => {
  render(
    <Board columns={mockColumns} addTask={() => {}} moveTask={() => {}} />,
  );

  expect(screen.getByText(/Backlog/i)).toBeInTheDocument();
  expect(screen.getByText(/Ready/i)).toBeInTheDocument();
});
