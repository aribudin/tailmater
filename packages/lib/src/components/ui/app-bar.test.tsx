import { act, render, screen } from "@testing-library/react";
import { useRef } from "react";
import { describe, expect, it } from "vite-plus/test";

import { expectAccessible } from "@/test/axe";

import {
  TopAppBar,
  TopAppBarActions,
  TopAppBarHeading,
  TopAppBarSearch,
  TopAppBarSubtitle,
  TopAppBarTitle,
  useScrolled,
} from "./app-bar";
import { Fab } from "./fab";
import { Icon } from "./icon";
import { IconButton } from "./icon-button";
import { SearchBar, SearchInput } from "./search";

describe("TopAppBar", () => {
  it.each(["small", "medium-flexible", "large-flexible"] as const)(
    "has a heading with a subtitle in a %s bar",
    async (variant) => {
      render(
        <TopAppBar variant={variant} align="center">
          <IconButton aria-label="Back" />
          <TopAppBarHeading>
            <TopAppBarTitle>Inbox</TopAppBarTitle>
            <TopAppBarSubtitle>3 unread</TopAppBarSubtitle>
          </TopAppBarHeading>
          <TopAppBarActions>
            <IconButton aria-label="Search" />
          </TopAppBarActions>
        </TopAppBar>,
      );
      const bar = screen.getByRole("banner");
      expect(bar.getAttribute("data-variant")).toBe(variant);
      expect(bar.getAttribute("data-align")).toBe("center");
      expect(screen.getByRole("heading", { level: 1, name: "Inbox" })).toBeDefined();
      expect(screen.getByText("3 unread")).toBeDefined();
      await expectAccessible();
    },
  );

  it("holds a search bar", async () => {
    render(
      <TopAppBar variant="search">
        <IconButton aria-label="Menu" />
        <TopAppBarSearch>
          <SearchBar>
            <SearchInput aria-label="Search mail" />
          </SearchBar>
        </TopAppBarSearch>
      </TopAppBar>,
    );
    expect(screen.getByRole("searchbox", { name: "Search mail" })).toBeDefined();
    await expectAccessible();
  });

  it("keeps the deprecated center variant centered", () => {
    render(<TopAppBar variant="center" />);
    expect(screen.getByRole("banner").getAttribute("data-align")).toBe("center");
  });

  it("fills while the page or an element is scrolled", () => {
    const Example = () => {
      const ref = useRef<HTMLDivElement>(null);
      const page = useScrolled();
      const element = useScrolled(ref);
      return (
        <>
          <TopAppBar data-testid="page" scrolled={page} />
          <TopAppBar data-testid="element" scrolled={element} />
          <div ref={ref} data-testid="scroller" />
        </>
      );
    };
    render(<Example />);
    const filled = (id: string) => screen.getByTestId(id).hasAttribute("data-scrolled");
    expect([filled("page"), filled("element")]).toEqual([false, false]);

    const scroller = screen.getByTestId("scroller");
    act(() => {
      scroller.scrollTop = 20;
      scroller.dispatchEvent(new Event("scroll"));
    });
    expect([filled("page"), filled("element")]).toEqual([false, true]);

    act(() => {
      scroller.scrollTop = 0;
      scroller.dispatchEvent(new Event("scroll"));
    });
    expect(filled("element")).toBe(false);
  });
});

describe("Fab", () => {
  it("is named by its label or its text in every size", async () => {
    render(
      <>
        {(["sm", "default", "md", "lg"] as const).map((size) => (
          <Fab key={size} size={size} aria-label={`Edit ${size}`}>
            <Icon>edit</Icon>
          </Fab>
        ))}
        {(["extended", "extended-md", "extended-lg"] as const).map((size) => (
          <Fab key={size} size={size} variant="primary">
            <Icon>edit</Icon> {size}
          </Fab>
        ))}
      </>,
    );
    expect(screen.getByRole("button", { name: "Edit md" })).toBeDefined();
    expect(screen.getByRole("button", { name: "extended-lg" })).toBeDefined();
    await expectAccessible();
  });
});
