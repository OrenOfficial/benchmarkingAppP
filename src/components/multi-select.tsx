"use client";

import { DataTableDemo } from "@/components/data-table-demo";
import { Button } from "@/components/ui/button";
import { FancyMultiSelect, type Framework } from "@/components/ui/multi-select";
import type { companydata } from "@/lib/db/schema/auth";
import { trpc } from "@/lib/trpc/client";
import type { InferInsertModel } from "drizzle-orm";
import { ArrowRightIcon } from "lucide-react";
import React from "react";
import { toast } from "sonner";

type Links = Partial<InferInsertModel<typeof companydata>>;

function DashboardMultiSelect({ data }: { data: Framework[] }) {
	const getMeTheMeat = trpc.giveMeTheMeat.getTheMeat.useMutation();
	const inputRef = React.useRef<HTMLInputElement>(null);
	const [selected, setSelected] = React.useState<Framework[]>([]);
	const [links, setLinks] = React.useState<Links[]>([]);
	const handleUnselect = React.useCallback((framework: Framework) => {
		setSelected((prev) => prev.filter((s) => s.value !== framework.value));
	}, []);
	const handleKeyDown = React.useCallback(
		(e: React.KeyboardEvent<HTMLDivElement>) => {
			const input = inputRef.current;
			if (input) {
				if (e.key === "Delete" || e.key === "Backspace") {
					if (input.value === "") {
						setSelected((prev) => {
							const newSelected = [...prev];
							newSelected.pop();
							return newSelected;
						});
					}
				}
				// This is not a default behaviour of the <input /> field
				if (e.key === "Escape") {
					input.blur();
				}
			}
		},
		[],
	);

	async function handleSubmit(
		e: React.MouseEvent<HTMLButtonElement, MouseEvent>,
		selected: Framework[],
	) {
		e.preventDefault();
		const ids = selected.map((s) => s.value);
		const data = await getMeTheMeat.mutateAsync({ ids });
		setLinks(data);
	}

	return (
		<>
			<div className="flex container justify-center items-center space-x-6 mb-4 w-full">
				<FancyMultiSelect
					FRAMEWORKS={data}
					selected={selected}
					setSelected={setSelected}
					handleUnselect={handleUnselect}
					inputRef={inputRef}
					handleKeyDown={handleKeyDown}
				/>
				<Button
					className="bg-oren-blue"
					onClick={(e) => handleSubmit(e, selected)}
				>
					<ArrowRightIcon />
				</Button>
			</div>
			{links.length ? <DataTableDemo links={links} /> : null}
		</>
	);
}

export { DashboardMultiSelect };
