import { Form } from "@base-ui/react/form";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, it, expect, vi } from "vite-plus/test";

import { expectAccessible } from "@/test/axe";

import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
} from "./combobox";
import { Field, FieldError, FieldLabel } from "./field";
import { Input } from "./input";
import {
  SearchAutocomplete,
  SearchAutocompleteBar,
  SearchAutocompleteInput,
  SearchBar,
  SearchInput,
  SearchResult,
  SearchResultCollection,
  SearchResultGroup,
  SearchResultLabel,
  SearchResults,
} from "./search";
import { TextField, TextFieldGroup } from "./text-field";

function describedBy(element: HTMLElement) {
  return (element.getAttribute("aria-describedby") ?? "")
    .split(" ")
    .map((id) => document.getElementById(id)?.textContent)
    .join(" ");
}

describe("TextField", () => {
  it.each(["filled", "outlined"] as const)("links label and description (%s)", async (variant) => {
    render(<TextField variant={variant} label="Email" description="Work address" />);
    const input = screen.getByRole("textbox", { name: "Email" });
    expect(describedBy(input)).toContain("Work address");
    await expectAccessible();
  });

  it("announces an error in place of the description", async () => {
    render(<TextField label="Email" description="Work address" error="Enter an email" />);
    const input = screen.getByRole("textbox", { name: "Email" });
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(describedBy(input)).toContain("Enter an email");
    expect(screen.queryByText("Work address")).toBeNull();
    await expectAccessible();
  });

  it("shows the message of a failed validation", async () => {
    render(
      <Form>
        <TextField label="Email" validate={(value) => (value ? null : "Enter your email")} />
        <button type="submit">Send</button>
      </Form>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Send" }));

    const input = screen.getByRole("textbox", { name: "Email" });
    await waitFor(() => expect(input.getAttribute("aria-invalid")).toBe("true"));
    expect(describedBy(input)).toContain("Enter your email");
  });

  it("renders a textarea when multiline", async () => {
    const user = userEvent.setup();
    render(<TextField label="Bio" multiline />);
    const input = screen.getByRole<HTMLTextAreaElement>("textbox", { name: "Bio" });
    expect(input.tagName).toBe("TEXTAREA");
    await user.type(input, "Hello");
    expect(input.value).toBe("Hello");
  });

  it("focuses the textarea from the row of its label", async () => {
    const user = userEvent.setup();
    render(<TextField label="Bio" multiline />);
    await user.click(screen.getByText("Bio"));
    expect(document.activeElement).toBe(screen.getByRole("textbox", { name: "Bio" }));
  });

  it("connects fields in a named group", async () => {
    render(
      <TextFieldGroup aria-label="Address">
        <TextField label="Street" />
        <TextField label="City" error="Enter a city" />
      </TextFieldGroup>,
    );
    const group = screen.getByRole("group", { name: "Address" });
    expect(group.contains(screen.getByRole("textbox", { name: "City" }))).toBe(true);
    await expectAccessible();
  });

  it("can be disabled", () => {
    render(<TextField label="Email" disabled />);
    expect(screen.getByRole<HTMLInputElement>("textbox").disabled).toBe(true);
  });
});

describe("Combobox", () => {
  const popup = (
    <ComboboxContent>
      <ComboboxEmpty>No fruit found</ComboboxEmpty>
      <ComboboxList>
        {(item: string) => (
          <ComboboxItem key={item} value={item}>
            {item}
          </ComboboxItem>
        )}
      </ComboboxList>
    </ComboboxContent>
  );

  it("filters its options and picks one with the keyboard", async () => {
    const user = userEvent.setup();
    render(
      <Combobox items={["Apple", "Banana"]}>
        <ComboboxInput label="Fruit" description="Pick one" showClear />
        {popup}
      </Combobox>,
    );
    const input = screen.getByRole<HTMLInputElement>("combobox", { name: "Fruit" });
    expect(describedBy(input)).toContain("Pick one");
    await user.type(input, "ban");
    expect(await screen.findByRole("option", { name: "Banana" })).toBeDefined();
    expect(screen.queryByRole("option", { name: "Apple" })).toBeNull();
    await expectAccessible();
    await user.keyboard("{ArrowDown}{Enter}");
    expect(input.value).toBe("Banana");
    // While it closes, the list is no longer linked to the input that names it.
    await waitFor(() => expect(screen.queryByRole("listbox")).toBeNull());
    await expectAccessible();
    await user.click(screen.getByRole("button", { name: "Clear" }));
    expect(input.value).toBe("");
  });

  it("opens from its arrow button", async () => {
    const user = userEvent.setup();
    render(
      <Combobox items={["Apple", "Banana"]}>
        <ComboboxInput label="Fruit" variant="outlined" />
        {popup}
      </Combobox>,
    );
    await user.click(screen.getByRole("button", { name: "Show options" }));
    expect(await screen.findAllByRole("option")).toHaveLength(2);
    await user.keyboard("{Escape}");
    await user.tab();
    expect(document.activeElement).toBe(document.body);
  });

  it("announces an error and can be disabled", () => {
    render(
      <Combobox items={["Apple"]}>
        <ComboboxInput label="Fruit" error="Choose a fruit" disabled />
      </Combobox>,
    );
    const input = screen.getByRole<HTMLInputElement>("combobox", { name: "Fruit" });
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(describedBy(input)).toContain("Choose a fruit");
    expect(input.disabled).toBe(true);
  });

  it("shows several values as chips", async () => {
    const user = userEvent.setup();
    render(
      <Combobox items={["Apple", "Banana"]} multiple defaultValue={["Apple"]}>
        <ComboboxChips>
          <ComboboxValue>
            {(values: string[]) =>
              values.map((value) => <ComboboxChip key={value}>{value}</ComboboxChip>)
            }
          </ComboboxValue>
          <ComboboxChipsInput aria-label="Fruit" />
        </ComboboxChips>
        {popup}
      </Combobox>,
    );
    await expectAccessible();
    await user.click(screen.getByRole("button", { name: "Remove Apple" }));
    expect(screen.queryByText("Apple")).toBeNull();
  });
});

describe("Field", () => {
  it("composes a labelled input with an error", async () => {
    render(
      <Field data-invalid>
        <FieldLabel htmlFor="email">Email</FieldLabel>
        <Input id="email" aria-invalid aria-describedby="email-error" />
        <FieldError id="email-error">Enter an email</FieldError>
      </Field>,
    );
    expect(describedBy(screen.getByRole("textbox", { name: "Email" }))).toBe("Enter an email");
    await expectAccessible();
  });
});

describe("Search", () => {
  it("renders a plain search field", async () => {
    render(
      <SearchBar>
        <SearchInput aria-label="Search mail" />
      </SearchBar>,
    );
    expect(screen.getByRole("searchbox", { name: "Search mail" })).toBeDefined();
    await expectAccessible();
  });

  it("filters suggestions and picks one with the keyboard", async () => {
    const user = userEvent.setup();
    render(
      <SearchAutocomplete items={["Apple", "Banana"]}>
        <SearchAutocompleteBar aria-label="Fruit">
          <SearchAutocompleteInput aria-label="Search fruit" />
        </SearchAutocompleteBar>
        <SearchResults>
          {(item: string) => (
            <SearchResult key={item} value={item}>
              {item}
            </SearchResult>
          )}
        </SearchResults>
      </SearchAutocomplete>,
    );
    const input = screen.getByRole<HTMLInputElement>("combobox", { name: "Search fruit" });
    await user.type(input, "ban");
    expect(await screen.findByRole("option", { name: "Banana" })).toBeDefined();
    expect(screen.queryByRole("option", { name: "Apple" })).toBeNull();
    await expectAccessible();
    await user.keyboard("{ArrowDown}{Enter}");
    expect(input.value).toBe("Banana");
  });

  it("names groups of suggestions and leaves out empty ones", async () => {
    const user = userEvent.setup();
    const foods = [
      { value: "Recent", items: ["Apple pie"] },
      { value: "Fruit", items: ["Apple", "Banana"] },
    ];
    render(
      <SearchAutocomplete items={foods}>
        <SearchAutocompleteBar aria-label="Food">
          <SearchAutocompleteInput aria-label="Search food" />
        </SearchAutocompleteBar>
        <SearchResults>
          {(group: (typeof foods)[number]) => (
            <SearchResultGroup key={group.value} items={group.items}>
              <SearchResultLabel>{group.value}</SearchResultLabel>
              <SearchResultCollection>
                {(food: string) => (
                  <SearchResult key={food} value={food}>
                    {food}
                  </SearchResult>
                )}
              </SearchResultCollection>
            </SearchResultGroup>
          )}
        </SearchResults>
      </SearchAutocomplete>,
    );
    const input = screen.getByRole<HTMLInputElement>("combobox", { name: "Search food" });
    await user.type(input, "app");
    expect(await screen.findByRole("group", { name: "Recent" })).toBeDefined();
    expect(screen.getByRole("group", { name: "Fruit" })).toBeDefined();
    await expectAccessible();
    await user.clear(input);
    await user.type(input, "ban");
    expect(await screen.findByRole("option", { name: "Banana" })).toBeDefined();
    expect(screen.queryByRole("group", { name: "Recent" })).toBeNull();
  });

  describe("in a small window", () => {
    afterEach(() => vi.unstubAllGlobals());

    function renderSearch() {
      vi.stubGlobal("matchMedia", () => ({
        matches: false,
        addEventListener: () => {},
        removeEventListener: () => {},
      }));
      const onOpenChange = vi.fn();
      render(
        <SearchAutocomplete items={["Apple", "Banana"]} onOpenChange={onOpenChange}>
          <SearchAutocompleteBar aria-label="Fruit">
            <SearchAutocompleteInput aria-label="Search fruit" />
          </SearchAutocompleteBar>
          <SearchResults>
            {(item: string) => (
              <SearchResult key={item} value={item}>
                {item}
              </SearchResult>
            )}
          </SearchResults>
        </SearchAutocomplete>,
      );
      return { onOpenChange, input: screen.getByRole("combobox", { name: "Search fruit" }) };
    }

    it("fills the screen until the back button is pressed", async () => {
      const user = userEvent.setup();
      const { input } = renderSearch();
      expect(screen.queryByRole("button", { name: "Back" })).toBeNull();

      await user.click(input);
      expect(await screen.findAllByRole("option")).toHaveLength(2);
      expect(document.activeElement).toBe(input);
      await expectAccessible();

      await user.click(await screen.findByRole("button", { name: "Back" }));
      await waitFor(() => expect(screen.queryByRole("option")).toBeNull());
      expect(screen.queryByRole("button", { name: "Back" })).toBeNull();
    });

    it("stays open when the keyboard goes to the back button", async () => {
      const user = userEvent.setup();
      const { input, onOpenChange } = renderSearch();
      await user.click(input);
      const back = await screen.findByRole("button", { name: "Back" });

      await user.tab({ shift: true });
      expect(document.activeElement).toBe(back);
      expect(screen.getAllByRole("option")).toHaveLength(2);

      await user.keyboard("{Enter}");
      await waitFor(() => expect(screen.queryByRole("option")).toBeNull());
      expect(onOpenChange.mock.calls.map(([open]) => open)).toEqual([true, false]);
    });
  });
});
