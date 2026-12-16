/**
 * Grilles de notation des classements (composant CriteriaGrid).
 * Clé = slug de la page. Les notes vont de 1 à 5 ; l'ordre de `scores` est celui du
 * classement et doit correspondre au frontmatter `ranking` (vérifié au build).
 * Chaque note s'appuie sur les informations citées dans l'article correspondant.
 */
export interface Criterion {
  label: string;
  short?: string;
  weight: number;
  rule: string;
}
export interface Grille {
  date: string;
  criteria: Criterion[];
  scores: { name: string; notes: number[] }[];
}

export const GRILLES: Record<string, Grille> = {
  "meilleurs-erp-agroalimentaire": {
    "date": "16 décembre 2026",
    "criteria": [
      {
        "label": "Adéquation au métier",
        "short": "Métier",
        "weight": 30,
        "rule": "5 : solution spécialisée ou offre dédiée qui couvre les exigences clés du secteur (traçabilité des lots, dates limites et FEFO, recettes et allergènes, poids variable, EDI et conditions de la grande distribution) ; 4 : offre dédiée au secteur, dont une partie des exigences clés n'est pas documentée ; 3 : ERP généraliste présent dans le secteur, sans offre dédiée ; 2 : outil qui ne couvre qu'une partie du besoin ; 1 : hors du cœur de cible. Un demi-point départage deux niveaux."
      },
      {
        "label": "Étendue de la solution",
        "short": "Étendue",
        "weight": 10,
        "rule": "5 : ERP complet (gestion commerciale, achats, stocks, comptabilité, et production, affaires ou négoce selon le métier) ; 3 : gestion commerciale ou ERP partiel ; 1 : logiciel spécialisé à relier à un ERP."
      },
      {
        "label": "Facture électronique",
        "short": "Facture élec.",
        "weight": 20,
        "rule": "Réforme 2026-2027. 5 : l'éditeur est plateforme agréée, ou une plateforme agréée nommée est intégrée nativement ; 4 : plateforme agréée partenaire nommée ; 3 : connecteur, compatibilité ou plateforme partenaire non nommée ; 2 : fonction annoncée, sans plateforme précisée ; 1 : non précisé."
      },
      {
        "label": "Transparence des prix",
        "short": "Prix",
        "weight": 20,
        "rule": "5 : tarif public de l'offre de base, par utilisateur ou par abonnement (options en sus le cas échéant) ; 3 : tarif public pour une partie de l'offre seulement ; 1 : sur devis ou non communiqué."
      },
      {
        "label": "Proximité de l'éditeur",
        "short": "Proximité",
        "weight": 20,
        "rule": "5 : éditeur dont le siège est en France ; 4 : éditeur français appartenant à un groupe étranger ; 3 : éditeur étranger disposant d'une filiale ou d'un bureau en France ; 2 : éditeur étranger sans implantation en France documentée."
      }
    ],
    "scores": [
      { "name": "Divalto", "notes": [4, 5, 5, 5, 5] },
      { "name": "Infologic Copilote", "notes": [5, 5, 5, 1, 5] },
      { "name": "Hello Harel", "notes": [4, 5, 1, 5, 5] },
      { "name": "Akanea Konnect'Agro", "notes": [4.5, 5, 4, 1, 5] },
      { "name": "Archipelia", "notes": [3, 5, 4, 1, 5] },
      { "name": "VIF", "notes": [4.5, 5, 1, 1, 5] },
      { "name": "Sage X3", "notes": [3, 5, 5, 1, 3] },
      { "name": "Aptean Food & Beverage ERP", "notes": [4, 5, 1, 1, 2] }
    ]
  },
  "meilleurs-erp-vins-spiritueux": {
    "date": "16 décembre 2026",
    "criteria": [
      {
        "label": "Adéquation au métier",
        "short": "Métier",
        "weight": 30,
        "rule": "5 : solution spécialisée ou offre dédiée qui couvre les exigences clés du secteur (comptabilité matières, DRM et DAE, allocations, caveau et vente à distance, cuverie, expéditions et export) ; 4 : offre dédiée au secteur, dont une partie des exigences clés n'est pas documentée ; 3 : ERP généraliste présent dans le secteur, sans offre dédiée ; 2 : outil qui ne couvre qu'une partie du besoin ; 1 : hors du cœur de cible. Un demi-point départage deux niveaux."
      },
      {
        "label": "Étendue de la solution",
        "short": "Étendue",
        "weight": 10,
        "rule": "5 : ERP complet (gestion commerciale, achats, stocks, comptabilité, et production, affaires ou négoce selon le métier) ; 3 : gestion commerciale ou ERP partiel ; 1 : logiciel spécialisé à relier à un ERP."
      },
      {
        "label": "Facture électronique",
        "short": "Facture élec.",
        "weight": 20,
        "rule": "Réforme 2026-2027. 5 : l'éditeur est plateforme agréée, ou une plateforme agréée nommée est intégrée nativement ; 4 : plateforme agréée partenaire nommée ; 3 : connecteur, compatibilité ou plateforme partenaire non nommée ; 2 : fonction annoncée, sans plateforme précisée ; 1 : non précisé."
      },
      {
        "label": "Transparence des prix",
        "short": "Prix",
        "weight": 20,
        "rule": "5 : tarif public de l'offre de base, par utilisateur ou par abonnement (options en sus le cas échéant) ; 3 : tarif public pour une partie de l'offre seulement ; 1 : sur devis ou non communiqué."
      },
      {
        "label": "Proximité de l'éditeur",
        "short": "Proximité",
        "weight": 20,
        "rule": "5 : éditeur dont le siège est en France ; 4 : éditeur français appartenant à un groupe étranger ; 3 : éditeur étranger disposant d'une filiale ou d'un bureau en France ; 2 : éditeur étranger sans implantation en France documentée."
      }
    ],
    "scores": [
      { "name": "Divalto", "notes": [4.5, 5, 5, 3, 5] },
      { "name": "Isavigne", "notes": [4.5, 3, 2, 5, 5] },
      { "name": "Infologic Copilote", "notes": [3.5, 5, 5, 1, 5] },
      { "name": "Vitisoft", "notes": [4, 3, 1, 5, 5] },
      { "name": "Sage X3", "notes": [3, 5, 5, 1, 3] },
      { "name": "SparkWine", "notes": [4, 5, 1, 1, 5] },
      { "name": "Baqio", "notes": [4, 3, 1, 1, 5] },
      { "name": "Process2Wine", "notes": [2, 1, 1, 1, 5] }
    ]
  },
  "meilleurs-erp-pharmaceutique": {
    "date": "16 décembre 2026",
    "criteria": [
      {
        "label": "Conformité et traçabilité pharmaceutiques",
        "short": "Métier",
        "weight": 45,
        "rule": "5 : conformité BPF ou 21 CFR Part 11 documentée (statuts et libération des lots, piste d'audit, signature électronique, sérialisation) ; 4 : une partie de ces fonctions de conformité documentée ; 3 : traçabilité des lots, qualité et rappels documentés, sans fonction de conformité pharmaceutique ; 2 : traçabilité des lots seule ; 1 : hors du cœur de cible. Un demi-point départage deux niveaux."
      },
      {
        "label": "Étendue de la solution",
        "short": "Étendue",
        "weight": 5,
        "rule": "5 : ERP complet (gestion commerciale, achats, stocks, comptabilité, et production, affaires ou négoce selon le métier) ; 3 : gestion commerciale ou ERP partiel ; 1 : logiciel spécialisé à relier à un ERP."
      },
      {
        "label": "Facture électronique",
        "short": "Facture élec.",
        "weight": 20,
        "rule": "Réforme 2026-2027. 5 : l'éditeur est plateforme agréée, ou une plateforme agréée nommée est intégrée nativement ; 4 : plateforme agréée partenaire nommée ; 3 : connecteur, compatibilité ou plateforme partenaire non nommée ; 2 : fonction annoncée, sans plateforme précisée ; 1 : non précisé."
      },
      {
        "label": "Transparence des prix",
        "short": "Prix",
        "weight": 10,
        "rule": "5 : tarif public de l'offre de base, par utilisateur ou par abonnement (options en sus le cas échéant) ; 3 : tarif public pour une partie de l'offre seulement ; 1 : sur devis ou non communiqué."
      },
      {
        "label": "Proximité de l'éditeur",
        "short": "Proximité",
        "weight": 20,
        "rule": "5 : éditeur dont le siège est en France ; 4 : éditeur français appartenant à un groupe étranger ; 3 : éditeur étranger disposant d'une filiale ou d'un bureau en France ; 2 : éditeur étranger sans implantation en France documentée."
      }
    ],
    "scores": [
      { "name": "Divalto Industry", "notes": [3.5, 5, 5, 5, 5] },
      { "name": "Sage X3 Progilife", "notes": [5, 5, 5, 1, 3] },
      { "name": "Infologic Copilote", "notes": [4, 5, 5, 1, 5] },
      { "name": "SAP S/4HANA Cloud, édition privée", "notes": [4.5, 5, 5, 1, 3] },
      { "name": "Microsoft Dynamics 365 Supply Chain Management", "notes": [4, 5, 4, 5, 3] },
      { "name": "Sylob", "notes": [3.5, 5, 4, 5, 4] },
      { "name": "QAD Adaptive ERP", "notes": [4.5, 5, 1, 1, 2] },
      { "name": "Aptean Life Sciences ERP", "notes": [4, 5, 1, 1, 2] }
    ]
  },
  "meilleurs-erp-textile": {
    "date": "16 décembre 2026",
    "criteria": [
      {
        "label": "Adéquation au métier",
        "short": "Métier",
        "weight": 30,
        "rule": "5 : solution spécialisée ou offre dédiée qui couvre les exigences clés du secteur (tailles et coloris, nomenclatures déclinées, atelier et façonnage, traçabilité des matières, collections et saisons, ventes multicanales et EDI) ; 4 : offre dédiée au secteur, dont une partie des exigences clés n'est pas documentée ; 3 : ERP généraliste présent dans le secteur, sans offre dédiée ; 2 : outil qui ne couvre qu'une partie du besoin ; 1 : hors du cœur de cible. Un demi-point départage deux niveaux."
      },
      {
        "label": "Étendue de la solution",
        "short": "Étendue",
        "weight": 10,
        "rule": "5 : ERP complet (gestion commerciale, achats, stocks, comptabilité, et production, affaires ou négoce selon le métier) ; 3 : gestion commerciale ou ERP partiel ; 1 : logiciel spécialisé à relier à un ERP."
      },
      {
        "label": "Facture électronique",
        "short": "Facture élec.",
        "weight": 20,
        "rule": "Réforme 2026-2027. 5 : l'éditeur est plateforme agréée, ou une plateforme agréée nommée est intégrée nativement ; 4 : plateforme agréée partenaire nommée ; 3 : connecteur, compatibilité ou plateforme partenaire non nommée ; 2 : fonction annoncée, sans plateforme précisée ; 1 : non précisé."
      },
      {
        "label": "Transparence des prix",
        "short": "Prix",
        "weight": 20,
        "rule": "5 : tarif public de l'offre de base, par utilisateur ou par abonnement (options en sus le cas échéant) ; 3 : tarif public pour une partie de l'offre seulement ; 1 : sur devis ou non communiqué."
      },
      {
        "label": "Proximité de l'éditeur",
        "short": "Proximité",
        "weight": 20,
        "rule": "5 : éditeur dont le siège est en France ; 4 : éditeur français appartenant à un groupe étranger ; 3 : éditeur étranger disposant d'une filiale ou d'un bureau en France ; 2 : éditeur étranger sans implantation en France documentée."
      }
    ],
    "scores": [
      { "name": "Divalto Fashion", "notes": [4.5, 5, 5, 5, 5] },
      { "name": "Odoo", "notes": [3.5, 5, 5, 5, 3] },
      { "name": "Cegid Orli", "notes": [4.5, 5, 5, 1, 5] },
      { "name": "Sylob", "notes": [3, 5, 4, 5, 4] },
      { "name": "Proginov ERP Textile", "notes": [4, 5, 4, 1, 5] },
      { "name": "SAP S/4HANA pour la mode", "notes": [4.5, 5, 5, 1, 3] },
      { "name": "Microsoft Dynamics 365 avec K3", "notes": [4, 5, 3, 3, 3] },
      { "name": "Datatex NOW", "notes": [4, 5, 1, 1, 2] }
    ]
  },
  "meilleurs-erp-industrie": {
    "date": "16 décembre 2026",
    "criteria": [
      {
        "label": "Adéquation au métier",
        "short": "Métier",
        "weight": 30,
        "rule": "5 : solution spécialisée ou offre dédiée qui couvre les exigences clés du secteur (calcul des besoins et ordonnancement, nomenclatures et gammes, suivi d'atelier et coûts de revient, qualité et traçabilité, prise en charge de votre mode de production) ; 4 : offre dédiée au secteur, dont une partie des exigences clés n'est pas documentée ; 3 : ERP généraliste présent dans le secteur, sans offre dédiée ; 2 : outil qui ne couvre qu'une partie du besoin ; 1 : hors du cœur de cible. Un demi-point départage deux niveaux."
      },
      {
        "label": "Étendue de la solution",
        "short": "Étendue",
        "weight": 10,
        "rule": "5 : ERP complet (gestion commerciale, achats, stocks, comptabilité, et production, affaires ou négoce selon le métier) ; 3 : gestion commerciale ou ERP partiel ; 1 : logiciel spécialisé à relier à un ERP."
      },
      {
        "label": "Facture électronique",
        "short": "Facture élec.",
        "weight": 20,
        "rule": "Réforme 2026-2027. 5 : l'éditeur est plateforme agréée, ou une plateforme agréée nommée est intégrée nativement ; 4 : plateforme agréée partenaire nommée ; 3 : connecteur, compatibilité ou plateforme partenaire non nommée ; 2 : fonction annoncée, sans plateforme précisée ; 1 : non précisé."
      },
      {
        "label": "Transparence des prix",
        "short": "Prix",
        "weight": 20,
        "rule": "5 : tarif public de l'offre de base, par utilisateur ou par abonnement (options en sus le cas échéant) ; 3 : tarif public pour une partie de l'offre seulement ; 1 : sur devis ou non communiqué."
      },
      {
        "label": "Proximité de l'éditeur",
        "short": "Proximité",
        "weight": 20,
        "rule": "5 : éditeur dont le siège est en France ; 4 : éditeur français appartenant à un groupe étranger ; 3 : éditeur étranger disposant d'une filiale ou d'un bureau en France ; 2 : éditeur étranger sans implantation en France documentée."
      }
    ],
    "scores": [
      { "name": "Divalto Industry", "notes": [5, 5, 5, 5, 5] },
      { "name": "Sylob", "notes": [4.5, 5, 4, 5, 4] },
      { "name": "Odoo", "notes": [3.5, 5, 5, 5, 3] },
      { "name": "Clipper", "notes": [4, 5, 3, 5, 4] },
      { "name": "Microsoft Dynamics 365 Business Central", "notes": [3, 5, 3, 5, 3] },
      { "name": "Sage X3", "notes": [4, 5, 5, 1, 3] },
      { "name": "Silog", "notes": [4.5, 5, 3, 1, 4] },
      { "name": "Infor CloudSuite Industrial", "notes": [4.5, 5, 1, 1, 3] }
    ]
  },
  "meilleurs-erp-metallerie-chaudronnerie-usinage": {
    "date": "16 décembre 2026",
    "criteria": [
      {
        "label": "Adéquation au métier",
        "short": "Métier",
        "weight": 30,
        "rule": "5 : solution spécialisée ou offre dédiée qui couvre les exigences clés du secteur (devis à partir du plan et configurateur, données techniques et CAO, planification, matière et stock dimensionnel, traçabilité et qualité, affaire, pose et SAV) ; 4 : offre dédiée au secteur, dont une partie des exigences clés n'est pas documentée ; 3 : ERP généraliste présent dans le secteur, sans offre dédiée ; 2 : outil qui ne couvre qu'une partie du besoin ; 1 : hors du cœur de cible. Un demi-point départage deux niveaux."
      },
      {
        "label": "Étendue de la solution",
        "short": "Étendue",
        "weight": 10,
        "rule": "5 : ERP complet (gestion commerciale, achats, stocks, comptabilité, et production, affaires ou négoce selon le métier) ; 3 : gestion commerciale ou ERP partiel ; 1 : logiciel spécialisé à relier à un ERP."
      },
      {
        "label": "Facture électronique",
        "short": "Facture élec.",
        "weight": 20,
        "rule": "Réforme 2026-2027. 5 : l'éditeur est plateforme agréée, ou une plateforme agréée nommée est intégrée nativement ; 4 : plateforme agréée partenaire nommée ; 3 : connecteur, compatibilité ou plateforme partenaire non nommée ; 2 : fonction annoncée, sans plateforme précisée ; 1 : non précisé."
      },
      {
        "label": "Transparence des prix",
        "short": "Prix",
        "weight": 20,
        "rule": "5 : tarif public de l'offre de base, par utilisateur ou par abonnement (options en sus le cas échéant) ; 3 : tarif public pour une partie de l'offre seulement ; 1 : sur devis ou non communiqué."
      },
      {
        "label": "Proximité de l'éditeur",
        "short": "Proximité",
        "weight": 20,
        "rule": "5 : éditeur dont le siège est en France ; 4 : éditeur français appartenant à un groupe étranger ; 3 : éditeur étranger disposant d'une filiale ou d'un bureau en France ; 2 : éditeur étranger sans implantation en France documentée."
      }
    ],
    "scores": [
      { "name": "Divalto Industry", "notes": [4.5, 5, 5, 5, 5] },
      { "name": "Sylob ERP", "notes": [4.5, 5, 4, 5, 4] },
      { "name": "Clipper", "notes": [4.5, 5, 3, 5, 4] },
      { "name": "Cegid XRP Flex", "notes": [3, 5, 5, 1, 5] },
      { "name": "Silog ERP", "notes": [4.5, 5, 3, 1, 4] },
      { "name": "TopSolid'Erp", "notes": [4.5, 5, 1, 1, 5] },
      { "name": "Infor CloudSuite Industrial", "notes": [4.5, 5, 1, 1, 3] },
      { "name": "Abas ERP", "notes": [4, 5, 1, 1, 3] }
    ]
  },
  "meilleurs-erp-gestion-affaire-machines-speciales": {
    "date": "16 décembre 2026",
    "criteria": [
      {
        "label": "Adéquation au métier",
        "short": "Métier",
        "weight": 30,
        "rule": "5 : solution spécialisée ou offre dédiée qui couvre les exigences clés du secteur (chiffrage de produits complexes, structure d'affaire et jalons, budgets vendu, prévu, réalisé et engagé, facturation à l'avancement, achats rattachés à l'affaire, temps passés) ; 4 : offre dédiée au secteur, dont une partie des exigences clés n'est pas documentée ; 3 : ERP généraliste présent dans le secteur, sans offre dédiée ; 2 : outil qui ne couvre qu'une partie du besoin ; 1 : hors du cœur de cible. Un demi-point départage deux niveaux."
      },
      {
        "label": "Étendue de la solution",
        "short": "Étendue",
        "weight": 10,
        "rule": "5 : ERP complet (gestion commerciale, achats, stocks, comptabilité, et production, affaires ou négoce selon le métier) ; 3 : gestion commerciale ou ERP partiel ; 1 : logiciel spécialisé à relier à un ERP."
      },
      {
        "label": "Facture électronique",
        "short": "Facture élec.",
        "weight": 20,
        "rule": "Réforme 2026-2027. 5 : l'éditeur est plateforme agréée, ou une plateforme agréée nommée est intégrée nativement ; 4 : plateforme agréée partenaire nommée ; 3 : connecteur, compatibilité ou plateforme partenaire non nommée ; 2 : fonction annoncée, sans plateforme précisée ; 1 : non précisé."
      },
      {
        "label": "Transparence des prix",
        "short": "Prix",
        "weight": 20,
        "rule": "5 : tarif public de l'offre de base, par utilisateur ou par abonnement (options en sus le cas échéant) ; 3 : tarif public pour une partie de l'offre seulement ; 1 : sur devis ou non communiqué."
      },
      {
        "label": "Proximité de l'éditeur",
        "short": "Proximité",
        "weight": 20,
        "rule": "5 : éditeur dont le siège est en France ; 4 : éditeur français appartenant à un groupe étranger ; 3 : éditeur étranger disposant d'une filiale ou d'un bureau en France ; 2 : éditeur étranger sans implantation en France documentée."
      }
    ],
    "scores": [
      { "name": "Divalto Industry", "notes": [5, 5, 5, 5, 5] },
      { "name": "Sylob ERP", "notes": [4.5, 5, 4, 5, 4] },
      { "name": "Proginov ERP", "notes": [4, 5, 4, 1, 5] },
      { "name": "Fitnet", "notes": [2, 3, 4, 5, 5] },
      { "name": "TopSolid'Erp", "notes": [4, 5, 1, 1, 5] },
      { "name": "Akuiteo", "notes": [2, 3, 1, 5, 4] },
      { "name": "Abas ERP", "notes": [4, 5, 1, 1, 3] },
      { "name": "Everwin", "notes": [2, 3, 1, 1, 5] }
    ]
  },
  "meilleurs-erp-cvc": {
    "date": "16 décembre 2026",
    "criteria": [
      {
        "label": "Adéquation au métier",
        "short": "Métier",
        "weight": 30,
        "rule": "5 : solution spécialisée ou offre dédiée qui couvre les exigences clés du secteur (parc et périodicités par équipement, fluides frigorigènes, contrats d'entretien, planification et habilitations, chantiers, facturation conforme) ; 4 : offre dédiée au secteur, dont une partie des exigences clés n'est pas documentée ; 3 : ERP généraliste présent dans le secteur, sans offre dédiée ; 2 : outil qui ne couvre qu'une partie du besoin ; 1 : hors du cœur de cible. Un demi-point départage deux niveaux."
      },
      {
        "label": "Étendue de la solution",
        "short": "Étendue",
        "weight": 10,
        "rule": "5 : ERP complet (gestion commerciale, achats, stocks, comptabilité, et production, affaires ou négoce selon le métier) ; 3 : gestion commerciale ou ERP partiel ; 1 : logiciel spécialisé à relier à un ERP."
      },
      {
        "label": "Facture électronique",
        "short": "Facture élec.",
        "weight": 20,
        "rule": "Réforme 2026-2027. 5 : l'éditeur est plateforme agréée, ou une plateforme agréée nommée est intégrée nativement ; 4 : plateforme agréée partenaire nommée ; 3 : connecteur, compatibilité ou plateforme partenaire non nommée ; 2 : fonction annoncée, sans plateforme précisée ; 1 : non précisé."
      },
      {
        "label": "Transparence des prix",
        "short": "Prix",
        "weight": 20,
        "rule": "5 : tarif public de l'offre de base, par utilisateur ou par abonnement (options en sus le cas échéant) ; 3 : tarif public pour une partie de l'offre seulement ; 1 : sur devis ou non communiqué."
      },
      {
        "label": "Proximité de l'éditeur",
        "short": "Proximité",
        "weight": 20,
        "rule": "5 : éditeur dont le siège est en France ; 4 : éditeur français appartenant à un groupe étranger ; 3 : éditeur étranger disposant d'une filiale ou d'un bureau en France ; 2 : éditeur étranger sans implantation en France documentée."
      }
    ],
    "scores": [
      { "name": "Divalto Field Service", "notes": [5, 5, 5, 5, 5] },
      { "name": "OpenFire", "notes": [4.5, 5, 4, 5, 5] },
      { "name": "XT-ERP", "notes": [4.5, 5, 3, 5, 5] },
      { "name": "Extrabat Chauffage", "notes": [4, 3, 4, 5, 5] },
      { "name": "Organilog Froid", "notes": [4, 3, 3, 5, 5] },
      { "name": "Progib – OSLO Bâtiment", "notes": [4, 5, 4, 1, 5] },
      { "name": "Libel Intervention & Gestion", "notes": [3.5, 3, 2, 1, 5] },
      { "name": "Praxedo", "notes": [2, 1, 1, 5, 5] }
    ]
  },
  "meilleurs-erp-btp-second-oeuvre": {
    "date": "16 décembre 2026",
    "criteria": [
      {
        "label": "Adéquation au métier",
        "short": "Métier",
        "weight": 30,
        "rule": "5 : solution spécialisée ou offre dédiée qui couvre les exigences clés du secteur (devis et chiffrage, suivi de chantier et situations, contrats de maintenance et parc installé, mobilité hors connexion, fluides frigorigènes, rentabilité par affaire) ; 4 : offre dédiée au secteur, dont une partie des exigences clés n'est pas documentée ; 3 : ERP généraliste présent dans le secteur, sans offre dédiée ; 2 : outil qui ne couvre qu'une partie du besoin ; 1 : hors du cœur de cible. Un demi-point départage deux niveaux."
      },
      {
        "label": "Étendue de la solution",
        "short": "Étendue",
        "weight": 10,
        "rule": "5 : ERP complet (gestion commerciale, achats, stocks, comptabilité, et production, affaires ou négoce selon le métier) ; 3 : gestion commerciale ou ERP partiel ; 1 : logiciel spécialisé à relier à un ERP."
      },
      {
        "label": "Facture électronique",
        "short": "Facture élec.",
        "weight": 20,
        "rule": "Réforme 2026-2027. 5 : l'éditeur est plateforme agréée, ou une plateforme agréée nommée est intégrée nativement ; 4 : plateforme agréée partenaire nommée ; 3 : connecteur, compatibilité ou plateforme partenaire non nommée ; 2 : fonction annoncée, sans plateforme précisée ; 1 : non précisé."
      },
      {
        "label": "Transparence des prix",
        "short": "Prix",
        "weight": 20,
        "rule": "5 : tarif public de l'offre de base, par utilisateur ou par abonnement (options en sus le cas échéant) ; 3 : tarif public pour une partie de l'offre seulement ; 1 : sur devis ou non communiqué."
      },
      {
        "label": "Proximité de l'éditeur",
        "short": "Proximité",
        "weight": 20,
        "rule": "5 : éditeur dont le siège est en France ; 4 : éditeur français appartenant à un groupe étranger ; 3 : éditeur étranger disposant d'une filiale ou d'un bureau en France ; 2 : éditeur étranger sans implantation en France documentée."
      }
    ],
    "scores": [
      { "name": "Divalto Field Service", "notes": [4.5, 5, 5, 5, 5] },
      { "name": "Optim'BTP", "notes": [4, 3, 3, 5, 5] },
      { "name": "EBP Bâtiment ELITE", "notes": [4, 3, 5, 1, 5] },
      { "name": "Graneet", "notes": [4, 3, 4, 1, 5] },
      { "name": "Sage Batigest Connect", "notes": [4, 3, 5, 1, 3] },
      { "name": "Onaya BTP", "notes": [4, 5, 2, 1, 5] },
      { "name": "Codial", "notes": [3.5, 3, 3, 1, 5] },
      { "name": "Proginov ERP – Bâtiment", "notes": [3.5, 5, 2, 1, 5] }
    ]
  },
  "meilleurs-erp-maintenance-sav": {
    "date": "16 décembre 2026",
    "criteria": [
      {
        "label": "Adéquation au métier",
        "short": "Métier",
        "weight": 30,
        "rule": "5 : solution spécialisée ou offre dédiée qui couvre les exigences clés du secteur (contrats et parc installé, planning et maintenance préventive, mobilité du technicien, pièces, temps et facturation) ; 4 : offre dédiée au secteur, dont une partie des exigences clés n'est pas documentée ; 3 : ERP généraliste présent dans le secteur, sans offre dédiée ; 2 : outil qui ne couvre qu'une partie du besoin ; 1 : hors du cœur de cible. Un demi-point départage deux niveaux."
      },
      {
        "label": "Étendue de la solution",
        "short": "Étendue",
        "weight": 10,
        "rule": "5 : ERP complet (gestion commerciale, achats, stocks, comptabilité, et production, affaires ou négoce selon le métier) ; 3 : gestion commerciale ou ERP partiel ; 1 : logiciel spécialisé à relier à un ERP."
      },
      {
        "label": "Facture électronique",
        "short": "Facture élec.",
        "weight": 20,
        "rule": "Réforme 2026-2027. 5 : l'éditeur est plateforme agréée, ou une plateforme agréée nommée est intégrée nativement ; 4 : plateforme agréée partenaire nommée ; 3 : connecteur, compatibilité ou plateforme partenaire non nommée ; 2 : fonction annoncée, sans plateforme précisée ; 1 : non précisé."
      },
      {
        "label": "Transparence des prix",
        "short": "Prix",
        "weight": 20,
        "rule": "5 : tarif public de l'offre de base, par utilisateur ou par abonnement (options en sus le cas échéant) ; 3 : tarif public pour une partie de l'offre seulement ; 1 : sur devis ou non communiqué."
      },
      {
        "label": "Proximité de l'éditeur",
        "short": "Proximité",
        "weight": 20,
        "rule": "5 : éditeur dont le siège est en France ; 4 : éditeur français appartenant à un groupe étranger ; 3 : éditeur étranger disposant d'une filiale ou d'un bureau en France ; 2 : éditeur étranger sans implantation en France documentée."
      }
    ],
    "scores": [
      { "name": "Divalto Field Service", "notes": [5, 5, 5, 5, 5] },
      { "name": "Odoo Field Service", "notes": [3.5, 5, 5, 5, 3] },
      { "name": "Microsoft Dynamics 365 (Business Central + Field Service)", "notes": [4.5, 5, 3, 5, 3] },
      { "name": "Cegid XRP Flex", "notes": [3.5, 5, 5, 1, 5] },
      { "name": "Praxedo", "notes": [4, 1, 1, 5, 5] },
      { "name": "EBP Bâtiment", "notes": [3, 3, 5, 1, 5] },
      { "name": "IFS Cloud", "notes": [4.5, 5, 1, 1, 3] }
    ]
  },
  "meilleurs-erp-negoce-distribution": {
    "date": "16 décembre 2026",
    "criteria": [
      {
        "label": "Adéquation au métier",
        "short": "Métier",
        "weight": 30,
        "rule": "5 : solution spécialisée ou offre dédiée qui couvre les exigences clés du secteur (tarifs et conditions commerciales, approvisionnement et import, multi-dépôts et entrepôt, EDI, comptoir et e-commerce) ; 4 : offre dédiée au secteur, dont une partie des exigences clés n'est pas documentée ; 3 : ERP généraliste présent dans le secteur, sans offre dédiée ; 2 : outil qui ne couvre qu'une partie du besoin ; 1 : hors du cœur de cible. Un demi-point départage deux niveaux."
      },
      {
        "label": "Étendue de la solution",
        "short": "Étendue",
        "weight": 10,
        "rule": "5 : ERP complet (gestion commerciale, achats, stocks, comptabilité, et production, affaires ou négoce selon le métier) ; 3 : gestion commerciale ou ERP partiel ; 1 : logiciel spécialisé à relier à un ERP."
      },
      {
        "label": "Facture électronique",
        "short": "Facture élec.",
        "weight": 20,
        "rule": "Réforme 2026-2027. 5 : l'éditeur est plateforme agréée, ou une plateforme agréée nommée est intégrée nativement ; 4 : plateforme agréée partenaire nommée ; 3 : connecteur, compatibilité ou plateforme partenaire non nommée ; 2 : fonction annoncée, sans plateforme précisée ; 1 : non précisé."
      },
      {
        "label": "Transparence des prix",
        "short": "Prix",
        "weight": 20,
        "rule": "5 : tarif public de l'offre de base, par utilisateur ou par abonnement (options en sus le cas échéant) ; 3 : tarif public pour une partie de l'offre seulement ; 1 : sur devis ou non communiqué."
      },
      {
        "label": "Proximité de l'éditeur",
        "short": "Proximité",
        "weight": 20,
        "rule": "5 : éditeur dont le siège est en France ; 4 : éditeur français appartenant à un groupe étranger ; 3 : éditeur étranger disposant d'une filiale ou d'un bureau en France ; 2 : éditeur étranger sans implantation en France documentée."
      }
    ],
    "scores": [
      { "name": "Divalto Business", "notes": [5, 5, 5, 5, 5] },
      { "name": "Odoo", "notes": [3.5, 5, 5, 5, 3] },
      { "name": "Cegid XRP Flex", "notes": [4, 5, 5, 1, 5] },
      { "name": "Microsoft Dynamics 365 Business Central", "notes": [3.5, 5, 3, 5, 3] },
      { "name": "Archipelia", "notes": [4, 5, 4, 1, 5] },
      { "name": "Proginov", "notes": [4, 5, 4, 1, 5] },
      { "name": "Sage X3", "notes": [4, 5, 5, 1, 3] },
      { "name": "WaveSoft", "notes": [3.5, 3, 2, 1, 5] }
    ]
  },
  "meilleurs-erp-negoce-materiaux": {
    "date": "16 décembre 2026",
    "criteria": [
      {
        "label": "Adéquation au métier",
        "short": "Métier",
        "weight": 30,
        "rule": "5 : solution spécialisée ou offre dédiée qui couvre les exigences clés du secteur (tarification multi-niveaux, catalogues fournisseurs et FAB-DIS, contremarque, comptoir et inter-agences, logistique et codes-barres, commerciaux terrain) ; 4 : offre dédiée au secteur, dont une partie des exigences clés n'est pas documentée ; 3 : ERP généraliste présent dans le secteur, sans offre dédiée ; 2 : outil qui ne couvre qu'une partie du besoin ; 1 : hors du cœur de cible. Un demi-point départage deux niveaux."
      },
      {
        "label": "Étendue de la solution",
        "short": "Étendue",
        "weight": 10,
        "rule": "5 : ERP complet (gestion commerciale, achats, stocks, comptabilité, et production, affaires ou négoce selon le métier) ; 3 : gestion commerciale ou ERP partiel ; 1 : logiciel spécialisé à relier à un ERP."
      },
      {
        "label": "Facture électronique",
        "short": "Facture élec.",
        "weight": 20,
        "rule": "Réforme 2026-2027. 5 : l'éditeur est plateforme agréée, ou une plateforme agréée nommée est intégrée nativement ; 4 : plateforme agréée partenaire nommée ; 3 : connecteur, compatibilité ou plateforme partenaire non nommée ; 2 : fonction annoncée, sans plateforme précisée ; 1 : non précisé."
      },
      {
        "label": "Transparence des prix",
        "short": "Prix",
        "weight": 20,
        "rule": "5 : tarif public de l'offre de base, par utilisateur ou par abonnement (options en sus le cas échéant) ; 3 : tarif public pour une partie de l'offre seulement ; 1 : sur devis ou non communiqué."
      },
      {
        "label": "Proximité de l'éditeur",
        "short": "Proximité",
        "weight": 20,
        "rule": "5 : éditeur dont le siège est en France ; 4 : éditeur français appartenant à un groupe étranger ; 3 : éditeur étranger disposant d'une filiale ou d'un bureau en France ; 2 : éditeur étranger sans implantation en France documentée."
      }
    ],
    "scores": [
      { "name": "Divalto Business (solution métier FIB)", "notes": [5, 5, 5, 5, 5] },
      { "name": "Archipelia", "notes": [4, 5, 4, 1, 5] },
      { "name": "Proginov ERP", "notes": [4, 5, 4, 1, 5] },
      { "name": "Microsoft Dynamics 365 Business Central", "notes": [3, 5, 3, 5, 3] },
      { "name": "Onaya Négoce", "notes": [4.5, 5, 1, 1, 5] },
      { "name": "Codial", "notes": [3.5, 3, 3, 1, 5] },
      { "name": "Infor CloudSuite Distribution", "notes": [3, 5, 1, 1, 3] }
    ]
  },
  "meilleurs-erp-pme": {
    "date": "16 décembre 2026",
    "criteria": [
      {
        "label": "Adéquation aux PME",
        "short": "PME",
        "weight": 30,
        "rule": "5 : ERP pensé pour les PME, avec versions métier, accompagnement de proximité et capacité de croissance documentés ; 4 : l'un de ces trois points moins documenté ; 3 : ERP utilisable par une PME, mais plus générique ou plus limité ; 2 : couverture partielle ; 1 : hors du cœur de cible. Un demi-point départage deux niveaux."
      },
      {
        "label": "Étendue de la solution",
        "short": "Étendue",
        "weight": 10,
        "rule": "5 : ERP complet (gestion commerciale, achats, stocks, comptabilité, et production, affaires ou négoce selon le métier) ; 3 : gestion commerciale ou ERP partiel ; 1 : logiciel spécialisé à relier à un ERP."
      },
      {
        "label": "Facture électronique",
        "short": "Facture élec.",
        "weight": 20,
        "rule": "Réforme 2026-2027. 5 : l'éditeur est plateforme agréée, ou une plateforme agréée nommée est intégrée nativement ; 4 : plateforme agréée partenaire nommée ; 3 : connecteur, compatibilité ou plateforme partenaire non nommée ; 2 : fonction annoncée, sans plateforme précisée ; 1 : non précisé."
      },
      {
        "label": "Transparence des prix",
        "short": "Prix",
        "weight": 20,
        "rule": "5 : tarif public de l'offre de base, par utilisateur ou par abonnement (options en sus le cas échéant) ; 3 : tarif public pour une partie de l'offre seulement ; 1 : sur devis ou non communiqué."
      },
      {
        "label": "Proximité de l'éditeur",
        "short": "Proximité",
        "weight": 20,
        "rule": "5 : éditeur dont le siège est en France ; 4 : éditeur français appartenant à un groupe étranger ; 3 : éditeur étranger disposant d'une filiale ou d'un bureau en France ; 2 : éditeur étranger sans implantation en France documentée."
      }
    ],
    "scores": [
      { "name": "Divalto", "notes": [4.5, 5, 5, 5, 5] },
      { "name": "Odoo", "notes": [4, 5, 5, 5, 3] },
      { "name": "Sylob", "notes": [4, 5, 4, 5, 4] },
      { "name": "Cegid XRP Flex", "notes": [4, 5, 5, 1, 5] },
      { "name": "Microsoft Dynamics 365 Business Central", "notes": [4, 5, 3, 5, 3] },
      { "name": "Archipelia", "notes": [3.5, 5, 4, 1, 5] },
      { "name": "SAP Business One", "notes": [3.5, 5, 5, 1, 3] },
      { "name": "Sage 100", "notes": [3.5, 3, 5, 1, 3] }
    ]
  },
  "meilleurs-erp-eti": {
    "date": "16 décembre 2026",
    "criteria": [
      {
        "label": "Adéquation aux ETI",
        "short": "ETI",
        "weight": 30,
        "rule": "5 : multi-sociétés, international (devises, langues, pays), finance et contrôle de gestion, et capacité de déploiement documentés ; 4 : l'un de ces points moins documenté ; 3 : deux de ces points moins documentés ; 2 : ERP plutôt destiné aux PME ; 1 : hors du cœur de cible. Un demi-point départage deux niveaux."
      },
      {
        "label": "Étendue de la solution",
        "short": "Étendue",
        "weight": 10,
        "rule": "5 : ERP complet (gestion commerciale, achats, stocks, comptabilité, et production, affaires ou négoce selon le métier) ; 3 : gestion commerciale ou ERP partiel ; 1 : logiciel spécialisé à relier à un ERP."
      },
      {
        "label": "Facture électronique",
        "short": "Facture élec.",
        "weight": 20,
        "rule": "Réforme 2026-2027. 5 : l'éditeur est plateforme agréée, ou une plateforme agréée nommée est intégrée nativement ; 4 : plateforme agréée partenaire nommée ; 3 : connecteur, compatibilité ou plateforme partenaire non nommée ; 2 : fonction annoncée, sans plateforme précisée ; 1 : non précisé."
      },
      {
        "label": "Transparence des prix",
        "short": "Prix",
        "weight": 20,
        "rule": "5 : tarif public de l'offre de base, par utilisateur ou par abonnement (options en sus le cas échéant) ; 3 : tarif public pour une partie de l'offre seulement ; 1 : sur devis ou non communiqué."
      },
      {
        "label": "Proximité de l'éditeur",
        "short": "Proximité",
        "weight": 20,
        "rule": "5 : éditeur dont le siège est en France ; 4 : éditeur français appartenant à un groupe étranger ; 3 : éditeur étranger disposant d'une filiale ou d'un bureau en France ; 2 : éditeur étranger sans implantation en France documentée."
      }
    ],
    "scores": [
      { "name": "Divalto", "notes": [4.5, 5, 5, 5, 5] },
      { "name": "Microsoft Dynamics 365 Finance & Supply Chain Management", "notes": [5, 5, 4, 5, 3] },
      { "name": "Cegid XRP Ultimate", "notes": [4.5, 5, 5, 1, 5] },
      { "name": "SAP Cloud ERP (S/4HANA Cloud)", "notes": [5, 5, 5, 1, 3] },
      { "name": "Sage X3", "notes": [4.5, 5, 5, 1, 3] },
      { "name": "Proginov", "notes": [3.5, 5, 4, 1, 5] },
      { "name": "Oracle NetSuite", "notes": [4, 5, 4, 1, 3] },
      { "name": "IFS Cloud", "notes": [4.5, 5, 3, 1, 3] }
    ]
  },
  "meilleurs-erp-francais": {
    "date": "16 décembre 2026",
    "criteria": [
      {
        "label": "Ancrage français",
        "short": "Ancrage",
        "weight": 30,
        "rule": "5 : siège, équipes et capital en France, données hébergées en France par l'éditeur ou un hébergeur français ; 4 : siège, équipes et capital en France, données hébergées en France chez un hébergeur non français, ou capital non documenté ; 3 : siège et équipes en France, capital ou hébergement non français ou non documentés ; 2 : siège en France, capital et hébergement non français ; 1 : hors du cœur de cible."
      },
      {
        "label": "Étendue de la solution",
        "short": "Étendue",
        "weight": 10,
        "rule": "5 : ERP complet (gestion commerciale, achats, stocks, comptabilité, et production, affaires ou négoce selon le métier) ; 3 : gestion commerciale ou ERP partiel ; 1 : logiciel spécialisé à relier à un ERP."
      },
      {
        "label": "Facture électronique",
        "short": "Facture élec.",
        "weight": 20,
        "rule": "Réforme 2026-2027. 5 : l'éditeur est plateforme agréée, ou une plateforme agréée nommée est intégrée nativement ; 4 : plateforme agréée partenaire nommée ; 3 : connecteur, compatibilité ou plateforme partenaire non nommée ; 2 : fonction annoncée, sans plateforme précisée ; 1 : non précisé."
      },
      {
        "label": "Transparence des prix",
        "short": "Prix",
        "weight": 20,
        "rule": "5 : tarif public de l'offre de base, par utilisateur ou par abonnement (options en sus le cas échéant) ; 3 : tarif public pour une partie de l'offre seulement ; 1 : sur devis ou non communiqué."
      },
      {
        "label": "Proximité de l'éditeur",
        "short": "Proximité",
        "weight": 20,
        "rule": "5 : éditeur dont le siège est en France ; 4 : éditeur français appartenant à un groupe étranger ; 3 : éditeur étranger disposant d'une filiale ou d'un bureau en France ; 2 : éditeur étranger sans implantation en France documentée."
      }
    ],
    "scores": [
      { "name": "Divalto", "notes": [4, 5, 5, 5, 5] },
      { "name": "Axelor", "notes": [3, 5, 5, 5, 5] },
      { "name": "Proginov", "notes": [5, 5, 4, 1, 5] },
      { "name": "Archipelia", "notes": [4, 5, 4, 1, 5] },
      { "name": "Sylob", "notes": [2, 5, 4, 5, 4] },
      { "name": "Cegid XRP", "notes": [3, 5, 5, 1, 5] },
      { "name": "Infologic Copilote", "notes": [3, 5, 5, 1, 5] },
      { "name": "Clipper", "notes": [2, 5, 3, 5, 4] }
    ]
  },
  "meilleurs-erp-cloud-saas": {
    "date": "16 décembre 2026",
    "criteria": [
      {
        "label": "Qualité de l'offre SaaS",
        "short": "SaaS",
        "weight": 30,
        "rule": "5 : SaaS natif, lieu d'hébergement des données et certification ISO 27001 documentés ; 4 : SaaS natif, l'une de ces deux informations non documentée ; 3 : cloud hébergé, sans architecture SaaS native ; 2 : SaaS partiel ; 1 : pas d'offre SaaS. Un demi-point départage deux niveaux."
      },
      {
        "label": "Étendue de la solution",
        "short": "Étendue",
        "weight": 10,
        "rule": "5 : ERP complet (gestion commerciale, achats, stocks, comptabilité, et production, affaires ou négoce selon le métier) ; 3 : gestion commerciale ou ERP partiel ; 1 : logiciel spécialisé à relier à un ERP."
      },
      {
        "label": "Facture électronique",
        "short": "Facture élec.",
        "weight": 20,
        "rule": "Réforme 2026-2027. 5 : l'éditeur est plateforme agréée, ou une plateforme agréée nommée est intégrée nativement ; 4 : plateforme agréée partenaire nommée ; 3 : connecteur, compatibilité ou plateforme partenaire non nommée ; 2 : fonction annoncée, sans plateforme précisée ; 1 : non précisé."
      },
      {
        "label": "Transparence des prix",
        "short": "Prix",
        "weight": 20,
        "rule": "5 : tarif public de l'offre de base, par utilisateur ou par abonnement (options en sus le cas échéant) ; 3 : tarif public pour une partie de l'offre seulement ; 1 : sur devis ou non communiqué."
      },
      {
        "label": "Proximité de l'éditeur",
        "short": "Proximité",
        "weight": 20,
        "rule": "5 : éditeur dont le siège est en France ; 4 : éditeur français appartenant à un groupe étranger ; 3 : éditeur étranger disposant d'une filiale ou d'un bureau en France ; 2 : éditeur étranger sans implantation en France documentée."
      }
    ],
    "scores": [
      { "name": "Divalto", "notes": [5, 5, 5, 5, 5] },
      { "name": "Odoo", "notes": [4, 5, 5, 5, 3] },
      { "name": "Sylob", "notes": [4, 5, 4, 5, 4] },
      { "name": "Microsoft Dynamics 365 Business Central", "notes": [5, 5, 3, 5, 3] },
      { "name": "Cegid XRP Flex", "notes": [4, 5, 5, 1, 5] },
      { "name": "SAP Cloud ERP (S/4HANA Cloud Public Edition)", "notes": [5, 5, 5, 1, 3] },
      { "name": "Archipelia", "notes": [4, 5, 4, 1, 5] },
      { "name": "Oracle NetSuite", "notes": [5, 5, 4, 1, 3] }
    ]
  },
  "meilleurs-erp-crm-integre": {
    "date": "16 décembre 2026",
    "criteria": [
      {
        "label": "Intégration ERP-CRM et mobilité",
        "short": "CRM",
        "weight": 30,
        "rule": "5 : CRM natif de l'éditeur, relié à l'ERP, avec application mobile utilisable hors connexion ; 4 : CRM natif et application mobile ; 3 : CRM natif, mobilité peu documentée ; 2 : CRM distinct à relier à l'ERP ; 1 : pas de CRM. Un demi-point départage deux niveaux."
      },
      {
        "label": "Étendue de la solution",
        "short": "Étendue",
        "weight": 10,
        "rule": "5 : ERP complet (gestion commerciale, achats, stocks, comptabilité, et production, affaires ou négoce selon le métier) ; 3 : gestion commerciale ou ERP partiel ; 1 : logiciel spécialisé à relier à un ERP."
      },
      {
        "label": "Facture électronique",
        "short": "Facture élec.",
        "weight": 20,
        "rule": "Réforme 2026-2027. 5 : l'éditeur est plateforme agréée, ou une plateforme agréée nommée est intégrée nativement ; 4 : plateforme agréée partenaire nommée ; 3 : connecteur, compatibilité ou plateforme partenaire non nommée ; 2 : fonction annoncée, sans plateforme précisée ; 1 : non précisé."
      },
      {
        "label": "Prix de l'ERP et du CRM",
        "short": "Prix",
        "weight": 20,
        "rule": "5 : tarifs publics de l'ERP et du CRM ; 3 : tarif public pour une partie de l'offre (ERP ou CRM) ; 1 : sur devis ou non communiqué."
      },
      {
        "label": "Proximité de l'éditeur",
        "short": "Proximité",
        "weight": 20,
        "rule": "5 : éditeur dont le siège est en France ; 4 : éditeur français appartenant à un groupe étranger ; 3 : éditeur étranger disposant d'une filiale ou d'un bureau en France ; 2 : éditeur étranger sans implantation en France documentée."
      }
    ],
    "scores": [
      { "name": "Divalto (ERP + CRM weavy)", "notes": [5, 5, 5, 3, 5] },
      { "name": "Axelor", "notes": [3, 5, 5, 5, 5] },
      { "name": "Odoo", "notes": [4, 5, 5, 5, 3] },
      { "name": "Cegid XRP Flex", "notes": [3, 5, 5, 1, 5] },
      { "name": "SAP Business One", "notes": [4, 5, 5, 1, 3] },
      { "name": "Microsoft Dynamics 365 (Sales + Business Central)", "notes": [2.5, 5, 3, 5, 3] },
      { "name": "Oracle NetSuite", "notes": [4, 5, 4, 1, 3] }
    ]
  },
  "meilleurs-erp": {
    "date": "16 décembre 2026",
    "criteria": [
      {
        "label": "Adéquation générale",
        "short": "Adéquation",
        "weight": 30,
        "rule": "5 : couverture fonctionnelle large, versions métier, déploiement SaaS ou sur site et réseau d'accompagnement en France documentés ; 4 : l'un de ces points moins documenté ; 3 : deux de ces points moins documentés ; 2 : outil à la couverture partielle ; 1 : hors du cœur de cible. Un demi-point départage deux niveaux."
      },
      {
        "label": "Étendue de la solution",
        "short": "Étendue",
        "weight": 10,
        "rule": "5 : ERP complet (gestion commerciale, achats, stocks, comptabilité, et production, affaires ou négoce selon le métier) ; 3 : gestion commerciale ou ERP partiel ; 1 : logiciel spécialisé à relier à un ERP."
      },
      {
        "label": "Facture électronique",
        "short": "Facture élec.",
        "weight": 20,
        "rule": "Réforme 2026-2027. 5 : l'éditeur est plateforme agréée, ou une plateforme agréée nommée est intégrée nativement ; 4 : plateforme agréée partenaire nommée ; 3 : connecteur, compatibilité ou plateforme partenaire non nommée ; 2 : fonction annoncée, sans plateforme précisée ; 1 : non précisé."
      },
      {
        "label": "Transparence des prix",
        "short": "Prix",
        "weight": 20,
        "rule": "5 : tarif public de l'offre de base, par utilisateur ou par abonnement (options en sus le cas échéant) ; 3 : tarif public pour une partie de l'offre seulement ; 1 : sur devis ou non communiqué."
      },
      {
        "label": "Proximité de l'éditeur",
        "short": "Proximité",
        "weight": 20,
        "rule": "5 : éditeur dont le siège est en France ; 4 : éditeur français appartenant à un groupe étranger ; 3 : éditeur étranger disposant d'une filiale ou d'un bureau en France ; 2 : éditeur étranger sans implantation en France documentée."
      }
    ],
    "scores": [
      { "name": "Divalto", "notes": [5, 5, 5, 5, 5] },
      { "name": "Sylob", "notes": [4.5, 5, 4, 5, 4] },
      { "name": "Odoo", "notes": [4, 5, 5, 5, 3] },
      { "name": "Cegid XRP Flex", "notes": [4.5, 5, 5, 1, 5] },
      { "name": "Microsoft Dynamics 365 Business Central", "notes": [4, 5, 3, 5, 3] },
      { "name": "Axonaut", "notes": [2, 3, 5, 5, 5] },
      { "name": "Sage X3", "notes": [4.5, 5, 5, 1, 3] },
      { "name": "SAP Business One", "notes": [4, 5, 5, 1, 3] },
      { "name": "Sage 100", "notes": [3.5, 3, 5, 1, 3] },
      { "name": "Oracle NetSuite", "notes": [3.5, 5, 4, 1, 3] }
    ]
  }
};
