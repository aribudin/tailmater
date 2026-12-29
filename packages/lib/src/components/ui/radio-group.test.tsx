import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vite-plus/test";

import { expectAccessible } from "@/test/axe";

import { RadioGroup, RadioGroupItem } from "./radio-group";

describe("RadioGroup", () => {
  // Esta prueba valida que el RadioGroup y sus elementos hijos se rendericen correctamente en el DOM.
  it("renders correctly with items", async () => {
    render(
      <RadioGroup defaultValue="option-1" aria-label="Options">
        <RadioGroupItem value="option-1" aria-label="Option 1" />
        <RadioGroupItem value="option-2" aria-label="Option 2" />
      </RadioGroup>,
    );
    expect(screen.getByRole("radiogroup", { name: "Options" })).toBeDefined();
    expect(screen.getAllByRole("radio")).toHaveLength(2);
    await expectAccessible();
  });

  // Esta prueba comprueba que al hacer clic en una opción se cambie el valor seleccionado.
  it("allows selecting different options", () => {
    const handleValueChange = vi.fn();
    render(
      <RadioGroup defaultValue="option-1" onValueChange={handleValueChange} aria-label="Options">
        <RadioGroupItem value="option-1" aria-label="Option 1" />
        <RadioGroupItem value="option-2" aria-label="Option 2" />
      </RadioGroup>,
    );
    fireEvent.click(screen.getByRole("radio", { name: "Option 2" }));
    expect(handleValueChange.mock.lastCall?.[0]).toBe("option-2");
  });

  it("moves the selection with the arrow keys", async () => {
    const user = userEvent.setup();
    render(
      <RadioGroup defaultValue="option-1" aria-label="Options">
        <RadioGroupItem value="option-1" aria-label="Option 1" />
        <RadioGroupItem value="option-2" aria-label="Option 2" />
      </RadioGroup>,
    );
    await user.tab();
    await user.keyboard("{ArrowDown}");
    const second = screen.getByRole("radio", { name: "Option 2" });
    expect(document.activeElement).toBe(second);
    expect(second.getAttribute("aria-checked")).toBe("true");
  });

  // Esta prueba verifica que la opción deshabilitada no pueda ser seleccionada ni responda al clic.
  it("ignores clicks on disabled radio items", () => {
    const handleValueChange = vi.fn();
    render(
      <RadioGroup defaultValue="option-1" onValueChange={handleValueChange} aria-label="Options">
        <RadioGroupItem value="option-1" aria-label="Option 1" />
        <RadioGroupItem value="option-2" aria-label="Option 2" disabled />
      </RadioGroup>,
    );
    const disabled = screen.getByRole("radio", { name: "Option 2" });
    expect(disabled.getAttribute("aria-disabled")).toBe("true");
    fireEvent.click(disabled);
    expect(handleValueChange).not.toHaveBeenCalled();
  });
});
