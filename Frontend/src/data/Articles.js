// One source of truth for articles: used by the Resources page, article pages and the homepage.
// Photos go in /public/images/ (see img paths). The first article is shown as "featured".
// Sample content: replace with your own articles.
export const articles = [
  {
    slug: 'what-to-check-before-you-buy-land', t: 'What to check before you buy land', category: 'Property',
    date: '2026-11-10', mins: 6, author: 'William Law', img: '/images/article-1.jpg',
    d: 'Searches, ownership records and agreements that protect your purchase.',
    body: [
      "Buying land is usually a large and long-term commitment, so the checks you make before paying matter more than the price you negotiate. A seller's confidence is not proof of ownership.",
      'Start by confirming who owns the land and whether anyone else has an interest in it, such as a lender, a co-owner or a tenant. An official search at the land registry will show what is recorded against the title.',
      'Next, check that the land can be used for your purpose, that the boundaries match what you were shown, and that taxes and rates are paid. Put the agreed terms in a written agreement, pay through traceable channels, and keep records of every step until the transfer is registered in your name.'
    ]
  },
  {
    slug: 'writing-a-will-that-stands-up', t: 'Writing a will that stands up', category: 'Family and succession',
    date: '2026-11-03', mins: 5, author: 'Amina Hassan', img: '/images/article-2.jpg',
    d: 'The mistakes that cause wills to be challenged, and how to avoid them.',
    body: [
      'A will only helps your family if it is valid and clear. Most disputes come from wills that were unclear, out of date or signed without the proper formalities.',
      'Set out who you want to inherit, name an executor you trust, and describe your assets clearly. If you have dependants, make sure the will provides for them, because wills that leave them out can be challenged.',
      'Sign the will in front of the required witnesses, store it safely and tell your executor where it is. Review it after major life events such as marriage, the birth of a child or buying property.'
    ]
  },
  {
    slug: 'mediation-or-court', t: 'Mediation or court: choosing a path', category: 'Disputes',
    date: '2026-10-27', mins: 5, author: 'Daniel Okoye', img: '/images/article-3.jpg',
    d: 'How cost, speed and control compare for different kinds of dispute.',
    body: [
      'Court is the formal route for resolving disputes, but it is not always the quickest or the cheapest. Mediation and negotiation can settle many disputes with less cost and less damage to relationships.',
      'Mediation works best when both sides want to settle and the facts are not seriously in dispute. A neutral mediator helps the parties reach their own agreement, which can then be written down and made binding.',
      'Court may be the better choice when you need a binding decision, urgent orders or a precedent, or when the other side will not engage. An advocate can compare the likely cost, time and risk of each route before you commit.'
    ]
  },
  {
    slug: 'your-rights-when-stopped-by-police', t: 'Your rights when stopped by police', category: 'Criminal law',
    date: '2026-10-20', mins: 4, author: 'Daniel Okoye', img: '/images/article-4.jpg',
    d: 'What you can ask for, and what to say or not say.',
    body: [
      'Being stopped or arrested is stressful, and what you say and do in the first minutes can matter later. Knowing the basics helps you stay calm.',
      'Stay calm, do not resist, and ask what you are being stopped or arrested for. You generally have the right to remain silent, and to speak to an advocate and a family member before answering questions.',
      'Do not sign any statement you have not read or do not understand. Write down what happened as soon as you can and contact an advocate early. The rules differ by situation, so get advice on your own circumstances.'
    ]
  },
  {
    slug: 'data-protection-basics-for-small-businesses', t: 'Data protection basics for small businesses', category: 'Data protection',
    date: '2026-10-13', mins: 5, author: 'Amina Hassan', img: '/images/article-5.jpg',
    d: 'What counts as personal data and the first steps towards compliance.',
    body: [
      'If your business collects names, phone numbers, emails or payment details, you handle personal data, and data protection rules are likely to apply to you however small you are.',
      'Know what personal data you hold and why, collect only what you need, and tell people how you will use it in a clear privacy notice. Keep the data secure, limit who can see it, and delete it when you no longer need it.',
      'Have a plan for what to do if data is lost or stolen, including who to notify and how quickly. A short compliance review now is far cheaper than responding to a complaint or a breach later.'
    ]
  },
  {
    slug: 'how-courts-approach-child-custody', t: 'How courts approach child custody', category: "Children's law",
    date: '2026-10-06', mins: 5, author: 'Amina Hassan', img: '/images/article-6.jpg',
    d: 'The best interests of the child, and what parents can do to reach agreement.',
    body: [
      'When parents separate, decisions about where a child lives and how they spend time with each parent are guided by one principle: the best interests of the child.',
      "Courts look at the child's age and needs, their relationship with each parent, the stability of the home and, where appropriate, the child's own views. They generally prefer arrangements that keep a child in contact with both parents, unless that would put the child at risk.",
      'Agreement between parents is usually quicker and less stressful than a contested hearing. Even then, having the agreement recorded formally gives certainty and a clear route if circumstances change.'
    ]
  }
]

export const categories = [...new Set(articles.map(a => a.category))]
export const fmtDate = d => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })