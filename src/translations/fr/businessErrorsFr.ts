/**
 * Copyright (c) 2025, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

export const businessErrorsFr = {
    'case.noAvailableImporter': "Aucun importateur n'a été trouvé pour ce fichier.",
    'case.illegalFileName': "Le nom de fichier n'est pas accepté.",
    'directory.permissionDenied': "Vous n'êtes pas autorisé à effectuer cette action.",
    'directory.elementNameBlank': "Le nom de l'élément ne peut pas être vide.",
    'directory.notDirectory': "L'élément sélectionné n'est pas un dossier.",
    'directory.elementNameConflict': 'Un élément portant le même nom existe déjà dans le dossier.',
    'directory.moveInDescendantNotAllowed': 'Impossible de déplacer un élément dans l’un de ses descendants.',
    'directory.someElementsAreMissing': 'Certains des éléments demandés sont manquants.',
    'directory.elementNotFound': "L'élément du dossier demandé est introuvable.",
    'directory.parentPermissionDenied': "Vous n'avez pas les droits d'accès suffisants sur le dossier parent",
    'directory.childPermissionDenied':
        "Le dossier contient au moins un sous-dossier pour lequel vous n'avez pas les droits d'accès s",
    'directory.targetPermissionDenied': "Vous n'avez pas les droits d'accès suffisants sur le dossier cible",
    'explore.elementNameConflict': 'Un élément portant le même nom {elementName} existe déjà dans le dossier.',
    'explore.permissionDenied': "Vous n'êtes pas autorisé à effectuer cette action.",
    'explore.maxElementsExceeded':
        "Vous avez atteint votre quota utilisateur en termes de situations et d'études ({limit} situations et études).",
    'explore.modificationElementAlreadyExists': "La modification composite '{elementName}' existe déjà dans le dossier",
    'study.nodeNotFound': 'Noeud non trouvé.',
    'study.notFound': 'Étude non trouvée.',
    'study.computationRunning': "L'opération ne peut être menée car un calcul est en cours.",
    'study.loadflowError': 'Erreur de calcul de répartition.',
    'study.notAllowed': 'Opération non permise.',
    'study.cantDeleteRootNode': 'Un noeud racine ne peut être supprimé.',
    'study.moveNetworkModificationForbidden': 'Impossible de déplacer cette modification de réseau.',
    'study.badNodeType': 'Mauvais type de noeud.',
    'study.nodeNotBuilt': 'Noeud non réalisé.',
    'study.nodeNameAlreadyExist': 'Ce nom de noeud existe déjà.',
    'study.timeSeriesBadType': 'Série temporelle de mauvais type.',
    'study.noVoltageInitResultsForNode': "Pas de résultats pour l'initialisation du plan de tension.",
    'study.maxNodeBuildsExceeded':
        'Vous avez atteint votre quota utilisateur en termes de réalisation de nœud par étude ({limit} réalisations).',
    'study.maxElementsExceeded':
        'Vous avez atteint votre quota utilisateur en termes de situations et études ({limit} situations et études).',
    'study.rootNetworkDeleteForbidden': 'Impossible de supprimer ce réseau racine.',
    'study.maximumRootNetworkByStudyReached': 'Nombre maximal de réseau racine par étude atteint.',
    'study.maximumTagLengthExceeded': "Taille maximale d'étiquette atteinte.",
    'study.networkExportFailed': "Échec de l'export de réseau.",
    'study.tooManyNadConfigs': "Nombre maximal de configurations d'image nodale de zone atteint.",
    'study.tooManyMapCards': 'Nombre maximal de carte atteint.',
    'study.elementAlreadyExists': 'Un élément avec le nom {fileName} est déjà présent',
    'study.maxOperationTypeExceeded': "Nombre maximal d'opération de ce type atteint",
    'modification.sharedWriteForbidden':
        "Vous n'avez pas les droits d'écriture sur l'une des modifications partagées de cette étude.",
    'modification.rootNetworkTagsForbiddenByShared':
        "Action interdite : l'étude contient au moins une modification partagée pour laquelle vous n'avez pas les droits de modification et qui n'est pas définie sur l'ensemble des réseaux racines utilisés. {allowedTagsCount, plural, =0 {Aucune nouvelle balise n'est autorisée.} one {La balise autorisée est {allowedTags}.} other {Les balises autorisées sont {allowedTags}.}}",
    'useradmin.permissionDenied': "Vous n'avez pas la permission d'effectuer cette action.",
    'useradmin.userNotFound': 'Utilisateur introuvable.',
    'useradmin.userAlreadyExists': "L'utilisateur existe déjà.",
    'useradmin.profileNotFound': 'Profil utilisateur introuvable.',
    'useradmin.profileAlreadyExists': 'Le profil utilisateur existe déjà.',
    'useradmin.groupNotFound': "Le groupe de l'utilisateur est introuvable.",
    'useradmin.groupAlreadyExists': "Le groupe d'utilisateurs existe déjà.",
    'useradmin.announcementInvalidPeriod': "La période de l'annonce est invalide.",
    'useradmin.announcementOverlap': "La période de l'annonce chevauche une autre annonce existante.",
    'filter.filterCycleDetected': 'Cycle de filtre détecté: {filters}',
    'filter.missingNetwork':
        "L'étude sélectionnée est manquante ou déchargée. Veuillez la charger ou en sélectionner une autre.",
    'computation.resultNotFound': 'Résultats non trouvés.',
    'computation.parametersNotFound': 'Paramètres non trouvés.',
    'computation.invalidSortFormat': 'Le format du tri est incorrect.',
    'computation.invalidExportParams': "Les paramètres d'export sont incorrects.",
    'computation.limitReductionConfigError': 'La configuration des abattements est incorrect.',
    'computation.runnerError': "Une erreur est survenue durant l'exécution du calcul.",
    'voltageInit.missingFilter': 'La configuration contient un ou des filtres qui ont été supprimés.',
    'shortcircuit.busOutOfVoltage': 'Bus sélectionné en dehors des limites de tension.',
    'shortcircuit.missingExtensionData': "Données de l'extension court-circuit manquantes.",
    'shortcircuit.inconsistentVoltageLevels':
        'Des postes ont des données Icc incohérentes. Vérifiez les logs pour déterminer lesquels.',
    'shortcircuit.busOutOfNodeCluster': 'Le nœud électrique sélectionné est en dehors de la zone intérieure',
    'securityAnalysis.contingencyListConfigEmpty': 'La configuration ne contient aucun aléas.',
    'securityAnalysis.missingContingencyList':
        "La configuration contient une ou des listes d'aléas qui ont été supprimées.",
    'dynamicMapping.mappingNotProvided': 'Mapping non fourni',
    'dynamicSecurityAnalysis.providerNotFound': "Simulateur d'analyse de sécurité dynamique non trouvé.",
    'dynamicSecurityAnalysis.contingenciesNotFound': 'Aucun aléa fourni.',
    'dynamicSecurityAnalysis.contingencyListEmpty': "La liste d'aléas fournie ne doit pas être nulle ou vide.",
    'dynamicSimulation.providerNotFound': 'Simulateur pour la simulation dynamique non trouvé.',
    'dynamicSimulation.mappingNotProvided': 'Mapping pour la simulation dynamique non fourni.',
    'dynamicSimulation.mappingNotLastRuleWithEmptyFilterError':
        'Seule la dernière règle peut avoir un filtre vide : type {equipmentType}, indice de la règle : {index}.',
    'sensitivityAnalysis.tooManyFactors':
        'Trop de facteurs pour exécuter l’analyse de sensibilité : {resultCount} résultats (limite : {resultCountLimit}) et {variableCount} variables (limite : {variableCountLimit}).',
    'sensitivityAnalysis.filtersOrContingenciesListsNotFound':
        "La configuration contient une ou des listes d'aléas ou filtres qui ont été supprimés.",
    'pccMin.missingFilter': 'La configuration contient un filtre qui a été supprimé.',
    'pccMin.noProvidedFilter': 'La configuration ne contient pas de filtre.',
    'pccMin.voltageLevelsLimitExceeded':
        'Le résultat de l’évaluation du filtre donne {voltageLevelSize} postes, ce qui dépasse la limite de {voltageLevelsLimit}.',
    'diagram.invalidEquipmentType':
        "L'équipement {id} de type {equipmentType} n'est pas un site ou poste dans le réseau courant",
    'diagram.invalidSubstationLayout': "Le mode d'affichage de site {substationLayout} n'existe pas",
    'diagram.invalidDisplayMode': "Le mode d'affichage de schéma unifilaire {sldDisplayMode} n'existe pas",
    'diagram.maxVoltageLevelDisplayed':
        "Vous devez réduire le nombre de postes à afficher dans l'image nodale de zone (nombre actuel {nbVoltageLevels}, nombre maximum {maxVoltageLevels})",
    'diagram.equipmentNotFound': 'Poste ou site {id} non trouvé',
    'diagram.noConfiguredPosition': 'Aucune position configurée trouvée',
    'diagram.noVoltageLevelFound': 'Aucun poste trouvé pour cette image nodale de zone',
    'dynamicMarginCalculation.providerNotFound': 'Simulateur du calcul de marge dynamique non trouvé.',
    'dynamicMarginCalculation.loadFilterNotFound': "Certains filtres de consommations n'existent pas : {filterUuids}",

    'monitor.server.differentProcessConfigType':
        'Impossible de comparer 2 configurations de processus de type différent : {processConfigEntity1Type} vs {processConfigEntity2Type}',
    'monitor.server.unsupportedProvider': 'Le simulateur doit être Open Load Flow',
    'monitor.server.executionRetained': 'Cette exécution est protégée contre la suppression.',

    'network.notFound': 'Réseau {networkId} non trouvé',
    'network.variant.notFound': 'Variante {variantId} pour le réseau {networkId} non trouvé',

    'networkMap.networkNotFound': 'Réseau non trouvé.',
    'networkMap.voltageLevelNotFound': 'Poste non trouvé.',
    'networkMap.elementNotFound': 'Élément non trouvé.',
    'networkMap.schemaNotFound': "Le schéma demandé n'est pas encore disponible.",

    'modification.container.notFound':
        'Le container de modification {containerId} de type {containerType} est introuvable',
    'modification.container.badType':
        'Le type du container {containerId} est invalide : type actuel {} -> type attendu {expectedContainerType}',
    'modification.container.type.notFound':
        'Le type de container pour la modification {modificationId} est introuvable',
    'modification.badType':
        'Le type de la modification {modificationId} est invalide : type actuel {modificationType} -> type attendu {expectedModificationType}',
    'modification.containsShared':
        'La modification {modificationId} contient une modification partagée et ne peut pas être partagée',
    'modification.notFound': 'La modification {modificationId} est introuvable',
    'modification.shared.notFound': 'La modification partagée {modificationId} est introuvable',
    'modifications.notFound': "Certaines modifications parmi celles ci {ids} n'ont pas été trouvée",
    'modification.infos.error': 'Infos de modification erronées : {errorMessage}',
    'modification.duplication.argument.error':
        "Modification duplication : arguments invalides (besoin d'un id de groupe ou d'une liste de uuids de modifications)",
    'modification.description.missing': 'La description de la modification réseau est manquante',
    'modification.composite.move.cycle.error':
        'Le déplacement de la modification composite {compositeModificationId} dans {modificationId} va créer un cycle',
    'modification.voltageLevel.attachmentLine.missing':
        'La ligne de piquage pour le poste {voltageLevelId} est manquante',

    'report.notFound': 'Rapport non trouvé.',
    'report.notARoot': "Le rapport n'est pas un rapport racine.",

    'geoData.networkNotFound': 'Réseau non trouvé.',
    'geoData.variantNotFound': 'Variante non trouvée.',
    'geoData.invalidCountry': 'Pays invalide.',

    'actions.contingencyListNotFound': 'Liste de contingences non trouvée.',
    'actions.invalidContingencyListPayload': 'Le contenu de la liste de contingences est invalide.',
    'actions.networkNotFound': 'Réseau non trouvé.',
    'studyConfig.element.notFound': "L'élément {element} avec l'id : {elementId} est introuvable",
    'studyConfig.spreadsheetConfig.notFound': 'La configuration de tableur {elementId} est introuvable.',
    'studyConfig.spreadsheetConfigCollection.notFound':
        'La collection de configurations de tableur {elementId} est introuvable.',
    'studyConfig.spreadsheetColumn.notFound': 'La colonne de tableur {elementId} est introuvable.',
    'studyConfig.spreadsheetConfigInCollection.notFound':
        'La configuration de tableur {elementId} est introuvable dans la collection {collectionId}.',
    'studyConfig.workspacesConfig.notFound': "La configuration d'espaces de travail {elementId} est introuvable.",
    'studyConfig.workspace.notFound': "L'espace de travail {elementId} est introuvable.",
    'studyConfig.panel.notFound': 'Le panneau {elementId} est introuvable.',
    'studyConfig.networkVisualizationParam.notFound':
        'Les paramètres de visualisation réseau {elementId} sont introuvables.',
    'studyConfig.wrongSpreadsheetConfigOrder':
        'Le nouvel ordre doit contenir exactement les mêmes configurations que la collection',
    'studyConfig.failToReadConfig':
        "Impossible de lire la configuration de l'élement de type {type} de l'étude : {message}",
    'studyConfig.panelIsNoTNadPanel': "Le panneau {panelId} n'est pas un panneau d'image nodale de zone",
    'studyConfig.unknownDiagramLayout': "Le layout de type {type} n'est pas un layout connu par Gridsuite",
};
