export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-9492" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-949-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.politicalorggovernance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic9492" as const;
export const ONTOLOGY_DISPLAY_NAME = "Political Organization Governance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for political-organization member/supporter intake, jurisdictional campaign-finance-disclosure regulatory assessment, disclaimer screening, and public-position/endorsement publication governa" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/political-org-governance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MemberSupporterRecord": "entityId",
  "CampaignFinanceDisclosure": "entityId",
  "DisclaimerScreening": "entityId",
  "PublicPositionEndorsement": "entityId",
  "JurisdictionRegulation": "entityId",
  "GovernanceAuditLedger": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "intake-member-supporter": {
    "objectType": "MemberSupporterRecord",
    "primaryKey": "entityId"
  },
  "file-campaign-finance-disclosure": {
    "objectType": "CampaignFinanceDisclosure",
    "primaryKey": "entityId"
  },
  "screen-campaign-disclaimer": {
    "objectType": "DisclaimerScreening",
    "primaryKey": "entityId"
  },
  "publish-public-position": {
    "objectType": "PublicPositionEndorsement",
    "primaryKey": "entityId"
  },
  "record-governance-audit": {
    "objectType": "GovernanceAuditLedger",
    "primaryKey": "entityId"
  },
  "register-jurisdiction-regulation": {
    "objectType": "JurisdictionRegulation",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
