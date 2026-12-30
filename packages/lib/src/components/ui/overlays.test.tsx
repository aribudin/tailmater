import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vite-plus/test";

import { expectAccessible } from "@/test/axe";

import { Button } from "./button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
} from "./dialog";
import { Drawer, DrawerContent, DrawerDescription, DrawerTitle, DrawerTrigger } from "./drawer";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "./dropdown-menu";
import { IconButton } from "./icon-button";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "./sheet";
import { SplitButton, SplitButtonAction, SplitButtonTrigger } from "./split-button";
import { Toaster, toast } from "./toast";
import { Tooltip, TooltipContent, TooltipTrigger } from "./tooltip";

describe("Dialog", () => {
  it("is named, traps focus and returns it to the trigger on Escape", async () => {
    const user = userEvent.setup();
    render(
      <Dialog>
        <DialogTrigger render={<Button />}>Open</DialogTrigger>
        <DialogContent>
          <DialogTitle>Delete file?</DialogTitle>
          <DialogDescription>This cannot be undone.</DialogDescription>
          <DialogFooter>
            <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>,
    );
    const trigger = screen.getByRole("button", { name: "Open" });
    await user.click(trigger);

    const dialog = await screen.findByRole("dialog", { name: "Delete file?" });
    const description = document.getElementById(dialog.getAttribute("aria-describedby") ?? "");
    expect(description?.textContent).toBe("This cannot be undone.");
    await waitFor(() => expect(dialog.contains(document.activeElement)).toBe(true));
    await expectAccessible(dialog);

    await user.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    await waitFor(() => expect(document.activeElement).toBe(trigger));
  });
});

describe("Sheet", () => {
  it("closes with its labelled close button", async () => {
    const user = userEvent.setup();
    render(
      <Sheet>
        <SheetTrigger>Open</SheetTrigger>
        <SheetContent side="bottom">
          <SheetTitle>Filters</SheetTitle>
          <SheetDescription>Narrow the results.</SheetDescription>
        </SheetContent>
      </Sheet>,
    );
    await user.click(screen.getByRole("button", { name: "Open" }));
    const sheet = await screen.findByRole("dialog", { name: "Filters" });
    await expectAccessible(sheet);
    await user.click(screen.getByRole("button", { name: "Close" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });
});

describe("Drawer", () => {
  function Example(props: React.ComponentProps<typeof Drawer>) {
    return (
      <>
        <Drawer showSwipeHandle {...props}>
          <DrawerTrigger>Open</DrawerTrigger>
          <DrawerContent>
            <DrawerTitle>Share</DrawerTitle>
            <DrawerDescription>Choose who can see this.</DrawerDescription>
          </DrawerContent>
        </Drawer>
        <button type="button">Outside</button>
      </>
    );
  }

  it("closes with its handle", async () => {
    const user = userEvent.setup();
    render(<Example />);
    await user.click(screen.getByRole("button", { name: "Open" }));
    const drawer = await screen.findByRole("dialog", { name: "Share" });
    expect(document.querySelector("[data-slot=drawer-overlay]")).not.toBeNull();
    await expectAccessible(drawer);
    await user.click(screen.getByRole("button", { name: "Close" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  it("goes through its heights before the handle closes it", async () => {
    const user = userEvent.setup();
    const onSnapPointChange = vi.fn();
    render(<Example snapPoints={[0.5, 1]} onSnapPointChange={onSnapPointChange} />);
    await user.click(screen.getByRole("button", { name: "Open" }));
    await user.click(await screen.findByRole("button", { name: "Expand" }));
    expect(onSnapPointChange.mock.lastCall?.[0]).toBe(1);
    await user.click(await screen.findByRole("button", { name: "Close" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  it("leaves the page usable when it is not modal", async () => {
    const user = userEvent.setup();
    render(<Example modal={false} disablePointerDismissal />);
    await user.click(screen.getByRole("button", { name: "Open" }));
    await screen.findByRole("dialog", { name: "Share" });
    expect(document.querySelector("[data-slot=drawer-overlay]")).toBeNull();
    await user.click(screen.getByRole("button", { name: "Outside" }));
    expect(screen.getByRole("dialog", { name: "Share" })).toBeDefined();
  });
});

describe("SplitButton", () => {
  it("separates its action from its menu", async () => {
    const user = userEvent.setup();
    const onSend = vi.fn();
    const onSchedule = vi.fn();
    render(
      <SplitButton variant="secondary" size="lg">
        <SplitButtonAction onClick={onSend}>Send</SplitButtonAction>
        <DropdownMenu>
          <SplitButtonTrigger aria-label="More ways to send" />
          <DropdownMenuContent>
            <DropdownMenuItem onClick={onSchedule}>Schedule</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SplitButton>,
    );
    await expectAccessible();
    await user.click(screen.getByRole("button", { name: "Send" }));
    expect(onSend).toHaveBeenCalledOnce();
    expect(screen.queryByRole("menu")).toBeNull();

    await user.tab();
    const trigger = screen.getByRole("button", { name: "More ways to send" });
    expect(document.activeElement).toBe(trigger);
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    await user.keyboard("{Enter}");
    const menu = await screen.findByRole("menu");
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    await expectAccessible(menu);
    await user.click(screen.getByRole("menuitem", { name: "Schedule" }));
    expect(onSchedule).toHaveBeenCalledOnce();
    expect(onSend).toHaveBeenCalledOnce();
  });
});

describe("DropdownMenu", () => {
  function Example({ onSelect }: { onSelect?: () => void }) {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button />}>Menu</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuGroup>
            <DropdownMenuLabel>Account</DropdownMenuLabel>
            <DropdownMenuItem onClick={onSelect}>Profile</DropdownMenuItem>
            <DropdownMenuItem disabled>Billing</DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuCheckboxItem defaultChecked>Compact view</DropdownMenuCheckboxItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>Share</DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuItem>Email</DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  it("is accessible and marks checked items", async () => {
    const user = userEvent.setup();
    render(<Example />);
    await user.click(screen.getByRole("button", { name: "Menu" }));
    const menu = await screen.findByRole("menu");
    expect(screen.getByRole("group", { name: "Account" })).toBeDefined();
    expect(
      screen.getByRole("menuitemcheckbox", { name: "Compact view" }).getAttribute("aria-checked"),
    ).toBe("true");
    await expectAccessible(menu);
  });

  it("can be used with the keyboard alone", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(<Example onSelect={onSelect} />);
    await user.tab();
    await user.keyboard("{Enter}");
    const profile = await screen.findByRole("menuitem", { name: "Profile" });
    await waitFor(() => expect(document.activeElement).toBe(profile));
    await user.keyboard("{Enter}");
    expect(onSelect).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
  });
});

describe("Grouped DropdownMenu", () => {
  it("is accessible, and its submenus follow its color but not its gaps", async () => {
    const user = userEvent.setup();
    render(
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button />}>Menu</DropdownMenuTrigger>
        <DropdownMenuContent grouped color="vibrant">
          <DropdownMenuRadioGroup defaultValue="date" aria-label="Sort">
            <DropdownMenuRadioItem value="name">Name</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="date">Date</DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
          <DropdownMenuGroup>
            <DropdownMenuLabel>Folder</DropdownMenuLabel>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>Move to</DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem>Archive</DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>,
    );
    await user.click(screen.getByRole("button", { name: "Menu" }));
    const menu = await screen.findByRole("menu");
    await expectAccessible(menu);

    await user.click(screen.getByRole("menuitemradio", { name: "Name" }));
    expect(screen.getByRole("menuitemradio", { name: "Name" }).getAttribute("aria-checked")).toBe(
      "true",
    );
    expect(screen.getByRole("menuitemradio", { name: "Date" }).getAttribute("aria-checked")).toBe(
      "false",
    );

    await user.click(screen.getByRole("menuitem", { name: "Move to" }));
    const submenu = (await screen.findByRole("menuitem", { name: "Archive" })).closest(
      '[role="menu"]',
    )!;
    expect(submenu.className).toContain("[--menu:var(--tertiary-container)]");
    expect(submenu.className).toContain("bg-(--menu)");
    expect(menu.className).not.toContain("bg-(--menu)");
  });
});

describe("Tooltip", () => {
  it("shows on keyboard focus", async () => {
    const user = userEvent.setup();
    render(
      <Tooltip>
        <TooltipTrigger render={<IconButton aria-label="Settings" />} />
        <TooltipContent>Settings</TooltipContent>
      </Tooltip>,
    );
    await user.tab();
    expect(await screen.findByText("Settings")).toBeDefined();
    await expectAccessible();
  });
});

describe("Toast", () => {
  function Trigger({ onUndo }: { onUndo: () => void }) {
    return (
      <Button
        onClick={() =>
          toast.add({
            description: "Message archived",
            actionProps: { children: "Undo", onClick: onUndo },
          })
        }
      >
        Archive
      </Button>
    );
  }

  it("announces a message and runs its action", async () => {
    const user = userEvent.setup();
    const onUndo = vi.fn();
    render(
      <Toaster>
        <Trigger onUndo={onUndo} />
      </Toaster>,
    );
    await user.click(screen.getByRole("button", { name: "Archive" }));
    expect((await screen.findAllByText("Message archived")).length).toBeGreaterThan(0);
    expect(document.querySelector("[aria-live]")).not.toBeNull();
    await expectAccessible();
    await user.click(screen.getByText("Undo"));
    expect(onUndo).toHaveBeenCalledTimes(1);
  });
});
