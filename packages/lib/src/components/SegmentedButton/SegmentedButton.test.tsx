import { render, screen } from "@testing-library/react"
import { describe, it, expect } from "vitest"
import { SegmentedButton, SegmentedButtonItem } from "./SegmentedButton"
import * as React from "react"

describe("SegmentedButton", () => {
  it("renders correctly with single selection", () => {
    render(
      <SegmentedButton type="single" defaultValue="item1">
        <SegmentedButtonItem value="item1">Item 1</SegmentedButtonItem>
        <SegmentedButtonItem value="item2">Item 2</SegmentedButtonItem>
      </SegmentedButton>
    )

    expect(screen.getByText("Item 1")).toBeDefined()
    expect(screen.getByText("Item 2")).toBeDefined()
  })

  it("renders correctly with multiple selection", () => {
    render(
      <SegmentedButton type="multiple" defaultValue={["item1", "item2"]}>
        <SegmentedButtonItem value="item1">Item 1</SegmentedButtonItem>
        <SegmentedButtonItem value="item2">Item 2</SegmentedButtonItem>
      </SegmentedButton>
    )

    expect(screen.getByText("Item 1")).toBeDefined()
    expect(screen.getByText("Item 2")).toBeDefined()
  })
})
