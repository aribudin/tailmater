import { render, screen } from "@testing-library/react"
import { describe, it, expect } from "vitest"
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "./Accordion"
import * as React from "react"

describe("Accordion", () => {
  it("renders correctly", () => {
    render(
      <Accordion type="single" collapsible>
        <AccordionItem value="item-1">
          <AccordionTrigger>Is it accessible?</AccordionTrigger>
          <AccordionContent>
            Yes. It adheres to the WAI-ARIA design pattern.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    )

    expect(screen.getByText("Is it accessible?")).toBeDefined()
  })
})
