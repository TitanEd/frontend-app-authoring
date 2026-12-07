import React, { useState, useEffect, useMemo } from 'react';
import { Check } from '@openedx/paragon/icons';
import { getAuthenticatedHttpClient } from '@edx/frontend-platform/auth';
import { getConfig } from '@edx/frontend-platform';
import { logError } from '@edx/frontend-platform/logging';
import { useIntl } from '@edx/frontend-platform/i18n';
import './feedbackComponent.scss';
import emoji1 from './emoji/emoji-1.png';
import emoji2 from './emoji/emoji-2.png';
import emoji3 from './emoji/emoji-3.png';
import emoji4 from './emoji/emoji-4.png';
import messages from './messages';

const FeedbackComponent = ({ isOpen, setIsOpen }) => {
  const intl = useIntl();
  const [formData, setFormData] = useState({
    mood: '',
    feedbackType: '',
    description: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const moods = useMemo(() => [
    {
      value: 'not_good',
      label: intl.formatMessage(messages.moodNotGood),
      emoji: <img src={emoji1} alt={intl.formatMessage(messages.moodNotGood)} />,
      rating: 1,
      question: intl.formatMessage(messages.moodNotGoodQuestion),
    },
    {
      value: 'okay',
      label: intl.formatMessage(messages.moodOkay),
      emoji: <img src={emoji2} alt={intl.formatMessage(messages.moodOkay)} />,
      rating: 2,
      question: intl.formatMessage(messages.moodOkayQuestion),
    },
    {
      value: 'good',
      label: intl.formatMessage(messages.moodGood),
      emoji: <img src={emoji3} alt={intl.formatMessage(messages.moodGood)} />,
      rating: 3,
      question: intl.formatMessage(messages.moodGoodQuestion),
    },
    {
      value: 'love_it',
      label: intl.formatMessage(messages.moodLoveIt),
      emoji: <img src={emoji4} alt={intl.formatMessage(messages.moodLoveIt)} />,
      rating: 4,
      question: intl.formatMessage(messages.moodGoodQuestion),
    },
  ], [intl]);

  const feedbackTypeOptions = useMemo(() => [
    intl.formatMessage(messages.typeThisPage),
    intl.formatMessage(messages.typeStudioExperience),
  ], [intl]);

  useEffect(() => {
    if (!isOpen) {
      setFormData({ mood: '', feedbackType: '', description: '' });
      setSubmitStatus(null);
      setIsSubmitting(false);
    }
  }, [isOpen]);

  const handleMoodClick = (value) => {
    setFormData((prev) => ({ ...prev, mood: value }));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.mood) { return; }

    setIsSubmitting(true);
    try {
      const httpClient = getAuthenticatedHttpClient();
      const apiUrl = `${getConfig().LMS_BASE_URL}/feedback/api/v1/submit-feedback/`;

      const selectedMood = moods.find((m) => m.value === formData.mood);

      const payload = {
        satisfaction_rating: selectedMood.rating,
        experience: formData.description,
        feedback_for: formData.feedbackType || '',
        page_url: window.location.href,
        extra_responses: {
          used_dark_mode: '',
          feedback_time: '',
        },
        email: '',
        interface: 'studio',
      };

      const response = await httpClient.post(apiUrl, payload);
      if (response.status !== 200) { throw new Error('API error'); }

      setSubmitStatus('success');
      setTimeout(() => {
        setIsOpen(false); // useEffect will handle reset
      }, 3000);
    } catch (error) {
      logError(error);
      setSubmitStatus('error');
      setIsSubmitting(false);
      setFormData({ mood: '', feedbackType: '', description: '' });
      setTimeout(() => {
        setSubmitStatus(null);
      }, 2000);
    }
  };

  return (
    <div className="feedback-container">
      <button
        className={`feedback-button vertical ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen
          ? intl.formatMessage(messages.ariaCloseForm)
          : intl.formatMessage(messages.ariaOpenForm)}
      >
        <span className="text">
          {isOpen
            ? intl.formatMessage(messages.toggleClose)
            : intl.formatMessage(messages.toggleFeedback)}
        </span>
      </button>

      {isOpen && (
        <div className="feedback-form-container">
          <div className="feedback-body">
            {submitStatus === 'success' ?
              (
                <div className="success-message">
                  <Check className="check-icon" />
                  <p>{intl.formatMessage(messages.successMessage)}</p>
                </div>
              ) :
              submitStatus === 'error' ?
              (
                <div className="error-message">
                  <p>{intl.formatMessage(messages.errorMessage)}</p>
                </div>
              ) :
              (
                <>
                  <div className="feedback-question">
                    {intl.formatMessage(messages.mainQuestion)}
                  </div>
                  <form onSubmit={handleSubmit}>
                    <div className="form-group">
                      <div className="mood-rating">
                        {moods.map((mood) => (
                          <div className="mood-icon-wrapper" key={mood.value}>
                            <span
                              className={`mood-icon ${formData.mood === mood.value ? 'selected' : ''}`}
                              onClick={() => handleMoodClick(mood.value)}
                              role="button"
                              tabIndex={0}
                              aria-label={mood.label}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  handleMoodClick(mood.value);
                                }
                              }}
                            >
                              {mood.emoji}
                            </span>
                            <span className="mood-tooltip">{mood.label}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="form-group">
                      <div className="radio-group">
                        {feedbackTypeOptions.map((option) => (
                          <label key={option} className="radio-label">
                            <input
                              type="radio"
                              name="feedbackType"
                              value={option}
                              checked={formData.feedbackType === option}
                              onChange={handleInputChange}
                              className="radio-input"
                            />
                            {option}
                          </label>
                        ))}
                      </div>
                    </div>

                    {formData.mood && (
                      <>
                        <div className="form-group">
                          <label className="form-label">
                            {moods.find((m) => m.value === formData.mood).question}
                          </label>
                          <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleInputChange}
                            className="form-textarea"
                            placeholder={intl.formatMessage(messages.descriptionPlaceholder)}
                          />
                        </div>

                        <button
                          type="submit"
                          className="submit-button"
                          disabled={isSubmitting || !formData.mood}
                        >
                          {isSubmitting ?
                            (
                              <>
                                <span className="spinner"></span>
                                {intl.formatMessage(messages.submitting)}
                              </>
                            ) :
                            (
                              intl.formatMessage(messages.submit)
                            )}
                        </button>
                      </>
                    )}
                  </form>
                </>
              )}
          </div>
        </div>
      )}
    </div>
  );
};

export default FeedbackComponent;
