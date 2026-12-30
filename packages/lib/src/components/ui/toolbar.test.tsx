import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vite-plus/test";

import { expectAccessible } from "@/test/axe";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./dropdown-menu";
import { Icon } from "./icon";
import { IconButton } from "./icon-button";
import { ToggleGroup, ToggleGroupItem } from "./toggle-group";
import {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarInput,
  ToolbarLink,
  ToolbarSeparator,
} from "./toolbar";

const button = (name: string) => screen.getByRole("button", { name });

describe("Toolbar", () => {
  it("is one Tab stop with arrow keys between its items", async () => {
    const user = userEvent.setup();
    const onArchive = vi.fn();
    render(
      <>
        <Toolbar aria-label="Email">
          <ToolbarButton render={<IconButton aria-label="Archive" onClick={onArchive} />}>
            <Icon>archive</Icon>
          </ToolbarButton>
          <ToolbarButton render={<IconButton aria-label="Delete" />}>
            <Icon>delete</Icon>
          </ToolbarButton>
        </Toolbar>
        <button>After</button>
      </>,
    );
    expect(screen.getByRole("toolbar", { name: "Email" })).toBeDefined();

    await user.tab();
    expect(document.activeElement).toBe(button("Archive"));
    await user.keyboard("{Enter}");
    expect(onArchive).toHaveBeenCalledOnce();
    await user.keyboard("{ArrowRight}");
    expect(document.activeElement).toBe(button("Delete"));
    await user.tab();
    expect(document.activeElement).toBe(button("After"));
    await expectAccessible();
  });

  it("uses the up and down arrow keys when vertical", async () => {
    const user = userEvent.setup();
    render(
      <Toolbar variant="floating" orientation="vertical" aria-label="Drawing">
        <ToolbarButton render={<IconButton aria-label="Draw" />}>
          <Icon>draw</Icon>
        </ToolbarButton>
        <ToolbarButton render={<IconButton aria-label="Undo" />}>
          <Icon>undo</Icon>
        </ToolbarButton>
      </Toolbar>,
    );
    expect(screen.getByRole("toolbar").getAttribute("aria-orientation")).toBe("vertical");
    await user.tab();
    await user.keyboard("{ArrowDown}");
    expect(document.activeElement).toBe(button("Undo"));
    await expectAccessible();
  });

  it("keeps disabled buttons focusable but inactive", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Toolbar aria-label="Edit">
        <ToolbarButton disabled render={<IconButton aria-label="Undo" />} onClick={onClick}>
          <Icon>undo</Icon>
        </ToolbarButton>
      </Toolbar>,
    );
    await user.tab();
    expect(document.activeElement).toBe(button("Undo"));
    expect(button("Undo").getAttribute("aria-disabled")).toBe("true");
    await user.click(button("Undo"));
    expect(onClick).not.toHaveBeenCalled();
    await expectAccessible();
  });

  it("holds toggle groups", async () => {
    const user = userEvent.setup();
    render(
      <Toolbar aria-label="Formatting">
        <ToggleGroup aria-label="Text style" multiple defaultValue={["bold"]}>
          <ToolbarButton render={<ToggleGroupItem value="bold" aria-label="Bold" />}>
            <Icon>format_bold</Icon>
          </ToolbarButton>
          <ToolbarButton render={<ToggleGroupItem value="italic" aria-label="Italic" />}>
            <Icon>format_italic</Icon>
          </ToolbarButton>
        </ToggleGroup>
        <ToolbarSeparator />
        <ToolbarButton render={<IconButton aria-label="Add link" />}>
          <Icon>link</Icon>
        </ToolbarButton>
      </Toolbar>,
    );
    await user.tab();
    await user.keyboard("{ArrowRight} ");
    expect(button("Bold").getAttribute("aria-pressed")).toBe("true");
    expect(button("Italic").getAttribute("aria-pressed")).toBe("true");
    await user.keyboard("{ArrowRight}");
    expect(document.activeElement).toBe(button("Add link"));
    await expectAccessible();
  });

  it("opens menus from its buttons", async () => {
    const user = userEvent.setup();
    render(
      <Toolbar aria-label="Email">
        <DropdownMenu>
          <ToolbarButton render={<DropdownMenuTrigger render={<IconButton aria-label="More" />} />}>
            <Icon>more_vert</Icon>
          </ToolbarButton>
          <DropdownMenuContent>
            <DropdownMenuItem>Print</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </Toolbar>,
    );
    await user.tab();
    await user.keyboard("{Enter}");
    expect(await screen.findByRole("menuitem", { name: "Print" })).toBeDefined();
    await user.keyboard("{Escape}");
    await vi.waitFor(() => expect(document.activeElement).toBe(button("More")));
  });

  it("holds groups, links and inputs", async () => {
    const user = userEvent.setup();
    render(
      <Toolbar color="vibrant" aria-label="Browse">
        <ToolbarGroup aria-label="Pages">
          <ToolbarLink href="#home">Home</ToolbarLink>
        </ToolbarGroup>
        <ToolbarInput aria-label="Search" />
      </Toolbar>,
    );
    expect(screen.getByRole("group", { name: "Pages" })).toBeDefined();
    await user.tab();
    expect(document.activeElement).toBe(screen.getByRole("link", { name: "Home" }));
    await user.keyboard("{ArrowRight}cats");
    expect(screen.getByRole<HTMLInputElement>("textbox", { name: "Search" }).value).toBe("cats");
    await expectAccessible();
  });
});
