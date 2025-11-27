import { pgTable, timestamp, text, varchar } from "drizzle-orm/pg-core";
import { relations, type InferSelectModel } from "drizzle-orm";
import { z } from "zod";

export const users = pgTable("user", {
	id: text("id").primaryKey(),
	email: text("email").notNull().unique(),
	hashedPassword: text("hashed_password").notNull(),
	name: text("name"),
});

export const sessions = pgTable("session", {
	id: text("id").primaryKey(),
	userId: text("user_id")
		.notNull()
		.references(() => users.id),
	expiresAt: timestamp("expires_at", {
		withTimezone: true,
		mode: "date",
	}).notNull(),
});

export const authenticationSchema = z.object({
	email: z.string().email().min(5).max(31),
	password: z
		.string()
		.min(4, { message: "must be at least 4 characters long" })
		.max(15, { message: "cannot be more than 15 characters long" }),
});

export const sector = pgTable("sector", {
	id: varchar("id").primaryKey().notNull(),
	name: varchar("name").notNull().unique(),
	oss_industry_id: varchar("oss_industry_id").notNull().unique(),
});

export const sectorRelation = relations(sector, ({ many }) => ({
	company: many(companydata),
}));

export const companydata = pgTable("companydata", {
	id: text("id").primaryKey().notNull(),
	sector_id: varchar("sector_id").references(() => sector.id),
	cin: text("cin").notNull().unique(),
	start_date: text("start_date"),
	end_date: text("end_date"),
	name_of_the_company: text("name_of_the_company"),
	year_of_incorporation: text("year_of_incorporation"),
	website_of_company: text("website_of_company"),
	email_of_contact_person: text("email_of_contact_person"),
	name_of_contact_person: text("name_of_contact_person"),
	reporting_boundary: text("reporting_boundary"),
	description_of_main_activity: text("description_of_main_activity"),
	percentage_of_contribution_of_exports_in_the_total_turnover_of_the_entity:
		text(
			"percentage_of_contribution_of_exports_in_the_total_turnover_of_the_entity",
		),
	total_energy_consumed_from_renewable_sources_current_year: text(
		"total_energy_consumed_from_renewable_sources_current_year",
	),
	total_energy_consumed_from_renewable_sources_previous_year: text(
		"total_energy_consumed_from_renewable_sources_previous_year",
	),
	total_energy_consumed_from_non_renewable_sources_current_year: text(
		"total_energy_consumed_from_non_renewable_sources_current_year",
	),
	total_energy_consumed_from_non_renewable_sources_previous_year: text(
		"total_energy_consumed_from_non_renewable_sources_previous_year",
	),
	has_the_entity_implemented_a_mechanism_for_zero_liquid_discharge: text(
		"has_the_entity_implemented_a_mechanism_for_zero_liquid_discharge",
	),
	does_the_entity_have_procedures_in_place_for_sustainable_sourcing: text(
		"does_the_entity_have_procedures_in_place_for_sustainable_sourcing",
	),
	unit_of_total_scope1_emissions: text("unit_of_total_scope1_emissions"),
	total_scope1_emissions: text("total_scope1_emissions"),
	unit_of_total_scope2_emissions: text("unit_of_total_scope2_emissions"),
	total_scope2_emissions: text("total_scope2_emissions"),
	unit_of_total_scope1_and_scope2_emissions_per_rupee_of_turnover: text(
		"unit_of_total_scope1_and_scope2_emissions_per_rupee_of_turnover",
	),
	total_scope1_and_scope2_emissions_per_rupee_of_turnover: text(
		"total_scope1_and_scope2_emissions_per_rupee_of_turnover",
	),
	total_volume_of_water_withdrawal_current_year: text(
		"total_volume_of_water_withdrawal_current_year",
	),
	total_volume_of_water_withdrawal_previous_year: text(
		"total_volume_of_water_withdrawal_previous_year",
	),
	total_volume_of_water_consumption_current_year: text(
		"total_volume_of_water_consumption_current_year",
	),
	total_volume_of_water_consumption_previous_year: text(
		"total_volume_of_water_consumption_previous_year",
	),
	water_intensity_per_rupee_of_turnover_current_year: text(
		"water_intensity_per_rupee_of_turnover_current_year",
	),
	water_intensity_per_rupee_of_turnover_previous_year: text(
		"water_intensity_per_rupee_of_turnover_previous_year",
	),
	total_number_of_board_of_directors: text(
		"total_number_of_board_of_directors",
	),
	number_of_female_board_of_directors: text(
		"number_of_female_board_of_directors",
	),
	percentage_of_female_board_of_directors: text(
		"percentage_of_female_board_of_directors",
	),
	total_number_of_key_management_personnel: text(
		"total_number_of_key_management_personnel",
	),
	number_of_female_key_management_personnel: text(
		"number_of_female_key_management_personnel",
	),
	percentage_of_female_key_management_personnel: text(
		"percentage_of_key_management_personnel",
	),
	are_the_premises_or_offices_of_the_entity_accessible_to_differently_abled_employees_and_workers:
		text(
			"are_the_premises_or_offices_of_the_entity_accessible_to_differently_abled_employees_and_workers",
		),
	does_the_entity_have_a_specified_committee_of_the_board_or_director_responsible_for_decision_making_on_sustainability_related_issues:
		text(
			"does_the_entity_have_a_specified_committee_of_the_board_or_director_responsible_for_decision_making_on_sustainability_related_issues",
		),
	details_of_specified_committee_of_the_board_or_director_responsible_for_decision_making_on_sustainability_related_issues_explanatory_text_block:
		text(
			"details_of_specified_committee_of_the_board_or_director_responsible_for_decision_making_on_sustainability_related_issues_explanatory_text_block",
		),
	percentage_of_r_and_d_current_year: text(
		"percentage_of_r_and_d_current_year",
	),
	percentage_of_r_and_d_previous_year: text(
		"percentage_of_r_and_d_previous_year",
	),
	percentage_of_capex_current_year: text("percentage_of_capex_current_year"),
	percentage_of_capex_previous_year: text("percentage_of_capex_previous_year"),

	// committees
	safety_health_and_sustainability: text("safety_health_and_sustainability"),
	safety_health_and_sustainability_sources: text(
		"safety_health_and_sustainability_sources",
	).array(),
	sustainability_committee: text("sustainability_committee"),
	sustainability_committee_sources: text(
		"sustainability_committee_sources",
	).array(),
	occupational_safety_and_health_committee: text(
		"occupational_safety_and_health_committee",
	),
	prevention_of_sexual_harassment_committee: text(
		"prevention_of_sexual_harassment_committee",
	),
	prevention_of_sexual_harassment_committee_sources: text(
		"prevention_of_sexual_harassment_committee_sources",
	).array(),
	corporate_social_responsibility_committee: text(
		"corporate_social_responsibility_committee",
	),
	corporate_social_responsibility_committee_sources: text(
		"corporate_social_responsibility_committee_sources",
	).array(),
	audit_committee: text("audit_committee"),
	audit_committee_sources: text("audit_committee_sources").array(),
	board_nomination_and_remuneration_committee: text(
		"board_nomination_and_remuneration_committee",
	),
	board_nomination_and_remuneration_committee_sources: text(
		"board_nomination_and_remuneration_committee_sources",
	).array(),
	esop_committee: text("esop_committee"),
	esop_committee_sources: text("esop_committee_sources").array(),
	grievance_redressal_committee: text("grievance_redressal_committee"),
	grievance_redressal_committee_sources: text(
		"grievance_redressal_committee_sources",
	).array(),
	stakeholder_relationship_committee: text(
		"stakeholder_relationship_committee",
	),
	stakeholder_relationship_committee_sources: text(
		"stakeholder_relationship_committee_sources",
	).array(),
	risk_management_committee: text("risk_management_committee"),
	risk_management_committee_sources: text(
		"risk_management_committee_sources",
	).array(),
	foreign_exchange_committee: text("foreign_exchange_committee"),
	foreign_exchange_committee_sources: text(
		"foreign_exchange_committee_sources",
	).array(),
	risk_governance_committee: text("risk_governance_committee"),
	risk_governance_committee_sources: text(
		"risk_governance_committee_sources",
	).array(),
	banking_committee: text("banking_committee"),
	banking_committee_sources: text("banking_committee_sources").array(),
	mergers_and_acquisitions_committee: text(
		"mergers_and_acquisitions_committee",
	),
	mergers_and_acquisitions_committee_sources: text(
		"mergers_and_acquisitions_committee_sources",
	).array(),
	finance_investment_committee: text("finance_investment_committee"),
	finance_investment_committee_sources: text(
		"finance_investment_committee_sources",
	).array(),
	strategy_committee: text("strategy_committee"),
	strategy_committee_sources: text("strategy_committee_sources").array(),
	cybersecurity_committee: text("cybersecurity_committee"),
	cybersecurity_committee_sources: text(
		"cybersecurity_committee_sources",
	).array(),
	information_cyber_security_committee: text(
		"information_cyber_security_committee",
	),
	information_cyber_security_committee_sources: text(
		"information_cyber_security_committee_sources",
	).array(),
	share_transfer_committee: text("share_transfer_committee"),
	share_transfer_committee_sources: text(
		"share_transfer_committee_sources",
	).array(),
	executive_committee: text("executive_committee"),
	executive_committee_sources: text("executive_committee_sources").array(),
	internal_complaints_committee: text("internal_complaints_committee"),
	internal_complaints_committee_sources: text(
		"internal_complaints_committee_sources",
	).array(),
	treasury_committee: text("treasury_committee"),
	treasury_committee_sources: text("treasury_committee_sources").array(),

	// Policies
	envrionmental_policy: text("envrionmental_policy"),
	environmental_policy_sources: text("environmental_policy_sources").array(),
	climate_change_policy: text("climate_change_policy"),
	climate_change_policy_sources: text("climate_change_policy_sources").array(),
	sustainability_policy: text("sustainability_policy"),
	sustainability_policy_sources: text("sustainability_policy_sources").array(),
	energy_management_policy: text("energy_management_policy"),
	energy_management_policy_sources: text(
		"energy_management_policy_sources",
	).array(),
	biodiversity_policy: text("biodiversity_policy"),
	biodiversity_policy_sources: text("biodiversity_policy_sources").array(),
	sustainable_supply_chain_policy: text("sustainable_supply_chain_policy"),
	sustainable_supply_chain_policy_sources: text(
		"sustainable_supply_chain_policy_sources",
	).array(),
	green_procurement_policy: text("green_procurement_policy"),
	green_procurement_policy_sources: text(
		"green_procurement_policy_sources",
	).array(),
	waste_management_policy: text("waste_management_policy"),
	waste_management_policy_sources: text(
		"waste_management_policy_sources",
	).array(),
	business_responsibility_policy: text("business_responsibility_policy"),
	business_responsibility_policy_sources: text(
		"business_responsibility_policy_sources",
	).array(),
	csr_policy: text("csr_policy"),
	csr_policy_sources: text("csr_policy_sources").array(),
	occupational_health_and_safety_policy: text(
		"occupational_health_and_safety_policy",
	),
	occupational_health_and_safety_policy_sources: text(
		"occupational_health_and_safety_policy_sources",
	).array(),
	sexual_harrassment_policy: text("sexual_harrassment_policy"),
	sexual_harrassment_policy_sources: text(
		"sexual_harrassment_policy_sources",
	).array(),
	policy_for_equal_employment_opportunities: text(
		"policy_for_equal_employment_opportunities",
	),
	policy_for_equal_employment_opportunities_sources: text(
		"policy_for_equal_employment_opportunities_sources",
	).array(),
	antislavery_and_human_trafficking_policy: text(
		"antislavery_and_human_trafficking_policy",
	),
	sources_antislavery_and_human_trafficking_policy: text(
		"sources_antislavery_and_human_trafficking_policy",
	).array(),
	policy_on_lgbtq_discrimination: text("policy_on_lgbtq_discrimination"),
	policy_on_lgbtq_discrimination_sources: text(
		"policy_on_lgbtq_discrimination_sources",
	).array(),
	diversity_and_inclusion_policy: text("diversity_and_inclusion_policy"),
	diversity_and_inclusion_policy_sources: text(
		"diversity_and_inclusion_policy_sources",
	).array(),
	labour_practices_policy: text("labour_practices_policy"),
	labour_practices_policy_sources: text(
		"labour_practices_policy_sources",
	).array(),
	worker_privacy_policy: text("worker_privacy_policy"),
	worker_privacy_policy_sources: text("worker_privacy_policy_sources").array(),
	code_of_conduct: text("code_of_conduct"),
	code_of_conduct_sources: text("code_of_conduct_sources").array(),
	code_of_conduct_for_board_members: text("code_of_conduct_for_board_members"),
	code_of_conduct_for_board_members_sources: text(
		"code_of_conduct_for_board_members_sources",
	).array(),
	policy_on_related_party_transactions: text(
		"policy_on_related_party_transactions",
	),
	policy_on_related_party_transactions_sources: text(
		"policy_on_related_party_transactions_sources",
	).array(),
	risk_management_policy: text("risk_management_policy"),
	risk_management_policy_sources: text(
		"risk_management_policy_sources",
	).array(),
	dividend_distribution_policy: text("dividend_distribution_policy"),
	dividend_distribution_policy_sources: text(
		"dividend_distribution_policy_sources",
	).array(),
	capital_allocation_policy: text("capital_allocation_policy"),
	capital_allocation_policy_sources: text(
		"capital_allocation_policy_sources",
	).array(),
	whistleblower_policy: text("whistleblower_policy"),
	whistleblower_policy_sources: text("whistleblower_policy_sources").array(),
	supplier_code_of_conduct: text("supplier_code_of_conduct"),
	supplier_code_of_conduct_sources: text(
		"supplier_code_of_conduct_sources",
	).array(),
	ethics_policy: text("ethics_policy"),
	ethics_policy_sources: text("ethics_policy_sources").array(),
	record_management_policy: text("record_management_policy"),
	record_management_policy_sources: text(
		"record_management_policy_sources",
	).array(),
	policy_for_determining_material_subsidiaries: text(
		"policy_for_determining_material_subsidiaries",
	),
	policy_for_determining_material_subsidiaries_sources: text(
		"policy_for_determining_material_subsidiaries_sources",
	).array(),
	data_protection_policy: text("data_protection_policy"),
	data_protection_policy_sources: text(
		"data_protection_policy_sources",
	).array(),
	it_security_policy: text("it_security_policy"),
	it_security_policy_sources: text("it_security_policy_sources").array(),
	policy_on_integrity_and_anti_corruption: text(
		"policy_on_integrity_and_anti_corruption",
	),
	policy_on_integrity_and_anti_corruption_sources: text(
		"policy_on_integrity_and_anti_corruption_sources",
	).array(),
	government_disclosure_policy: text("government_disclosure_policy"),
	government_disclosure_policy_sources: text(
		"government_disclosure_policy_sources",
	).array(),
	amended_disclosure_policy: text("amended_disclosure_policy"),
	amended_disclosure_policy_sources: text(
		"amended_disclosure_policy_sources",
	).array(),
	policy_on_director_appointment_and_board_diversity: text(
		"policy_on_director_appointment_and_board_diversity",
	),
	policy_on_director_appointment_and_board_diversity_sources: text(
		"policy_on_director_appointment_and_board_diversity_sources",
	).array(),
	policy_on_board_diversity: text("policy_on_board_diversity"),
	policy_on_board_diversity_sources: text(
		"policy_on_board_diversity_sources",
	).array(),
	remuneration_policy: text("remuneration_policy"),
	sources_remuneration_policy: text("sources_remuneration_policy").array(),
	recoupment_policy: text("recoupment_policy"),
	recoupment_policy_sources: text("recoupment_policy_sources").array(),
	fair_disclosure_policy_upsi: text("fair_disclosure_policy_upsi"),
	fair_disclosure_policy_upsi_sources: text(
		"fair_disclosure_policy_upsi_sources",
	).array(),
	policy_for_preservation_of_documents: text(
		"policy_for_preservation_of_documents",
	),
	policy_for_preservation_of_documents_sources: text(
		"policy_for_preservation_of_documents_sources",
	).array(),
	archival_policy: text("archival_policy"),
	archival_policy_sources: text("archival_policy_sources").array(),
	quality_policy: text("quality_policy"),
	quality_policy_sources: text("quality_policy_sources").array(),
	investor_grivance_redressal_policy: text(
		"investor_grivance_redressal_policy",
	),
	investor_grivance_redressal_policy_sources: text(
		"investor_grivance_redressal_policy_sources",
	).array(),
	policy_for_determination_of_materiality_of_events: text(
		"policy_for_determination_of_materiality_of_events",
	),
	policy_for_determination_of_materiality_of_events_sources: text(
		"policy_for_determination_of_materiality_of_events_sources",
	).array(),
	policy_for_determination_of_price_sensitive_information: text(
		"policy_for_determination_of_price_sensitive_information",
	),
	policy_for_determination_of_price_sensitive_information_sources: text(
		"policy_for_determination_of_price_sensitive_information_sources",
	).array(),
	code_on_prohibition_of_insider_trading: text(
		"code_on_prohibition_of_insider_trading",
	),
	code_on_prohibition_of_insider_trading_sources: text(
		"code_on_prohibition_of_insider_trading_sources",
	).array(),
	tax_policy: text("tax_policy"),
	tax_policy_sources: text("tax_policy_sources").array(),
	policy_on_determination_of_materiality_of_disclosures: text(
		"policy_on_determination_of_materiality_of_disclosures",
	),
	policy_on_determination_of_materiality_of_disclosures_sources: text(
		"policy_on_determination_of_materiality_of_disclosures_sources",
	).array(),
});

export const companyRelation = relations(companydata, ({ one }) => ({
	sector: one(sector, {
		fields: [companydata.sector_id],
		references: [sector.id],
	}),
}));

export type selectCompanyDataSchema = InferSelectModel<typeof companydata>;

export const updateUserSchema = z.object({
	name: z.string().min(3).optional(),
	email: z.string().min(4).optional(),
});

export type UsernameAndPassword = z.infer<typeof authenticationSchema>;
