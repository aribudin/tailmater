import { Form } from "@base-ui/react/form";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, it, expect, vi } from "vite-plus/test";

import { expectAccessible } from "@/test/axe";

import { Button } from "./button";
import { Calendar } from "./calendar";
import { DatePicker, DatePickerDialogContent, DateRangePickerDialogContent } from "./date-picker";
import { Dialog, DialogTrigger } from "./dialog";

function DateDialog(props: React.ComponentProps<typeof DatePickerDialogContent>) {
  return (
    <Dialog>
      <DialogTrigger render={<Button />}>Open</DialogTrigger>
      <DatePickerDialogContent {...props} />
    </Dialog>
  );
}

function RangeDialog(props: React.ComponentProps<typeof DateRangePickerDialogContent>) {
  return (
    <Dialog>
      <DialogTrigger render={<Button />}>Open</DialogTrigger>
      <DateRangePickerDialogContent {...props} />
    </Dialog>
  );
}

const focusedName = () => document.activeElement?.getAttribute("aria-label");
const day = (name: string | RegExp) => screen.getByRole("button", { name });

/** Makes the window narrow for the components. */
function mockCompactWindow() {
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: query.includes("max-width: 599"),
    addEventListener: () => {},
    removeEventListener: () => {},
  }));
}
afterEach(() => {
  vi.unstubAllGlobals();
});

describe("Calendar", () => {
  it("keeps its elements when it renders again", async () => {
    const calendar = <Calendar mode="single" month={new Date(2025, 7, 1)} />;
    const { rerender } = render(calendar);
    const button = day(/August 17th, 2025/);
    rerender(<Calendar mode="single" month={new Date(2025, 7, 1)} className="p-4" />);
    expect(day(/August 17th, 2025/)).toBe(button);
    await expectAccessible();
  });
});

describe("DatePicker", () => {
  it.each([
    ["8/17/2025", "2025-08-17"],
    ["08-17-2025", "2025-08-17"],
    ["8.17 2025", "2025-08-17"],
    ["08172025", "2025-08-17"],
    ["2025-08-17", "2025-08-17"],
  ])("reads %s", async (typed, value) => {
    const user = userEvent.setup();
    render(
      <form>
        <DatePicker label="Departure" name="departure" />
      </form>,
    );
    const field = screen.getByRole<HTMLInputElement>("textbox", { name: "Departure" });
    await user.type(field, typed);
    expect(field.value).toBe(typed);
    await user.tab();
    expect(field.value).toBe("08/17/2025");
    expect(new FormData(document.querySelector("form")!).get("departure")).toBe(value);
  });

  it("follows the order of the locale", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<DatePicker label="Abreise" locale="de-DE" onValueChange={onValueChange} />);
    const field = screen.getByRole<HTMLInputElement>("textbox", { name: "Abreise" });
    await user.type(field, "7.8.2025{Enter}");
    expect(onValueChange).toHaveBeenLastCalledWith("2025-08-07");
    expect(field.value).toBe("07.08.2025");
  });

  it("explains dates that it cannot take", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <DatePicker
        label="Departure"
        defaultValue="2025-08-17"
        min="2025-08-01"
        onValueChange={onValueChange}
      />,
    );
    const field = screen.getByRole("textbox", { name: "Departure" });
    expect(screen.getByText("MM/DD/YYYY")).toBeDefined();
    await user.clear(field);
    await user.type(field, "02/30/2026");
    expect(field.getAttribute("aria-invalid")).not.toBe("true");
    await user.tab();
    expect(field.getAttribute("aria-invalid")).toBe("true");
    expect(screen.getByText("Use the format MM/DD/YYYY")).toBeDefined();
    expect(onValueChange).toHaveBeenLastCalledWith("");

    await user.clear(field);
    await user.type(field, "07/31/2025{Enter}");
    expect(screen.getByText("This date is not available")).toBeDefined();
    await expectAccessible();
  });

  it("chooses a day with the keyboard", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <DatePicker label="Departure" defaultValue="2025-08-17" onValueChange={onValueChange} />,
    );
    const trigger = screen.getByRole("button", { name: "Choose a date" });
    await user.click(trigger);
    expect(await screen.findByRole("dialog", { name: "Departure" })).toBeDefined();
    await waitFor(() => expect(focusedName()).toBe("Sunday, August 17, 2025, Selected"));
    await expectAccessible();

    await user.keyboard("{End}");
    expect(focusedName()).toBe("Sunday, August 31, 2025");
    await user.keyboard("{Home}");
    expect(focusedName()).toBe("Friday, August 1, 2025");
    await user.keyboard("{PageDown}{ArrowRight}");
    expect(focusedName()).toBe("Tuesday, September 2, 2025");
    await user.keyboard("{Enter}");
    expect(onValueChange.mock.calls).toEqual([["2025-09-02"]]);
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(document.activeElement).toBe(trigger);
  });

  it("changes the date only on OK", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <DatePicker label="Departure" defaultValue="2025-08-17" onValueChange={onValueChange} />,
    );
    const trigger = screen.getByRole("button", { name: "Choose a date" });
    await user.click(trigger);
    await user.click(day("Tuesday, August 19, 2025"));
    await user.click(day("Cancel"));
    expect(onValueChange).not.toHaveBeenCalled();

    await user.click(trigger);
    expect(day("Sunday, August 17, 2025, Selected")).toBeDefined();
    await user.click(day("Tuesday, August 19, 2025"));
    await user.click(day("OK"));
    expect(onValueChange.mock.calls).toEqual([["2025-08-19"]]);
    expect(screen.getByRole<HTMLInputElement>("textbox").value).toBe("08/19/2025");
  });

  it("chooses the month and the year from lists", async () => {
    const user = userEvent.setup();
    render(
      <DatePicker label="Departure" defaultValue="2025-08-17" min="2024-03-01" max="2026-10-31" />,
    );
    await user.click(day("Choose a date"));
    await user.click(day("Aug, Month"));
    const months = screen.getByRole("listbox", { name: "Month" });
    expect(document.activeElement?.textContent).toBe("August");
    await expectAccessible();
    await user.keyboard("{ArrowDown}{Enter}");
    expect(months.isConnected).toBe(false);
    expect(focusedName()).toBe("Monday, September 1, 2025");

    await user.keyboard("{Shift>}Y{/Shift}");
    const years = screen.getByRole("listbox", { name: "Year" });
    expect(within(years).getAllByRole("option")).toHaveLength(3);
    await user.keyboard("{Escape}");
    expect(years.isConnected).toBe(false);
    expect(screen.getByRole("dialog")).toBeDefined();
    await user.keyboard("{Shift>}Y{/Shift}{ArrowDown}{Enter}");
    // The month after the last one is not available.
    await user.click(day("Next month"));
    await user.click(day("Next month"));
    expect(day("Oct, Month")).toBeDefined();
    expect(day("Next month").getAttribute("aria-disabled")).toBe("true");
  });

  it("opens a dialog in small windows", async () => {
    mockCompactWindow();
    const user = userEvent.setup();
    render(<DatePicker label="Departure" defaultValue="2025-08-17" />);
    await user.click(day("Choose a date"));
    const dialog = await screen.findByRole("dialog", { name: "Departure" });
    expect(dialog.dataset.slot).toBe("date-picker-dialog-content");
    await user.click(day("Friday, August 1, 2025"));
    await user.click(day("OK"));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(screen.getByRole<HTMLInputElement>("textbox").value).toBe("08/01/2025");
  });

  it("stops a form with an incomplete date", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault());
    render(
      <Form onSubmit={onSubmit}>
        <DatePicker label="Departure" name="departure" />
        <Button type="submit">Send</Button>
      </Form>,
    );
    const field = screen.getByRole("textbox", { name: "Departure" });
    await user.type(field, "08/17");
    await user.click(day("Send"));
    expect(onSubmit).not.toHaveBeenCalled();
    expect(screen.getByText("Use the format MM/DD/YYYY")).toBeDefined();
    await user.type(field, "/2025");
    await user.click(day("Send"));
    expect(onSubmit).toHaveBeenCalledOnce();
    expect(field.getAttribute("aria-invalid")).not.toBe("true");
  });

  it("does not open while it is disabled", async () => {
    render(<DatePicker label="Departure" disabled />);
    expect(day("Choose a date").hasAttribute("data-disabled")).toBe(true);
    await expectAccessible();
  });
});

describe("DatePickerDialogContent", () => {
  it("shows the chosen day, and years in a grid", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<DateDialog defaultValue="2025-08-17" onValueChange={onValueChange} />);
    await user.click(day("Open"));
    expect(await screen.findByRole("dialog", { name: "Select date" })).toBeDefined();
    expect(screen.getByText("Sun, Aug 17")).toBeDefined();
    await user.click(day("Tuesday, August 19, 2025"));
    expect(screen.getByText("Tue, Aug 19")).toBeDefined();
    await expectAccessible();

    await user.click(day("August 2025, Year"));
    await user.keyboard("{ArrowRight}{ArrowDown}");
    expect(document.activeElement?.textContent).toBe("2029");
    await expectAccessible();
    await user.keyboard("{Enter}");
    expect(day("August 2029, Year")).toBeDefined();
    await user.click(day("OK"));
    expect(onValueChange.mock.calls).toEqual([["2025-08-19"]]);
  });

  it("takes a typed date", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<DateDialog defaultMode="input" onValueChange={onValueChange} />);
    await user.click(day("Open"));
    const field = await screen.findByRole("textbox", { name: "Date" });
    await waitFor(() => expect(document.activeElement).toBe(field));
    expect(screen.getByText("Enter date")).toBeDefined();
    expect(day("OK").hasAttribute("data-disabled")).toBe(true);
    await expectAccessible();
    await user.type(field, "8/17/2025{Enter}");
    expect(onValueChange.mock.calls).toEqual([["2025-08-17"]]);
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  it("can remove the date", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<DateDialog defaultValue="2025-08-17" clearable onValueChange={onValueChange} />);
    await user.click(day("Open"));
    await user.click(day("Clear"));
    await user.click(day("OK"));
    expect(onValueChange.mock.calls).toEqual([[""]]);
  });

  it("starts over when it opens again", async () => {
    const user = userEvent.setup();
    render(<DateDialog defaultValue="2025-08-17" />);
    await user.click(day("Open"));
    await user.click(day("Tuesday, August 19, 2025"));
    await user.click(day("Cancel"));
    await user.click(day("Open"));
    expect(screen.getByText("Sun, Aug 17")).toBeDefined();
  });
});

describe("DateRangePickerDialogContent", () => {
  const range = { start: "2025-08-17", end: "2025-08-23" };

  it("takes the first and the last date", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<RangeDialog defaultValue={range} onValueChange={onValueChange} />);
    await user.click(day("Open"));
    expect(await screen.findByRole("dialog", { name: "Select dates" })).toBeDefined();
    expect(screen.getByText("Aug 17 – Aug 23")).toBeDefined();
    expect(day("Sunday, August 17, 2025, Start date")).toBeDefined();
    await expectAccessible();

    await user.click(day("Friday, August 29, 2025"));
    expect(screen.getByText("Aug 29 – End date")).toBeDefined();
    expect(day("OK").hasAttribute("data-disabled")).toBe(true);
    // A date before the first one starts again.
    await user.click(day("Thursday, August 28, 2025"));
    await user.click(day("Tuesday, September 2, 2025"));
    await user.click(day("OK"));
    expect(onValueChange.mock.calls).toEqual([[{ start: "2025-08-28", end: "2025-09-02" }]]);
  });

  it("moves between the months with the keyboard", async () => {
    const user = userEvent.setup();
    const isDateDisabled = (date: string) => date === "2025-09-24";
    render(<RangeDialog defaultValue={range} max="2026-10-10" isDateDisabled={isDateDisabled} />);
    await user.click(day("Open"));
    await waitFor(() => expect(focusedName()).toBe("Sunday, August 17, 2025, Start date"));
    const names: Record<string, string> = {
      "{ArrowDown}{ArrowDown}{ArrowRight}": "Monday, September 1, 2025",
      // Skips the day that is not available.
      "{End}{ArrowUp}{ArrowRight}": "Thursday, September 25, 2025",
      // This month has no days before the focus moves there.
      "{Shift>}{PageDown}{/Shift}": "Friday, September 25, 2026",
      "{Home}{PageDown}": "Thursday, October 1, 2026",
      "{PageDown}": "Thursday, October 1, 2026",
      "{Shift>}{PageUp}{/Shift}{PageUp}{End}": "Tuesday, September 30, 2025",
    };
    for (const [keys, name] of Object.entries(names)) {
      await user.keyboard(keys);
      expect(focusedName()).toBe(name);
    }
    // All months are one Tab stop.
    expect(document.querySelectorAll("[data-slot=calendar] [tabindex='0']")).toHaveLength(1);
  });

  it("takes typed dates in the right order", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<RangeDialog defaultMode="input" onValueChange={onValueChange} />);
    await user.click(day("Open"));
    await user.type(await screen.findByRole("textbox", { name: "Start date" }), "08/17/2025");
    const end = screen.getByRole("textbox", { name: "End date" });
    await user.type(end, "08/12/2025{Enter}");
    expect(screen.getByText("The end is before the start")).toBeDefined();
    expect(onValueChange).not.toHaveBeenCalled();
    await expectAccessible();
    await user.clear(end);
    await user.type(end, "01/03/2026");
    expect(screen.getByText("Aug 17, 2025 – Jan 3, 2026")).toBeDefined();
    await user.keyboard("{Enter}");
    expect(onValueChange.mock.calls).toEqual([[{ start: "2025-08-17", end: "2026-01-03" }]]);
  });

  it("fills small windows, with Save at the top", async () => {
    mockCompactWindow();
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<RangeDialog defaultValue={range} title="Trip" onValueChange={onValueChange} />);
    await user.click(day("Open"));
    expect(await screen.findByRole("dialog", { name: "Trip" })).toBeDefined();
    expect(screen.queryByRole("button", { name: "OK" })).toBeNull();
    expect(day("Close")).toBeDefined();
    await expectAccessible();
    await user.click(day("Save"));
    expect(onValueChange.mock.calls).toEqual([[range]]);
  });
});
