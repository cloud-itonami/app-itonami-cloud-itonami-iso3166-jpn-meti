export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-jpn-meti" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.metitradecompliancejpn" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166JpnMeti" as const;
export const ONTOLOGY_DISPLAY_NAME = "METI Trade & Industrial-Policy Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for navigating export-control classification under FEFTA and METI industrial-policy subsidy/grant programs for Japan-agency-level compliance governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/meti-trade-compliance-jpn-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ExportControlledItem": "entityId",
  "SubsidyProgram": "entityId",
  "ComplianceGovernor": "entityId",
  "RegulatoryFiling": "entityId",
  "AuditLedgerEntry": "entityId",
  "OperatorEntity": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "classify-export-controlled-item": {
    "objectType": "ExportControlledItem",
    "primaryKey": "entityId"
  },
  "submit-regulatory-filing": {
    "objectType": "RegulatoryFiling",
    "primaryKey": "entityId"
  },
  "approve-regulatory-filing": {
    "objectType": "RegulatoryFiling",
    "primaryKey": "entityId"
  },
  "record-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "certify-compliance-governor": {
    "objectType": "ComplianceGovernor",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
