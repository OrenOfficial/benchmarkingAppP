import { db } from "@/lib/db";
import { HomeWrapper } from "@/components/home-wrapper";

export const runtime = "edge";

export default async function LandingPage() {
	const [data, sectors] = await Promise.all([
		db.query.companydata.findMany({
			columns: {
				id: true,
				name_of_the_company: true,
				sector_id: true,
			},
		}),
		db.query.sector.findMany({}),
	]);
	return <HomeWrapper sectors={sectors} data={data} />;
}
