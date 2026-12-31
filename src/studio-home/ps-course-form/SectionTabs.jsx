import { forwardRef, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import { useIntl } from '@edx/frontend-platform/i18n';

import messages from './createCourseMessages';

export const tabId = (section) => `create-course-tab-${section}`;
export const panelId = (section) => `create-course-panel-${section}`;

/** The tabs of the course creation form. The arrow keys, Home and End move between them. */
const SectionTabs = forwardRef(({
  label,
  sections,
  active,
  onSelect,
}, ref) => {
  const intl = useIntl();
  const activeTab = useRef(null);

  // On phones the tabs scroll sideways: the open one comes into view.
  useEffect(() => {
    const tab = activeTab.current;
    const list = tab?.parentElement;
    list?.scrollTo?.({ left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2, behavior: 'smooth' });
  }, [active]);

  const onKeyDown = (event) => {
    const index = sections.findIndex(({ id }) => id === active);
    const forward = window.getComputedStyle(event.currentTarget).direction === 'rtl' ? 'ArrowLeft' : 'ArrowRight';
    const last = sections.length - 1;
    let target;
    if (event.key === 'Home') {
      target = 0;
    } else if (event.key === 'End') {
      target = last;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      target = (index + (event.key === forward ? 1 : last)) % sections.length;
    } else {
      return;
    }
    event.preventDefault();
    onSelect(sections[target].id);
    document.getElementById(tabId(sections[target].id)).focus({ preventScroll: true });
  };

  return (
    <div ref={ref} role="tablist" aria-label={label} className="tels-create-course__tabs" onKeyDown={onKeyDown}>
      {sections.map(({ id, label: sectionLabel, errorCount }) => {
        const isActive = id === active;
        return (
          <button
            key={id}
            ref={isActive ? activeTab : undefined}
            type="button"
            role="tab"
            id={tabId(id)}
            aria-controls={panelId(id)}
            aria-selected={isActive}
            tabIndex={isActive ? 0 : -1}
            className={`tels-create-course__tab${isActive ? ' is-active' : ''}`}
            onClick={() => onSelect(id)}
          >
            {sectionLabel}
            {errorCount > 0 && (
              <>
                <span className="tels-create-course__tab-errors" aria-hidden="true">{errorCount}</span>
                <span className="sr-only">{intl.formatMessage(messages.fixErrors, { count: errorCount })}</span>
              </>
            )}
          </button>
        );
      })}
    </div>
  );
});

SectionTabs.propTypes = {
  label: PropTypes.string.isRequired,
  sections: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.string.isRequired,
    label: PropTypes.string.isRequired,
    errorCount: PropTypes.number.isRequired,
  })).isRequired,
  active: PropTypes.string.isRequired,
  onSelect: PropTypes.func.isRequired,
};

export default SectionTabs;
