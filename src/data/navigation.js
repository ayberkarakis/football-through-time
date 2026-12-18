// Single source of truth for the site's pages. Used by the navbar, footer and home page.
// `icon` is the name of a Lucide icon (mapped in components/home/Contents.jsx).
export const navItems = [
  {
    to: '/timeline',
    label: 'Timeline',
    icon: 'History',
    description: 'Milestones from ancient ball games to VAR.',
  },
  {
    to: '/world',
    label: 'Around the World',
    icon: 'Globe',
    description: 'How the game took root in different countries.',
  },
  {
    to: '/society',
    label: 'Society',
    icon: 'Users',
    description: 'Identity, politics, class, gender and globalization.',
  },
  {
    to: '/technology',
    label: 'Technology',
    icon: 'Cpu',
    description: 'Television, VAR, analytics and digital media.',
  },
  {
    to: '/quiz',
    label: 'Quiz',
    icon: 'Trophy',
    description: 'Test what you have learned.',
  },
  {
    to: '/sources',
    label: 'Sources',
    icon: 'BookOpen',
    description: 'APA references and image credits.',
  },
]
