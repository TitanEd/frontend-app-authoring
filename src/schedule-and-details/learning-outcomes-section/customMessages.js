import { defineMessages } from '@edx/frontend-platform/i18n';

// Messages of the learning outcomes card on Schedule & details (CustomLearningOutcomes).
const messages = defineMessages({
  description: {
    id: 'tels.details.outcomes.description',
    defaultMessage:
      'What learners will be able to do after the course. They are listed under "What you\'ll learn" on the course page.',
    description: 'Description of the learning outcomes card on Schedule & details',
  },
  itemLabel: {
    id: 'tels.details.outcomes.item.label',
    defaultMessage: 'Learning outcome {number}',
    description: 'Accessible name of one learning outcome field, numbered from 1',
  },
  itemPlaceholder: {
    id: 'tels.details.outcomes.item.placeholder',
    defaultMessage: 'For example: Explain how greenhouse gases warm the planet',
    description: 'Placeholder of a learning outcome field',
  },
  remove: {
    id: 'tels.details.outcomes.remove',
    defaultMessage: 'Delete learning outcome {number}',
    description: 'Accessible name of the button that deletes one learning outcome',
  },
  add: {
    id: 'tels.details.outcomes.add',
    defaultMessage: 'Add learning outcome',
    description: 'Button that adds a learning outcome',
  },
  emptyTitle: {
    id: 'tels.details.outcomes.empty.title',
    defaultMessage: 'No learning outcomes yet',
    description: 'Shown in the learning outcomes card when the course has none',
  },
  emptyHelp: {
    id: 'tels.details.outcomes.empty.help',
    defaultMessage:
      'Without them, the course page leaves out "What you\'ll learn". Add 3 to 6 short statements, each starting with a verb, such as "Explain…", "Build…" or "Compare…".',
    description: 'Help shown in the learning outcomes card when the course has none',
  },
  hint: {
    id: 'tels.details.outcomes.hint',
    defaultMessage: 'Press Enter to add the next one. 3 to 6 outcomes, each starting with a verb, read best.',
    description: 'Hint under the learning outcomes list',
  },
  count: {
    id: 'tels.details.outcomes.count',
    defaultMessage: '{count, plural, one {# outcome} other {# outcomes}}',
    description: 'Number of learning outcomes, shown next to the card title',
  },
});

export default messages;
