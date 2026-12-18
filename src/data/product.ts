export type AppView = 'storefront' | 'product' | 'checkout';

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  thumbAlt: string;
  fallbackLabel: string;
}

export const BRAND_LOGOS = {
  primary: '/assets/aistudio/Logo_design_for_ripkart_store_272349ac_2K_4633c1dc.jpg',
  mark: '/assets/aistudio/Shopping_cart_sliced_by_slash_a2132947_2K_c83b9f09.jpg',
};

export const HERO_IMAGE = {
  src: '/assets/aistudio/Metallic_Blue_Exfoliating_Device_in_Bathroom_967da28c.png',
  alt: 'Hand gently gliding the metallic blue Crysglide nano-crystal hair remover across a dry forearm in a bright marble bathroom',
  fallbackLabel: 'Crysglide Nano-Crystal Pad',
};

export const MISSION_IMAGE = {
  src: 'https://lh3.googleusercontent.com/aida/ALJJyrBIQB67pcyVax0VlIN8Psa_fjoF9sAIh1_zF2-dGMp4_va_Aoa9YZY7NsgbHozdXR5GuS1xx5ymwUZj2eacx9n-fwpNvo7sSFKOAfVP-mGY1E9zm-mo_FUbzS_18jDIIk_2aOXXP0sDA-p4koolQd32GpBYuu1bdXh7MBtCfRNf6BChE1qRiJ4s9DlpFaCk5YrSQAwPn4L4GsDdIJ6tQnfoZ1EdPsuJM52ZZvsmgb6Ppqat0hIrn1cKO6X6CcJDI7T3',
  alt: 'Two young Indian college women smiling in a sunlit room',
  fallbackLabel: 'Built for Indian Students & Gen Z',
};

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: 'studio-pair',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrDHShU2PhKjyzAU6u1RC9F4L39lEOzb1jRzMbf0YU0UIAxQzLMX9RcQscpJVibRFyD146m1S2gueBpw4S4esH4155AnpOD1eECKgQeP2q1GMEnkLEGMl8dAMuvK-AjG-euHID27Tf1nx9WJWLoaUIMsP5-ExcjzA_mqDCQ6wQOUdEYw30B8_TITlWtidnLaX1rnGocq-KKhlF_OVJywTXcvyauQV1paA60Mp_AjrIngCGcXmKOuIRr-Na8',
    alt: 'Two Crysglide Pads in metallic blue and pink showing fine crystal-textured surface',
    thumbAlt: 'Blue and pink Crysglide pads studio view',
    fallbackLabel: 'Crysglide Pad Pack of 2 (Blue & Pink)',
  },
  {
    id: 'value-set',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrCWivQICvtnuZRqfhnoza4DtqgIcATqh92ISzyw_NJaTYIiIwtOjoPXe7mr87EtRj3P5qB9DqZxcJgQ8Hex86ckdp8u_n5c-n_n_6YiL7BXh8p5b8qbkcyYmtx0x9XRiIwl-wNmwce26Lxd-i_v4ZR48BXmLQinfZorDzFMl4T2lVNx0bsPn_OceErpYZ-juw6MCQ6VUHWw2iknP8lQ7HUBx-fVWIKEoQWTGYp85S7Bu39n0qwMtFM5tlM',
    alt: 'Crysglide 2-Pack Value Set infographic highlighting Pack of 2, For Men & Women, No Cream or Blades, Reusable, and Dry Use Only',
    thumbAlt: 'Crysglide 2-pack value set infographic',
    fallbackLabel: '2-Pack Him & Her Value Set',
  },
  {
    id: 'countertop',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrAnojxE5t7G0HeF5OXKpV6fhwr-PQDAI8sDqk-_n0MuguBlvLtp0CzmnndoCFTmvHCHJBUKSkBAUYuhqbXL10oM2NVaDQc6ua1Z0uC1Au6Id0zu-S9C7eCU7cP1QAdK06XeU4CCCkZeBfnAyB9QOH7rOyCOPSsOY5bjueID_gDiwBXMy1DHT8nJqIhns8dM0vXgG3UcOpJN0SGJ6GGf-JP-D-t5FPAmo8TLtGiK-yqJloHu6fFV_cpPRg',
    alt: 'Blue and pink Crysglide Pads resting on a modern marble bathroom countertop',
    thumbAlt: 'Crysglide pads on bathroom counter',
    fallbackLabel: 'Countertop Bathroom Pairing',
  },
  {
    id: 'pink-in-use',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrB5XupYF55v6lBrVRETFjctu7_tyjyrbRty1RpDvg2_g-w24a_cyKApkdOajKZItK3_baLWgtYlvdBCpte2-cWCYl1besAo5FzefkpLYPQ1DF8i--O943cGxTTenkYI8BHC1W-AOh5eos0zTBa2rXhgImZxsGUdBVH1zyDpp_rBUmbyoOu2EGitXDBFOunFNikKMWjaj_4CIvpI1VUqIgV814HJyZRNOGTXAAtzkU6ffyDjG-Df_u9Deg',
    alt: 'Woman gently gliding the pink Crysglide Pad across her dry forearm',
    thumbAlt: 'Woman using pink Crysglide pad',
    fallbackLabel: 'Gentle Forearm Application (Pink)',
  },
  {
    id: 'blue-in-use',
    src: '/assets/aistudio/Metallic_Blue_Exfoliating_Device_in_Bathroom_967da28c.png',
    alt: 'Man gently gliding the blue Crysglide Pad across his dry forearm',
    thumbAlt: 'Man using blue Crysglide pad',
    fallbackLabel: 'Gentle Forearm Application (Blue)',
  },
  {
    id: 'care-guide',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrDlG8hkk5_4l4JVHmtdTV4QCvbJs1j90LdWm6rew2lLYZdD7ymRxm1T0xdCfCQ23w3psF0Di_dlYcN59Etpt2fZr1hsLF4T1yfDVkI_VMlhE1gOnMABzvypkNHmPKsV95LcHqw0pRS5XgRUkVGKYYnk-ajConbYSd65CipcMEUVHCDmpNExuUkGenowtI9VW31vL_7m2A_tGFdBywUyF-Apzfg4aER23C8H-mWHEGkTOnTheH-AlUkwafo',
    alt: 'Four-step skin prep and care guide showing Prepare Skin, Place Flat, Gentle Circular Motions, and Wipe & Moisturize',
    thumbAlt: 'Four-step skin prep and care guide',
    fallbackLabel: '4-Step Skin Prep & Care Guide',
  },
];

export const CHECKOUT_THUMB_IMAGE = {
  src: 'https://lh3.googleusercontent.com/aida/ALJJyrDu7pnH4BNomNO7AvnsqoLVcn6cu4Foa3Y6ABqjxZvTIXIwdG7bi_B4otaYAQYGMLzRfYBTxVa_qAJ6px2sBIX0I6_2sTH1XegrFfC4kBnHts1jGInAunSH61h2tf5w2t1FsFQ4Lta1o6_IbupIjmz6UiRULjr1ynoV9Quibk7a7K1HjT_ifBd51X5F_fH3Hu63c1rA3yfsOuFu6I4eI_Xs0yOyyNLJ6DmaWBALk0yBbxZTmIBrIdIbzKg',
  alt: 'Crysglide Pad, Pack of 2',
  fallbackLabel: 'Pack of 2',
};

export const CRYSGLIDE_PRODUCT = {
  id: 'crysglide-pack-2',
  name: 'Crysglide Pad, Pack of 2 (Him & Her)',
  prepaidPrice: 599,
  codPrice: 699,
  prepaidDiscount: 100,
  summary:
    'Gentle crystal-textured pad for fine arm and leg hair. ₹599 on prepaid (₹100 off) or ₹699 on Cash on Delivery.',
  specs: [
    'In the box: 2 × Crysglide Pad (colours may vary, e.g. blue and pink)',
    'Best for: Fine hair on arms and legs (not designed for thick/coarse hair or face)',
    'Usage: Clean, completely dry skin only — light circular motions, no water or cream',
    'Care & delivery: Wipe clean, dry fully · 2–7 day delivery · 24-hour return policy',
  ],
};

export const WHY_YOU_WILL_LIKE_IT = [
  {
    icon: 'group',
    title: 'Pack of 2:',
    description: 'one for him and one for her, or one for home and one for travel',
  },
  {
    icon: 'block',
    title: 'No cream, no blades, no batteries:',
    description: 'nothing to keep buying',
  },
  {
    icon: 'recycling',
    title: 'Reusable:',
    description: 'wipe clean, let it dry and use again',
  },
  {
    icon: 'backpack',
    title: 'Compact and lightweight:',
    description: 'fits in a drawer or a bag',
  },
  {
    icon: 'accessibility_new',
    title: 'For men and women:',
    description: 'made for use on arms and legs',
  },
  {
    icon: 'spa',
    title: 'Best on fine hair:',
    description: 'a light-touch option for everyday smoothing',
  },
];

export const HOW_TO_USE_STEPS = [
  { step: 'Step 1', text: 'Start with clean, completely dry skin.', fullWidth: false },
  { step: 'Step 2', text: 'Hold the pad flat against the skin.', fullWidth: false },
  {
    step: 'Step 3',
    text: "Glide gently in small circular motions with light pressure. Don't press hard.",
    fullWidth: false,
  },
  {
    step: 'Step 4',
    text: 'Stop when the area feels smooth and wipe off any residue.',
    fullWidth: false,
  },
  { step: 'Step 5', text: 'Moisturize afterwards.', fullWidth: true },
];

export const SAFETY_GUIDELINES = [
  {
    icon: 'info',
    colorClass: 'text-light-secondary',
    boldPrefix: 'Dry skin only.',
    text: ' Do not use on wet skin or with water, soap or cream.',
  },
  {
    icon: 'check_circle',
    colorClass: 'text-light-primary',
    text: 'Results vary with hair type. It works best on fine hair and is not designed for thick or coarse hair.',
  },
  {
    icon: 'check_circle',
    colorClass: 'text-light-primary',
    text: 'Patch test first on a small area.',
  },
  {
    icon: 'check_circle',
    colorClass: 'text-light-primary',
    text: 'Use light pressure. Pressing hard or over-using it can cause redness.',
  },
  {
    icon: 'warning',
    colorClass: 'text-light-secondary',
    text: 'Do not use on the face, or on broken, sunburnt or irritated skin, cuts, moles or rashes.',
  },
  {
    icon: 'medical_services',
    colorClass: 'text-light-primary',
    text: 'Stop using it if you feel irritation. If it continues, consult a doctor.',
  },
  {
    icon: 'verified_user',
    colorClass: 'text-light-primary',
    text: 'This is a personal grooming tool and is not meant to treat any skin condition.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Does it work like a razor or hair removal cream?',
    answer:
      "No. It's a gentle exfoliating pad that wears down fine hair with light, repeated glides. The result is more like a very light shave, and hair grows back normally.",
    defaultOpen: true,
  },
  {
    question: 'Is it painful?',
    answer:
      "It shouldn't be if you use light pressure on dry skin. Pressing hard may cause redness or irritation.",
    defaultOpen: false,
  },
  {
    question: 'Can men and women both use it?',
    answer: 'Yes, which is why it comes as a pack of 2.',
    defaultOpen: false,
  },
  {
    question: 'Can I use it in the shower?',
    answer: 'No. It works on dry skin only.',
    defaultOpen: false,
  },
  {
    question: 'How long does it last?',
    answer:
      "It's reusable, but the lifespan depends on how often you use it and how you care for it.",
    defaultOpen: false,
  },
];
