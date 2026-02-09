export const pageTitleMessages = {
  authorization: 'Authorization',
  main: 'Fun Chat',
  notFound: '404',
};

export const inputMessages = {
  userPlaceholder: 'Enter username',
  passwordPlaceholder: 'Enter password',
  userLabel: 'Username',
  passwordLabel: 'Password',
  searchPlaceholder: 'Search',
  messagePlaceholder: 'Write a message…',
};

export const buttonMessages = {
  about: 'About',
  login: 'Log in',
  delete: 'Delete',
  edit: 'Edit',
};

export const imageAlts = {
  about: 'About Icon',
  logout: 'Logout Icon',
  avatar: 'Avatart Img',
};

export const validatorMessages = {
  username: {
    required: 'Username is required',
    minLength: 'Username must be at least 3 characters long',
    maxLength: 'Username must be at most 15 characters long',
    firstLetterUppercase: 'The first letter must be uppercase',
    invalidChars: 'Only English letters and hyphens are allowed',
  },
  password: {
    required: 'Password is required',
    minLength: 'Password must be at least 4 characters long',
    maxLength: 'Password must be at most 15 characters long',
  },
  server: {
    incorrectPassword: 'Incorrect password',
    userAlreadyLogined: 'User with this login is already authorized',
    unknown: 'Unknown server error',
  },
};

export const defaultErrorMessages = {
  alreadyLogged: 'a user with this login is already authorized',
  alreadyAuthorized: 'another user is already authorized in this connection',
  incorrectPassword: 'incorrect password',
};

export const chatInfoMessages = {
  noUser: 'Select a user to send the message...',
  noMessages: 'Write your first message...',
};

export const notificationMessages = {
  error: '🔌 Connection Error. The server is likely not running. Reconnecting...',
};

export const notFoundPageMessages = {
  subtitle: 'Oops! Page not found.',
  button: 'Go to Main Page',
};

export const footerMessages = {
  rssLink: 'RSS School',
  githubLink: 'FierceSloth',
  year: '2026',

  linksAttrs: {
    href: 'https://github.com/FierceSloth',
    target: '_blank',
  },
};

export const aboutPageMessages = {
  title: 'Fun Chat',
  description: 'A modern real-time messaging application built with Vanilla TypeScript and WebSockets.',
  features: [
    '🚀 Real-time messaging',
    '📜 Smart Scroll & History',
    '✨ Edit & Delete functionality',
    '👀 Message read statuses',
    '🔔 Sound notifications',
    '🖱️ Context Menu Actions',
  ],
  author: 'Built by',
  school: 'RS School JavaScript/Front-end',
  backButton: 'Back to Chat',
};

export const userLabels = {
  guest: 'Guest',
};

export const userMessageStatus = {
  edited: 'edited',
};
