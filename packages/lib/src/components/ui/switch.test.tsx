import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vite-plus/test";

import { expectAccessible } from "@/test/axe";

import { Switch } from "./switch";

describe("Switch", () => {
  // Confirms that the Switch renders properly in the DOM.
  it("renders correctly", async () => {
    render(<Switch aria-label="test-switch" />);
    expect(screen.getByRole("switch", { name: "test-switch" })).toBeDefined();
    await expectAccessible();
  });

  // Verifies the checked/unchecked state change when the switch is used.
  it("toggles state when clicked", () => {
    const handleCheckedChange = vi.fn();
    render(<Switch aria-label="test-switch" onCheckedChange={handleCheckedChange} />);
    const element = screen.getByRole("switch");
    fireEvent.click(element);
    expect(handleCheckedChange.mock.lastCall?.[0]).toBe(true);
    expect(element.getAttribute("aria-checked")).toBe("true");
  });

  // Guarantees that a disabled switch does not respond to clicks or change value.
  it("ignores toggling when disabled", () => {
    const handleCheckedChange = vi.fn();
    render(<Switch disabled aria-label="test-switch" onCheckedChange={handleCheckedChange} />);
    const element = screen.getByRole("switch");
    expect(element.getAttribute("aria-disabled")).toBe("true");
    fireEvent.click(element);
    expect(handleCheckedChange).not.toHaveBeenCalled();
  });
});
