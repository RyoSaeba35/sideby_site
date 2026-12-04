import type { Locale } from '../i18n';
import type { PrivacyPage } from '../privacy/content';

/** Locales that have their own translation of the terms. Others link to the English page. */
export const TERMS_LOCALES = ['en', 'fr'] as const;
export type TermsLocale = (typeof TERMS_LOCALES)[number];

export const termsPath = (l: Locale) => (l === 'fr' ? '/fr/terms/' : '/terms/');

/** Footer label, in every site language */
export const TERMS_LABEL: Record<Locale, string> = {
  en: 'Terms of use',
  fr: 'Conditions d’utilisation',
  de: 'Nutzungsbedingungen',
  es: 'Condiciones de uso',
  it: 'Condizioni d’uso',
  nl: 'Gebruiksvoorwaarden',
  pl: 'Warunki korzystania',
  pt: 'Termos de utilização',
  el: 'Όροι χρήσης',
  sv: 'Användarvillkor',
  no: 'Vilkår for bruk',
  fi: 'Käyttöehdot',
  zh: '使用条款',
  ja: '利用規約',
  ko: '이용약관',
};

/** Consumer mediator (mandatory in France for B2C). Fill in once you have signed up with one. */
const MEDIATOR = { name: '[MÉDIATEUR]', url: '[URL DU MÉDIATEUR]' };

// Links (https://..., www..., e-mail addresses) are turned into links when rendered.
export const TERMS: Record<TermsLocale, PrivacyPage> = {
  en: {
    metaTitle: 'Terms of use | Sideby',
    metaDesc: 'Terms of use of Sideby, the offline translator: free trial, Standard and Pro plans, cancellation and your rights.',
    h1: 'Terms of use',
    updated: 'Last updated: 2 December 2026',
    intro: 'These terms govern your use of Sideby, the offline conversation translator for Android and iPhone, and the purchases you make in it. They are written to be read, not skimmed past.',
    sections: [
      { h: 'Publisher', p: ['Sideby is published by Pierre Libran, sole trader (micro-entreprise) trading as Galerne Studio, SIRET 106 996 812 00017, 23 rue Dumenge, 69004 Lyon, France. Contact: contact@galernestudio.com', 'Galerne Studio acts as a trader. We commit to only offer products and services that comply with European Union and French law.'] },
      { h: 'Acceptance', p: ["By installing or using Sideby, you accept these terms. If you do not accept them, do not use the app. Google Play's terms also apply to the download and to any purchase made through Google Play.", "On iPhone, Apple's App Store terms and its standard Licensed Application End User License Agreement also apply: https://www.apple.com/legal/internet-services/itunes/dev/stdeula/ If these terms and Apple's agreement differ, the one more favourable to you applies."] },
      { h: 'Free trial', p: ['On Android, at first launch you get 2 days with every feature unlocked. No payment method is needed and nothing is charged when the trial ends. After the trial, the app asks you to choose a plan to keep translating.', 'On iPhone, a free trial may be offered by the App Store when you subscribe. Its length and the price that follows are shown before you confirm. If you cancel at least 24 hours before the trial ends, nothing is charged; otherwise the subscription starts at the price shown.'] },
      { h: 'Plans and prices', p: ['Sideby offers a Standard plan (weekly or monthly subscription) and a Pro plan (monthly subscription or a one-time lifetime purchase). What each plan includes is shown in the app and on sidebytranslator.com. The price, in your currency and including any applicable taxes, is shown by Google Play or the App Store before you confirm.', 'All payments are handled by Google Play on Android and by Apple through the App Store on iPhone. Galerne Studio never receives your payment details.'] },
      { h: 'Renewal and cancellation', p: ['Subscriptions renew automatically at the end of each period at the price shown, until you cancel. On Android, you can cancel at any time in Google Play (Profile > Payments & subscriptions > Subscriptions). On iPhone, subscriptions renew unless cancelled at least 24 hours before the end of the current period, and you can cancel at any time in Settings > your name > Subscriptions. Cancellation takes effect at the end of the period already paid, and you keep access until then.', 'If we change the price of a subscription, Google Play or Apple informs you in advance and you can cancel before the new price applies.', 'The lifetime Pro purchase is paid once. It covers the Pro features for as long as Sideby is offered on the store where you bought it (Google Play or the App Store), on the account used to buy it. People who bought the former one-time Sideby Pro keep the features it unlocked.'] },
      { h: 'Right of withdrawal and refunds', p: ['When you buy, you ask for immediate access to the features you paid for. Under EU consumer law, you acknowledge that you lose your 14-day right of withdrawal once access is provided. This does not affect your statutory guarantees below.', "Refund requests are handled under Google Play's refund policy on Android, and by Apple on iPhone (https://reportaproblem.apple.com). You can also write to us: if a purchase does not work as described, we will help."] },
      { h: 'Licence and use', p: ['We grant you a personal, non-exclusive, non-transferable licence to use Sideby on your devices. You agree not to copy, modify, decompile or redistribute the app, not to bypass its purchase checks, and not to use it for unlawful purposes.'] },
      { h: 'Translations', p: ['Sideby translates automatically, on your phone. Machine translation can be wrong or incomplete. Do not rely on it alone where a mistake could have serious consequences, such as medical, legal or safety matters: use a qualified human translator or interpreter.'] },
      { h: 'Third-party components', p: ['Sideby uses components and models from third parties (Google ML Kit, your phone\'s speech and text-to-speech services, models downloaded from Hugging Face). Their availability and quality depend on those providers. How they handle data is described in the privacy policy: https://sidebytranslator.com/privacy/'] },
      { h: 'Updates and availability', p: ['We may change the app (fixes, new languages or features, changes to secondary features). We provide the updates needed to keep it in conformity for as long as you can reasonably expect. We do not guarantee that Sideby works on every device.'] },
      { h: 'Statutory guarantees and liability', p: ['You benefit from the statutory guarantee of conformity for digital content and services (articles L224-25-12 and following of the French Consumer Code). If something does not work, write to us and we will aim to fix it within a reasonable time.', 'Subject to these statutory guarantees, we are not liable for indirect damage, or for consequences of a mistranslation where the warning above was not followed. Nothing in these terms limits our liability for gross negligence or wilful misconduct, or where the law does not allow it.'] },
      { h: 'Intellectual property', p: ['The app, its code, name, logo and content belong to Galerne Studio, except for third-party components, which remain under their own licences.'] },
      { h: 'Changes', p: ['We may change these terms. The new version is published on this page with its date. For significant changes affecting subscribers, we will say so in the app before they apply.'] },
      { h: 'Complaints, mediation and governing law', p: ['For any complaint, write to contact@galernestudio.com', `If we cannot resolve it, you can refer the matter free of charge to our consumer mediator: ${MEDIATOR.name}, ${MEDIATOR.url}`, 'These terms are governed by French law. If you are a consumer in another country, you keep the protection of the mandatory rules of your country of residence and may bring a claim before its courts.'] },
    ],
  },
  fr: {
    metaTitle: 'Conditions d’utilisation | Sideby',
    metaDesc: 'Conditions d’utilisation de Sideby, le traducteur hors ligne : essai gratuit, formules Standard et Pro, résiliation et vos droits.',
    h1: 'Conditions d’utilisation',
    updated: 'Dernière mise à jour : 2 décembre 2026',
    intro: 'Ces conditions encadrent l’utilisation de Sideby, le traducteur de conversation hors ligne pour Android et iPhone, et les achats que vous y faites. Elles sont écrites pour être lues.',
    sections: [
      { h: 'Éditeur', p: ['Sideby est éditée par Pierre Libran, entrepreneur individuel (micro-entreprise) exerçant sous le nom commercial Galerne Studio, SIRET 106 996 812 00017, 23 rue Dumenge, 69004 Lyon, France. Contact : contact@galernestudio.com', 'Galerne Studio agit en qualité de professionnel. Nous nous engageons à ne proposer que des produits et services conformes au droit de l’Union européenne et au droit français.'] },
      { h: 'Acceptation', p: ['En installant ou en utilisant Sideby, vous acceptez ces conditions. Si vous ne les acceptez pas, n’utilisez pas l’application. Les conditions de Google Play s’appliquent également au téléchargement et à tout achat effectué via Google Play.', 'Sur iPhone, les conditions de l’App Store et le contrat de licence standard d’Apple (Licensed Application End User License Agreement) s’appliquent également : https://www.apple.com/legal/internet-services/itunes/dev/stdeula/ En cas de différence entre ces conditions et le contrat d’Apple, la disposition la plus favorable pour vous s’applique.'] },
      { h: 'Essai gratuit', p: ['Sur Android, à la première ouverture, vous disposez de 2 jours avec toutes les fonctions débloquées. Aucun moyen de paiement n’est demandé et rien n’est prélevé à la fin de l’essai. Ensuite, l’application vous propose de choisir une formule pour continuer à traduire.', 'Sur iPhone, un essai gratuit peut être proposé par l’App Store lors de l’abonnement. Sa durée et le prix appliqué ensuite sont affichés avant la validation. Si vous résiliez au moins 24 heures avant la fin de l’essai, rien n’est prélevé ; sinon l’abonnement démarre au prix affiché.'] },
      { h: 'Formules et prix', p: ['Sideby propose une formule Standard (abonnement hebdomadaire ou mensuel) et une formule Pro (abonnement mensuel ou achat unique à vie). Le contenu de chaque formule est présenté dans l’application et sur sidebytranslator.com. Le prix, dans votre devise et toutes taxes applicables comprises, est affiché par Google Play ou l’App Store avant la validation.', 'Tous les paiements sont traités par Google Play sur Android et par Apple via l’App Store sur iPhone. Galerne Studio ne reçoit jamais vos coordonnées bancaires.'] },
      { h: 'Renouvellement et résiliation', p: ['Les abonnements se renouvellent automatiquement à la fin de chaque période au prix affiché, jusqu’à leur résiliation. Sur Android, vous pouvez résilier à tout moment dans Google Play (Profil > Paiements et abonnements > Abonnements). Sur iPhone, les abonnements se renouvellent sauf résiliation au moins 24 heures avant la fin de la période en cours, et vous pouvez résilier à tout moment dans Réglages > votre nom > Abonnements. La résiliation prend effet à la fin de la période déjà payée, et vous gardez l’accès jusque-là.', 'Si le prix d’un abonnement change, Google Play ou Apple vous en informe à l’avance et vous pouvez résilier avant l’application du nouveau prix.', 'L’achat Pro à vie est payé une seule fois. Il donne accès aux fonctions Pro tant que Sideby est proposée sur la boutique où vous l’avez acheté (Google Play ou l’App Store), sur le compte utilisé pour l’achat. Les personnes ayant acheté l’ancien Sideby Pro en achat unique conservent les fonctions qu’il débloquait.'] },
      { h: 'Droit de rétractation et remboursements', p: ['Lors d’un achat, vous demandez l’accès immédiat aux fonctions payées. Conformément au droit de la consommation (article L221-28 du Code de la consommation), vous reconnaissez perdre votre droit de rétractation de 14 jours dès que cet accès est fourni. Cela n’affecte pas vos garanties légales ci-dessous.', 'Les demandes de remboursement sont traitées selon la politique de remboursement de Google Play sur Android, et par Apple sur iPhone (https://reportaproblem.apple.com). Vous pouvez aussi nous écrire : si un achat ne fonctionne pas comme annoncé, nous vous aiderons.'] },
      { h: 'Licence et utilisation', p: ['Nous vous accordons une licence personnelle, non exclusive et non cessible pour utiliser Sideby sur vos appareils. Vous vous engagez à ne pas copier, modifier, décompiler ou redistribuer l’application, à ne pas contourner ses vérifications d’achat, et à ne pas l’utiliser à des fins illicites.'] },
      { h: 'Traductions', p: ['Sideby traduit automatiquement, sur votre téléphone. Une traduction automatique peut être fausse ou incomplète. Ne vous y fiez pas seul lorsqu’une erreur peut avoir des conséquences graves (questions médicales, juridiques ou de sécurité) : faites appel à un traducteur ou un interprète qualifié.'] },
      { h: 'Composants tiers', p: ['Sideby utilise des composants et modèles de tiers (Google ML Kit, les services vocaux et de synthèse vocale de votre téléphone, des modèles téléchargés depuis Hugging Face). Leur disponibilité et leur qualité dépendent de ces fournisseurs. Leur traitement des données est décrit dans la politique de confidentialité : https://sidebytranslator.com/fr/privacy/'] },
      { h: 'Mises à jour et disponibilité', p: ['Nous pouvons faire évoluer l’application (corrections, nouvelles langues ou fonctions, modification de fonctions secondaires). Nous fournissons les mises à jour nécessaires pour qu’elle reste conforme pendant la durée à laquelle vous pouvez raisonnablement vous attendre. Nous ne garantissons pas que Sideby fonctionne sur tous les appareils.'] },
      { h: 'Garanties légales et responsabilité', p: ['Vous bénéficiez de la garantie légale de conformité applicable aux contenus et services numériques (articles L224-25-12 et suivants du Code de la consommation). Si quelque chose ne fonctionne pas, écrivez-nous et nous chercherons à le corriger dans un délai raisonnable.', 'Sous réserve de ces garanties légales, notre responsabilité ne peut être engagée pour les dommages indirects, ni pour les conséquences d’une erreur de traduction lorsque l’avertissement ci-dessus n’a pas été suivi. Rien dans ces conditions ne limite notre responsabilité en cas de faute lourde ou intentionnelle, ou dans les cas où la loi l’interdit.'] },
      { h: 'Propriété intellectuelle', p: ['L’application, son code, son nom, son logo et ses contenus appartiennent à Galerne Studio, à l’exception des composants tiers, qui restent soumis à leurs propres licences.'] },
      { h: 'Modifications', p: ['Nous pouvons modifier ces conditions. La nouvelle version est publiée sur cette page avec sa date. En cas de changement important pour les abonnés, nous l’indiquerons dans l’application avant son application.'] },
      { h: 'Réclamations, médiation et droit applicable', p: ['Pour toute réclamation, écrivez à contact@galernestudio.com', `Si aucune solution n’est trouvée, vous pouvez recourir gratuitement au médiateur de la consommation : ${MEDIATOR.name}, ${MEDIATOR.url}`, 'Ces conditions sont soumises au droit français. Si vous êtes consommateur dans un autre pays, vous conservez la protection des règles impératives de votre pays de résidence et pouvez saisir ses tribunaux.'] },
    ],
  },
};
