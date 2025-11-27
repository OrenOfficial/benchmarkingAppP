"use client";

import * as React from "react";
import { X } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Command, CommandGroup, CommandItem } from "@/components/ui/command";
import { Command as CommandPrimitive } from "cmdk";

export type Framework = Record<"value" | "label", string>;

export function FancyMultiSelect({
	FRAMEWORKS,
	selected,
	setSelected,
	handleUnselect,
	handleKeyDown,
	inputRef,
}: {
	FRAMEWORKS: Framework[];
	selected: Framework[];
	setSelected: React.Dispatch<React.SetStateAction<Framework[]>>;
	handleUnselect: (framework: Framework) => void;
	handleKeyDown: (e: React.KeyboardEvent<HTMLDivElement>) => void;
	inputRef: React.RefObject<HTMLInputElement>;
}) {
	const [open, setOpen] = React.useState(false);
	const [inputValue, setInputValue] = React.useState("");

	const selectables = FRAMEWORKS.filter(
		(framework) => !selected.includes(framework),
	);

	return (
		<Command onKeyDown={handleKeyDown} className="overflow-visible w-full">
			<div className="group border border-input px-3 py-2 text-sm h-full rounded-md focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 focus-within:ring-oren-blue">
				<div className="flex gap-1 flex-wrap">
					{selected.map((framework) => {
						return (
							<Badge
								key={framework.value}
								variant="outline"
								className="bg-indigo-100 border-0 rounded-sm"
							>
								{framework.label}
								<button
									className="ml-1 outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
									onKeyDown={(e) => {
										if (e.key === "Enter") {
											handleUnselect(framework);
										}
									}}
									onMouseDown={(e) => {
										e.preventDefault();
										e.stopPropagation();
									}}
									onClick={() => handleUnselect(framework)}
									type="button"
								>
									<X className="h-3 w-3 text-oren-blue" />
								</button>
							</Badge>
						);
					})}
					{/* Avoid having the "Search" Icon */}
					<CommandPrimitive.Input
						ref={inputRef}
						value={inputValue}
						onValueChange={setInputValue}
						onBlur={() => setOpen(false)}
						onFocus={() => setOpen(true)}
						placeholder="Select Companies..."
						className="ml-2 bg-transparent outline-none placeholder:text-muted-foreground flex-1 ring-oren-blue"
					/>
				</div>
			</div>
			<div className="relative">
				{open && selectables.length > 0 ? (
					<div className="absolute w-full max-h-40 z-10 top-0 rounded-md border bg-popover text-popover-foreground shadow-md outline-none animate-in">
						<CommandGroup className="h-full max-h-40 overflow-auto">
							{selectables.map((framework) => {
								return (
									<CommandItem
										key={framework.value}
										onMouseDown={(e) => {
											e.preventDefault();
											e.stopPropagation();
										}}
										onSelect={(value) => {
											setInputValue("");
											setSelected((prev) => [...prev, framework]);
										}}
										className={"cursor-pointer"}
									>
										{framework.label}
									</CommandItem>
								);
							})}
						</CommandGroup>
					</div>
				) : null}
			</div>
		</Command>
	);
}
