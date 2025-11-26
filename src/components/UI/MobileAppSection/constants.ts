import ic_money_send from '../../../../public/svgs/ic_money_send.svg';
import ic_lock_closed from '../../../../public/svgs/ic_lock_closed.svg';
import ic_circle_stack from '../../../../public/svgs/ic_circle_stack.svg';
import ic_document_duplicate from '../../../../public/svgs/ic_document_duplicate.svg';

export const features = [
  {
    icon: ic_money_send,
    title: "Transferts instantanés",
    subtitle: "< 20s",
    description:
      "Envoyez de l'argent en quelques taps avec notifications push en temps réel",
  },
  {
    icon: ic_lock_closed,
    title: "Sécurité biométrique",
    subtitle: "Bancaire",
    description:
      "Authentification Face ID, Touch ID et PIN pour une sécurité maximale",
  },
  {
    icon: ic_circle_stack,
    title: "Analytics en temps réel",
    subtitle: "IA",
    description:
      "Suivez vos dépenses, revenus et économies avec des insights personnalisés",
  },
  {
    icon: ic_document_duplicate,
    title: "Support hors ligne",
    subtitle: "24/7",
    description:
      "Consultez vos soldes et historique même sans connexion internet",
  },
];

export const stats = [
  { label: "Note App Store", value: "4.8★", change: "+0.2" },
  { label: "Téléchargements", value: "250k+", change: "+15%" },
  { label: "Satisfaction", value: "99%", change: "+3%" },
  { label: "Support mobile", value: "24/7", change: "100%" },
];

export const desktopHeaderPhrase = ["Gérez vos finances", "en déplacement"];
export const desktopParagraphPhrase = [
  "Notre application mobile vous offre un contrôle total sur vos comptes multi-devises.",
  "Transférez, convertissez et dépensez en quelques taps, où que vous soyez dans le monde.",
];

export const mobileHeaderPhrase = ["Gérez vos finances", "en déplacement"];
export const mobileParagraphPhrase = [
  "Notre application mobile vous offre un contrôle total",
  "sur vos comptes multi-devises.",
];
