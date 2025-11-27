"use client";

import React from "react";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ThemeSwitch() {
	const { theme, setTheme } = useTheme();
	return (
		<Button
			aria-label="Toggle Dark Mode"
			type="button"
			className="w-10 h-10 p-3 bg-gray-800 rounded dark:bg-gray-200"
			onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
		>
			{theme === "dark" ? <Sun /> : <Moon />}
		</Button>
	);
}
