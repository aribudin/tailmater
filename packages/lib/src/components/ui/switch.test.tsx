import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vite-plus/test";

import { expectAccessible } from "@/test/axe";

import { Switch } from "./switch";

describe("Switch", () => {
  // Esta prueba confirma que el Switch se renderice adecuadamente en el DOM.
  it("renders correctly", async () => {
    render(<Switch aria-label="test-switch" />);
    expect(screen.getByRole("switch", { name: "test-switch" })).toBeDefined();
    await expectAccessible();
  });

  // Esta prueba verifica el cambio de estado (checked/unchecked) al interactuar con el interruptor.
  it("toggles state when clicked", () => {
    const handleCheckedChange = vi.fn();
    render(<Switch aria-label="test-switch" onCheckedChange={handleCheckedChange} />);
    const element = screen.getByRole("switch");
    fireEvent.click(element);
    expect(handleCheckedChange.mock.lastCall?.[0]).toBe(true);
    expect(element.getAttribute("aria-checked")).toBe("true");
  });

  // Esta prueba garantiza que un interruptor deshabilitado no responda a la interacción de clic ni cambie de valor.
  it("ignores toggling when disabled", () => {
    const handleCheckedChange = vi.fn();
    render(<Switch disabled aria-label="test-switch" onCheckedChange={handleCheckedChange} />);
    const element = screen.getByRole("switch");
    expect(element.getAttribute("aria-disabled")).toBe("true");
    fireEvent.click(element);
    expect(handleCheckedChange).not.toHaveBeenCalled();
  });
});
