import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileCampaignFinanceDisclosure {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    complianceStatus: {
      displayName: 'ComplianceStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    filingTimestamp: {
      displayName: 'FilingTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalContributions: {
      displayName: 'TotalContributions';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    totalExpenditures: {
      displayName: 'TotalExpenditures';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Submit a new campaign finance disclosure filing for a given jurisdiction.
   */
  export interface Params {
    readonly complianceStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filingTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionCode: ActionParam.PrimitiveType<'string'>;

    readonly totalContributions: ActionParam.PrimitiveType<'double'>;

    readonly totalExpenditures?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submit a new campaign finance disclosure filing for a given jurisdiction.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileCampaignFinanceDisclosure.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileCampaignFinanceDisclosure.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submit a new campaign finance disclosure filing for a given jurisdiction.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [complianceStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} filingTimestamp
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionCode
 * @param {ActionParam.PrimitiveType<"double">} totalContributions
 * @param {ActionParam.PrimitiveType<"double">} [totalExpenditures]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fileCampaignFinanceDisclosure extends ActionDefinition<fileCampaignFinanceDisclosure.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileCampaignFinanceDisclosure';
    description: 'Submit a new campaign finance disclosure filing for a given jurisdiction.';
    displayName: 'File Campaign Finance Disclosure';
    modifiedEntities: {
      CampaignFinanceDisclosure: {
        created: true;
        modified: false;
      };
    };
    parameters: fileCampaignFinanceDisclosure.ParamsDefinition;
    rid: 'ri.action.file-campaign-finance-disclosure';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-campaign-finance-disclosure';

    signatures: fileCampaignFinanceDisclosure.Signatures;
  };
  apiName: 'fileCampaignFinanceDisclosure';
  type: 'action';
  unsanitizedApiName: 'file-campaign-finance-disclosure';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileCampaignFinanceDisclosure: fileCampaignFinanceDisclosure = {
  apiName: 'fileCampaignFinanceDisclosure',
  type: 'action',
  unsanitizedApiName: 'file-campaign-finance-disclosure',
  osdkMetadata: $osdkMetadata,
};
