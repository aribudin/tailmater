import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vite-plus/test";

import { expectAccessible } from "@/test/axe";

import { Checkbox } from "./checkbox";

describe("Checkbox", () => {
  // Ensures the Checkbox renders in the DOM without errors.
  it("renders correctly", async () => {
    render(<Checkbox aria-label="test-checkbox" />);
    expect(screen.getByRole("checkbox", { name: "test-checkbox" })).toBeDefined();
    await expectAccessible();
  });

  // Verifies that the Checkbox responds correctly to checked/unchecked state changes.
  it("handles checked and unchecked states", () => {
    const handleCheckedChange = vi.fn();
    render(<Checkbox aria-label="test-checkbox" onCheckedChange={handleCheckedChange} />);
    const checkbox = screen.getByRole("checkbox");

    fireEvent.click(checkbox);
    expect(handleCheckedChange.mock.lastCall?.[0]).toBe(true);
    expect(checkbox.getAttribute("aria-checked")).toBe("true");
    fireEvent.click(checkbox);
    expect(handleCheckedChange.mock.lastCall?.[0]).toBe(false);
  });

  it("takes its name from a wrapping label, which also toggles it", async () => {
    render(
      <label>
        <Checkbox /> Accept terms
      </label>,
    );
    const checkbox = screen.getByRole("checkbox", { name: "Accept terms" });
    fireEvent.click(screen.getByText("Accept terms"));
    expect(checkbox.getAttribute("aria-checked")).toBe("true");
    await expectAccessible();
  });

  it("exposes the indeterminate state", () => {
    render(<Checkbox aria-label="All" indeterminate />);
    expect(screen.getByRole("checkbox").getAttribute("aria-checked")).toBe("mixed");
  });

  // Validates that a disabled Checkbox does not change state or respond to events.
  it("respects the disabled state", () => {
    const handleCheckedChange = vi.fn();
    render(<Checkbox disabled aria-label="test-checkbox" onCheckedChange={handleCheckedChange} />);
    const checkbox = screen.getByRole("checkbox");

    expect(checkbox.getAttribute("aria-disabled")).toBe("true");
    fireEvent.click(checkbox);
    expect(handleCheckedChange).not.toHaveBeenCalled();
  });
});
