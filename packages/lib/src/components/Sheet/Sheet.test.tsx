import { render, screen } from "@testing-library/react"
import { describe, it, expect } from "vitest"
import { Sheet, SheetContent, SheetTitle, SheetDescription } from "./Sheet"
import * as React from "react"

describe("Sheet", () => {
  it("renders correctly when open", () => {
    render(
      <Sheet open={true}>
        <SheetContent side="right">
          <SheetTitle>Sheet Title</SheetTitle>
          <SheetDescription>Sheet Description</SheetDescription>
        </SheetContent>
      </Sheet>
    )

    expect(screen.getByText("Sheet Title")).toBeDefined()
    expect(screen.getByText("Sheet Description")).toBeDefined()
  })

  it("renders correctly as bottom sheet", () => {
    render(
      <Sheet open={true}>
        <SheetContent side="bottom">
          <SheetTitle>Bottom Sheet</SheetTitle>
        </SheetContent>
      </Sheet>
    )

    expect(screen.getByText("Bottom Sheet")).toBeDefined()
  })
})
