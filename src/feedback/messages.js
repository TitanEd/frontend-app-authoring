import { defineMessages } from '@edx/frontend-platform/i18n';

const messages = defineMessages({
  moodNotGood: {
    id: 'tels.authoring.feedback.mood.notGood',
    defaultMessage: 'Not good',
    description: 'Feedback mood label',
  },
  moodNotGoodQuestion: {
    id: 'tels.authoring.feedback.mood.notGood.question',
    defaultMessage: 'What didn’t work for you?',
    description: 'Follow-up question for not-good mood',
  },
  moodOkay: {
    id: 'tels.authoring.feedback.mood.okay',
    defaultMessage: 'Okay',
    description: 'Feedback mood label',
  },
  moodOkayQuestion: {
    id: 'tels.authoring.feedback.mood.okay.question',
    defaultMessage: 'What can we improve?',
    description: 'Follow-up question for okay mood',
  },
  moodGood: {
    id: 'tels.authoring.feedback.mood.good',
    defaultMessage: 'Good',
    description: 'Feedback mood label',
  },
  moodGoodQuestion: {
    id: 'tels.authoring.feedback.mood.good.question',
    defaultMessage: 'What excited you most?',
    description: 'Follow-up question for good and love-it moods',
  },
  moodLoveIt: {
    id: 'tels.authoring.feedback.mood.loveIt',
    defaultMessage: 'Love it',
    description: 'Feedback mood label',
  },
  ariaCloseForm: {
    id: 'tels.authoring.feedback.aria.closeForm',
    defaultMessage: 'Close feedback form',
    description: 'Accessible label when the feedback form is open',
  },
  ariaOpenForm: {
    id: 'tels.authoring.feedback.aria.openForm',
    defaultMessage: 'Open feedback form',
    description: 'Accessible label when the feedback form is closed',
  },
  toggleClose: {
    id: 'tels.authoring.feedback.toggle.close',
    defaultMessage: 'Close',
    description: 'Feedback toggle button text when open',
  },
  toggleFeedback: {
    id: 'tels.authoring.feedback.toggle.feedback',
    defaultMessage: 'Feedback',
    description: 'Feedback toggle button text when closed',
  },
  successMessage: {
    id: 'tels.authoring.feedback.success.message',
    defaultMessage: 'Thank you! Your feedback helps us make your experience even better.',
    description: 'Shown after feedback is submitted successfully',
  },
  errorMessage: {
    id: 'tels.authoring.feedback.error.message',
    defaultMessage: 'Something went wrong. Please try again.',
    description: 'Shown when feedback submission fails',
  },
  mainQuestion: {
    id: 'tels.authoring.feedback.question.main',
    defaultMessage: 'How\'s your experience with the new Studio?',
    description: 'Main feedback question',
  },
  typeThisPage: {
    id: 'tels.authoring.feedback.type.thisPage',
    defaultMessage: 'Feedback is about this page',
    description: 'Radio option for page-specific feedback',
  },
  typeStudioExperience: {
    id: 'tels.authoring.feedback.type.studioExperience',
    defaultMessage: 'Feedback is about the new Studio experience',
    description: 'Radio option for overall Studio feedback',
  },
  descriptionPlaceholder: {
    id: 'tels.authoring.feedback.description.placeholder',
    defaultMessage: 'Please share your thoughts',
    description: 'Placeholder for the feedback textarea',
  },
  submitting: {
    id: 'tels.authoring.feedback.submitting',
    defaultMessage: 'Submitting...',
    description: 'Submit button text while sending',
  },
  submit: {
    id: 'tels.authoring.feedback.submit',
    defaultMessage: 'Submit',
    description: 'Submit feedback button',
  },
});

export default messages;
