import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace screenCampaignDisclaimer {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    disclaimerText: {
      displayName: 'DisclaimerText';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requiresRemediation: {
      displayName: 'RequiresRemediation';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    screeningResult: {
      displayName: 'ScreeningResult';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    screeningTimestamp: {
      displayName: 'ScreeningTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    violationCount: {
      displayName: 'ViolationCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Run regulatory screening on a campaign finance disclaimer against applicable jurisdiction rules.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly disclaimerText: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly requiresRemediation?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly screeningResult: ActionParam.PrimitiveType<'string'>;

    readonly screeningTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly violationCount?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run regulatory screening on a campaign finance disclaimer against applicable jurisdiction rules.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: screenCampaignDisclaimer.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<screenCampaignDisclaimer.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run regulatory screening on a campaign finance disclaimer against applicable jurisdiction rules.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} disclaimerText
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresRemediation]
 * @param {ActionParam.PrimitiveType<"string">} screeningResult
 * @param {ActionParam.PrimitiveType<"timestamp">} screeningTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [violationCount]
 */
export interface screenCampaignDisclaimer extends ActionDefinition<screenCampaignDisclaimer.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'screenCampaignDisclaimer';
    description: 'Run regulatory screening on a campaign finance disclaimer against applicable jurisdiction rules.';
    displayName: 'Screen Campaign Disclaimer';
    modifiedEntities: {
      DisclaimerScreening: {
        created: true;
        modified: false;
      };
    };
    parameters: screenCampaignDisclaimer.ParamsDefinition;
    rid: 'ri.action.screen-campaign-disclaimer';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'screen-campaign-disclaimer';

    signatures: screenCampaignDisclaimer.Signatures;
  };
  apiName: 'screenCampaignDisclaimer';
  type: 'action';
  unsanitizedApiName: 'screen-campaign-disclaimer';
  osdkMetadata: typeof $osdkMetadata;
}

export const screenCampaignDisclaimer: screenCampaignDisclaimer = {
  apiName: 'screenCampaignDisclaimer',
  type: 'action',
  unsanitizedApiName: 'screen-campaign-disclaimer',
  osdkMetadata: $osdkMetadata,
};
