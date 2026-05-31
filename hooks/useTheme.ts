"use client";

import * as React from "react";

export type Theme = "light" | "dark";

const STORAGE_KEY = "theme";

function readInitialTheme(): Theme {
  if (typeof window === "undefined") {
	return "light";
  }

  try {
	const storedTheme = window.localStorage.getItem(STORAGE_KEY);
	if (storedTheme === "dark" || storedTheme === "light") {
	  return storedTheme;
	}

	return document.documentElement.classList.contains("dark") ? "dark" : "light";
  } catch {
	return document.documentElement.classList.contains("dark") ? "dark" : "light";
  }
}

export function useTheme() {
  const [theme, setTheme] = React.useState<Theme>(readInitialTheme);

  React.useEffect(() => {
	const root = document.documentElement;
	root.classList.toggle("dark", theme === "dark");
	root.style.colorScheme = theme;

	try {
	  window.localStorage.setItem(STORAGE_KEY, theme);
	} catch {
	  // Ignore storage failures in private or restricted browsing modes.
	}
  }, [theme]);

  const toggle = React.useCallback(() => {
	setTheme((current) => (current === "dark" ? "light" : "dark"));
  }, []);

  return { theme, toggle } as const;
}

