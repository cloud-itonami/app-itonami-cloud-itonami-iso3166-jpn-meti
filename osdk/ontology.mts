import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-jpn-meti under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objExportControlledItem = defineObject({
  apiName: "ExportControlledItem",
  displayName: "Export-Controlled Item",
  pluralDisplayName: "Export-Controlled Items",
  description: "A good, technology, or service classified under the Foreign Exchange and Foreign Trade Act (外為法/FEFTA) requiring export authorization.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    itemCode: str(),
    controlCategory: str(),
    riskLevel: int(),
    classificationDate: ts(),
    isRestricted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSubsidyProgram = defineObject({
  apiName: "SubsidyProgram",
  displayName: "Subsidy / Grant Program",
  pluralDisplayName: "Subsidy / Grant Programs",
  description: "A METI-administered industrial-policy subsidy or grant scheme such as GX or DX-related programs.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    programCode: str(),
    programName: str(),
    budgetEnvelope: dbl(),
    applicationDeadline: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceGovernor = defineObject({
  apiName: "ComplianceGovernor",
  displayName: "Compliance Governor",
  pluralDisplayName: "Compliance Governors",
  description: "An independent industrial-policy compliance governor entity responsible for overseeing FEFTA classification and subsidy eligibility navigation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    governorId: str(),
    governorName: str(),
    certificationLevel: int(),
    lastAuditDate: ts(),
    isCertified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryFiling = defineObject({
  apiName: "RegulatoryFiling",
  displayName: "Regulatory Filing",
  pluralDisplayName: "Regulatory Filings",
  description: "A formal filing or application submitted to METI for export authorization or subsidy/grant access.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    filingId: str(),
    filingType: str(),
    submissionDate: ts(),
    processingDays: int(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit record capturing a compliance decision, classification change, or filing outcome.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ledgerEntryId: str(),
    actionDescription: str(),
    decisionOutcome: str(),
    recordedAt: ts(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorEntity = defineObject({
  apiName: "OperatorEntity",
  displayName: "Operator Entity",
  pluralDisplayName: "Operator Entitys",
  description: "An incorporated operator entity that engages with METI-regulated trade compliance services under the cloud-itonami framework.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorId: str(),
    legalName: str(),
    iso3166Code: str(),
    incorporationDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkGovernorOverseesExportItem = defineLink({
  apiName: "governorOverseesExportItem",
  one: {
    object: objComplianceGovernor,
    metadata: {
      apiName: "controlledItems",
      displayName: "controlledItems",
      pluralDisplayName: "controlledItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExportControlledItem,
    metadata: {
      apiName: "overseeingGovernor",
      displayName: "overseeingGovernor",
      pluralDisplayName: "overseeingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorFilesRegulatoryFiling = defineLink({
  apiName: "operatorFilesRegulatoryFiling",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "regulatoryFilings",
      displayName: "regulatoryFilings",
      pluralDisplayName: "regulatoryFilings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryFiling,
    metadata: {
      apiName: "filingOperator",
      displayName: "filingOperator",
      pluralDisplayName: "filingOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFilingTargetsSubsidyProgram = defineLink({
  apiName: "filingTargetsSubsidyProgram",
  one: {
    object: objRegulatoryFiling,
    metadata: {
      apiName: "subsidyPrograms",
      displayName: "subsidyPrograms",
      pluralDisplayName: "subsidyPrograms",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSubsidyProgram,
    metadata: {
      apiName: "targetedFiling",
      displayName: "targetedFiling",
      pluralDisplayName: "targetedFiling",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFilingGeneratesAuditEntry = defineLink({
  apiName: "filingGeneratesAuditEntry",
  one: {
    object: objRegulatoryFiling,
    metadata: {
      apiName: "auditLedgerEntries",
      displayName: "auditLedgerEntries",
      pluralDisplayName: "auditLedgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "generatingFiling",
      displayName: "generatingFiling",
      pluralDisplayName: "generatingFiling",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorCertifiesOperator = defineLink({
  apiName: "governorCertifiesOperator",
  one: {
    object: objComplianceGovernor,
    metadata: {
      apiName: "certifiedOperators",
      displayName: "certifiedOperators",
      pluralDisplayName: "certifiedOperators",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperatorEntity,
    metadata: {
      apiName: "certifyingGovernor",
      displayName: "certifyingGovernor",
      pluralDisplayName: "certifyingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionClassifyExportControlledItem = defineCreateObjectAction({
  objectType: objExportControlledItem,
  apiName: "classify-export-controlled-item",
  displayName: "Classify Export-Controlled Item",
  description: "Assign or update the FEFTA control category and risk level for an export-controlled item.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    itemCode: reqStr(),
    controlCategory: reqStr(),
    riskLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitRegulatoryFiling = defineCreateObjectAction({
  objectType: objRegulatoryFiling,
  apiName: "submit-regulatory-filing",
  displayName: "Submit Regulatory Filing",
  description: "Create and submit a new regulatory filing for export authorization or subsidy access.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    filingId: reqStr(),
    filingType: reqStr(),
    submissionDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveRegulatoryFiling = defineCreateObjectAction({
  objectType: objRegulatoryFiling,
  apiName: "approve-regulatory-filing",
  displayName: "Approve Regulatory Filing",
  description: "Mark a regulatory filing as approved after compliance review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    filingId: reqStr(),
    filingType: reqStr(),
    submissionDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-ledger-entry",
  displayName: "Record Audit Ledger Entry",
  description: "Append an immutable audit record capturing a compliance decision or classification change.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ledgerEntryId: reqStr(),
    actionDescription: reqStr(),
    decisionOutcome: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCertifyComplianceGovernor = defineCreateObjectAction({
  objectType: objComplianceGovernor,
  apiName: "certify-compliance-governor",
  displayName: "Certify Compliance Governor",
  description: "Update the certification status and level of a compliance governor entity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    governorId: reqStr(),
    governorName: reqStr(),
    certificationLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
