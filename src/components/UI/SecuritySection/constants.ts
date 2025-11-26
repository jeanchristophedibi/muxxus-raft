import ic_lock_closed from '../../../../public/svgs/ic_lock_closed.svg';
import ic_document_duplicate from '../../../../public/svgs/ic_document_duplicate.svg';
import ic_identification from '../../../../public/svgs/ic_identification.svg';
import ic_banknotes from '../../../../public/svgs/ic_banknotes.svg';

export type SecurityFeature = {
  icon: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
};

export const securityFeatures: SecurityFeature[] = [
  {
    icon: ic_identification,
    title: 'Régulé & Licencié',
    subtitle: 'Régulé',
    description:
      'Autorisé par l\'ACPR, FCA, FinCEN et autres régulateurs financiers majeurs dans le monde entier.',
    features: ['Licence bancaire européenne', 'Supervision continue', 'Audits réguliers', 'Conformité stricte'],
  },
  {
    icon: ic_lock_closed,
    title: 'Chiffrement Bancaire',
    subtitle: 'AES-256',
    description:
      'Chiffrement AES-256, authentification 2FA et surveillance 24/7 de nos systèmes critiques.',
    features: ['Chiffrement bout en bout', '2FA obligatoire', 'Monitoring 24/7', 'Authentification biométrique'],
  },
  {
    icon: ic_document_duplicate,
    title: 'Transparence Totale',
    subtitle: '0% caché',
    description: 'Tous les frais affichés clairement. Aucun coût caché, aucune surprise sur vos factures.',
    features: ['Frais transparents', 'Taux en temps réel', 'Historique complet', 'Rapports détaillés'],
  },
  {
    icon: ic_banknotes,
    title: 'Fonds Protégés',
    subtitle: '250k€',
    description:
      'Vos fonds sont ségrégués et protégés jusqu\'à 250k€ par la garantie des dépôts européenne.',
    features: ['Ségrégation des fonds', 'Garantie 250k€', 'Comptes séparés', 'Protection juridique'],
  },
];

export const securityProcess = [
  {
    step: '1',
    title: 'Vérification d\'identité',
    description: 'KYC renforcé avec vérification biométrique',
  },
  {
    step: '2',
    title: 'Chiffrement des données',
    description: 'AES-256 pour toutes les transactions',
  },
  {
    step: '3',
    title: 'Monitoring en temps réel',
    description: 'IA détectant les activités suspectes',
  },
  {
    step: '4',
    title: 'Protection des fonds',
    description: 'Ségrégation et garantie bancaire',
  },
];

export const desktopHeaderPhrase = ['Sécurité & Conformité', 'Mondiale'];
export const desktopSubheaderPhrase = ['Votre argent en sécurité'];
export const desktopParagraphPhrase = [
  'Régulé, sécurisé et protégé par les plus hautes normes de l\'industrie financière internationale.',
  'Votre confiance est notre priorité absolue.',
];

