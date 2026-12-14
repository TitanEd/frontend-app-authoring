import { defineMessages } from '@edx/frontend-platform/i18n';

const messages = defineMessages({
  intro: {
    id: 'tels.authoring.feedback.banner.intro',
    defaultMessage: 'You\'re using the new Studio (Beta).',
    description: 'Feedback banner intro',
  },
  refining: {
    id: 'tels.authoring.feedback.banner.refining',
    defaultMessage: 'We\'re refining the experience.',
    description: 'Feedback banner refining sentence (desktop)',
  },
  your: {
    id: 'tels.authoring.feedback.banner.your',
    defaultMessage: 'Your',
    description: 'Feedback banner text before the feedback link',
  },
  link: {
    id: 'tels.authoring.feedback.banner.link',
    defaultMessage: 'feedback',
    description: 'Feedback banner link text',
  },
  outro: {
    id: 'tels.authoring.feedback.banner.outro',
    defaultMessage: 'helps us get it right.',
    description: 'Feedback banner text after the feedback link',
  },
  ariaCloseForm: {
    id: 'tels.authoring.feedback.banner.aria.closeForm',
    defaultMessage: 'Close feedback form',
    description: 'Accessible label when the feedback form is open',
  },
  ariaOpenForm: {
    id: 'tels.authoring.feedback.banner.aria.openForm',
    defaultMessage: 'Open feedback form',
    description: 'Accessible label when the feedback form is closed',
  },
  ariaCloseBanner: {
    id: 'tels.authoring.feedback.banner.aria.closeBanner',
    defaultMessage: 'Close feedback banner',
    description: 'Accessible label to dismiss the feedback banner',
  },
});

export default messages;
