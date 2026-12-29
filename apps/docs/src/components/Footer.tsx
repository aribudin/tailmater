import * as React from "react";

export function Footer() {
  return (
    <footer className="p-4 md:py-6 mb-24 md:mb-0 flex flex-col md:flex-row justify-center text-center">
      <p>
        UI Design by{" "}
        <a
          className="text-primary underline underline-offset-4 md:mr-3"
          href="https://m3.material.io/"
          target="_blank"
          rel="noreferrer"
        >
          Google Material Design
        </a>
      </p>
      <p>
        Development by{" "}
        <a
          className="text-primary underline underline-offset-4"
          href="https://twitter.com/ari_budin"
          target="_blank"
          rel="noreferrer"
        >
          Ari budin
        </a>
      </p>
    </footer>
  );
}
