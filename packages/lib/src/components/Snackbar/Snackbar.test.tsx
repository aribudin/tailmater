import { render, screen } from "@testing-library/react"
import { describe, it, expect } from "vitest"
import { SnackbarProvider, Snackbar, SnackbarTitle, SnackbarDescription, SnackbarViewport } from "./Snackbar"
import * as React from "react"

describe("Snackbar", () => {
  it("renders correctly", () => {
    render(
      <SnackbarProvider>
        <Snackbar open={true}>
          <SnackbarTitle>Success</SnackbarTitle>
          <SnackbarDescription>Operation completed</SnackbarDescription>
        </Snackbar>
        <SnackbarViewport />
      </SnackbarProvider>
    )

    expect(screen.getByText("Success")).toBeDefined()
    expect(screen.getByText("Operation completed")).toBeDefined()
  })
})
