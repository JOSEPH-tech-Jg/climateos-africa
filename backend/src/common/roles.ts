/**
 * Role vocabulary shared by the API guards and the demo seed.
 *
 * The roles map to the stakeholder groups named in the ClimateOS mission:
 * farmers, governments, NGOs, banks, insurers, carbon markets and
 * agribusinesses. `analyst` and `verifier` are platform/partner operator
 * roles used for reporting and independent verification workflows.
 */
export const ROLE = {
  FARMER: "farmer",
  ADMIN: "admin",
  GOVERNMENT: "government",
  ANALYST: "analyst",
  LENDER: "lender",
  INSURER: "insurer",
  NGO: "ngo",
  CARBON_BUYER: "carbon_buyer",
  AGRIBUSINESS: "agribusiness",
  VERIFIER: "verifier",
} as const;

export const ALL_ROLES = Object.values(ROLE);

/** Roles allowed to read farm, field and farmer-level records. */
export const FARM_READ_ROLES = [
  ROLE.FARMER,
  ROLE.ADMIN,
  ROLE.GOVERNMENT,
  ROLE.ANALYST,
  ROLE.LENDER,
  ROLE.INSURER,
  ROLE.NGO,
  ROLE.VERIFIER,
];

/** Roles allowed to create or change farm-level records. */
export const FARM_WRITE_ROLES = [ROLE.FARMER, ROLE.ADMIN, ROLE.ANALYST];

/** Roles allowed to read county/national government planning records. */
export const GOVERNMENT_ROLES = [
  ROLE.ADMIN,
  ROLE.GOVERNMENT,
  ROLE.ANALYST,
  ROLE.NGO,
];

/** Roles allowed to read finance and policy records. */
export const FINANCE_READ_ROLES = [
  ROLE.FARMER,
  ROLE.ADMIN,
  ROLE.LENDER,
  ROLE.INSURER,
  ROLE.ANALYST,
];

/** Roles allowed to read carbon project and MRV records. */
export const CARBON_READ_ROLES = [
  ROLE.FARMER,
  ROLE.ADMIN,
  ROLE.NGO,
  ROLE.ANALYST,
  ROLE.VERIFIER,
  ROLE.CARBON_BUYER,
];

/** Only independent verifiers and platform admins may verify or register credits. */
export const CARBON_ASSURANCE_ROLES = [ROLE.VERIFIER, ROLE.ADMIN];

/** Everyone can see public marketplace listings and prices. */
export const MARKET_READ_ROLES = ALL_ROLES;

/** Water monitoring serves farmers, planners, NGOs and financiers. */
export const WATER_ROLES = [
  ROLE.FARMER,
  ROLE.ADMIN,
  ROLE.GOVERNMENT,
  ROLE.ANALYST,
  ROLE.NGO,
  ROLE.LENDER,
  ROLE.INSURER,
];

/** Livestock records and health workflows. */
export const LIVESTOCK_ROLES = [
  ROLE.FARMER,
  ROLE.ADMIN,
  ROLE.ANALYST,
  ROLE.NGO,
  ROLE.AGRIBUSINESS,
  ROLE.LENDER,
  ROLE.INSURER,
];

/** Community learning, finance groups and jobs are open to all signed-in roles. */
export const COMMUNITY_ROLES = ALL_ROLES;

/** Logistics workflows serve producers, cooperatives, processors and buyers. */
export const LOGISTICS_ROLES = [
  ROLE.FARMER,
  ROLE.ADMIN,
  ROLE.ANALYST,
  ROLE.NGO,
  ROLE.AGRIBUSINESS,
  ROLE.LENDER,
];

/** Weather and general climate context is available to every signed-in role. */
export const CLIMATE_READ_ROLES = ALL_ROLES;
