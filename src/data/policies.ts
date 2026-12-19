export type PolicySlug = 'returns' | 'shipping' | 'privacy' | 'terms' | 'contact';

export const SUPPORT_EMAIL = 'ripkart.in@gmail.com';
export const BUSINESS_ADDRESS =
  'Shivaji Enclave Tagore Garden Extension, Behind shivaji college, 110027 Delhi DL, India';

export interface PolicySection {
  heading: string;
  paragraphs: string[];
}

export interface PolicyDocument {
  slug: PolicySlug;
  navLabel: string;
  title: string;
  kicker: string;
  sections: PolicySection[];
}

export const POLICY_DOCUMENTS: PolicyDocument[] = [
  {
    slug: 'returns',
    navLabel: 'Returns & Refunds',
    title: 'Returns & Refund Policy',
    kicker: 'Order support',
    sections: [
      {
        heading: 'Returns',
        paragraphs: [
          'Return eligibility depends on the items in your order.',
          'Where returns are accepted, items must be returned in the same condition they were received, unworn or unused, with tags, and in their original packaging or as otherwise indicated in the return instructions. We may reduce your refund if the item has been used, damaged, or handled more than necessary.',
          'Contact us to ask about return options and how to start a return.',
        ],
      },
      {
        heading: 'How to start a return',
        paragraphs: [
          'Whether return or cancellation requests are accepted depends on the terms above and your rights under applicable law.',
          'Contact us before returning an item.',
          'Unless we state otherwise or applicable law requires otherwise, you are responsible for return shipping costs for change-of-mind returns.',
        ],
      },
      {
        heading: 'Damages and issues',
        paragraphs: [
          'Please inspect your order when you receive it and contact us immediately if an item is defective or damaged, or if you received the wrong item.',
        ],
      },
      {
        heading: 'Exceptions and non-returnable items',
        paragraphs: [
          'Some items may not be eligible for return, as stated in the return terms above or on the product listing, website, or in-store at the time of purchase.',
          'Contact us if you have questions about whether a specific item can be returned.',
        ],
      },
      {
        heading: 'Exchanges',
        paragraphs: [
          'Contact us to ask about exchange options before returning your item.',
        ],
      },
      {
        heading: 'Refunds',
        paragraphs: [
          'We will notify you after we receive and inspect your return and let you know whether the refund was approved. If approved, you will be refunded to your original payment method, unless otherwise stated. Your bank or payment provider may need additional time to process and post the refund.',
          'If you do not see your refund within a reasonable period of time since your refund was approved, contact us.',
          'This policy does not limit any rights you may have under applicable consumer protection laws, including rights that may apply if goods are defective, not as described, not delivered within the required or agreed timeframe, or otherwise do not comply with applicable law.',
        ],
      },
      {
        heading: 'Contact',
        paragraphs: [
          `To request a cancellation, start a return, inquire about a return, ask about an exchange or report damaged items, please contact us at ${SUPPORT_EMAIL} or use the contact details in our contact information policy.`,
        ],
      },
    ],
  },
  {
    slug: 'shipping',
    navLabel: 'Shipping Policy',
    title: 'Shipping Policy',
    kicker: 'Delivery details',
    sections: [
      {
        heading: 'Overview',
        paragraphs: [
          'Thank you for shopping with Ripkart. This policy explains how we ship your order, what it costs, and what to expect after you buy.',
        ],
      },
      {
        heading: 'Order Processing',
        paragraphs: [
          'Except as otherwise stated on our website, orders will be processed as soon as possible.',
          "You'll receive a confirmation email with tracking as soon as your order ships, if the shipping method supports it.",
        ],
      },
      {
        heading: 'Shipping Methods & Delivery Times',
        paragraphs: [
          'Available shipping methods and estimated delivery times are shown at checkout. Delivery times are estimates, not guarantees, and begin once your order ships. They may be affected by carrier delays, weather, or other events outside our control.',
        ],
      },
      {
        heading: 'Shipping costs',
        paragraphs: [
          'Shipping charges are calculated at checkout based on your destination, order weight, and selected shipping method. Free standard shipping may be available on selected orders as displayed at checkout.',
        ],
      },
      {
        heading: 'Order Tracking',
        paragraphs: [
          "Once your order ships, we'll email you a confirmation with a tracking number and link, if applicable. Please note tracking information may take time to update after you receive it.",
        ],
      },
      {
        heading: 'Shipping destinations',
        paragraphs: [
          'We currently ship to India.',
          'International orders may be subject to customs duties, import taxes, fees, and customs delays. Any applicable charges collected at checkout will be shown before you complete your purchase.',
        ],
      },
      {
        heading: 'Address accuracy',
        paragraphs: [
          'Please check your shipping address at checkout. Contact us as soon as possible if you need to correct it.',
        ],
      },
      {
        heading: 'Lost, damaged, or delayed packages',
        paragraphs: [
          'If your order is lost, damaged, or delayed, contact us and we will help you work with the carrier.',
        ],
      },
      {
        heading: 'Order Changes & Cancellations',
        paragraphs: [
          "Need to change or cancel your order? Contact us as soon as possible. We may be able to accommodate changes before your order ships, but once it's in transit we're unable to modify it. Refunds for cancelled or delayed orders will be processed promptly to the original payment method where possible.",
        ],
      },
      {
        heading: 'Questions?',
        paragraphs: [
          `Contact our team at ${SUPPORT_EMAIL} or use the contact details in our contact information policy.`,
        ],
      },
    ],
  },
  {
    slug: 'privacy',
    navLabel: 'Privacy Policy',
    title: 'Privacy Policy',
    kicker: 'Last updated: December 19, 2026',
    sections: [
      {
        heading: 'Overview',
        paragraphs: [
          'Ripkart operates this store and website, including all related information, content, features, tools, products and services, in order to provide you, the customer, with a curated shopping experience (the "Services"). Ripkart is powered by Shopify, which enables us to provide the Services to you. This Privacy Policy describes how we collect, use, and disclose your personal information when you visit, use, or make a purchase or other transaction using the Services or otherwise communicate with us. If there is a conflict between our Terms of Service and this Privacy Policy, this Privacy Policy controls with respect to the collection, processing, and disclosure of your personal information.',
          'Please read this Privacy Policy carefully. By using and accessing any of the Services, you acknowledge that you have read this Privacy Policy and understand the collection, use, and disclosure of your information as described in this Privacy Policy.',
        ],
      },
      {
        heading: 'Personal Information We Collect or Process',
        paragraphs: [
          'When we use the term "personal information," we are referring to information that identifies or can reasonably be linked to you or another person. Personal information does not include information that is collected anonymously or that has been de-identified, so that it cannot identify or be reasonably linked to you. We may collect or process the following categories of personal information, including inferences drawn from this personal information, depending on how you interact with the Services, where you live, and as permitted or required by applicable law:',
          'Contact details including your name, address, billing address, shipping address, phone number, and email address.',
          'Financial information including credit card, debit card, and financial account numbers, payment card information, financial account information, transaction details, form of payment, payment confirmation and other payment details.',
          'Account information including your username, password, security questions, preferences and settings.',
          'Transaction information including the items you view, put in your cart, add to your wishlist, or purchase, return, exchange or cancel and your past transactions.',
          'Communications with us including the information you include in communications with us, for example, when sending a customer support inquiry.',
          'Device information including information about your device, browser, or network connection, your IP address, and other unique identifiers.',
          'Usage information including information regarding your interaction with the Services, including how and when you interact with or navigate the Services.',
        ],
      },
      {
        heading: 'Personal Information Sources',
        paragraphs: [
          'We may collect personal information from the following sources:',
          'Directly from you including when you create an account, visit or use the Services, communicate with us, or otherwise provide us with your personal information;',
          'Automatically through the Services including from your device when you use our products or services or visit our websites, and through the use of cookies and similar technologies;',
          'From our service providers including when we engage them to enable certain technology and when they collect or process your personal information on our behalf;',
          'From our partners or other third parties.',
        ],
      },
      {
        heading: 'How We Use Your Personal Information',
        paragraphs: [
          'Depending on how you interact with us or which of the Services you use, we may use personal information for the following purposes:',
          'Provide, Tailor, and Improve the Services. We use your personal information to provide you with the Services, including to perform our contract with you, to process your payments, to fulfill your orders, to remember your preferences and items you are interested in, to send notifications to you related to your account, to process purchases, returns, exchanges or other transactions, to create, maintain and otherwise manage your account, to arrange for shipping, to facilitate any returns and exchanges, to enable you to post reviews, and to create a customized shopping experience for you, such as recommending products related to your purchases. This may include using your personal information to better tailor and improve the Services.',
          'Marketing and Advertising. We use your personal information for marketing and promotional purposes, such as to send marketing, advertising and promotional communications by email, text message or postal mail, and to show you online advertisements for products or services on the Services or other websites, including based on items you previously have purchased or added to your cart and other activity on the Services.',
          'Security and Fraud Prevention. We use your personal information to authenticate your account, to provide a secure payment and shopping experience, detect, investigate or take action regarding possible fraudulent, illegal, unsafe, or malicious activity, protect public safety, and to secure our services. If you choose to use the Services and register an account, you are responsible for keeping your account credentials safe. We highly recommend that you do not share your username, password or other access details with anyone else.',
          'Communicating with You. We use your personal information to provide you with customer support, to be responsive to you, to provide effective services to you and to maintain our business relationship with you.',
          'Legal Reasons. We use your personal information to comply with applicable law or respond to valid legal process, including requests from law enforcement or government agencies, to investigate or participate in civil discovery, potential or actual litigation, or other adversarial legal proceedings, and to enforce or investigate potential violations of our terms or policies.',
          'Text Messaging. If you sign up to receive text messages from us, we will use your mobile phone number to send you text messages in accordance with the consent you provided. Unless otherwise set forth in the applicable consent disclosure, all consents obtained by Ripkart for sending text messages (e.g., SMS, MMS, RCS) shall be specific to text messages sent by or on behalf of Ripkart and the relevant services. We do not sell, rent, or share your SMS opt-in consent with third parties, except with providers that help us operate our text messaging program. Those providers may use your consent records to administer the program on behalf of the businesses covered by your consent, not as consent for their own SMS marketing.',
        ],
      },
      {
        heading: 'How We Disclose Personal Information',
        paragraphs: [
          'In certain circumstances, we may disclose your personal information to third parties for legitimate purposes subject to this Privacy Policy. Such circumstances may include:',
          'With Shopify, vendors and other third parties who perform services on our behalf (e.g. IT management, payment processing, data analytics, customer support, cloud storage, fulfillment and shipping).',
          'With business and marketing partners to provide marketing services and advertise to you. For example, we use Shopify to support personalized advertising with third-party services based on your online activity with different merchants and websites. Our business and marketing partners will use your information in accordance with their own privacy notices. Depending on where you reside, you may have a right to direct us not to share information about you to show you targeted advertisements and marketing based on your online activity with different merchants and websites.',
          'When you direct, request us or otherwise consent to our disclosure of certain information to third parties, such as to ship you products or through your use of social media widgets or login integrations.',
          'With our affiliates or otherwise within our corporate group.',
          'In connection with a business transaction such as a merger or bankruptcy, to comply with any applicable legal obligations (including to respond to subpoenas, search warrants and similar requests), to enforce any applicable terms of service or policies, and to protect or defend the Services, our rights, and the rights of our users or others.',
        ],
      },
      {
        heading: 'Relationship with Shopify',
        paragraphs: [
          'The Services are hosted by Shopify, which collects and processes personal information about your access to and use of the Services in order to provide and improve the Services for you. Information you submit to the Services will be transmitted to and shared with Shopify as well as third parties that may be located in countries other than where you reside, in order to provide and improve the Services for you. In addition, to help protect, grow, and improve our business, we use certain Shopify enhanced features that incorporate data and information obtained from your interactions with our Store, along with other merchants and with Shopify. To provide these enhanced features, Shopify may make use of personal information collected about your interactions with our store, along with other merchants, and with Shopify. In these circumstances, Shopify is responsible for the processing of your personal information, including for responding to your requests to exercise your rights over use of your personal information for these purposes. To learn more about how Shopify uses your personal information and any rights you may have, you can visit the Shopify Consumer Privacy Policy. Depending on where you live, you may exercise certain rights with respect to your personal information here: https://privacy.shopify.com/en.',
        ],
      },
      {
        heading: 'Third Party Websites and Links',
        paragraphs: [
          'The Services may provide links to websites or other online platforms operated by third parties. If you follow links to sites not affiliated or controlled by us, you should review their privacy and security policies and other terms and conditions. We do not guarantee and are not responsible for the privacy or security of such sites, including the accuracy, completeness, or reliability of information found on these sites. Information you provide on public or semi-public venues, including information you share on third-party social networking platforms may also be viewable by other users of the Services and/or users of those third-party platforms without limitation as to its use by us or by a third party. Our inclusion of such links does not, by itself, imply any endorsement of the content on such platforms or of their owners or operators, except as disclosed on the Services.',
        ],
      },
      {
        heading: "Children's Data",
        paragraphs: [
          'The Services are not intended to be used by children, and we do not knowingly collect any personal information about children under the age of majority in your jurisdiction. If you are the parent or guardian of a child who has provided us with their personal information, you may contact us using the contact details set out below to request that it be deleted. As of the Effective Date of this Privacy Policy, we do not have actual knowledge that we "share" or "sell" (as those terms are defined in applicable law) personal information of individuals under 16 years of age.',
        ],
      },
      {
        heading: 'Security and Retention of Your Information',
        paragraphs: [
          'Please be aware that no security measures are perfect or impenetrable, and we cannot guarantee "perfect security." In addition, any information you send to us may not be secure while in transit. We recommend that you do not use unsecure channels to communicate sensitive or confidential information to us.',
          'How long we retain your personal information depends on different factors, such as whether we need the information to maintain your account, to provide you with Services, comply with legal obligations, resolve disputes or enforce other applicable contracts and policies.',
        ],
      },
      {
        heading: 'Your Rights and Choices',
        paragraphs: [
          'Depending on where you live, you may have some or all of the rights listed below in relation to your personal information. However, these rights are not absolute, may apply only in certain circumstances and, in certain cases, we may decline your request as permitted by law.',
          'Right to Access / Know. You may have a right to request access to personal information that we hold about you.',
          'Right to Delete. You may have a right to request that we delete personal information we maintain about you.',
          'Right to Correct. You may have a right to request that we correct inaccurate personal information we maintain about you.',
          'Right of Portability. You may have a right to receive a copy of the personal information we hold about you and to request that we transfer it to a third party, in certain circumstances and with certain exceptions.',
          'Managing Communication Preferences. We may send you promotional emails, and you may opt out of receiving these at any time by using the unsubscribe option displayed in our emails to you. If you opt out, we may still send you non-promotional emails, such as those about your account or orders that you have made.',
          'You may exercise any of these rights where indicated on the Services or by contacting us using the contact details provided below. To learn more about how Shopify uses your personal information and any rights you may have, including rights related to data processed by Shopify, you can visit https://privacy.shopify.com/en.',
          'We will not discriminate against you for exercising any of these rights. We may need to verify your identity before we can process your requests, as permitted or required under applicable law. In accordance with applicable laws, you may designate an authorized agent to make requests on your behalf to exercise your rights. Before accepting such a request from an agent, we will require that the agent provide proof you have authorized them to act on your behalf, and we may need you to verify your identity directly with us. We will respond to your request in a timely manner as required under applicable law.',
        ],
      },
      {
        heading: 'Complaints',
        paragraphs: [
          'If you have complaints about how we process your personal information, please contact us using the contact details provided below. Depending on where you live, you may have the right to appeal our decision by contacting us using the contact details set out below, or lodge your complaint with your local data protection authority.',
        ],
      },
      {
        heading: 'International Transfers',
        paragraphs: [
          'Please note that we may transfer, store and process your personal information outside the country you live in.',
          "If we transfer your personal information out of the European Economic Area or the United Kingdom, we will rely on recognized transfer mechanisms like the European Commission's Standard Contractual Clauses, or any equivalent contracts issued by the relevant competent authority of the UK, as relevant, unless the data transfer is to a country that has been determined to provide an adequate level of protection.",
        ],
      },
      {
        heading: 'Changes to This Privacy Policy',
        paragraphs: [
          'We may update this Privacy Policy from time to time, including to reflect changes to our practices or for other operational, legal, or regulatory reasons. We will post the revised Privacy Policy on this website, update the "Last updated" date and provide notice as required by applicable law.',
        ],
      },
      {
        heading: 'Contact',
        paragraphs: [
          `Should you have any questions about our privacy practices or this Privacy Policy, or if you would like to exercise any of the rights available to you, please email us at ${SUPPORT_EMAIL}. You can find our other contact details on our contact information policy.`,
        ],
      },
    ],
  },
  {
    slug: 'terms',
    navLabel: 'Terms of Service',
    title: 'Terms of Service',
    kicker: 'Ripkart legal terms',
    sections: [
      {
        heading: 'Overview',
        paragraphs: [
          'Welcome to Ripkart! The terms "we", "us" and "our" refer to Ripkart. Ripkart operates this store and website, including all related information, content, features, tools, products and services in order to provide you, the customer, with a curated shopping experience (the "Services"). Ripkart is powered by Shopify Inc., Shopify Commerce Singapore Pte. Ltd or Shopify International Limited, depending on where Ripkart is located, which enables us to provide the Services to you.',
          'The below terms and conditions, together with any policies referenced herein (these "Terms of Service") describe your rights and responsibilities when you use the Services. Please read these Terms of Service carefully, as they include important information about your legal rights and cover areas such as warranty disclaimers and limitations of liability.',
          'By visiting, interacting with or using our Services, you agree to be bound by these Terms of Service and our privacy policy. If you do not agree to these Terms of Service or Privacy Policy, you should not use or access our Services. These Terms of Service do not limit any rights you may have under applicable consumer protection laws or any other non-waivable statutory rights.',
        ],
      },
      {
        heading: '1. Access and account',
        paragraphs: [
          'By agreeing to these Terms of Service, you represent that you are at least the age of majority in your state or province of residence, and you have given us your consent to allow any of your minor dependents to use the Services on devices you own, purchase or manage. To use the Services, including accessing or browsing our online stores or purchasing any of the products or services we offer, you may be asked to provide certain information, such as your email address, billing, payment, and shipping information. You represent and warrant that all the information you provide in our stores is correct, current and complete and that you have all rights necessary to provide this information. You are solely responsible for maintaining the security of your account credentials and for all of your account activity. You may not transfer, sell, assign, or license your account to any other person.',
        ],
      },
      {
        heading: '2. Our products',
        paragraphs: [
          'We have made every effort to provide an accurate representation of our products and services in our online stores. However, please note that colors or product appearance may differ from how they may appear on your screen due to the type of device you use to access the store and your device settings and configuration. We do not warrant that the appearance or quality of any products or services purchased by you will meet your expectations or be the same as depicted or rendered in our online stores. All descriptions of products are subject to change at any time without notice at our sole discretion. We reserve the right to discontinue any product at any time and may limit the quantities of any products that we offer to any person, geographic region or jurisdiction, on a case-by-case basis.',
        ],
      },
      {
        heading: '3. Orders',
        paragraphs: [
          'When you place an order, you are making an offer to purchase and authorize us and our payment processors to charge your selected payment method for the total amount of your order. Ripkart reserves the right to accept or decline your order for any reason at its discretion, subject to applicable law. Your order is not accepted until Ripkart confirms acceptance. We must receive and process your payment before your order is accepted. Please review your order carefully before submitting, as Ripkart may be unable to accommodate cancellation requests after an order is accepted. In the event that we do not accept, make a change to, or cancel an order, we may attempt to notify you by contacting the e-mail, billing address, and/or phone number provided at the time the order was made. Your purchases are subject to return or exchange solely in accordance with our return and refund policy. This does not limit any rights you may have under applicable law. You represent and warrant that your purchases are for your own personal or household use and not for commercial resale or export.',
        ],
      },
      {
        heading: '4. Prices and billing',
        paragraphs: [
          'Prices, discounts and promotions are subject to change without notice. The price charged for a product or service will be the price in effect at the time the order is placed and will be set out in your order confirmation email. Unless otherwise expressly stated, posted prices do not include taxes, shipping, handling, customs or import charges. Prices posted in our online stores may be different from prices offered in physical stores or in online or other stores operated by third parties. We may offer, from time to time, promotions on the Services that may affect pricing and that are governed by terms and conditions separate from these Terms of Service. If there is a conflict between the terms for a promotion and these Terms of Service, the promotion terms will govern. You agree to provide current, complete and accurate purchase, payment and account information for all purchases made at our stores. You agree to promptly update your account and other information, including your email address, credit card numbers and expiration dates, so that we can complete your transactions and contact you as needed. You represent and warrant that (1) you are authorized to use the payment method you provide, (2) that the information you provide for such payment method is true, correct and complete, (3) charges incurred by you will be honored by the provider of your payment method, and (4) you will pay charges incurred by you at the posted prices, including shipping and handling charges and all applicable taxes, if any.',
        ],
      },
      {
        heading: '5. Shipping and delivery',
        paragraphs: [
          'Except as otherwise stated, we are not liable for shipping and delivery delays. All delivery times are estimates only and are not guaranteed. We are not responsible for delays caused by shipping carriers, customs processing, or events outside our control. To the fullest extent permitted by applicable law, title and risk of loss pass to you when we transfer products to the carrier, unless applicable law provides otherwise. We are not responsible for delays or failures caused by events beyond our reasonable control, including carrier or customs delays, natural disasters, severe weather, labor disputes, supply shortages, utility or telecommunications outages, cyber incidents, governmental actions, or other similar events. See our shipping policy for more details.',
        ],
      },
      {
        heading: '6. Intellectual property',
        paragraphs: [
          "Our Services, including but not limited to all trademarks, brands, text, images, graphics, product reviews, video, and audio are owned by Ripkart, its affiliates or licensors and are protected by U.S. and foreign trademark, copyright and other intellectual property laws. Similarly, the product listings are managed and owned by Ripkart. The purchase or delivery of any product does not grant or confer any intellectual property rights, including any patent, copyright, trademark, or other proprietary right, in or to the product, its design, software, or underlying technology. All such rights remain exclusively with Ripkart or the original rights holder. These Terms permit you to use the Services for your personal, non-commercial use only. You must not reproduce, distribute, modify, create derivative works of, publicly display, publicly perform, republish, download, store, or transmit any of the material on the Services without our prior written consent. Except as expressly provided herein, nothing in these Terms of Service grants or shall be construed as granting a license or other rights to you under any patent, trademark, copyright, or other intellectual property of Ripkart, Shopify or any third party. Unauthorized use of the Services may violate applicable intellectual property or other laws. All rights not expressly granted herein are reserved by Ripkart. Ripkart's names, logos, product and service names, designs, and slogans are trademarks of Ripkart or its affiliates or licensors. You must not use such trademarks without the prior written permission of Ripkart. Shopify's name, logo, product and service names, designs and slogans are trademarks of Shopify. All other names, logos, product and service names, designs, and slogans on the Services are the trademarks of their respective owners.",
        ],
      },
      {
        heading: '7. Optional tools',
        paragraphs: [
          'You may be provided with access to customer tools offered by third parties as part of the Services, which we neither monitor nor have any control nor input. You acknowledge and agree that we provide access to such tools "as is" and "as available" without any warranties, representations or conditions of any kind and without any endorsement. We shall have no liability whatsoever arising from or relating to your use of optional third-party tools. Any use by you of the optional tools offered through the site is entirely at your own risk and discretion and you should ensure that you are familiar with and approve of the terms on which tools are provided by the relevant third-party provider(s). We may also, in the future, offer new features through the Services (including the release of new tools and resources). Such new features shall also be deemed part of the Services and are subject to these Terms of Service.',
        ],
      },
      {
        heading: '8. Third-party links',
        paragraphs: [
          "The Services may contain materials and hyperlinks to websites provided or operated by third parties (including any embedded third party functionality). We are not responsible for examining or evaluating the content or accuracy of any third-party materials or websites you choose to access. If you decide to leave the Services to access these materials or third party sites, you do so at your own risk. We are not liable for any harm or damages related to your access to any third-party websites, or your purchase or use of any products, services, resources, or content on any third-party websites. Please review carefully the third-party's policies and practices and make sure you understand them before you engage in any transaction. Complaints, claims, concerns, or questions regarding third-party products and services should be directed to the third-party.",
        ],
      },
      {
        heading: '9. Relationship with Shopify',
        paragraphs: [
          "Ripkart is powered by Shopify, which enables us to provide the Services to you. When you use the Services, your device communicates with Shopify's systems to deliver the Services. Section 10 explains how Shopify uses and processes information from these interactions. However, any sales and purchases you make in our Store are made directly with Ripkart. By using the Services, you acknowledge and agree that Shopify is not responsible for any aspect of any sales between you and Ripkart, including any injury, damage, or loss resulting from purchased products and services. You hereby expressly release Shopify and its affiliates from all claims, damages, and liabilities arising from or related to your purchases and transactions with Ripkart.",
        ],
      },
      {
        heading: '10. Privacy policy',
        paragraphs: [
          "Our privacy policy explains how we may collect, use, and disclose certain personal information from your use of the Services. By using the Services, you acknowledge that you have read this privacy policy. Because the Services are hosted by Shopify, as you browse and interact with the Services, Shopify collects, uses, processes, and stores personal information about your access to and use of the Services, including information about your transaction. Shopify may use this information for purposes including but not limited to providing, securing, and improving the Services; processing transactions; and helping prevent fraud on this website and on other websites that are powered by Shopify. Information collected when you visit or use the Services, including information collected automatically about your browsing activity, will be transmitted to and shared with Shopify as well as third parties that may be located in other countries than where you reside, in order to provide services to you. Review our privacy policy and Shopify's privacy policy for more details on how we, Shopify, and our partners use your personal information.",
        ],
      },
      {
        heading: '11. Feedback',
        paragraphs: [
          'If you submit, upload, post, email, or otherwise transmit any ideas, suggestions, feedback, reviews, proposals, plans, or other content (collectively, "Feedback"), you grant us a perpetual, worldwide, sublicensable, royalty-free license to use, reproduce, modify, publish, distribute and display such Feedback in any medium for any purpose, including for commercial use. We may, for example, use our rights under this license to operate, provide, evaluate, enhance, improve and promote the Services and to perform our obligations and exercise our rights under the Terms of Service. You also represent and warrant that: (1) you own or have all necessary rights to all Feedback; (2) you have disclosed any compensation or incentives received in connection with your submission of Feedback; and (3) your Feedback will comply with these Terms of Service. We are and shall be under no obligation (a) to maintain your Feedback in confidence; (b) to pay compensation for your Feedback; or (c) to respond to your Feedback. We may, but have no obligation to, monitor, edit or remove Feedback that we determine in our sole discretion to be unlawful, offensive, threatening, libelous, defamatory, pornographic, obscene or otherwise objectionable or violates any party\'s intellectual property or these Terms of Service. You agree that your Feedback will not violate any right of any third-party, including copyright, trademark, privacy, personality or other personal or proprietary right. You further agree that your Feedback will not contain libelous or otherwise unlawful, abusive or obscene Feedback, or contain any computer virus or other malware that could in any way affect the operation of the Services or any related website. You may not use a false email address, pretend to be someone other than yourself, or otherwise mislead us or third-parties as to the origin of any Feedback. You are solely responsible for any Feedback you make and its accuracy. We take no responsibility and assume no liability for any Feedback posted by you or any third-party.',
        ],
      },
      {
        heading: '12. Errors, inaccuracies and omissions',
        paragraphs: [
          'Occasionally there may be information on or in the Services that contain typographical errors, inaccuracies or omissions that may relate to product descriptions, pricing, promotions, offers, product shipping charges, transit times and availability. We reserve the right to correct errors, inaccuracies, or omissions, and to change or update information or cancel orders if information is inaccurate, including after an order is submitted. If we cancel an order after payment has been collected, we will issue any refund required by applicable law.',
        ],
      },
      {
        heading: '13. Prohibited uses',
        paragraphs: [
          "13.1 You may access and use the Services for lawful purposes only. You may not access or use the Services, directly or indirectly: (a) for any unlawful or malicious purpose; (b) to violate any international, federal, provincial or state regulations, rules, laws, or local ordinances; (c) to infringe upon or violate our intellectual property rights or the intellectual property rights of others; (d) to harass, abuse, insult, harm, defame, slander, disparage, intimidate, or harm any of our employees or any other person; (e) to transmit false or misleading information; (f) to send, knowingly receive, upload, download, use, or re-use any material that does not comply with the these Terms of Service; (g) to transmit, or procure the sending of, any advertising or promotional material, including any \"junk mail,\" \"chain letter,\" \"spam,\" or any other similar solicitation; (h) to impersonate or attempt to impersonate any other person or entity; or (i) to engage in any other conduct that restricts or inhibits anyone's use or enjoyment of the Services, or which, as determined by us, may harm Ripkart, Shopify or users of the Services, or expose them to liability.",
          '13.2 In addition, you agree not to: (a) upload or transmit viruses or any other type of malicious code that will or may be used in any way that will affect the functionality or operation of the Services; (b) reproduce, duplicate, copy, extract, sell, resell or exploit any portion of the Services; (c) collect or track the personal information of others; (d) spam, phish, pharm, or pretext the services; (e) use any robot, spider, scraping, data gathering and extraction tools, automatic devices or processes, AI tools (such as agentic AI) or automated or manual means to access the Services; or (f) interfere with, bypass, or circumvent the security or authorization features, robot exclusion headers, or other measures we employ to restrict access to the Services. We reserve the right to suspend, disable, or terminate your account at any time, without notice, if we determine that you have violated any part of these Terms.',
        ],
      },
      {
        heading: '14. Agents',
        paragraphs: [
          '14.1 This section ("Agent Terms") applies if you use, allow, enable, or cause the deployment of an Agent to access, use, or interact with any Services. "Agent" means any software or service that takes autonomous or semi-autonomous action on behalf of, or at the instruction of, any person or entity and that can be executed on behalf of or using a person\'s device, without direct supervision.',
          '14.2 No Agent may access, use, or interact with Services unless, at all times, it identifies itself and operates in strict accordance with the requirements in section 14.4 below. In addition, no Agent may access, use, or interact with Services if we have requested that the Agent refrain from accessing, using, or interacting with any service.',
          '14.3 We may limit, including by technical measures, whether and how any Agent accesses, uses, and interacts with Services.',
          '14.4 Agents must: (a) in all HTTP/HTTPS requests, identify that the request is from an Agent and disclose the name of the Agent by including the following in the request\'s user agent string: "Agent/[agent name]"; (b) not conceal or obfuscate that any access, use, or interactions are from an Agent, such as by (i) mimicking human behavior and interaction patterns, or (ii) completing or circumventing CAPTCHAs or measures intended to distinguish computer use from humans, (c) respond truthfully to any question or prompt seeking to determine if interactions are coming from a human or a computer, (d) not circumvent or otherwise avoid any measure intended to block, limit, modify, or control whether and how Agents access, use, or interact with the Services.',
        ],
      },
      {
        heading: '15. Termination',
        paragraphs: [
          'We may terminate this agreement or your access to the Services (or any part thereof) in our sole discretion at any time without notice, and you will remain liable for all amounts due up to and including the date of termination. The following sections will continue to apply following any termination: Intellectual property, Feedback, Termination, Disclaimer of warranties, Limitation of liability, Indemnification, Severability, Waiver; entire agreement, Assignment, Governing law, Privacy policy, and any other provisions that by their nature should survive termination.',
        ],
      },
      {
        heading: '16. Disclaimer of warranties',
        paragraphs: [
          'The information presented on or through the Services is made available solely for general information purposes. We do not warrant the accuracy, completeness, or usefulness of this information. Any reliance you place on such information is strictly at your own risk. We disclaim all liability and responsibility arising from any reliance placed on such materials by you or any other visitor to the Services, or by anyone who may be informed of any of its contents.',
          "EXCEPT AS EXPRESSLY STATED BY Ripkart, THE SERVICES AND ALL PRODUCTS OFFERED THROUGH THE SERVICES ARE PROVIDED 'AS IS' AND 'AS AVAILABLE' FOR YOUR USE, WITHOUT ANY REPRESENTATION, WARRANTIES OR CONDITIONS OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING ALL IMPLIED WARRANTIES OR CONDITIONS OF MERCHANTABILITY, MERCHANTABLE QUALITY, FITNESS FOR A PARTICULAR PURPOSE, DURABILITY, TITLE, AND NON-INFRINGEMENT. WE DO NOT GUARANTEE, REPRESENT OR WARRANT THAT YOUR USE OF THE SERVICES WILL BE UNINTERRUPTED, TIMELY, SECURE OR ERROR-FREE. SOME JURISDICTIONS LIMIT OR DO NOT ALLOW THE DISCLAIMER OF IMPLIED OR OTHER WARRANTIES SO THE ABOVE DISCLAIMER MAY NOT APPLY TO YOU.",
        ],
      },
      {
        heading: '17. Limitation of liability',
        paragraphs: [
          'TO THE FULLEST EXTENT PROVIDED BY LAW, IN NO CASE SHALL Ripkart, OUR PARTNERS, DIRECTORS, OFFICERS, EMPLOYEES, AFFILIATES, AGENTS, CONTRACTORS, SERVICE PROVIDERS OR LICENSORS, OR THOSE OF SHOPIFY AND ITS AFFILIATES, BE LIABLE FOR ANY INJURY, LOSS, CLAIM, OR ANY DIRECT, INDIRECT, INCIDENTAL, PUNITIVE, SPECIAL, OR CONSEQUENTIAL DAMAGES OF ANY KIND, INCLUDING, WITHOUT LIMITATION, LOST PROFITS, LOST REVENUE, LOST SAVINGS, LOSS OF DATA, REPLACEMENT COSTS, OR ANY SIMILAR DAMAGES, WHETHER BASED IN CONTRACT, TORT (INCLUDING NEGLIGENCE), STRICT LIABILITY OR OTHERWISE, ARISING FROM YOUR USE OF ANY OF THE SERVICES OR ANY PRODUCTS PROCURED USING THE SERVICES, OR FOR ANY OTHER CLAIM RELATED IN ANY WAY TO YOUR USE OF THE SERVICES OR ANY PRODUCT, INCLUDING, BUT NOT LIMITED TO, ANY ERRORS OR OMISSIONS IN ANY CONTENT, OR ANY LOSS OR DAMAGE OF ANY KIND INCURRED AS A RESULT OF THE USE OF THE SERVICES OR ANY CONTENT (OR PRODUCT) POSTED, TRANSMITTED, OR OTHERWISE MADE AVAILABLE VIA THE SERVICES, EVEN IF ADVISED OF THEIR POSSIBILITY. NOTHING IN THESE TERMS OF SERVICE EXCLUDES OR LIMITS LIABILITY THAT CANNOT BE EXCLUDED OR LIMITED UNDER APPLICABLE LAW.',
        ],
      },
      {
        heading: '18. Indemnification',
        paragraphs: [
          "You agree to indemnify, defend and hold harmless Ripkart, Shopify, and our affiliates, partners, officers, directors, employees, agents, contractors, licensors, and service providers from any losses, damages, liabilities or claims, including reasonable attorneys' fees, payable to any third party due to or arising out of (1) your breach of these Terms of Service or the documents they incorporate by reference, (2) your violation of any law or the rights of a third party, or (3) your access to and use of the Services. We will notify you of any indemnifiable claim, provided that a failure to promptly notify will not relieve you of your obligations unless you are materially prejudiced. We may control the defense and settlement of such claim at your expense, including choice of counsel, but will not settle any claim requiring non-monetary obligations from you without your consent (not to be unreasonably withheld). You will cooperate in the defense of indemnified claims, including by providing relevant documents.",
        ],
      },
      {
        heading: '19. Severability',
        paragraphs: [
          'In the event that any provision of these Terms of Service is determined to be unlawful, void or unenforceable, such provision shall nonetheless be enforceable to the fullest extent permitted by applicable law, and the unenforceable portion shall be deemed to be severed from these Terms of Service, such determination shall not affect the validity and enforceability of any other remaining provisions. Nothing in these Terms limits any rights you may have under applicable consumer protection laws or other laws that cannot be waived by contract. If any part of these Terms conflicts with those rights, those rights will apply.',
        ],
      },
      {
        heading: '20. Waiver; entire agreement',
        paragraphs: [
          'The failure of us to exercise or enforce any right or provision of these Terms of Service shall not constitute a waiver of such right or provision. These Terms of Service and any policies or operating rules posted by us on this site or in respect to the Service constitutes the entire agreement and understanding between you and us and governs your use of the Service, superseding any prior or contemporaneous agreements, communications and proposals, whether oral or written, between you and us (including, but not limited to, any prior versions of the Terms of Service). Any ambiguities in the interpretation of these Terms of Service shall not be construed against the drafting party.',
        ],
      },
      {
        heading: '21. Assignment',
        paragraphs: [
          'You may not delegate, transfer or assign this Agreement or any of your rights or obligations under these Terms without our prior written consent, and any such attempt will be null and void. We may transfer, assign, or delegate these Terms and our rights and obligations without consent or notice to you.',
        ],
      },
      {
        heading: '22. Governing law',
        paragraphs: [
          'These Terms are governed by the laws of the jurisdiction where Ripkart is headquartered or incorporated, without regard to conflict-of-law principles. You and Ripkart consent to the jurisdiction and venue of the courts located in that jurisdiction, except where prohibited by applicable law. You and Ripkart consent to venue and personal jurisdiction in such courts. Nothing in this section limits any rights you may have to bring claims in your local courts or rely on mandatory laws that apply in your place of residence.',
        ],
      },
      {
        heading: '23. Translations',
        paragraphs: [
          'The Terms of Service may be available in languages other than English. To the extent of any inconsistencies or conflicts between these English Terms of Service and Terms of Service available in another language, the most current English version of the Terms of Service will prevail. Any disputes arising out of these Terms of Service will be resolved in English unless otherwise determined by Ripkart (acting in its sole discretion) or as required by applicable law.',
        ],
      },
      {
        heading: '24. Headings',
        paragraphs: [
          'The headings used in this agreement are included for convenience only and will not limit or otherwise affect these Terms.',
        ],
      },
      {
        heading: '25. Electronic communications',
        paragraphs: [
          'By using the Services or placing an order, you agree that we may send you transactional and service-related communications electronically, including by email, in-account notice, or posting on the Services. These communications may relate to your orders, account, purchases, returns, these Terms of Service, or other Services-related matters. You are responsible for keeping your contact information current.',
        ],
      },
      {
        heading: '26. Changes to Terms of Service',
        paragraphs: [
          'You can review the most current version of the Terms of Service at any time on this page.',
          'We reserve the right, in our sole discretion, to update, change, or replace any part of these Terms of Service by posting updates and changes to our website. It is your responsibility to check our website periodically for changes. We will notify you of any material changes to these Terms of Service in accordance with applicable law, and such changes will be effective on the date specified in the notice. Your continued use of or access to the Services following the posting of any changes to these Terms of Service constitutes acceptance of those changes.',
        ],
      },
      {
        heading: '27. Contact information',
        paragraphs: [
          `Questions about the Terms of Service should be sent to us at ${SUPPORT_EMAIL}.`,
          'Our contact information is posted in our contact information policy.',
        ],
      },
    ],
  },
  {
    slug: 'contact',
    navLabel: 'Contact Us',
    title: 'Contact Information',
    kicker: 'Get in touch',
    sections: [
      {
        heading: 'Merchant & Support Details',
        paragraphs: [
          'Merchant Name: Ripkart',
          `Customer Support Contact: ${SUPPORT_EMAIL}`,
          `Business address: ${BUSINESS_ADDRESS}`,
        ],
      },
      {
        heading: 'Order help tips',
        paragraphs: [
          'When emailing about an existing order, please include your order number and the email or phone number used at checkout so we can locate your order faster.',
        ],
      },
    ],
  },
];

export function isPolicySlug(value: string): value is PolicySlug {
  return POLICY_DOCUMENTS.some((doc) => doc.slug === value);
}

export function getPolicyDocument(slug: PolicySlug): PolicyDocument {
  return POLICY_DOCUMENTS.find((doc) => doc.slug === slug) ?? POLICY_DOCUMENTS[0];
}
