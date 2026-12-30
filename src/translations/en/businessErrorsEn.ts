/**
 * Copyright (c) 2025, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

export const businessErrorsEn = {
    'case.noAvailableImporter': 'No available importer found for this file',
    'case.illegalFileName': 'The file name is not accepted.',
    'directory.permissionDenied': 'You are not allowed to perform this action.',
    'directory.elementNameBlank': 'Element name must not be blank.',
    'directory.notDirectory': 'The selected element is not a directory.',
    'directory.elementNameConflict': 'An element with the same name already exists in the directory.',
    'directory.moveInDescendantNotAllowed': 'Cannot move an element inside one of its descendants.',
    'directory.someElementsAreMissing': 'Some of the requested directory elements are missing.',
    'directory.elementNotFound': 'The requested directory element could not be found.',
    'directory.parentPermissionDenied': "You don't have sufficient rights on parent folder",
    'directory.childPermissionDenied':
        'The folder contains at least one subfolder for which you do not have sufficient rights',
    'directory.targetPermissionDenied': "You don't have sufficient rights on target folder",
    'explore.elementNameConflict': 'An element with the same name {elementName} already exists in the directory.',
    'explore.permissionDenied': 'You are not allowed to perform this action.',
    'explore.maxElementsExceeded':
        'You have reached your user quota for cases and studies ({limit} cases and studies).',
    'explore.modificationElementAlreadyExists':
        "The composite modification '{elementName}' already exists in the directory.",
    'study.nodeNotFound': 'Node was not found.',
    'study.notFound': 'Study was not found.',
    'study.computationRunning': 'The operation cannot be performed because a computation is running.',
    'study.loadflowError': 'Loadflow error.',
    'study.notAllowed': 'Operation not allowed.',
    'study.cantDeleteRootNode': 'A root node cannot be deleted.',
    'study.moveNetworkModificationForbidden': 'Impossible to move this network modification.',
    'study.badNodeType': 'Bad node type.',
    'study.nodeNotBuilt': 'Node not built.',
    'study.nodeNameAlreadyExist': 'Node name already exists.',
    'study.timeSeriesBadType': 'Bad timeseries type.',
    'study.noVoltageInitResultsForNode': 'No voltage initialization results found.',
    'study.maxNodeBuildsExceeded': 'You have reached your user quota for builds per study ({limit} builds)',
    'study.maxElementsExceeded': 'You have reached your user quota for cases and studies ({limit} cases and studies).',
    'study.rootNetworkDeleteForbidden': 'Impossible to delete this root network.',
    'study.maximumRootNetworkByStudyReached': 'Maximum number of root network per study exceeded.',
    'study.maximumTagLengthExceeded': 'Tag length exceeded.',
    'study.networkExportFailed': 'Failed to export network.',
    'study.tooManyNadConfigs': 'Maximum number of NAD configuration exceeded.',
    'study.tooManyMapCards': 'Maximum number of cards exceeded.',
    'study.elementAlreadyExists': 'An element with the name {fileName} already exists',
    'study.maxOperationTypeExceeded': 'Max number of operation reached',
    'modification.sharedWriteForbidden':
        'You are not allowed to write on one of the shared modifications this study uses.',
    'modification.rootNetworkTagsForbiddenByShared':
        'Forbidden action: the study contains at least one shared modification you are not allowed to modify and which is not defined on all the root networks used. {allowedTagsCount, plural, =0 {No new tag is allowed.} one {The allowed tag is {allowedTags}.} other {The allowed tags are {allowedTags}.}}',
    'useradmin.permissionDenied': "You don't have permission to perform this action.",
    'useradmin.userNotFound': 'User not found.',
    'useradmin.userAlreadyExists': 'User already exists.',
    'useradmin.profileNotFound': 'User profile not found.',
    'useradmin.profileAlreadyExists': 'User profile already exists.',
    'useradmin.groupNotFound': "User's group not found.",
    'useradmin.groupAlreadyExists': 'User group already exists.',
    'useradmin.announcementInvalidPeriod': 'The announcement has an invalid time period.',
    'useradmin.announcementOverlap': 'The announcement period overlaps with an existing one.',
    'filter.filterCycleDetected': 'Filter cycle detected: {filters}',
    'filter.missingNetwork': 'The study is missing or unloaded. Please load it or select another one.',
    'computation.resultNotFound': 'Results not found.',
    'computation.parametersNotFound': 'Parameters not found.',
    'computation.invalidSortFormat': 'The sorting format is incorrect.',
    'computation.invalidExportParams': 'The export settings are incorrect.',
    'computation.limitReductionConfigError': 'The limit reductions configuration is incorrect.',
    'computation.runnerError': 'An error occurred during the computation.',
    'voltageInit.missingFilter': 'The configuration contains one or more filters that have been deleted.',
    'shortcircuit.busOutOfVoltage': 'Selected bus is out of voltage.',
    'shortcircuit.missingExtensionData': 'Missing short-circuit extension data.',
    'shortcircuit.inconsistentVoltageLevels':
        'Some voltage levels have wrong isc values. Check out the logs to find which ones.',
    'shortcircuit.busOutOfNodeCluster': 'Selected bus is out of node cluster',
    'securityAnalysis.contingencyListConfigEmpty': 'The configuration does not contain any contingency.',
    'securityAnalysis.missingContingencyList':
        'The configuration contains one or more contingency lists that have been deleted.',
    'dynamicMapping.mappingNotProvided': 'Mapping not provided',
    'dynamicSecurityAnalysis.providerNotFound': 'Dynamic security analysis provider not found.',
    'dynamicSecurityAnalysis.contingenciesNotFound': 'No contingencies provided.',
    'dynamicSecurityAnalysis.contingencyListEmpty': 'Contingency list parameter must not be null or empty.',
    'dynamicSimulation.providerNotFound': 'Dynamic simulation provider not found.',
    'dynamicSimulation.mappingNotProvided': 'Dynamic simulation mapping not provided.',
    'dynamicSimulation.mappingNotLastRuleWithEmptyFilterError':
        'Only last rule can have empty filter: type {equipmentType}, rule index {index}.',
    'sensitivityAnalysis.tooManyFactors':
        'Too many factors to run sensitivity analysis: {resultCount} results (limit: {resultCountLimit}) and {variableCount} variables (limit: {variableCountLimit}).',
    'sensitivityAnalysis.filtersOrContingenciesListsNotFound':
        'The configuration contains one or more contingencies lists or filters that have been deleted.',
    'pccMin.missingFilter': 'The configuration contains one filter that has been deleted.',
    'pccMin.noProvidedFilter': 'The configuration contains no filter.',
    'pccMin.voltageLevelsLimitExceeded':
        'The result of filter evaluation gives {voltageLevelSize} voltage levels, which exceeds the limit {voltageLevelsLimit}.',
    'diagram.invalidEquipmentType':
        'The equipment {id} of type {equipmentType} is not a substation or voltage level in given network',
    'diagram.invalidSubstationLayout': "Given substation layout {substationLayout} doesn't exist",
    'diagram.invalidDisplayMode': "Given sld display mode {sldDisplayMode} doesn't exist",
    'diagram.maxVoltageLevelDisplayed':
        'You need to reduce the number of voltage levels to be displayed in the network area diagram (current {nbVoltageLevels}, maximum {maxVoltageLevels})',
    'diagram.equipmentNotFound': 'Voltage level or substation {id} not found',
    'diagram.noConfiguredPosition': 'No configured position found',
    'diagram.noVoltageLevelFound': 'No voltage level found for this network area diagram',
    'dynamicMarginCalculation.providerNotFound': 'Dynamic margin calculation provider not found.',
    'dynamicMarginCalculation.loadFilterNotFound': 'Some load filters do not exist: {filterUuids}',

    'monitor.server.differentProcessConfigType':
        'Cannot compare 2 different process config types : {processConfigEntity1Type} vs {processConfigEntity2Type}',
    'monitor.server.unsupportedProvider': 'The provider must be Open Load Flow',
    'monitor.server.executionRetained': 'This execution is protected from deletion.',

    'network.notFound': 'Network {networkId} not found',
    'network.variant.notFound': 'Variant {variantId} for network {networkId} not found',

    'networkMap.networkNotFound': 'Network not found.',
    'networkMap.voltageLevelNotFound': 'Voltage level not found.',
    'networkMap.elementNotFound': 'Element not found.',
    'networkMap.schemaNotFound': 'The requested schema is not available yet.',

    'modification.container.notFound': 'Modification container {containerId} of type {containerType} not found',
    'modification.container.badType':
        'Modification container type of {containerId} is invalid : actual type {containerType} -> expected type {expectedContainerType}',
    'modification.container.type.notFound': 'Modification container type of {modificationId} not found',
    'modification.badType':
        'Modification type of {modificationId} is invalid : actual type {modificationType} -> expected type {expectedModificationType}',
    'modification.containsShared': 'Modification {modificationId} contains a shared modification and cannot be shared',
    'modification.notFound': 'Modification {modificationId} not found',
    'modification.shared.notFound': 'Shared modification {modificationId} not found',
    'modifications.notFound': 'Some of these modifications {ids} were not found',
    'modification.infos.error': 'Modification infos error : {errorMessage}',
    'modification.duplication.argument.error':
        'Modification duplication : invalid arguments (need to specify the group id or give a list of modifications ids)',
    'modification.description.missing': 'Missing network modification description',
    'modification.composite.move.cycle.error':
        'Moving composite modification {compositeModificationId} into {modificationId} would create a cycle',
    'modification.voltageLevel.attachmentLine.missing': 'Line attach for voltage level {voltageLevelId} is missing',

    'report.notFound': 'Report not found.',
    'report.notARoot': 'The report is not a root report.',

    'geoData.networkNotFound': 'Network not found.',
    'geoData.variantNotFound': 'Variant not found.',
    'geoData.invalidCountry': 'Invalid country.',

    'actions.contingencyListNotFound': 'Contingency list not found.',
    'actions.invalidContingencyListPayload': 'The contingency list payload is invalid.',
    'actions.networkNotFound': 'Network not found.',
    'studyConfig.networkVisualizationParam.notFound':
        'The network visualization parameter with ID {parametersId} was not found.',
    'studyConfig.panel.notFound': 'The panel with ID {panelId} was not found.',
    'studyConfig.spreadsheetConfigCollection.notFound':
        'The spreadsheet configuration collection with ID {spreadsheetConfigId} was not found.',
    'studyConfig.spreadsheetConfig.notFound':
        'The spreadsheet configuration with ID {spreadsheetConfigId} was not found.',
    'studyConfig.spreadsheetConfig.notFoundInCollection':
        'The spreadsheet configuration was not found in the collection.',
    'studyConfig.spreadsheetColumn.notFound': 'The spreadsheet column with ID {columnId} was not found.',
    'studyConfig.workspacesConfig.notFound': 'The workspace configuration with ID {workspacesConfigId} was not found.',
    'studyConfig.workspaces.notFound': 'The workspace with ID {workspacesId} was not found.',
    'studyConfig.wrongSpreadsheetConfigOrder':
        'The new order must contain exactly the same spreadsheet configurations as the collection.',
    'studyConfig.failToReadConfig': 'Failed to read the default {type} configuration: {message}',
    'studyConfig.panelIsNoTNadPanel': 'Panel with ID {panelId} is not a zone nodal image panel.',
    'studyConfig.unknownDiagramLayout': 'The diagram layout type {type} is not supported.',
};
