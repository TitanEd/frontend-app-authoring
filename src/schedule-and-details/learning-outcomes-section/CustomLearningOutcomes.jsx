import React, { useEffect, useLayoutEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import { useIntl } from '@edx/frontend-platform/i18n';
import { Button, Icon, IconButton } from '@openedx/paragon';
import { Add as AddIcon, DeleteOutline, TaskAlt } from '@openedx/paragon/icons';

import messages from './messages';
import customMessages from './customMessages';
import './CustomLearningOutcomes.scss';

// Browsers that size a text box to its content through CSS need no script for it.
const GROWS_BY_ITSELF = typeof CSS !== 'undefined' && CSS.supports && CSS.supports('field-sizing', 'content');

const grow = (box) => {
  if (!box || GROWS_BY_ITSELF) { return; }
  // eslint-disable-next-line no-param-reassign
  box.style.height = 'auto';
  // eslint-disable-next-line no-param-reassign
  box.style.height = `${box.scrollHeight}px`;
};

/**
 * Learning outcomes of Schedule & details: a numbered list of statements that may take several lines.
 * Each outcome is one statement (a line break would be lost on the course page), so Enter adds the next one.
 */
const CustomLearningOutcomes = ({ learningInfo, isEditable, onChange }) => {
  const intl = useIntl();
  const boxes = useRef([]);
  const focusIndex = useRef(null);
  const addButton = useRef(null);
  const items = learningInfo || [];

  useLayoutEffect(() => {
    boxes.current.forEach(grow);
    if (focusIndex.current !== null) {
      const index = focusIndex.current;
      focusIndex.current = null;
      if (index < 0) {
        addButton.current?.focus();
      } else {
        boxes.current[index]?.focus();
      }
    }
  });

  // A narrower column wraps the text over more lines.
  useEffect(() => {
    if (GROWS_BY_ITSELF) { return undefined; }
    const regrow = () => boxes.current.forEach(grow);
    window.addEventListener('resize', regrow);
    return () => window.removeEventListener('resize', regrow);
  }, []);

  const update = (next) => onChange(next, 'learningInfo');

  const handleText = (index, value) => {
    const next = [...items];
    next[index] = value.replace(/[\r\n]+/g, ' ');
    update(next);
  };

  const add = (after = items.length - 1) => {
    const next = [...items];
    next.splice(after + 1, 0, '');
    focusIndex.current = after + 1;
    update(next);
  };

  const remove = (index) => {
    const next = items.filter((_, position) => position !== index);
    focusIndex.current = next.length ? Math.max(0, index - 1) : -1;
    update(next);
  };

  const handleKeyDown = (index, event) => {
    if (event.key === 'Enter' && !event.nativeEvent.isComposing) {
      event.preventDefault();
      if (isEditable) { add(index); }
    } else if (event.key === 'Backspace' && !items[index] && items.length > 1) {
      event.preventDefault();
      remove(index);
    }
  };

  return (
    <section className="section-container tels-outcomes" aria-labelledby="tels-outcomes-title">
      <header className="section-sub-header">
        <div className="tels-outcomes__title-row">
          <h2 className="lead" id="tels-outcomes-title">{intl.formatMessage(messages.outcomesTitle)}</h2>
          {items.length > 0 && (
            <span className="tels-outcomes__count">
              {intl.formatMessage(customMessages.count, { count: items.length })}
            </span>
          )}
        </div>
        <span className="small text-gray-700">{intl.formatMessage(customMessages.description)}</span>
      </header>

      {items.length === 0 ?
        (
          <div className="tels-outcomes__empty">
            <Icon src={TaskAlt} className="tels-outcomes__empty-icon" />
            <p className="tels-outcomes__empty-title">{intl.formatMessage(customMessages.emptyTitle)}</p>
            <p className="tels-outcomes__empty-help">{intl.formatMessage(customMessages.emptyHelp)}</p>
          </div>
        ) :
        (
          <ol className="tels-outcomes__list">
            {items.map((text, index) => {
              const number = index + 1;
              return (
                // Outcomes have no id of their own; the position is what Studio stores.
                // eslint-disable-next-line react/no-array-index-key
                <li className="tels-outcomes__item" key={index}>
                  <span className="tels-outcomes__number" aria-hidden="true">{number}</span>
                  <textarea
                    ref={(box) => {
                      boxes.current[index] = box;
                    }}
                    className="form-control tels-outcomes__text"
                    rows={1}
                    value={text}
                    placeholder={intl.formatMessage(customMessages.itemPlaceholder)}
                    aria-label={intl.formatMessage(customMessages.itemLabel, { number })}
                    disabled={!isEditable}
                    onChange={(event) => handleText(index, event.target.value)}
                    onKeyDown={(event) => handleKeyDown(index, event)}
                  />
                  <IconButton
                    className="tels-outcomes__remove"
                  variant="secondary"
                    src={DeleteOutline}
                    iconAs={Icon}
                    alt={intl.formatMessage(customMessages.remove, { number })}
                    onClick={() => remove(index)}
                    disabled={!isEditable}
                  />
                </li>
              );
            })}
          </ol>
        )}

      <div className="tels-outcomes__footer">
        <Button
          ref={addButton}
          variant="outline-primary"
          iconBefore={AddIcon}
          onClick={() => add()}
          disabled={!isEditable}
        >
          {intl.formatMessage(customMessages.add)}
        </Button>
        {items.length > 0 && <span className="tels-outcomes__hint">{intl.formatMessage(customMessages.hint)}</span>}
      </div>
    </section>
  );
};

CustomLearningOutcomes.defaultProps = {
  learningInfo: [],
  isEditable: true,
};

CustomLearningOutcomes.propTypes = {
  learningInfo: PropTypes.arrayOf(PropTypes.string),
  isEditable: PropTypes.bool,
  onChange: PropTypes.func.isRequired,
};

export default CustomLearningOutcomes;
