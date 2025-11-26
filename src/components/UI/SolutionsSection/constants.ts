export type Solution = {
  number: string;
  title: string;
  description: string;
  highlights: string[];
};

export const solutions: Solution[] = [
  {
    number: '01',
    title: 'Comptes Multi-Devises',
    description:
      'Détenez et gérez **40+ devises** dans un seul compte unifié. Soldes séparés, conversions instantanées aux taux interbancaires réels.',
    highlights: ['40+ devises', 'Soldes séparés', 'Taux interbancaires'],
  },
  {
    number: '02',
    title: 'Détails Bancaires Locaux',
    description:
      'Obtenez des **IBAN européens, numéros US, détails UK** et plus. Recevez des paiements comme une entreprise locale dans 30+ pays.',
    highlights: ['IBAN européens', 'Numéros US', '30+ pays'],
  },
  {
    number: '03',
    title: 'Carte de Débit Globale',
    description:
      'Payez dans la **devise locale automatiquement**. Aucun frais de change, taux réels, acceptée partout. Apple Pay et Google Pay inclus.',
    highlights: ['Devise locale auto', 'Aucun frais', 'Apple Pay & Google Pay'],
  },
  {
    number: '04',
    title: 'Transferts Instantanés',
    description:
      'Envoyez de l\'argent **en quelques secondes**. 67% de nos transferts arrivent en moins de 20 secondes avec notre réseau haute vitesse.',
    highlights: ['< 20 secondes', '67% des transferts', 'Réseau haute vitesse'],
  },
  {
    number: '05',
    title: 'API pour Développeurs',
    description:
      'Intégrez nos services dans votre produit. **Documentation complète, SDKs**, webhooks temps réel et sandbox pour tester facilement.',
    highlights: ['Documentation complète', 'SDKs', 'Webhooks temps réel'],
  },
  {
    number: '06',
    title: 'Gestion d\'Équipe',
    description:
      '**Cartes et accès pour toute votre équipe**. Contrôles granulaires, budgets personnalisés, rapports temps réel et workflows d\'approbation.',
    highlights: ['Cartes équipe', 'Budgets personnalisés', 'Rapports temps réel'],
  },
];

export const desktopHeaderPhrase = ['Une solution financière', 'complète'];
export const desktopParagraphPhrase = [
  'Gérez vos finances globales en toute simplicité',
  'avec nos solutions innovantes',
];

export const mobileHeaderPhrase = ['Une solution', 'financière complète'];
export const mobileParagraphPhrase = [
  'Gérez vos finances globales',
  'avec nos solutions innovantes',
];

