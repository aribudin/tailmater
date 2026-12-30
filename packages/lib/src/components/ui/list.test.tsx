import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vite-plus/test";

import { expectAccessible } from "@/test/axe";

import { Checkbox } from "./checkbox";
import { IconButton } from "./icon-button";
import {
  List,
  ListItem,
  ListItemButton,
  ListItemContent,
  ListItemDescription,
  ListItemMedia,
  ListItemTitle,
  ListItemTrailing,
} from "./list";

describe("List", () => {
  it("selects an item by clicking anywhere on its row", async () => {
    const user = userEvent.setup();
    render(
      <List variant="segmented">
        {["Photos", "Videos"].map((name) => (
          <ListItem key={name}>
            <ListItemButton render={<label />}>
              <ListItemMedia>
                <Checkbox />
              </ListItemMedia>
              <ListItemContent>
                <ListItemTitle>{name}</ListItemTitle>
              </ListItemContent>
            </ListItemButton>
          </ListItem>
        ))}
      </List>,
    );
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    await user.click(screen.getByText("Videos"));
    const isChecked = (name: string) =>
      screen.getByRole("checkbox", { name }).getAttribute("aria-checked");
    expect(isChecked("Videos")).toBe("true");
    expect(isChecked("Photos")).toBe("false");
    await expectAccessible();
  });

  it("keeps the other actions of an item apart from its own", async () => {
    const user = userEvent.setup();
    const onOpen = vi.fn();
    const onBookmark = vi.fn();
    render(
      <List>
        <ListItem>
          <ListItemButton aria-current onClick={onOpen}>
            <ListItemContent>
              <ListItemTitle>Song</ListItemTitle>
              <ListItemDescription>Artist</ListItemDescription>
            </ListItemContent>
          </ListItemButton>
          <ListItemTrailing>
            <IconButton aria-label="Add a bookmark" onClick={onBookmark}>
              +
            </IconButton>
          </ListItemTrailing>
        </ListItem>
      </List>,
    );
    await user.click(screen.getByRole("button", { name: "Add a bookmark" }));
    expect(onBookmark).toHaveBeenCalledOnce();
    expect(onOpen).not.toHaveBeenCalled();
    await user.click(screen.getByRole("button", { name: /Song/ }));
    expect(onOpen).toHaveBeenCalledOnce();
    await expectAccessible();
  });
});
