import ic_banknotes from '../../../../public/svgs/ic_banknotes.svg';
import ic_circle_stack from '../../../../public/svgs/ic_circle_stack.svg';
import ic_lock_closed from '../../../../public/svgs/ic_lock_closed.svg';
import ic_identification from '../../../../public/svgs/ic_identification.svg';
import ic_document_duplicate from '../../../../public/svgs/ic_document_duplicate.svg';
import ic_money_send from '../../../../public/svgs/ic_money_send.svg';

export type SolutionFeature = {
  icon: string;
  title: string;
  description: string;
  highlights: string[];
};

export const enterpriseFeatures: SolutionFeature[] = [
  {
    icon: ic_identification,
    title: 'Comptes d\'entreprise globaux',
    description:
      'Ouvrez des comptes avec détails bancaires locaux dans 40+ pays. Recevez des paiements comme une entreprise locale.',
    highlights: ['IBAN européens', 'Numéros ACH US', 'Sort codes UK', 'Comptes multi-devises'],
  },
  {
    icon: ic_circle_stack,
    title: 'API et intégrations',
    description:
      'Intégrez nos services dans vos produits. Documentation complète, SDKs en plusieurs langages.',
    highlights: ['REST API complète', 'Webhooks temps réel', 'SDKs multi-langages', 'Sandbox gratuit'],
  },
  {
    icon: ic_lock_closed,
    title: 'Gestion des dépenses',
    description:
      'Cartes d\'entreprise, contrôles de budget, rapports détaillés et réconciliation automatique.',
    highlights: [
      'Cartes équipe illimitées',
      'Budgets personnalisés',
      'Rapports en temps réel',
      'Workflows d\'approbation',
    ],
  },
  {
    icon: ic_document_duplicate,
    title: 'Gestion d\'équipe avancée',
    description:
      'Contrôles granulaires, hiérarchies d\'approbation et permissions personnalisées pour votre organisation.',
    highlights: ['Rôles et permissions', 'Hiérarchies complexes', 'Audit trail complet', 'Support prioritaire'],
  },
  {
    icon: ic_banknotes,
    title: 'Conformité internationale',
    description:
      'Conformité automatique aux réglementations locales dans tous les pays où vous opérez.',
    highlights: ['KYB automatisé', 'Conformité multi-juridictions', 'Reporting réglementaire', 'Documentation complète'],
  },
  {
    icon: ic_money_send,
    title: 'Sécurité entreprise',
    description:
      'Authentification multi-facteurs, SSO, contrôles d\'accès et surveillance 24/7.',
    highlights: ['SSO intégré', '2FA obligatoire', 'Monitoring 24/7', 'Certifications SOC2'],
  },
];

export const individualFeatures: SolutionFeature[] = [
  {
    icon: ic_banknotes,
    title: 'Compte personnel multi-devises',
    description:
      'Détenez et gérez votre argent dans 40+ devises. Conversions instantanées aux meilleurs taux du marché.',
    highlights: ['40+ devises', 'Conversions instantanées', 'Taux optimaux'],
  },
  {
    icon: ic_document_duplicate,
    title: 'Carte globale personnelle',
    description:
      'Payez partout dans le monde sans frais cachés. Conversion automatique, Apple Pay et Google Pay.',
    highlights: ['Aucun frais caché', 'Conversion auto', 'Apple Pay & Google Pay'],
  },
  {
    icon: ic_money_send,
    title: 'Transferts internationaux',
    description:
      'Envoyez de l\'argent partout en quelques secondes. Taux transparents, notifications instantanées.',
    highlights: ['Transferts rapides', 'Taux réels', 'Notifications instantanées'],
  },
  {
    icon: ic_identification,
    title: 'Suivi des dépenses',
    description:
      'Catégorisez automatiquement vos dépenses et suivez votre budget en temps réel.',
    highlights: ['Catégorisation auto', 'Budgets intelligents', 'Insights personnalisés', 'Exportation facile'],
  },
  {
    icon: ic_lock_closed,
    title: 'Protection avancée',
    description:
      'Sécurité bancaire et assurance de vos fonds jusqu\'à 250k€ par la garantie des dépôts.',
    highlights: ['Chiffrement bancaire', 'Biométrie', 'Notifications sécurisées', 'Fonds protégés'],
  },
];

export const desktopHeaderPhrase = ['Solutions Adaptées'];
export const desktopSubheaderPhrase = ['Choisissez votre parcours'];
export const desktopParagraphPhrase = [
  'Solutions sur mesure adaptées à vos besoins,',
  'que vous soyez entrepreneur, entreprise ou particulier',
];

