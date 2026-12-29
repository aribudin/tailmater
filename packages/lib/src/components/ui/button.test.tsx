import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vite-plus/test";

import { expectAccessible } from "@/test/axe";

import { Button, buttonVariants } from "./button";
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from "./button-group";
import { IconButton } from "./icon-button";

describe("Button", () => {
  // Ensures the button renders correctly with its text content.
  it("renders correctly with text content", async () => {
    render(<Button>Click me</Button>);
    const button = screen.getByRole("button", { name: "Click me" });
    expect(button.tagName).toBe("BUTTON");
    expect(button.getAttribute("type")).toBe("button");
    await expectAccessible();
  });

  // Verifies that the 'outline' variant applies the matching style class.
  it("applies variant styles correctly", () => {
    render(<Button variant="outline">Outlined Button</Button>);
    expect(screen.getByRole("button").className).toContain("border-border");
  });

  it("lets className override variant classes", () => {
    render(<Button className="bg-tertiary-container">Custom</Button>);
    const { className } = screen.getByRole("button");
    expect(className).toContain("bg-tertiary-container");
    expect(className).not.toContain("bg-primary ");
  });

  // The shape changes through a variable, so one class is enough to turn it off.
  it("lets className replace the shape", () => {
    render(
      <Button size="lg" shape="square" className="rounded-none">
        Flat
      </Button>,
    );
    const { className } = screen.getByRole("button");
    expect(className).toContain("rounded-none");
    expect(className).not.toContain("rounded-(--button-corner)");
  });

  // Checks that onClick fires when the button is pressed.
  it("triggers onClick event handler when clicked", () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Interactive</Button>);
    fireEvent.click(screen.getByRole("button"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  // Validates that a disabled button ignores clicks and has the disabled attribute.
  it("does not trigger onClick when disabled", () => {
    const handleClick = vi.fn();
    render(
      <Button disabled onClick={handleClick}>
        Disabled
      </Button>,
    );
    const button = screen.getByRole<HTMLButtonElement>("button");
    expect(button.disabled).toBe(true);
    fireEvent.click(button);
    expect(handleClick).not.toHaveBeenCalled();
  });

  it("styles links without changing their role", () => {
    render(
      <a href="/docs" className={buttonVariants({ variant: "secondary" })}>
        Docs
      </a>,
    );
    expect(screen.getByRole("link", { name: "Docs" })).toBeDefined();
  });
});

describe("IconButton", () => {
  it("is named and keeps its width when className changes something else", async () => {
    render(<IconButton aria-label="Play" size="lg" width="wide" className="mt-2" />);
    const { className } = screen.getByRole("button", { name: "Play" });
    expect(className).toContain("w-18");
    expect(className).toContain("size-14");
    await expectAccessible();
  });
});

describe("ButtonGroup", () => {
  it.each(["standard", "connected"] as const)("groups buttons and text (%s)", async (variant) => {
    const onClick = vi.fn();
    const onPointerDown = vi.fn();
    render(
      <ButtonGroup aria-label="Playback" variant={variant} onPointerDown={onPointerDown}>
        <Button onClick={onClick}>Play</Button>
        <ButtonGroupSeparator />
        <IconButton aria-label="Next" />
        <ButtonGroupText>3 songs</ButtonGroupText>
      </ButtonGroup>,
    );
    expect(screen.getByRole("group", { name: "Playback" })).toBeDefined();
    await userEvent.click(screen.getByRole("button", { name: "Play" }));
    expect(onClick).toHaveBeenCalledOnce();
    expect(onPointerDown).toHaveBeenCalledOnce();
    await expectAccessible();
  });
});
