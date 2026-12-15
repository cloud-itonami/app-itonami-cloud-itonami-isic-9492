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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-9492 under ADR-2608130100 and ADR-0093.",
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

export const objMemberSupporterRecord = defineObject({
  apiName: "MemberSupporterRecord",
  displayName: "Member / Supporter Record",
  pluralDisplayName: "Member / Supporter Records",
  description: "An individual who has joined or expressed support for a political organization, with intake metadata and consent state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    displayName: str(),
    intakeTimestamp: ts(),
    consentGranted: bool(),
    jurisdictionCode: str(),
    membershipTier: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCampaignFinanceDisclosure = defineObject({
  apiName: "CampaignFinanceDisclosure",
  displayName: "Campaign Finance Disclosure",
  pluralDisplayName: "Campaign Finance Disclosures",
  description: "A regulatory disclosure filing for campaign finance activities within a specific jurisdiction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    filingTimestamp: ts(),
    jurisdictionCode: str(),
    totalContributions: dbl(),
    totalExpenditures: dbl(),
    complianceStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDisclaimerScreening = defineObject({
  apiName: "DisclaimerScreening",
  displayName: "Campaign Finance Disclaimer Screening",
  pluralDisplayName: "Campaign Finance Disclaimer Screenings",
  description: "A screening record that validates campaign-finance disclaimers against regulatory requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    screeningTimestamp: ts(),
    disclaimerText: str(),
    screeningResult: str(),
    violationCount: int(),
    requiresRemediation: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPublicPositionEndorsement = defineObject({
  apiName: "PublicPositionEndorsement",
  displayName: "Public Position / Endorsement",
  pluralDisplayName: "Public Position / Endorsements",
  description: "A published public position or endorsement issued by a political organization.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    publicationTimestamp: ts(),
    positionStatement: str(),
    endorsementLevel: str(),
    isPublished: bool(),
    reviewerId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdictionRegulation = defineObject({
  apiName: "JurisdictionRegulation",
  displayName: "Jurisdiction Regulation",
  pluralDisplayName: "Jurisdiction Regulations",
  description: "A regulatory rule or statute applicable to political organizations within a given jurisdiction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    regulationCode: str(),
    jurisdictionCode: str(),
    effectiveDate: ts(),
    isMandatory: bool(),
    penaltyAmount: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceAuditLedger = defineObject({
  apiName: "GovernanceAuditLedger",
  displayName: "Governance Audit Ledger",
  pluralDisplayName: "Governance Audit Ledgers",
  description: "An immutable audit entry recording governance actions, decisions, and state transitions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventTimestamp: ts(),
    actorId: str(),
    actionType: str(),
    outcomeStatus: str(),
    ledgerHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMemberSupporterFiling = defineLink({
  apiName: "memberSupporterFiling",
  one: {
    object: objMemberSupporterRecord,
    metadata: {
      apiName: "filingRecords",
      displayName: "filingRecords",
      pluralDisplayName: "filingRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCampaignFinanceDisclosure,
    metadata: {
      apiName: "memberSupporterRecord",
      displayName: "memberSupporterRecord",
      pluralDisplayName: "memberSupporterRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDisclosureScreening = defineLink({
  apiName: "disclosureScreening",
  one: {
    object: objCampaignFinanceDisclosure,
    metadata: {
      apiName: "screeningRecords",
      displayName: "screeningRecords",
      pluralDisplayName: "screeningRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDisclaimerScreening,
    metadata: {
      apiName: "campaignFinanceDisclosure",
      displayName: "campaignFinanceDisclosure",
      pluralDisplayName: "campaignFinanceDisclosure",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkJurisdictionRegulationApplies = defineLink({
  apiName: "jurisdictionRegulationApplies",
  one: {
    object: objJurisdictionRegulation,
    metadata: {
      apiName: "applicableDisclosures",
      displayName: "applicableDisclosures",
      pluralDisplayName: "applicableDisclosures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCampaignFinanceDisclosure,
    metadata: {
      apiName: "jurisdictionRegulation",
      displayName: "jurisdictionRegulation",
      pluralDisplayName: "jurisdictionRegulation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEndorsementAuditTrail = defineLink({
  apiName: "endorsementAuditTrail",
  one: {
    object: objPublicPositionEndorsement,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceAuditLedger,
    metadata: {
      apiName: "publicPositionEndorsement",
      displayName: "publicPositionEndorsement",
      pluralDisplayName: "publicPositionEndorsement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMemberSupporterEndorsement = defineLink({
  apiName: "memberSupporterEndorsement",
  one: {
    object: objMemberSupporterRecord,
    metadata: {
      apiName: "endorsedPositions",
      displayName: "endorsedPositions",
      pluralDisplayName: "endorsedPositions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicPositionEndorsement,
    metadata: {
      apiName: "memberSupporterRecord",
      displayName: "memberSupporterRecord",
      pluralDisplayName: "memberSupporterRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIntakeMemberSupporter = defineCreateObjectAction({
  objectType: objMemberSupporterRecord,
  apiName: "intake-member-supporter",
  displayName: "Intake Member / Supporter",
  description: "Create a new member/supporter record with consent verification and jurisdiction assignment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    displayName: reqStr(),
    intakeTimestamp: reqTs(),
    consentGranted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileCampaignFinanceDisclosure = defineCreateObjectAction({
  objectType: objCampaignFinanceDisclosure,
  apiName: "file-campaign-finance-disclosure",
  displayName: "File Campaign Finance Disclosure",
  description: "Submit a new campaign finance disclosure filing for a given jurisdiction.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    filingTimestamp: reqTs(),
    jurisdictionCode: reqStr(),
    totalContributions: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScreenCampaignDisclaimer = defineCreateObjectAction({
  objectType: objDisclaimerScreening,
  apiName: "screen-campaign-disclaimer",
  displayName: "Screen Campaign Disclaimer",
  description: "Run regulatory screening on a campaign finance disclaimer against applicable jurisdiction rules.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    screeningTimestamp: reqTs(),
    disclaimerText: reqStr(),
    screeningResult: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishPublicPosition = defineCreateObjectAction({
  objectType: objPublicPositionEndorsement,
  apiName: "publish-public-position",
  displayName: "Publish Public Position / Endorsement",
  description: "Publish a reviewed public position or endorsement after governance approval.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    publicationTimestamp: reqTs(),
    positionStatement: reqStr(),
    endorsementLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernanceAudit = defineCreateObjectAction({
  objectType: objGovernanceAuditLedger,
  apiName: "record-governance-audit",
  displayName: "Record Governance Audit Entry",
  description: "Append an immutable audit entry to the governance ledger for any state transition.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventTimestamp: reqTs(),
    actorId: reqStr(),
    actionType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterJurisdictionRegulation = defineCreateObjectAction({
  objectType: objJurisdictionRegulation,
  apiName: "register-jurisdiction-regulation",
  displayName: "Register Jurisdiction Regulation",
  description: "Register a new or updated jurisdictional regulation for compliance tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    regulationCode: reqStr(),
    jurisdictionCode: reqStr(),
    effectiveDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
