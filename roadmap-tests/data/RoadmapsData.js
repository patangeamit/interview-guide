export const Roadmaps = [
  {
    id: 'devops-101',
    title: 'DevOps',
    description:
      'Understand the workflow, tools, and automation behind modern DevOps.',
    contents: [
      { type: 'skill', skillId: 'linux-basics' },
      { type: 'skill', skillId: 'bash-scripting' },
      { type: 'skill', skillId: 'docker' },
      { type: 'skill', skillId: 'kubernetes' },
      {
        type: 'info',
        title: 'Best Practices',
        description: 'Learn CI/CD patterns and infrastructure as code.',
        links: [
          'https://12factor.net',
          'https://martinfowler.com/articles/continuousIntegration.html',
        ],
      },
    ],
  },
  {
    id: 'frontend-101',
    title: 'Frontend',
    description: 'Learn to build beautiful, interactive web apps from scratch.',
    contents: [
      { type: 'skill', skillId: 'html-css' },
      { type: 'skill', skillId: 'javascript' },
      { type: 'skill', skillId: 'react' },
      {
        type: 'info',
        title: 'Accessibility',
        description: 'Learn how to build inclusive websites.',
        links: ['https://www.w3.org/WAI/fundamentals/'],
      },
    ],
  },
  {
    id: 'backend-101',
    title: 'Backend',
    description:
      'Master the art of building fast, secure, and scalable server-side applications.',
    contents: [
      { type: 'skill', skillId: 'nodejs' },
      { type: 'skill', skillId: 'expressjs' },
      { type: 'skill', skillId: 'databases' },
      { type: 'skill', skillId: 'api-design' },
      {
        type: 'info',
        title: 'Security & Best Practices',
        description:
          'Learn about authentication, rate limiting, and designing stable APIs.',
        links: [
          'https://owasp.org/www-project-top-ten/',
          'https://restfulapi.net/',
        ],
      },
    ],
  },
  {
    id: 'cloud-101',
    title: 'Cloud Computing',
    description:
      'Understand how to deploy, scale, and manage applications on the cloud.',
    contents: [
      { type: 'skill', skillId: 'aws-basics' },
      { type: 'skill', skillId: 'iac-terraform' },
      { type: 'skill', skillId: 'serverless' },
      { type: 'skill', skillId: 'cloud-security' },
      {
        type: 'info',
        title: 'Cloud Architecture Patterns',
        description:
          'Learn load balancing, high availability, and cost optimization techniques.',
        links: ['https://aws.amazon.com/architecture/', 'https://azure.microsoft.com/en-us/solutions/architecture/'],
      },
    ],
  },
];
