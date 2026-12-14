import { fireEvent, render, screen } from '@testing-library/react';
import { IntlProvider } from '@edx/frontend-platform/i18n';

import CustomLearningOutcomes from './CustomLearningOutcomes';
import customMessages from './customMessages';

const renderOutcomes = (props) =>
  render(
    <IntlProvider locale="en">
      <CustomLearningOutcomes onChange={jest.fn()} {...props} />
    </IntlProvider>,
  );

describe('<CustomLearningOutcomes />', () => {
  it('lists the outcomes as numbered fields with a count', () => {
    renderOutcomes({ learningInfo: ['Explain A', 'Compare B'] });
    expect(screen.getByRole('textbox', { name: 'Learning outcome 1' })).toHaveValue('Explain A');
    expect(screen.getByRole('textbox', { name: 'Learning outcome 2' })).toHaveValue('Compare B');
    expect(screen.getByText('2 outcomes')).toBeInTheDocument();
    expect(screen.queryByText(customMessages.emptyTitle.defaultMessage)).not.toBeInTheDocument();
  });

  it('explains what to add when there is none', () => {
    const onChange = jest.fn();
    renderOutcomes({ learningInfo: [], onChange });
    expect(screen.getByText(customMessages.emptyTitle.defaultMessage)).toBeInTheDocument();
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: customMessages.add.defaultMessage }));
    expect(onChange).toHaveBeenCalledWith([''], 'learningInfo');
  });

  it('keeps one outcome on one line: a pasted line break becomes a space', () => {
    const onChange = jest.fn();
    renderOutcomes({ learningInfo: ['Explain A'], onChange });
    fireEvent.change(screen.getByRole('textbox', { name: 'Learning outcome 1' }), {
      target: { value: 'Explain how\nthings work' },
    });
    expect(onChange).toHaveBeenCalledWith(['Explain how things work'], 'learningInfo');
  });

  it('adds the next outcome right after the one where Enter is pressed', () => {
    const onChange = jest.fn();
    renderOutcomes({ learningInfo: ['A', 'B'], onChange });
    fireEvent.keyDown(screen.getByRole('textbox', { name: 'Learning outcome 1' }), { key: 'Enter' });
    expect(onChange).toHaveBeenCalledWith(['A', '', 'B'], 'learningInfo');
  });

  it('deletes an outcome with its button, and an empty one with Backspace', () => {
    const onChange = jest.fn();
    renderOutcomes({ learningInfo: ['A', '', 'C'], onChange });
    fireEvent.click(screen.getByRole('button', { name: 'Delete learning outcome 1' }));
    expect(onChange).toHaveBeenLastCalledWith(['', 'C'], 'learningInfo');
    fireEvent.keyDown(screen.getByRole('textbox', { name: 'Learning outcome 2' }), { key: 'Backspace' });
    expect(onChange).toHaveBeenLastCalledWith(['A', 'C'], 'learningInfo');
  });

  it('changes nothing when the page may not be edited', () => {
    renderOutcomes({ learningInfo: ['A'], isEditable: false });
    expect(screen.getByRole('textbox', { name: 'Learning outcome 1' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Delete learning outcome 1' })).toBeDisabled();
    expect(screen.getByRole('button', { name: customMessages.add.defaultMessage })).toBeDisabled();
  });
});
