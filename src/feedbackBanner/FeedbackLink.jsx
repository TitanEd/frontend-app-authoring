import React, { useState, useEffect } from 'react';
import { Icon } from '@openedx/paragon';
import { Close } from '@openedx/paragon/icons';
import { useIntl } from '@edx/frontend-platform/i18n';
import './feedbackLink.scss';
import messages from './messages';

const FeedbackLink = ({ isOpen, setIsOpen }) => {
  const intl = useIntl();
  const [bannerShow, setBannerShow] = useState(() => {
    const lastClosed = localStorage.getItem('bannerClosedTimestamp');
    if (lastClosed) {
      const timeDiff = Date.now() - parseInt(lastClosed, 10);
      const hoursDiff = timeDiff / (1000 * 60 * 60);
      return hoursDiff >= 24;
    }
    return true;
  });

  const [isAnimating, setIsAnimating] = useState(false);

  const handleClose = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setBannerShow(false);
      setIsAnimating(false);
      localStorage.setItem('bannerClosedTimestamp', Date.now().toString());
    }, 1000);
  };

  useEffect(() => {
    const checkBannerReset = () => {
      const lastClosed = localStorage.getItem('bannerClosedTimestamp');
      if (lastClosed) {
        const timeDiff = Date.now() - parseInt(lastClosed, 10);
        const hoursDiff = timeDiff / (1000 * 60 * 60);
        if (hoursDiff >= 24) {
          localStorage.removeItem('bannerClosedTimestamp');
          setBannerShow(true);
        }
      }
    };

    const interval = setInterval(checkBannerReset, 60 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className={`feedback_banner ${bannerShow && !isAnimating ? 'showBanner' : isAnimating ? 'hideBanner' : ''}`}
      style={{ display: !bannerShow && !isAnimating ? 'none' : 'flex' }}
    >
      <div className="message_wrape">
        <div className="message_wrape_firstline">
          <span>
            {intl.formatMessage(messages.intro)}{' '}
            <span className="desktopview">{intl.formatMessage(messages.refining)}</span>{' '}
            {intl.formatMessage(messages.your)}
          </span>
        </div>
        <div className="message_wrape_firstline">
          <a
            className="feedback_banner_button"
            href="#"
            onClick={(e) => {
              e.preventDefault();
              setIsOpen(!isOpen);
            }}
            aria-label={isOpen
              ? intl.formatMessage(messages.ariaCloseForm)
              : intl.formatMessage(messages.ariaOpenForm)}
          >
            {intl.formatMessage(messages.link)}
          </a>

          <span>{intl.formatMessage(messages.outro)}</span>
        </div>
      </div>

      <Icon
        src={Close}
        className="close_icon"
        onClick={handleClose}
        aria-label={intl.formatMessage(messages.ariaCloseBanner)}
      />
    </div>
  );
};

export default FeedbackLink;
