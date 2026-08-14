export type Client = {
  id: string;
  name: string;
  type: string;
  relationship: string;
  description: string;
  icon: "flame" | "siren" | "building";
  projectSlug?: string;
};

export const clients: Client[] = [
  {
    id: "mdrrmo-tayug",
    name: "MDRRMO Tayug",
    type: "Municipal Disaster Risk Reduction & Management Office",
    relationship: "Primary Stakeholder — Risk-Ponder",
    description:
      "Risk-Ponder's incident reporting, response coordination, and admin analytics dashboard were built around MDRRMO Tayug's real emergency response workflow, with direct stakeholder feedback shaping the case management UI.",
    icon: "siren",
    projectSlug: "risk-ponder",
  },
  {
    id: "bfp-tayug",
    name: "BFP Tayug",
    type: "Bureau of Fire Protection",
    relationship: "Integrated Partner — Risk-Ponder",
    description:
      "BFP Tayug's emergency hotline and fire prevention resources are integrated directly into Risk-Ponder, giving residents a direct line to fire response and access to safety guidance from within the app.",
    icon: "flame",
    projectSlug: "risk-ponder",
  },
  {
    id: "easycom",
    name: "Easycom Japan Philippines Inc.",
    type: "Software Company — Makati City",
    relationship: "Employer — Software Developer Intern",
    description:
      "Feb–May 2026 internship building and shipping features for Easycom's production HRIS mobile client, used daily by their own employees for attendance, leave, and payroll.",
    icon: "building",
    projectSlug: "hris-easycom",
  },
];
