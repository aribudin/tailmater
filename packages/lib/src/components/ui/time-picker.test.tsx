import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vite-plus/test";

import { expectAccessible } from "@/test/axe";

import { Button } from "./button";
import { Dialog, DialogTrigger } from "./dialog";
import { TimePicker, TimePickerDialogContent } from "./time-picker";

function TimeDialog(props: Partial<React.ComponentProps<typeof TimePickerDialogContent>>) {
  return (
    <Dialog>
      <DialogTrigger render={<Button />}>Open</DialogTrigger>
      <TimePickerDialogContent title="Select a time" {...props} />
    </Dialog>
  );
}

describe("TimePicker", () => {
  it("keeps AM or PM while the hour changes", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<TimePicker aria-label="Alarm" defaultValue="23:05" onValueChange={onValueChange} />);
    expect(screen.getByRole("group", { name: "Alarm" })).toBeDefined();
    expect(screen.getByRole("radio", { name: "PM" }).getAttribute("aria-checked")).toBe("true");
    const hour = screen.getByRole("listbox", { name: "Hour" });
    expect(within(hour).getByRole("option", { selected: true }).textContent).toBe("11");

    hour.focus();
    await user.keyboard("{ArrowDown}{ArrowDown}");
    await user.click(screen.getByRole("radio", { name: "AM" }));
    expect(onValueChange.mock.calls.map(([value]) => value)).toEqual(["12:05", "13:05", "01:05"]);
    await expectAccessible();
  });

  it("has no AM and PM with 24 hours", async () => {
    render(<TimePicker aria-label="Departure" defaultValue="19:07" hourCycle={24} />);
    expect(screen.queryByRole("radio")).toBeNull();
    const hour = screen.getByRole("listbox", { name: "Hour" });
    expect(within(hour).getAllByRole("option")).toHaveLength(24);
    expect(within(hour).getByRole("option", { selected: true }).textContent).toBe("19");
    await expectAccessible();
  });

  it("goes from the hour to the minute while typing", async () => {
    const user = userEvent.setup();
    render(
      <form>
        <TimePicker aria-label="Alarm" name="alarm" defaultValue="07:00" />
      </form>,
    );
    await user.click(screen.getByRole("button", { name: "Type the time" }));
    await user.click(screen.getByRole("textbox", { name: "Hour" }));
    await user.keyboard("0945");
    expect(document.activeElement).toBe(screen.getByRole("textbox", { name: "Minute" }));
    await user.tab();
    expect(new FormData(document.querySelector("form")!).get("alarm")).toBe("09:45");
    expect(screen.getByRole("button", { name: "Scroll to the time" })).toBeDefined();
    await expectAccessible();
  });

  it("stays on an hour that does not exist", async () => {
    const user = userEvent.setup();
    render(<TimePicker aria-label="Alarm" defaultValue="07:00" defaultMode="input" />);
    const hour = screen.getByRole<HTMLInputElement>("textbox", { name: "Hour" });
    await user.click(hour);
    await user.keyboard("13");
    expect(document.activeElement).toBe(hour);
    expect(hour.getAttribute("aria-invalid")).toBe("true");
  });
});

describe("TimePickerDialogContent", () => {
  it("sets the hour, then the minute, and reports the time on OK", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<TimeDialog defaultValue="19:00" onValueChange={onValueChange} />);
    await user.click(screen.getByRole("button", { name: "Open" }));
    expect(await screen.findByRole("dialog", { name: "Select a time" })).toBeDefined();
    const hour = screen.getByRole("button", { name: "Hour 07" });
    expect(hour.getAttribute("aria-pressed")).toBe("true");
    await expectAccessible();

    screen.getByRole("listbox", { name: "Hour" }).focus();
    await user.keyboard("{ArrowRight}{Enter}");
    const minute = screen.getByRole("listbox", { name: "Minute" });
    expect(document.activeElement).toBe(minute);
    await user.keyboard("{ArrowLeft}");
    expect(within(minute).getByRole("option", { selected: true }).textContent).toBe("59");
    expect(onValueChange).not.toHaveBeenCalled();

    await user.click(screen.getByRole("button", { name: "OK" }));
    expect(onValueChange.mock.calls).toEqual([["20:59"]]);
  });

  it("forgets the changes on Cancel", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<TimeDialog defaultValue="07:00" onValueChange={onValueChange} />);
    await user.click(screen.getByRole("button", { name: "Open" }));
    await user.click(await screen.findByRole("radio", { name: "PM" }));
    await user.click(screen.getByRole("button", { name: "Cancel" }));
    expect(onValueChange).not.toHaveBeenCalled();
    await user.click(screen.getByRole("button", { name: "Open" }));
    const am = await screen.findByRole("radio", { name: "AM" });
    expect(am.getAttribute("aria-checked")).toBe("true");
  });

  it("forgets the changes when it reopens before it has finished closing", async () => {
    const user = userEvent.setup();
    render(<TimeDialog defaultValue="07:00" />);
    const trigger = screen.getByRole("button", { name: "Open" });
    await user.click(trigger);
    const pm = await screen.findByRole("radio", { name: "PM" });
    await user.click(pm);
    // Without waiting, so that the dialog is still there.
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(pm.isConnected).toBe(true);
    fireEvent.click(trigger);
    const am = await screen.findByRole("radio", { name: "AM" });
    expect(am.getAttribute("aria-checked")).toBe("true");
  });

  it("reads the time from where the dial is touched", async () => {
    const user = userEvent.setup();
    render(<TimeDialog defaultValue="07:00" hourCycle={24} />);
    await user.click(screen.getByRole("button", { name: "Open" }));
    const dial = await screen.findByRole("listbox", { name: "Hour" });
    vi.spyOn(dial, "getBoundingClientRect").mockReturnValue(new DOMRect(0, 0, 256, 256));

    // The 3 o'clock direction on the inner ring, then on the outer one.
    fireEvent.pointerDown(dial, { button: 0, clientX: 201, clientY: 128 });
    expect(screen.getByRole("button", { name: "Hour 15" })).toBeDefined();
    fireEvent.pointerMove(dial, { clientX: 229, clientY: 128 });
    expect(screen.getByRole("button", { name: "Hour 03" })).toBeDefined();
    fireEvent.pointerUp(dial);

    // Two degrees past 3 o'clock: a tap goes to the number 15, and dragging to any minute.
    fireEvent.pointerDown(dial, { button: 0, clientX: 229, clientY: 135 });
    expect(screen.getByRole("button", { name: "Minute 15" })).toBeDefined();
    fireEvent.pointerMove(dial, { clientX: 229, clientY: 150 });
    expect(screen.getByRole("button", { name: "Minute 17" })).toBeDefined();
  });

  it("switches between the dial and typing", async () => {
    const user = userEvent.setup();
    render(<TimeDialog defaultValue="07:30" />);
    await user.click(screen.getByRole("button", { name: "Open" }));
    await user.click(await screen.findByRole("button", { name: "Type the time" }));
    expect(screen.getByRole<HTMLInputElement>("textbox", { name: "Minute" }).value).toBe("30");
    expect(screen.queryByRole("listbox")).toBeNull();
    await expectAccessible();
    await user.click(screen.getByRole("button", { name: "Use the clock" }));
    expect(screen.getByRole("listbox", { name: "Hour" })).toBeDefined();
  });
});
