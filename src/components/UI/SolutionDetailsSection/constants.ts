import ic_banknotes from '../../../../public/svgs/ic_banknotes.svg';
import ic_identification from '../../../../public/svgs/ic_identification.svg';
import ic_document_duplicate from '../../../../public/svgs/ic_document_duplicate.svg';
import ic_money_send from '../../../../public/svgs/ic_money_send.svg';
import ic_circle_stack from '../../../../public/svgs/ic_circle_stack.svg';
import ic_lock_closed from '../../../../public/svgs/ic_lock_closed.svg';

export type SolutionDetail = {
  id: string;
  title: string;
  icon: string;
  description: string;
  demoData: {
    type: 'portfolio' | 'accounts' | 'card' | 'transfer' | 'api' | 'team';
    data: any;
  };
};

export const solutionDetails: SolutionDetail[] = [
  {
    id: 'multi-currency',
    title: 'Comptes Multi-Devises',
    icon: ic_banknotes,
    description:
      'Détenez et gérez 40+ devises dans un seul compte unifié. Soldes séparés, conversions instantanées aux taux interbancaires réels. Suivez vos portefeuilles en temps réel avec des mises à jour automatiques des taux de change.',
    demoData: {
      type: 'portfolio',
      data: {
        currencies: [
          { code: 'EUR', flag: '🇪🇺', change: '+2.3%', amount: '12,459.32' },
          { code: 'USD', flag: '🇺🇸', change: '+1.8%', amount: '8,763.45' },
          { code: 'GBP', flag: '🇬🇧', change: '+0.9%', amount: '5,234.12' },
          { code: 'JPY', flag: '🇯🇵', change: '+1.2%', amount: '892,345' },
        ],
      },
    },
  },
  {
    id: 'local-accounts',
    title: 'Détails Bancaires Locaux',
    icon: ic_identification,
    description:
      'Obtenez des IBAN européens, numéros US, détails UK et plus. Recevez des paiements comme une entreprise locale dans 30+ pays. Simplifiez vos opérations internationales avec des comptes bancaires locaux dans chaque marché.',
    demoData: {
      type: 'accounts',
      data: {
        accounts: [
          { country: 'Europe', flag: '🇪🇺', system: 'SEPA', type: 'IBAN', number: 'FR76 3000 3033...' },
          { country: 'États-Unis', flag: '🇺🇸', system: 'Domestic', type: 'ACH', number: '124456789' },
          { country: 'Royaume-Uni', flag: '🇬🇧', system: 'Faster Pay', type: 'Sort', number: '04-00-04' },
          { country: 'Canada', flag: '🇨🇦', system: 'Interac', type: 'Transit', number: '00123' },
        ],
      },
    },
  },
  {
    id: 'global-card',
    title: 'Carte de Débit Globale',
    icon: ic_document_duplicate,
    description:
      'Payez dans la devise locale automatiquement. Aucun frais de change, taux réels, acceptée partout. Apple Pay et Google Pay inclus. Une seule carte pour tous vos besoins de paiement internationaux.',
    demoData: {
      type: 'card',
      data: {
        cardNumber: '1234',
        validThru: '12/28',
        cardholder: 'JOHN SMITH',
        usedIn: '45 pays',
        savings: '€2,847',
      },
    },
  },
  {
    id: 'instant-transfers',
    title: 'Transferts Instantanés',
    icon: ic_money_send,
    description:
      'Envoyez de l\'argent en quelques secondes. 67% de nos transferts arrivent en moins de 20 secondes avec notre réseau haute vitesse. Transférez entre vos comptes ou vers des tiers avec une traçabilité complète.',
    demoData: {
      type: 'transfer',
      data: {
        from: { currency: 'USD', amount: '1,000' },
        to: { currency: 'EUR', amount: '850' },
        status: 'En cours',
        arrival: '15s',
        averageSpeed: '< 20s',
        success: '99.9%',
      },
    },
  },
  {
    id: 'api',
    title: 'API pour Développeurs',
    icon: ic_circle_stack,
    description:
      'Intégrez nos services dans votre produit. Documentation complète, SDKs, webhooks temps réel et sandbox pour tester facilement. Développez des solutions financières innovantes avec notre API REST complète.',
    demoData: {
      type: 'api',
      data: {
        version: 'v2.0',
        code: `const transfer = await muxxus.transfers.create({
  amount: 1000,
  from: "USD",
  to: "EUR"
});`,
        result: '✅ Complété en 15s',
        uptime: '99.99%',
        latency: '< 100ms',
      },
    },
  },
  {
    id: 'team',
    title: 'Gestion d\'Équipe',
    icon: ic_lock_closed,
    description:
      'Cartes et accès pour toute votre équipe. Contrôles granulaires, budgets personnalisés, rapports temps réel et workflows d\'approbation. Gérez efficacement les dépenses de votre organisation avec des outils puissants.',
    demoData: {
      type: 'team',
      data: {
        teamSize: '12 membres',
        members: [
          { name: 'Sarah K.', role: 'Marketing', spent: '€1,247', limit: '€3,000' },
          { name: 'John D.', role: 'Dev Lead', spent: '€2,891', limit: '€5,000' },
          { name: 'Lisa M.', role: 'Sales', spent: '€3,456', limit: '€4,000' },
        ],
      },
    },
  },
];

