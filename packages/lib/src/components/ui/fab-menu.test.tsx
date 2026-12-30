import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vite-plus/test";

import { expectAccessible } from "@/test/axe";

import {
  FabMenu,
  FabMenuContent,
  FabMenuItem,
  FabMenuTrigger,
  type FabMenuVariant,
} from "./fab-menu";
import { Icon } from "./icon";

function ReplyMenu({ variant, onReply }: { variant?: FabMenuVariant; onReply?: () => void }) {
  return (
    <FabMenu variant={variant}>
      <FabMenuTrigger aria-label="Reply or forward">
        <Icon>reply</Icon>
      </FabMenuTrigger>
      <FabMenuContent>
        <FabMenuItem onClick={onReply}>
          <Icon>reply</Icon>
          Reply
        </FabMenuItem>
        <FabMenuItem>
          <Icon>forward</Icon>
          Forward
        </FabMenuItem>
      </FabMenuContent>
    </FabMenu>
  );
}

describe("FabMenu", () => {
  it("opens and closes with the FAB, which keeps its name", async () => {
    const user = userEvent.setup();
    render(<ReplyMenu />);
    const fab = screen.getByRole("button", { name: "Reply or forward" });
    expect(fab.getAttribute("aria-expanded")).toBe("false");
    await expectAccessible();

    await user.click(fab);
    // Base UI opens a menu one frame after the click.
    expect(await screen.findByRole("menu", { name: "Reply or forward" })).toBeDefined();
    expect(fab.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getAllByRole("menuitem")).toHaveLength(2);
    await expectAccessible();

    await user.click(fab);
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
  });

  it("works with the keyboard, from the top item down", async () => {
    const user = userEvent.setup();
    const onReply = vi.fn();
    render(<ReplyMenu onReply={onReply} />);
    const fab = screen.getByRole("button", { name: "Reply or forward" });

    await user.tab();
    await user.keyboard("{Enter}");
    const first = await screen.findByRole("menuitem", { name: "Reply" });
    await waitFor(() => expect(document.activeElement).toBe(first));
    await user.keyboard("{ArrowDown}");
    expect(document.activeElement).toBe(screen.getByRole("menuitem", { name: "Forward" }));

    await user.keyboard("{ArrowUp}{Enter}");
    expect(onReply).toHaveBeenCalledOnce();
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
    expect(document.activeElement).toBe(fab);
  });

  it("gives the items the color set of the FAB", async () => {
    const user = userEvent.setup();
    render(<ReplyMenu variant="tertiary" />);
    const fab = screen.getByRole("button", { name: "Reply or forward" });
    expect(fab.className).toContain("bg-tertiary");
    await user.click(fab);
    const item = await screen.findByRole("menuitem", { name: "Reply" });
    expect(item.className).toContain("bg-tertiary-container");
  });
});
