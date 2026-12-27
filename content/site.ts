/** Everything personal that is not a project or an article lives here. */
export const site = {
  name: 'Your Name',
  role: 'Software engineer',
  description: 'Portfolio of Your Name, a software engineer building calm, dependable products for the web.',

  headline: 'I build software that stays out of the way.',
  intro:
    'I’m a software engineer who works across the stack, mostly on tools people keep open all day. I care about fast pages, plain language and code the next person can follow.',

  about: [
    'I started out making small websites for people I knew, and learned early that the hard part is rarely the code. It’s finding out what someone is trying to get done, then removing everything that isn’t that.',
    'Since then I’ve worked on scheduling tools, billing systems and developer infrastructure. I’m happiest on small teams, close to the people using what we make, where the same person can sketch a screen, design the table behind it and be there when it ships.',
    'I write to think. Most projects I work on start as a page of prose, and some of those pages end up in the writing section here.',
    'Away from the keyboard you’ll find me on a long walk, usually with a notebook and no particular route.',
  ],

  skills: [
    { group: 'Languages', items: ['TypeScript', 'Go', 'SQL', 'Python'] },
    { group: 'Front end', items: ['React', 'Next.js', 'React Native', 'CSS', 'D3'] },
    { group: 'Back end', items: ['Node.js', 'PostgreSQL', 'SQLite', 'Redis'] },
    { group: 'Practice', items: ['Accessibility', 'Performance', 'Testing', 'Technical writing'] },
  ],

  email: 'hello@example.com',
  /**
   * URL that accepts the contact form as a JSON POST (Formspree, Basin, your own function).
   * While empty, submitting opens a pre-filled message in the visitor's mail app instead.
   */
  formEndpoint: '',

  social: [
    { label: 'GitHub', url: 'https://github.com/' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/' },
    { label: 'Twitter', url: 'https://x.com/' },
  ],
};
