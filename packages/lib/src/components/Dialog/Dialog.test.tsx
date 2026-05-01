import { render, screen } from "@testing-library/react"
import { describe, it, expect } from "vitest"
import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription } from "./Dialog"
import * as React from "react"

describe("Dialog", () => {
  it("renders correctly when open", () => {
    render(
      <Dialog open={true}>
        <DialogContent>
          <DialogTitle>Test Title</DialogTitle>
          <DialogDescription>Test Description</DialogDescription>
        </DialogContent>
      </Dialog>
    )

    expect(screen.getByText("Test Title")).toBeDefined()
    expect(screen.getByText("Test Description")).toBeDefined()
  })
})
