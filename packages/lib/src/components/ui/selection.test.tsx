import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, it, expect, vi } from "vite-plus/test";

import { expectAccessible } from "@/test/axe";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./accordion";
import { Chip, ChipGroup, FilterChip, InputChip } from "./chip";
import { Icon } from "./icon";
import { SegmentedButton, SegmentedButtonItem } from "./segmented-button";
import { Slider, SliderLabel, SliderValue } from "./slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tabs";
import { Toggle } from "./toggle";
import { ToggleGroup, ToggleGroupItem } from "./toggle-group";

describe("Accordion", () => {
  it("links each trigger to its panel", async () => {
    const user = userEvent.setup();
    render(
      <Accordion>
        <AccordionItem value="item-1">
          <AccordionTrigger>Is it accessible?</AccordionTrigger>
          <AccordionContent>Yes. It follows the WAI-ARIA pattern.</AccordionContent>
        </AccordionItem>
      </Accordion>,
    );
    const trigger = screen.getByRole("button", { name: "Is it accessible?" });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    await user.click(trigger);
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    const panel = screen.getByRole("region", { name: "Is it accessible?" });
    expect(trigger.getAttribute("aria-controls")).toBe(panel.id);
    await expectAccessible();
  });
});

describe("Tabs", () => {
  it("switches panels with the keyboard", async () => {
    const user = userEvent.setup();
    render(
      <Tabs defaultValue="music">
        <TabsList aria-label="Media">
          <TabsTrigger value="music">Music</TabsTrigger>
          <TabsTrigger value="photos">Photos</TabsTrigger>
        </TabsList>
        <TabsContent value="music">Songs</TabsContent>
        <TabsContent value="photos">Pictures</TabsContent>
      </Tabs>,
    );
    await expectAccessible();
    await user.tab();
    await user.keyboard("{ArrowRight}{Enter}");
    expect(screen.getByRole("tab", { name: "Photos" }).getAttribute("aria-selected")).toBe("true");
    expect(screen.getByRole("tabpanel", { name: "Photos" }).textContent).toBe("Pictures");
  });
});

describe("SegmentedButton", () => {
  it("always keeps one option selected in single mode", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <SegmentedButton aria-label="Size" defaultValue={["s"]} onValueChange={onValueChange}>
        <SegmentedButtonItem value="s">Small</SegmentedButtonItem>
        <SegmentedButtonItem value="m">Medium</SegmentedButtonItem>
      </SegmentedButton>,
    );
    const small = screen.getByRole("button", { name: "Small" });
    await user.click(small);
    expect(small.getAttribute("aria-pressed")).toBe("true");
    expect(onValueChange).not.toHaveBeenCalled();

    await user.click(screen.getByRole("button", { name: "Medium" }));
    expect(onValueChange.mock.lastCall?.[0]).toEqual(["m"]);
    expect(small.getAttribute("aria-pressed")).toBe("false");
    await expectAccessible();
  });

  it("allows any number of options in multiple mode", async () => {
    const user = userEvent.setup();
    render(
      <SegmentedButton aria-label="Format" multiple defaultValue={["b"]}>
        <SegmentedButtonItem value="b">Bold</SegmentedButtonItem>
        <SegmentedButtonItem value="i">Italic</SegmentedButtonItem>
      </SegmentedButton>,
    );
    const bold = screen.getByRole("button", { name: "Bold" });
    await user.click(bold);
    expect(bold.getAttribute("aria-pressed")).toBe("false");
  });
});

describe("Toggle", () => {
  it("reports its pressed state in every style", async () => {
    const user = userEvent.setup();
    render(
      <>
        {(["default", "outline", "filled", "secondary", "elevated"] as const).map((variant) => (
          <Toggle key={variant} variant={variant}>
            {variant}
          </Toggle>
        ))}
        <Toggle size="icon" shape="square" aria-label="Favorite" />
      </>,
    );
    for (const toggle of screen.getAllByRole("button")) {
      await user.click(toggle);
      expect(toggle.getAttribute("aria-pressed")).toBe("true");
    }
    await expectAccessible();
  });
});

describe("ToggleGroup", () => {
  it("keeps one item selected when it is required", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <ToggleGroup
        aria-label="Colors"
        spacing={0}
        multiple
        required
        defaultValue={["red", "green"]}
        onValueChange={onValueChange}
      >
        <ToggleGroupItem value="red">Red</ToggleGroupItem>
        <ToggleGroupItem value="green">Green</ToggleGroupItem>
      </ToggleGroup>,
    );
    const red = screen.getByRole("button", { name: "Red" });
    const green = screen.getByRole("button", { name: "Green" });
    await user.click(red);
    expect(red.getAttribute("aria-pressed")).toBe("false");
    await user.click(green);
    expect(green.getAttribute("aria-pressed")).toBe("true");
    expect(onValueChange).toHaveBeenCalledOnce();
    expect(screen.getByRole("group").hasAttribute("required")).toBe(false);
    await expectAccessible();
  });

  it("shares its shape with the items", () => {
    render(
      <ToggleGroup aria-label="Align" shape="square">
        <ToggleGroupItem value="top">Top</ToggleGroupItem>
      </ToggleGroup>,
    );
    expect(screen.getByRole("group").hasAttribute("shape")).toBe(false);
    expect(screen.getByRole("button").className).toContain(
      "[--button-corner:var(--button-square)]",
    );
  });

  it("moves with the arrow keys of its orientation", async () => {
    const user = userEvent.setup();
    render(
      <ToggleGroup aria-label="Align" orientation="vertical">
        <ToggleGroupItem value="top">Top</ToggleGroupItem>
        <ToggleGroupItem value="bottom">Bottom</ToggleGroupItem>
      </ToggleGroup>,
    );
    await user.tab();
    await user.keyboard("{ArrowDown}");
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Bottom" }));
  });
});

// jsdom has no layout, and edge-aligned thumbs stay hidden until they are measured.
const sliderInJsdom = { thumbAlignment: "center" } as const;

describe("Slider", () => {
  it("is labelled and moves with the arrow keys", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <Slider {...sliderInJsdom} defaultValue={40} onValueChange={onValueChange}>
        <SliderLabel>Volume</SliderLabel>
        <SliderValue />
      </Slider>,
    );
    expect(await screen.findByRole("slider", { name: "Volume" })).toBeDefined();
    await user.tab();
    await user.keyboard("{ArrowRight}");
    expect(onValueChange.mock.lastCall?.[0]).toBe(41);
    await expectAccessible();
  });

  it("moves with the arrow keys when it is vertical", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <Slider
        {...sliderInJsdom}
        orientation="vertical"
        aria-label="Brightness"
        defaultValue={40}
        onValueChange={onValueChange}
      />,
    );
    const slider = await screen.findByRole("slider", { name: "Brightness" });
    expect(slider.getAttribute("aria-orientation")).toBe("vertical");
    await user.tab();
    await user.keyboard("{ArrowUp}{End}");
    expect(onValueChange.mock.calls.map(([value]) => value)).toEqual([41, 100]);
    await expectAccessible();
  });

  it("marks both ends of a range, and only the far end otherwise", () => {
    const { container, rerender } = render(<Slider {...sliderInJsdom} aria-label="Volume" />);
    const stops = () => container.querySelectorAll("[data-slot=slider-stop]").length;
    expect(stops()).toBe(1);
    rerender(
      <Slider
        {...sliderInJsdom}
        key="range"
        defaultValue={[20, 80]}
        aria-label={["Low", "High"]}
      />,
    );
    expect(stops()).toBe(2);
  });

  it("marks both ends when it is centered", async () => {
    const { container } = render(
      <Slider {...sliderInJsdom} centered min={-50} max={50} defaultValue={0} aria-label="Tint" />,
    );
    expect(container.querySelectorAll("[data-slot=slider-stop]").length).toBe(2);
    expect(screen.getByRole("slider", { name: "Tint" }).getAttribute("aria-valuenow")).toBe("0");
    await expectAccessible();
  });

  it("only shows an icon where the track has room and a clear start", async () => {
    const { container, rerender } = render(
      <Slider {...sliderInJsdom} size="md" icon="♪" aria-label="Volume" />,
    );
    const icon = () => container.querySelector("[data-slot=slider-icon]");
    expect(icon()?.getAttribute("aria-hidden")).toBe("true");
    expect(screen.getByRole("slider", { name: "Volume" })).toBeDefined();
    await expectAccessible();

    rerender(<Slider {...sliderInJsdom} size="sm" icon="♪" aria-label="Volume" />);
    expect(icon()).toBeNull();
    rerender(<Slider {...sliderInJsdom} size="md" centered icon="♪" aria-label="Volume" />);
    expect(icon()).toBeNull();
  });

  it("names each handle of a range", () => {
    render(
      <Slider
        {...sliderInJsdom}
        defaultValue={[20, 80]}
        aria-label={["Minimum price", "Maximum price"]}
      />,
    );
    expect(screen.getByRole("slider", { name: "Minimum price" })).toBeDefined();
    expect(screen.getByRole("slider", { name: "Maximum price" })).toBeDefined();
  });
});

describe("Chip", () => {
  it("exposes the right control for each kind", async () => {
    const user = userEvent.setup();
    const onRemove = vi.fn();
    render(
      <>
        <Chip>Add to calendar</Chip>
        <FilterChip>Vegetarian</FilterChip>
        <InputChip onRemove={onRemove} removeLabel="Remove Ada">
          Ada
        </InputChip>
      </>,
    );
    const filter = screen.getByRole("button", { name: "Vegetarian" });
    await user.click(filter);
    expect(filter.getAttribute("aria-pressed")).toBe("true");
    await user.click(screen.getByRole("button", { name: "Remove Ada" }));
    await waitFor(() => expect(onRemove).toHaveBeenCalledTimes(1));
    expect(screen.queryByRole("button", { name: "Ada" })).toBeNull();
    await expectAccessible();
  });

  it("keeps the name of a filter chip with an icon", async () => {
    const user = userEvent.setup();
    render(<FilterChip icon={<Icon>local_fire_department</Icon>}>Spicy</FilterChip>);
    const chip = screen.getByRole("button", { name: "Spicy" });
    await user.click(chip);
    expect(chip.getAttribute("aria-pressed")).toBe("true");
    await expectAccessible();
  });

  it("lets an input chip be selected and removed separately", async () => {
    const user = userEvent.setup();
    const onRemove = vi.fn();
    const onPressedChange = vi.fn();
    render(
      <InputChip
        avatar={<img src="ada.png" alt="" />}
        onPressedChange={onPressedChange}
        onRemove={onRemove}
        removeLabel="Remove Ada"
      >
        Ada
      </InputChip>,
    );
    const chip = screen.getByRole("button", { name: "Ada" });
    await user.click(chip);
    expect(chip.getAttribute("aria-pressed")).toBe("true");
    expect(onRemove).not.toHaveBeenCalled();
    await user.click(screen.getByRole("button", { name: "Remove Ada" }));
    expect(onRemove).toHaveBeenCalledTimes(1);
    expect(onPressedChange).toHaveBeenCalledTimes(1);
    await expectAccessible();
  });

  it("removes input chips with the keyboard and keeps the focus in the group", async () => {
    const user = userEvent.setup();
    function People() {
      const [people, setPeople] = useState(["Ada", "Grace", "Linus"]);
      return (
        <div>
          {people.map((person) => (
            <InputChip
              key={person}
              defaultPressed={person === "Grace" ? true : undefined}
              removeLabel={`Remove ${person}`}
              onRemove={() => setPeople(people.filter((other) => other !== person))}
            >
              {person}
            </InputChip>
          ))}
        </div>
      );
    }
    render(<People />);
    const button = (name: string) => screen.queryByRole("button", { name });

    act(() => button("Remove Ada")!.focus());
    await user.keyboard("{Delete}");
    expect(button("Remove Ada")).toBeNull();
    expect(document.activeElement).toBe(button("Grace"));

    await user.keyboard("{Backspace}");
    expect(button("Grace")).toBeNull();
    expect(document.activeElement).toBe(button("Remove Linus"));

    await user.keyboard("{Enter}");
    expect(button("Remove Linus")).toBeNull();
  });

  it("goes to the previous input chip after the last one", async () => {
    const user = userEvent.setup();
    function Chips() {
      const [names, setNames] = useState(["Ada", "Grace"]);
      return names.map((name) => (
        <InputChip
          key={name}
          removeLabel={`Remove ${name}`}
          onRemove={() => setNames(names.filter((other) => other !== name))}
        >
          {name}
        </InputChip>
      ));
    }
    render(<Chips />);
    await user.click(screen.getByRole("button", { name: "Remove Grace" }));
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Remove Ada" }));
  });

  it("moves between the chips of a group with the arrow keys", async () => {
    const user = userEvent.setup();
    render(
      <>
        <ChipGroup aria-label="Trip">
          <FilterChip>Vegan</FilterChip>
          <FilterChip disabled>Sold out</FilterChip>
          <InputChip defaultPressed removeLabel="Remove Manila" onRemove={() => {}}>
            Manila
          </InputChip>
          <InputChip removeLabel="Remove Ada" onRemove={() => {}}>
            Ada
          </InputChip>
        </ChipGroup>
        <button>After</button>
      </>,
    );
    const button = (name: string) => screen.getByRole("button", { name });
    await user.tab();
    expect(document.activeElement).toBe(button("Vegan"));
    for (const name of ["Manila", "Remove Manila", "Remove Ada", "Vegan"]) {
      await user.keyboard("{ArrowRight}");
      expect(document.activeElement).toBe(button(name));
    }
    await user.keyboard("{ArrowLeft}");
    expect(document.activeElement).toBe(button("Remove Ada"));
    await user.tab();
    expect(document.activeElement).toBe(button("After"));
    await user.tab({ shift: true });
    expect(document.activeElement).toBe(button("Remove Ada"));

    await user.click(button("Vegan"));
    expect(button("Vegan").getAttribute("aria-pressed")).toBe("true");
    await expectAccessible();
  });

  it("keeps a group of chips reachable when its current chip goes away", async () => {
    const user = userEvent.setup();
    function Chips({ names }: { names: string[] }) {
      return (
        <ChipGroup aria-label="People">
          {names.map((name) => (
            <InputChip key={name} removeLabel={`Remove ${name}`} onRemove={() => {}}>
              {name}
            </InputChip>
          ))}
        </ChipGroup>
      );
    }
    const { rerender } = render(<Chips names={["Ada", "Grace", "Linus"]} />);
    await user.tab();
    await user.keyboard("{ArrowLeft}");
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Remove Linus" }));
    await user.tab();
    rerender(<Chips names={["Ada"]} />);
    await user.tab();
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Remove Ada" }));
  });

  it("leaves the focus alone while an input chip is still there", async () => {
    const user = userEvent.setup();
    const onRemove = vi.fn();
    render(
      <InputChip onRemove={onRemove} removeLabel="Remove Ada" defaultPressed>
        Ada
      </InputChip>,
    );
    const chip = screen.getByRole("button", { name: "Ada" });
    act(() => chip.focus());
    await user.keyboard("{Delete}");
    expect(onRemove).toHaveBeenCalledTimes(1);
    expect(document.activeElement).toBe(chip);
  });
});
