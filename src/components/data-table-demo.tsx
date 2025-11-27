import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import type { companydata } from "@/lib/db/schema/auth";
import { cn, IDs } from "@/lib/utils";
import { Link2Icon } from "@radix-ui/react-icons";
import type { InferInsertModel } from "drizzle-orm";
import React from "react";

function transformKeyToLabel(key: string): string {
	return key
		.split("_")
		.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
		.join(" ");
}

const Rows = IDs.map((id) => {
	return {
		key: id,
		label: transformKeyToLabel(id),
	};
});

export type LinksWithName = Partial<InferInsertModel<typeof companydata>>;

type DataTableProps = {
	links: LinksWithName[];
};

export function DataTableDemo({ links }: DataTableProps) {
	return (
		<div className="w-full min-w-[300px] overflow-x-auto space-y-8">
			<Table>
				<TableBody>
					{Rows.map((row, r) => {
						return (
							<React.Fragment key={row.key}>
								<TableRow>
									<TableCell>{row.label}</TableCell>
									{links.map((l, i) => (
										<TableCell key={l.id}>
											{l[row.key] ? (
												typeof l[row.key] === "string" ? (
													<div
														className={cn(
															"text-center",
															r === 0
																? "font-semibold uppercase text-oren-blue"
																: "font-normal",
														)}
													>
														{l[row.key]}
													</div>
												) : [row.key]?.length > 0 &&
													Object.entries(l[row.key] as object).length > 0 ? (
													<Popover>
														<PopoverTrigger>
															<Link2Icon />
														</PopoverTrigger>
														<PopoverContent className="w-80">
															<ul>
																{Object.entries(l[row.key] as object).map(
																	([key, value]) => (
																		<li key={key} className="my-4">
																			<p className="flex justify-between text-sm">
																				{value}
																			</p>
																			<Separator />
																		</li>
																	),
																)}
															</ul>
														</PopoverContent>
													</Popover>
												) : null
											) : null}
										</TableCell>
									))}
								</TableRow>
							</React.Fragment>
						);
					})}
				</TableBody>
			</Table>
			<Separator />
		</div>
	);
}
