import React from "react";
import { screen, render } from "@testing-library/react";
import { ProductPage } from "./index";

describe("product-page", () => {

  beforeEach(() => {
    render(<ProductPage />);
  });

  test("must display a title", () => {
    expect(screen.queryByText(/product page/i)).toBeInTheDocument();
  });

  test("must display the product name CARRITO", () => {
    expect(screen.queryByText(/carrito/i)).toBeInTheDocument();
  });
});
