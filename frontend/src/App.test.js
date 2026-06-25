import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders AI Resume Analyzer heading", () => {
  render(<App />);
  expect(screen.getByText(/AI Resume Analyzer/i)).toBeInTheDocument();
});
