import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vite-plus/test";

import { expectAccessible } from "@/test/axe";

import { Button, buttonVariants } from "./button";

describe("Button", () => {
  // Esta prueba asegura que el botón se renderiza correctamente con su contenido de texto.
  it("renders correctly with text content", async () => {
    render(<Button>Click me</Button>);
    const button = screen.getByRole("button", { name: "Click me" });
    expect(button.tagName).toBe("BUTTON");
    expect(button.getAttribute("type")).toBe("button");
    await expectAccessible();
  });

  // Esta prueba verifica que la variante 'outlined' aplique la clase de estilo correspondiente.
  it("applies variant styles correctly", () => {
    render(<Button variant="outline">Outlined Button</Button>);
    expect(screen.getByRole("button").className).toContain("border-input");
  });

  it("lets className override variant classes", () => {
    render(<Button className="bg-tertiary-container">Custom</Button>);
    const { className } = screen.getByRole("button");
    expect(className).toContain("bg-tertiary-container");
    expect(className).not.toContain("bg-primary ");
  });

  // Esta prueba comprueba que el evento onClick se dispare cuando el botón es presionado.
  it("triggers onClick event handler when clicked", () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Interactive</Button>);
    fireEvent.click(screen.getByRole("button"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  // Esta prueba valida que un botón deshabilitado no responda a eventos de clic y muestre el atributo deshabilitado.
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
