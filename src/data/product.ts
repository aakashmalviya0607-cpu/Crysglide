import missionFlatlayImg from '../assets/images/ripkart_routine_flatlay_1797627216360.jpg';

export type AppView = 'storefront' | 'product' | 'policy';

export const BRAND_LOGOS = {
  primary: '/assets/aistudio/Logo_design_for_ripkart_store_272349ac_2K_4633c1dc.jpg',
  mark: '/assets/aistudio/Shopping_cart_sliced_by_slash_a2132947_2K_c83b9f09.jpg',
};

export const HERO_IMAGE = {
  src: '/assets/aistudio/Metallic_Blue_Exfoliating_Device_in_Bathroom_967da28c.png',
  alt: 'Hand gently gliding the metallic blue Crysglide crystal-textured hair removal pad across a dry forearm in a bright marble bathroom',
  fallbackLabel: 'Crysglide Crystal Pad',
};

export const MISSION_IMAGE = {
  src: missionFlatlayImg,
  alt: 'Clean white and mint cotton towels beside a plain unscented moisturizer bottle and fresh eucalyptus leaves on sunlit blue terrazzo',
  fallbackLabel: 'Dry-skin prep and calm aftercare',
};

export const QUICK_BENEFITS = [
  {
    icon: 'do_not_disturb_on',
    title: 'Zero blades',
    desc: 'Fine crystal surface with no sharp edges or shaving nicks.',
    tone: 'cobalt' as const,
  },
  {
    icon: 'wb_sunny',
    title: 'Dry skin only',
    desc: 'Use without water, soap, oil, foam, or chemical creams.',
    tone: 'amber' as const,
  },
  {
    icon: 'autorenew',
    title: 'Reusable design',
    desc: 'Wipe clean, keep dry, and reuse—no refills or charging.',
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
      'Designed specifically for fine hair on clean, completely dry arms. Hold the pad flat and glide in gentle, small circles.',
    tip: 'Patch test a small spot first and moisturize lightly after wiping away residue.',
  },
  {
    id: 'legs',
    label: 'Legs',
    icon: 'directions_walk',
    verdict: 'best',
    headline: 'Best fit · Fine leg hair',
    summary:
      'Works smoothly across dry lower and upper legs with fine hair. Stop once an area feels smooth instead of going over the same spot repeatedly.',
    tip: 'Keep pressure feather-light—pressing hard can cause temporary redness.',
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
    id: 'shower',
    label: 'Wet skin / shower',
    icon: 'shower',
    verdict: 'avoid',
    headline: 'Avoid · Dry skin only',
    summary:
      'Water, soap, oil, lotion, or cream flatten fine hair and prevent the crystal-textured surface from gripping cleanly.',
    tip: 'Use before showering or wait until skin is completely towel-dried.',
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
    title: 'Prep dry skin',
    shortDesc: 'Clean, completely dry skin—no soap, oil, or lotion.',
    detail:
      'Water or creams flatten fine hair against your skin and stop the crystal surface from gripping. Always start on clean, completely towel-dried arms or legs.',
    tip: 'Best done before showering or after drying off completely.',
    icon: 'wb_sunny',
    accent: 'amber' as const,
  },
  {
    number: '02',
    title: 'Glide in light circles',
    shortDesc: 'Hold flat and move gently with feather-light pressure.',
    detail:
      'Let the crystal-textured surface do the work. Use slow, small circular motions without pressing down hard—stop once the area feels smooth.',
    tip: 'Never press firmly or go over the same spot repeatedly.',
    icon: 'motion_photos_on',
    accent: 'cobalt' as const,
  },
  {
    number: '03',
    title: 'Moisturize & store dry',
    shortDesc: 'Wipe away residue, apply a light lotion, and keep it dry.',
    detail:
      'Wipe off any fine surface residue, calm your skin with a gentle moisturizer, and keep the pad stored clean and dry for your next session.',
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
    crysglide: 'Dry skin · zero foam',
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
    id: 'dry',
    label: 'My skin is clean and completely dry (no water, soap, oil, or lotion).',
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
    label: 'I will use light circular motions and moisturize afterwards.',
  },
];

export const HOW_TO_USE_STEPS = [
  { step: 'Step 01', text: 'Start with clean, completely dry skin.', fullWidth: false },
  { step: 'Step 02', text: 'Hold the pad flat against the skin.', fullWidth: false },
  {
    step: 'Step 03',
    text: "Glide gently in small circular motions with light pressure. Don't press hard.",
    fullWidth: false,
  },
  {
    step: 'Step 04',
    text: 'Stop when the area feels smooth and wipe off any residue.',
    fullWidth: false,
  },
  { step: 'Step 05', text: 'Moisturize afterwards and keep the pad stored dry.', fullWidth: true },
];

export const SAFETY_GUIDELINES = [
  {
    icon: 'info',
    colorClass: 'text-coral-600',
    boldPrefix: 'Dry skin only.',
    text: ' Do not use on wet skin or with water, soap, or cream.',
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
      'Not at all. There are no sharp blades or harsh chemical smells. It uses a fine crystal-textured surface on dry skin with light circular motions—leaving skin smooth without blade nicks.',
    category: 'usage',
    defaultOpen: true,
  },
  {
    question: 'Is it painful to use?',
    answer:
      "It shouldn't hurt when used with light pressure on completely dry skin. Pressing hard or going over the same spot repeatedly can cause redness, so always use a gentle touch.",
    category: 'safety',
    defaultOpen: false,
  },
  {
    question: 'Which areas does it work best on?',
    answer:
      'It works best on fine arm and leg hair. It is not designed for thick or coarse hair, and you should avoid using it on the face.',
    category: 'usage',
    defaultOpen: false,
  },
  {
    question: 'Can both men and women use it?',
    answer:
      'Yes—anyone looking to groom fine arm and leg hair on dry skin can use it. Check the available options on the product page for packs.',
    category: 'usage',
    defaultOpen: false,
  },
  {
    question: 'Can I use it in the shower?',
    answer: 'No. For the crystal texture to grip fine hair cleanly, use it on dry skin only.',
    category: 'safety',
    defaultOpen: false,
  },
  {
    question: 'When should I avoid using it?',
    answer:
      'Avoid use on the face, broken, sunburnt or irritated skin, cuts, moles, or rashes. Always patch test first and stop using immediately if irritation occurs.',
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
      'It is reusable—its lifespan depends on how frequently you use it and how well you keep it clean and dry between sessions.',
    category: 'usage',
    defaultOpen: false,
  },
];
