import { render, screen } from "@testing-library/react"
import { describe, it, expect } from "vitest"
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "./Dropdown"
import * as React from "react"

describe("DropdownMenu", () => {
  it("renders correctly when trigger is clicked (simulated by open prop)", () => {
    render(
      <DropdownMenu open={true}>
        <DropdownMenuTrigger>Open</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>Item 1</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    )

    expect(screen.getByText("Item 1")).toBeDefined()
  })
})
