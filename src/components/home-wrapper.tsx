"use client";

import React, { useEffect, useState } from "react";
import type { sector, companydata } from "@/lib/db/schema/auth";
import { DashboardMultiSelect } from "./multi-select";

type Sector = typeof sector.$inferSelect;
type Meat = Pick<
	typeof companydata.$inferSelect,
	"id" | "name_of_the_company" | "sector_id"
>;

export const HomeWrapper = ({
	sectors,
	data,
}: {
	sectors: Sector[];
	data: Meat[];
}) => {
	const [selectedSector, setSelectedSector] = useState<string>("");
	const [filteredData, setFilteredData] = useState<Meat[]>([]);

	useEffect(() => {
		if (selectedSector) {
			const d = data.filter((d) => d.sector_id === selectedSector);
			setFilteredData(d);
		} else {
			setFilteredData([]);
		}
	}, [selectedSector, data]);

	return (
		<>
			<main className="container my-10 flex flex-col justify-center items-center gap-y-4">
				<div className="container">
					<select
						className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
						name="sector"
						id="sector"
						onChange={(e) => setSelectedSector(e.target.value)}
					>
						<option value="">Select a sector</option>
						{sectors.map((sector) => (
							<option key={sector.id} value={sector.id}>
								{sector.name}
							</option>
						))}
					</select>
				</div>
				<DashboardMultiSelect
					data={filteredData.map((d) => ({
						label: d.name_of_the_company ?? "",
						value: d.id,
					}))}
				/>
			</main>
		</>
	);
};
