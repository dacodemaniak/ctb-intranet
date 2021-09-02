import * as moment from 'moment';

export interface FullAssociationInterface {
    id: number;
    nom: string;
    sigle: string;
    nbSalarie: number;
    nbBenevoles: number;
    cotisationBenevoleDemandee: boolean;
    montantCotisationBenevole: number;
    cotisationCTB: boolean;
    objet: string;
    accepteStagiaire: boolean;
    participationForumAssociation: boolean;
    associationPartenaire: boolean;
    dateCreation: moment.Moment;
    isActive: boolean;
    dateArchivage: moment.Moment;
    telephone: string;
    email: string;
    web: string;
    contacts: {id: number, nom: string, prenom: string, telephoneFixe: string, telephoneMobile: string}[];
    adresses: {
        id: number,
        isSiege: boolean,
        adresse1: string,
        adresse2: string,
        codePostal: string,
        ville: string,
        siteWeb: string,
        email: string
    }[];
    postes: {
        id: number,
        description: string,
        contactPublic: boolean,
        sexe: number,
        competenceProSouhaitee: boolean,
        permisConduire: boolean,
        typePermis: number,
        nbPoste: number,
        formationAssuree: boolean,
        vehiculePersonnel: boolean,
        fraisRembourses: boolean,
        planning: string,
        accessTransport: string,
        dateCreation: moment.Moment,
        isActive: boolean,
        mode: {
            id: number,
            code: string,
            libelle: string,
            description: string,
            isActive: boolean
        },
        type: {
            id: number,
            code: string,
            libelle: string,
            description: string,
            isActive: boolean
        },
        tranches: {
            id: number,
            code: string,
            libelle: string,
            description: string,
            isActive: boolean,
            trancheInferieure: number,
            trancheSuperieure: number
        }[],
        publics: {
            id: number,
            code: string,
            libelle: string,
            description: string,
            isActive: boolean
        }[],
        motsCles: {
            id: number,
            code: string,
            libelle: string,
            description: string,
            isActive: boolean
        }[],
        domaine: {
            id: number,
            code: string,
            libelle: string,
            description: string,
            isActive: boolean            
        },
        cotisations: {
            id: number,
            montant: number,
            anneeCotisation: {
                id: number,
                annee: number
            }
        }[]     
    }

}