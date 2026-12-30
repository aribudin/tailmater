import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vite-plus/test";

import { expectAccessible } from "@/test/axe";

import {
  BottomAppBar,
  BottomAppBarActions,
  TopAppBar,
  TopAppBarActions,
  TopAppBarTitle,
} from "./app-bar";
import { Avatar, AvatarFallback } from "./avatar";
import { Button } from "./button";
import { Card, CardContent, CardHeader, CardTitle } from "./card";
import { CircularProgress } from "./circular-progress";
import { Fab } from "./fab";
import { Icon } from "./icon";
import { IconButton } from "./icon-button";
import {
  List,
  ListItem,
  ListItemButton,
  ListItemContent,
  ListItemMedia,
  ListItemTitle,
} from "./list";
import { NavigationBar } from "./navigation-bar";
import {
  NavigationDrawer,
  NavigationDrawerItem,
  NavigationDrawerSection,
} from "./navigation-drawer";
import { NavigationItem } from "./navigation-item";
import { NavigationRail, NavigationRailHeader } from "./navigation-rail";
import { NotificationBadge } from "./notification-badge";
import { Progress, ProgressLabel } from "./progress";
import { Separator } from "./separator";
import { Spinner } from "./spinner";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./table";

describe("Icon", () => {
  it("does not leak the icon ligature into the accessible name", () => {
    render(
      <Fab size="extended">
        <Icon>edit</Icon> Compose
      </Fab>,
    );
    expect(screen.getByRole("button", { name: "Compose" })).toBeDefined();
  });
});

describe("Navigation", () => {
  it.each([
    ["bar", NavigationBar],
    ["rail", NavigationRail],
  ])("marks the current page in a navigation %s", async (_, Navigation) => {
    render(
      <Navigation aria-label="Main">
        <NavigationItem
          href="#mail"
          active
          icon={<Icon>mail</Icon>}
          badge={<NotificationBadge label="3 unread messages">3</NotificationBadge>}
        >
          Mail
        </NavigationItem>
        <NavigationItem
          href="#chat"
          icon={<Icon>chat_bubble</Icon>}
          badge={<NotificationBadge label="New" />}
        >
          Chat
        </NavigationItem>
      </Navigation>,
    );
    expect(screen.getByRole("navigation", { name: "Main" })).toBeDefined();
    const mail = screen.getByRole("link", { name: /3 unread messages.*Mail/ });
    expect(mail.getAttribute("aria-current")).toBe("page");
    expect(screen.getByRole("link", { name: /Chat/ }).hasAttribute("aria-current")).toBe(false);
    await expectAccessible();
  });

  it("groups drawer destinations under their label", async () => {
    render(
      <NavigationDrawer aria-label="Mailboxes">
        <NavigationDrawerSection label="Mail">
          <NavigationDrawerItem href="#inbox" active trailing="12">
            Inbox
          </NavigationDrawerItem>
        </NavigationDrawerSection>
      </NavigationDrawer>,
    );
    expect(screen.getByRole("group", { name: "Mail" })).toBeDefined();
    await expectAccessible();
  });

  it("renders a router link through the render prop", () => {
    render(
      <NavigationItem icon={<Icon>mail</Icon>} render={<a href="/mail" data-router-link="" />}>
        Mail
      </NavigationItem>,
    );
    const link = screen.getByRole("link", { name: "Mail" });
    expect(link.hasAttribute("data-router-link")).toBe(true);
    expect(link.getAttribute("data-slot")).toBe("navigation-item");
  });
});

describe("Structure", () => {
  it("has no accessibility violations", async () => {
    render(
      <>
        <TopAppBar variant="large">
          <IconButton aria-label="Back" />
          <TopAppBarTitle>Inbox</TopAppBarTitle>
          <TopAppBarActions>
            <IconButton aria-label="More" />
          </TopAppBarActions>
        </TopAppBar>
        <NavigationRail aria-label="Main">
          <NavigationRailHeader>
            <Fab aria-label="Compose" />
          </NavigationRailHeader>
        </NavigationRail>
        <Card variant="outlined">
          <CardHeader>
            <CardTitle>Title</CardTitle>
          </CardHeader>
          <CardContent>Content</CardContent>
        </Card>
        <Separator />
        <List>
          <ListItem>
            <ListItemButton render={<a href="#one" />}>
              <ListItemMedia>
                <Avatar>
                  <AvatarFallback>A</AvatarFallback>
                </Avatar>
              </ListItemMedia>
              <ListItemContent>
                <ListItemTitle>One</ListItemTitle>
              </ListItemContent>
            </ListItemButton>
          </ListItem>
          <ListItem>
            <ListItemButton>Two</ListItemButton>
          </ListItem>
        </List>
        <Table>
          <TableCaption>Invoices</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead>Invoice</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>INV-1</TableCell>
            </TableRow>
          </TableBody>
        </Table>
        <BottomAppBar>
          <BottomAppBarActions>
            <IconButton aria-label="Archive" />
          </BottomAppBarActions>
        </BottomAppBar>
      </>,
    );
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getByRole("button", { name: "Two" }).getAttribute("type")).toBe("button");
    await expectAccessible();
  });
});

describe("Spinner", () => {
  it("is a progress bar without a value, and can be hidden beside text", async () => {
    render(
      <>
        <Spinner />
        <Spinner contained aria-label="Refreshing messages" />
        <Button disabled>
          <Spinner aria-hidden />
          Saving
        </Button>
      </>,
    );
    for (const name of ["Loading", "Refreshing messages"]) {
      expect(screen.getByRole("progressbar", { name }).hasAttribute("aria-valuenow")).toBe(false);
    }
    expect(screen.getAllByRole("progressbar")).toHaveLength(2);
    expect(screen.getByRole("button", { name: "Saving" })).toBeDefined();
    await expectAccessible();
  });

  it("morphs between paths with the same commands", () => {
    const { container } = render(<Spinner />);
    const values = container.querySelector("animate")!.getAttribute("values")!.split(";");
    const countNumbers = (path: string) => path.match(/-?\d+/g)!.length;
    // Seven shapes and the first one again. Browsers jump between paths that differ.
    expect(values).toHaveLength(8);
    for (const path of values) {
      expect(path.replace(/[-\d\s]+/g, "")).toBe("Mcz");
      expect(countNumbers(path)).toBe(2 + 40 * 6);
    }
  });
});

describe("Progress", () => {
  it("flattens the wave near the start and the end", async () => {
    const waveOf = (name: string) =>
      screen.getByRole("progressbar", { name }).querySelector("path:has(animate)");
    const indicators = (value: number) => (
      <>
        <Progress shape="wavy" thickness={8} aria-label="Upload" value={value} />
        <CircularProgress shape="wavy" thickness={8} aria-label="Download" value={value} />
      </>
    );
    const { rerender } = render(indicators(5));
    const flat = ["Upload", "Download"].map((name) => waveOf(name)?.getAttribute("d"));

    rerender(indicators(50));
    const wavy = ["Upload", "Download"].map((name) => waveOf(name)?.getAttribute("d"));
    expect(wavy[0]).not.toBe(flat[0]);
    expect(wavy[1]).not.toBe(flat[1]);
    expect(screen.getByRole("progressbar", { name: "Upload" }).getAttribute("aria-valuenow")).toBe(
      "50",
    );
    await expectAccessible();

    rerender(indicators(98));
    expect(["Upload", "Download"].map((name) => waveOf(name)?.getAttribute("d"))).toEqual(flat);
  });

  it("can be wavy while the progress is unknown", async () => {
    render(
      <>
        <Progress shape="wavy" aria-label="Syncing" value={null} />
        <CircularProgress shape="wavy" aria-label="Loading" />
      </>,
    );
    for (const name of ["Syncing", "Loading"]) {
      expect(screen.getByRole("progressbar", { name }).hasAttribute("aria-valuenow")).toBe(false);
    }
    await expectAccessible();
  });

  it("reports a value only when the progress is known", async () => {
    render(
      <>
        <Progress value={40}>
          <ProgressLabel>Uploading</ProgressLabel>
        </Progress>
        <Progress aria-label="Syncing" value={null} />
        <CircularProgress aria-label="Loading" />
      </>,
    );
    expect(
      screen.getByRole("progressbar", { name: "Uploading" }).getAttribute("aria-valuenow"),
    ).toBe("40");
    for (const name of ["Loading", "Syncing"]) {
      expect(screen.getByRole("progressbar", { name }).hasAttribute("aria-valuenow")).toBe(false);
    }
    await expectAccessible();
  });
});
