import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vite-plus/test";

import { expectAccessible } from "@/test/axe";

import { Fab } from "./fab";
import { Icon } from "./icon";
import { NavigationItem } from "./navigation-item";
import {
  NavigationRail,
  NavigationRailHeader,
  NavigationRailProvider,
  NavigationRailSection,
  NavigationRailTrigger,
  type NavigationRailProps,
} from "./navigation-rail";

const Rail = (props: Partial<NavigationRailProps>) => (
  <NavigationRail aria-label="Main" {...props}>
    <NavigationRailHeader>
      <NavigationRailTrigger aria-label="Menu" />
      <Fab size="extended">
        <Icon>edit</Icon> Compose
      </Fab>
    </NavigationRailHeader>
    <NavigationItem href="#inbox" active icon={<Icon>inbox</Icon>}>
      Inbox
    </NavigationItem>
    <NavigationRailSection label="Labels">
      <NavigationItem href="#work" icon={<Icon>work</Icon>}>
        Work
      </NavigationItem>
    </NavigationRailSection>
  </NavigationRail>
);

const menu = () => screen.getByRole("button", { name: "Menu" });

describe("NavigationRail", () => {
  it("expands and collapses with its trigger, which announces the state", async () => {
    const user = userEvent.setup();
    const onExpandedChange = vi.fn();
    render(
      <NavigationRailProvider onExpandedChange={onExpandedChange}>
        <Rail />
      </NavigationRailProvider>,
    );
    const rail = screen.getByRole("navigation", { name: "Main" });
    expect(menu().getAttribute("aria-expanded")).toBe("false");
    expect(menu().getAttribute("aria-controls")).toBe(rail.id);
    expect(rail.hasAttribute("data-expanded")).toBe(false);
    expect(screen.getByRole("button", { name: "Compose" })).toBeDefined();
    await expectAccessible();

    await user.click(menu());
    expect(menu().getAttribute("aria-expanded")).toBe("true");
    expect(rail.hasAttribute("data-expanded")).toBe(true);
    expect(within(rail).getByRole("group", { name: "Labels" })).toBeDefined();
    expect(document.activeElement).toBe(menu());
    await expectAccessible();

    await user.click(menu());
    expect(onExpandedChange.mock.calls).toEqual([[true], [false]]);
  });

  it("can be controlled", async () => {
    const user = userEvent.setup();
    render(
      <NavigationRailProvider expanded>
        <Rail />
      </NavigationRailProvider>,
    );
    await user.click(menu());
    expect(menu().getAttribute("aria-expanded")).toBe("true");
  });

  it("is a dialog while a modal rail is expanded", async () => {
    const user = userEvent.setup();
    render(
      <NavigationRailProvider>
        <Rail modal />
      </NavigationRailProvider>,
    );
    const trigger = menu();
    await user.click(trigger);
    const dialog = await screen.findByRole("dialog", { name: "Main" });
    await waitFor(() => expect(dialog.contains(document.activeElement)).toBe(true));
    expect(within(dialog).getByRole("button", { name: "Menu", expanded: true })).toBeDefined();
    await expectAccessible();

    await user.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    await waitFor(() => expect(document.activeElement).toBe(trigger));
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
  });

  it("closes a modal rail when a destination is chosen", async () => {
    const user = userEvent.setup();
    render(
      <NavigationRailProvider defaultExpanded>
        <Rail modal />
      </NavigationRailProvider>,
    );
    const dialog = await screen.findByRole("dialog");
    await user.click(within(dialog).getByRole("link", { name: "Work" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  it("returns the focus to the outer trigger when a rail hides", async () => {
    const user = userEvent.setup();
    render(
      <NavigationRailProvider>
        <NavigationRailTrigger aria-label="Open menu" />
        <Rail hideWhenCollapsed />
      </NavigationRailProvider>,
    );
    const rail = document.querySelector("nav")!;
    expect(rail.hasAttribute("inert")).toBe(true);
    await expectAccessible();

    const outer = screen.getByRole("button", { name: "Open menu" });
    await user.click(outer);
    expect(rail.hasAttribute("inert")).toBe(false);
    await user.click(menu());
    expect(rail.hasAttribute("inert")).toBe(true);
    expect(document.activeElement).toBe(outer);
  });

  it("only exists while expanded when it is modal and hidden", async () => {
    const user = userEvent.setup();
    render(
      <NavigationRailProvider>
        <NavigationRailTrigger aria-label="Open menu" />
        <Rail modal hideWhenCollapsed />
      </NavigationRailProvider>,
    );
    expect(document.querySelector("nav")).toBeNull();
    const outer = screen.getByRole("button", { name: "Open menu" });
    await user.click(outer);
    await screen.findByRole("dialog", { name: "Main" });
    await expectAccessible();
    await user.click(menu());
    await waitFor(() => expect(document.activeElement).toBe(outer));
  });
});
