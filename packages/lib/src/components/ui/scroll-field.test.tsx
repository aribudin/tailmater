import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vite-plus/test";

import { expectAccessible } from "@/test/axe";

import { ScrollField } from "./scroll-field";

const twoDigits = (value: number) => String(value).padStart(2, "0");

const selected = () => screen.getByRole("option", { selected: true }).textContent;

describe("ScrollField", () => {
  it("moves with the arrow keys and stops at the last value", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <ScrollField
        aria-label="Weight"
        min={10}
        max={20}
        step={5}
        defaultValue={10}
        onValueChange={onValueChange}
      />,
    );
    expect(screen.getByRole("listbox", { name: "Weight" })).toBeDefined();
    expect(selected()).toBe("10");
    await user.tab();
    await user.keyboard("{ArrowDown}{ArrowDown}{ArrowDown}{Home}");
    expect(onValueChange.mock.calls.map(([value]) => value)).toEqual([15, 20, 10]);
    await expectAccessible();
  });

  it("continues from the last value to the first one when it loops", async () => {
    const user = userEvent.setup();
    render(<ScrollField aria-label="Hour" min={1} max={12} defaultValue={12} loop />);
    // The copies that make it loop are hidden from screen readers.
    expect(screen.getAllByRole("option")).toHaveLength(12);
    await user.tab();
    await user.keyboard("{ArrowDown}");
    expect(selected()).toBe("1");
    await user.keyboard("{ArrowUp}{ArrowUp}");
    expect(selected()).toBe("11");
    expect(screen.getAllByRole("option")).toHaveLength(12);
    await expectAccessible();
  });

  it("selects a value that is clicked or typed", async () => {
    const user = userEvent.setup();
    render(<ScrollField aria-label="Minute" max={59} format={twoDigits} loop />);
    await user.click(screen.getByRole("option", { name: "01" }));
    expect(selected()).toBe("01");
    screen.getByRole("listbox").focus();
    await user.keyboard("42");
    expect(selected()).toBe("42");
  });

  it("follows scrolling", () => {
    const onValueChange = vi.fn();
    render(<ScrollField aria-label="Rounds" max={9} onValueChange={onValueChange} />);
    fireEvent.scroll(screen.getByRole("listbox"), { target: { scrollTop: 3 * 52 } });
    // Nothing has a size in jsdom, just like in a hidden field, whose scrolling doesn't count.
    expect(onValueChange).not.toHaveBeenCalled();

    vi.spyOn(screen.getByRole("listbox"), "clientHeight", "get").mockReturnValue(120);
    fireEvent.scroll(screen.getByRole("listbox"), { target: { scrollTop: 4 * 52 } });
    expect(onValueChange.mock.lastCall?.[0]).toBe(4);
    expect(selected()).toBe("4");
  });

  it("takes typed values in input mode", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <ScrollField
        aria-label="Hour"
        max={23}
        format={twoDigits}
        mode="input"
        onValueChange={onValueChange}
      />,
    );
    const input = screen.getByRole<HTMLInputElement>("textbox", { name: "Hour" });
    await user.type(input, "7", { initialSelectionStart: 0, initialSelectionEnd: 2 });
    expect(onValueChange).not.toHaveBeenCalled();
    await user.tab();
    expect(input.value).toBe("07");

    await user.type(input, "99", { initialSelectionStart: 0, initialSelectionEnd: 2 });
    expect(input.getAttribute("aria-invalid")).toBe("true");
    await expectAccessible();
    await user.tab();
    expect(input.value).toBe("07");
    expect(onValueChange.mock.calls).toEqual([[7]]);
  });

  it("completes text from its first letters", async () => {
    const user = userEvent.setup();
    const units = ["Grams", "Ounces", "Pounds"];
    render(
      <form>
        <ScrollField
          aria-label="Unit"
          name="unit"
          max={2}
          format={(index) => units[index]}
          mode="input"
        />
      </form>,
    );
    const input = screen.getByRole<HTMLInputElement>("textbox", { name: "Unit" });
    await user.type(input, "ou{Enter}", { initialSelectionStart: 0, initialSelectionEnd: 5 });
    expect(input.value).toBe("Ounces");
    expect(new FormData(document.querySelector("form")!).get("unit")).toBe("1");
  });

  it("does nothing while it is disabled", async () => {
    const user = userEvent.setup();
    render(<ScrollField aria-label="Hour" max={9} disabled />);
    await user.click(screen.getByRole("option", { name: "1" }));
    expect(selected()).toBe("0");
    await user.tab();
    expect(document.activeElement).toBe(document.body);
    await expectAccessible();
  });
});
