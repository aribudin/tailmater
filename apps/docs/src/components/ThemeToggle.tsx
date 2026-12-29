import { Icon, IconButton, Tooltip, TooltipContent, TooltipTrigger } from "@tailmater/react";

import { toggleTheme } from "../utils/theme";

export function ThemeToggle({ side }: { side?: "top" | "bottom" }) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={<IconButton size="lg" aria-label="Toggle dark theme" onClick={toggleTheme} />}
      >
        <Icon className="dark:hidden">light_mode</Icon>
        <Icon className="hidden dark:inline-block">dark_mode</Icon>
      </TooltipTrigger>
      <TooltipContent side={side}>Toggle dark theme</TooltipContent>
    </Tooltip>
  );
}
