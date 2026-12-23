import missionFlatlayImg from '../assets/images/ripkart_routine_flatlay_1797627216360.jpg';

export type AppView = 'storefront' | 'product' | 'policy';

export const BRAND_LOGOS = {
  primary: '/assets/aistudio/Logo_design_for_ripkart_store_272349ac_2K_4633c1dc.jpg',
  mark: '/assets/aistudio/Shopping_cart_sliced_by_slash_a2132947_2K_c83b9f09.jpg',
};

export const HERO_IMAGE = {
  src: '/assets/aistudio/Metallic_Blue_Exfoliating_Device_in_Bathroom_967da28c.png',
  alt: 'Hand gently gliding the metallic blue Crysglide crystal-textured hair removal pad across a lightly dampened forearm in a bright marble bathroom',
  fallbackLabel: 'Crysglide Crystal Pad',
};

export const MISSION_IMAGE = {
  src: missionFlatlayImg,
  alt: 'Clean white and mint cotton towels beside a plain unscented moisturizer bottle and fresh eucalyptus leaves on sunlit blue terrazzo',
  fallbackLabel: 'Gentle water prep and calm aftercare',
};

export const QUICK_BENEFITS = [
  {
    icon: 'do_not_disturb_on',
    title: 'Zero blades',
    desc: 'Fine crystal surface with no sharp edges or shaving nicks.',
    tone: 'cobalt' as const,
  },
  {
    icon: 'water_drop',
    title: 'Just add water',
    desc: 'Lightly wet your skin with water before rubbing—no foam or chemical creams.',
    tone: 'amber' as const,
  },
  {
    icon: 'autorenew',
    title: 'Reusable design',
    desc: 'Rinse clean under water after each use and reuse—no refills or charging.',
    tone: 'mint' as const,
  },
  {
    icon: 'package_2',
    title: 'Discreet delivery',
    desc: 'Unbranded privacy packaging shipped across India in 2–7 days.',
    tone: 'coral' as const,
  },
];

export type FitVerdict = 'best' | 'avoid';

export interface FitCheckItem {
  id: string;
  label: string;
  icon: string;
  verdict: FitVerdict;
  headline: string;
  summary: string;
  tip: string;
}

export const FIT_CHECK_ITEMS: FitCheckItem[] = [
  {
    id: 'arms',
    label: 'Arms',
    icon: 'front_hand',
    verdict: 'best',
    headline: 'Best fit · Fine arm hair',
    summary:
      'Designed specifically for fine hair on clean arms lightly dampened with water. Hold the pad flat and rub in gentle, small circles.',
    tip: 'Apply a little water first, patch test a small spot, and moisturize lightly afterwards.',
  },
  {
    id: 'legs',
    label: 'Legs',
    icon: 'directions_walk',
    verdict: 'best',
    headline: 'Best fit · Fine leg hair',
    summary:
      'Works smoothly across lower and upper legs with fine hair once lightly wet with water. Stop when an area feels smooth instead of repeating over the same spot.',
    tip: 'Keep pressure feather-light—pressing hard can cause temporary redness.',
  },
  {
    id: 'damp',
    label: 'Lightly wet skin',
    icon: 'water_drop',
    verdict: 'best',
    headline: 'Yes · Always use with water',
    summary:
      'Applying a little clean water to your skin before rubbing helps the crystal-textured pad glide smoothly and reduces irritation.',
    tip: 'Keep skin lightly damp—no harsh soap, foam, or chemical hair removal cream needed.',
  },
  {
    id: 'face',
    label: 'Face',
    icon: 'face',
    verdict: 'avoid',
    headline: 'Avoid · Not for facial skin',
    summary:
      'Facial skin is much more delicate than arms and legs. Do not use this grooming pad on your face.',
    tip: 'Stick strictly to fine hair on arms and legs.',
  },
  {
    id: 'irritated',
    label: 'Cuts, moles or sunburn',
    icon: 'healing',
    verdict: 'avoid',
    headline: 'Avoid · Do not use on sensitive spots',
    summary:
      'Never glide over broken, sunburnt, or irritated skin, cuts, moles, or active rashes.',
    tip: 'Wait until skin is fully calm and healthy. Stop immediately if irritation occurs.',
  },
  {
    id: 'coarse',
    label: 'Thick or coarse hair',
    icon: 'warning',
    verdict: 'avoid',
    headline: 'Not designed for coarse hair',
    summary:
      'This crystal-textured pad works best on fine arm and leg hair and is not made for thick or coarse growth.',
    tip: 'Pressing harder will not help with coarse hair and may irritate your skin.',
  },
];

export const RITUAL_STEPS = [
  {
    number: '01',
    title: 'Dampen skin with water',
    shortDesc: 'Apply a little clean water to your skin before rubbing.',
    detail:
      'Always start by making your arms or legs lightly wet with plain water. This helps the crystal-textured pad glide comfortably and prevents irritation.',
    tip: 'Skip harsh foams or chemical creams—just a little clean water is enough.',
    icon: 'water_drop',
    accent: 'amber' as const,
  },
  {
    number: '02',
    title: 'Rub in light circles',
    shortDesc: 'Hold flat and move gently with feather-light pressure.',
    detail:
      'Let the crystal-textured surface do the work. Use slow, small circular motions on lightly damp skin without pressing down hard—stop once the area feels smooth.',
    tip: 'Never press firmly or go over the same spot repeatedly.',
    icon: 'motion_photos_on',
    accent: 'cobalt' as const,
  },
  {
    number: '03',
    title: 'Rinse & moisturize',
    shortDesc: 'Rinse your skin and pad with water, then apply a light lotion.',
    detail:
      'Wash off fine residue with clean water, soothe your skin with a gentle moisturizer, and rinse the pad clean so it is ready for your next session.',
    tip: 'Ready to reuse—no blade refills, foam, or charging needed.',
    icon: 'clean_hands',
    accent: 'mint' as const,
  },
];

export const COMPARISON_ROWS = [
  {
    feature: 'How it works',
    crysglide: 'Crystal-textured surface glide',
    razors: 'Sharp metal blades',
    wax: 'Hot wax pull strips',
  },
  {
    feature: 'Ongoing purchases',
    crysglide: 'Reusable · no refills',
    razors: 'Replacement cartridges',
    wax: 'Repeated wax kits or visits',
  },
  {
    feature: 'Prep & mess',
    crysglide: 'Just a little water · zero foam',
    razors: 'Water & shaving gel',
    wax: 'Heating & sticky residue',
  },
  {
    feature: 'Chemical smell',
    crysglide: 'None',
    razors: 'Depends on shaving foam',
    wax: 'Often scented or harsh',
  },
  {
    feature: 'Power & charging',
    crysglide: 'No batteries or cords',
    razors: 'None',
    wax: 'Usually needs a heater',
  },
];

export const TRUST_HIGHLIGHTS = [
  {
    icon: 'verified_user',
    title: 'Razorpay secured',
    subtitle: 'UPI · Cards · Netbanking',
  },
  {
    icon: 'payments',
    title: 'Cash on Delivery',
    subtitle: 'Pay at your doorstep',
  },
  {
    icon: 'local_shipping',
    title: '2–7 day delivery',
    subtitle: 'Pan-India shipping',
  },
  {
    icon: 'package_2',
    title: 'Discreet packaging',
    subtitle: 'Unbranded privacy box',
  },
];

export const FIRST_GLIDE_CHECKLIST = [
  {
    id: 'water',
    label: 'I have applied a little clean water so my skin is lightly wet before rubbing.',
  },
  {
    id: 'area',
    label: 'I am using it on fine hair on my arms or legs—not on my face.',
  },
  {
    id: 'patch',
    label: 'I will patch test a small area first before full use.',
  },
  {
    id: 'clear',
    label: 'The spot has no cuts, moles, rashes, sunburn, or irritation.',
  },
  {
    id: 'light',
    label: 'I will use light circular motions, rinse clean, and moisturize afterwards.',
  },
];

export const HOW_TO_USE_STEPS = [
  { step: 'Step 01', text: 'Apply a little clean water so your skin is lightly wet before starting.', fullWidth: false },
  { step: 'Step 02', text: 'Hold the pad flat against your damp skin.', fullWidth: false },
  {
    step: 'Step 03',
    text: "Rub gently in small circular motions with light pressure. Don't press hard.",
    fullWidth: false,
  },
  {
    step: 'Step 04',
    text: 'Stop when the area feels smooth and rinse off any residue with water.',
    fullWidth: false,
  },
  {
    step: 'Step 05',
    text: 'Apply a gentle moisturizer afterwards and rinse the pad clean between uses.',
    fullWidth: true,
  },
];

export const SAFETY_GUIDELINES = [
  {
    icon: 'water_drop',
    colorClass: 'text-cobalt-600',
    boldPrefix: 'Always dampen first.',
    text: ' Apply a little clean water to your skin before rubbing to help prevent irritation.',
  },
  {
    icon: 'check_circle',
    colorClass: 'text-leaf-600',
    text: 'Works best on fine arm and leg hair; not designed for thick or coarse hair.',
  },
  {
    icon: 'check_circle',
    colorClass: 'text-leaf-600',
    text: 'Always patch test first on a small area before full use.',
  },
  {
    icon: 'check_circle',
    colorClass: 'text-leaf-600',
    text: 'Use light pressure—pressing hard or over-using can cause temporary redness.',
  },
  {
    icon: 'warning',
    colorClass: 'text-coral-600',
    text: 'Avoid use on the face, broken, sunburnt or irritated skin, cuts, moles, or rashes.',
  },
  {
    icon: 'medical_services',
    colorClass: 'text-cobalt-600',
    text: 'Stop using immediately if irritation occurs. If it persists, consult a dermatologist.',
  },
  {
    icon: 'verified_user',
    colorClass: 'text-cobalt-600',
    text: 'This is a personal grooming tool and is not intended to treat any skin condition.',
  },
];

export type FaqCategory = 'all' | 'usage' | 'safety' | 'orders';

export const FAQ_ITEMS: {
  question: string;
  answer: string;
  category: Exclude<FaqCategory, 'all'>;
  defaultOpen: boolean;
}[] = [
  {
    question: 'Does it feel like a razor or hair removal cream?',
    answer:
      'Not at all. There are no sharp blades or harsh chemical smells. Simply apply a little water to your skin and use light circular motions—leaving skin smooth without blade nicks.',
    category: 'usage',
    defaultOpen: true,
  },
  {
    question: 'Is it painful to use?',
    answer:
      "It shouldn't hurt when you dampen your skin with a little water and use light pressure. Pressing hard or going over the same spot repeatedly can cause redness, so always use a gentle touch.",
    category: 'safety',
    defaultOpen: false,
  },
  {
    question: 'Which areas does it work best on?',
    answer:
      'It works best on fine arm and leg hair when skin is lightly wet with water. It is not designed for thick or coarse hair, and you should avoid using it on the face.',
    category: 'usage',
    defaultOpen: false,
  },
  {
    question: 'Can both men and women use it?',
    answer:
      'Yes—anyone looking to groom fine arm and leg hair with just a little water can use it. Check the available options on the product page for packs.',
    category: 'usage',
    defaultOpen: false,
  },
  {
    question: 'Do I need to apply water before using it?',
    answer:
      'Yes. Lightly wet your skin with a little clean water before rubbing in small circles. This helps the pad glide smoothly and lowers the chance of irritation.',
    category: 'safety',
    defaultOpen: false,
  },
  {
    question: 'When should I avoid using it?',
    answer:
      'Avoid use on the face, broken, sunburnt or irritated skin, cuts, moles, or rashes. Always dampen your skin first, patch test a small area, and stop immediately if irritation occurs.',
    category: 'safety',
    defaultOpen: false,
  },
  {
    question: 'How do payments and delivery work?',
    answer:
      'Orders ship across India in 2–7 days inside discreet, unbranded packaging. You can pay securely with Razorpay (UPI, Google Pay, PhonePe, Cards, Netbanking) or choose Cash on Delivery at checkout.',
    category: 'orders',
    defaultOpen: false,
  },
  {
    question: 'How long does one pad last?',
    answer:
      'It is reusable—its lifespan depends on how frequently you use it and how well you rinse and keep it clean between sessions.',
    category: 'usage',
    defaultOpen: false,
  },
];
