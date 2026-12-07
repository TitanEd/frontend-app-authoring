import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { useIntl } from '@edx/frontend-platform/i18n';
import { Button } from '@openedx/paragon';

import customMessages from './customMessages';

/**
 * Shown inside the course shell when the path has no matching course route
 * (e.g. /attendance, /enrollments, /statistics — sidebar links without pages).
 */
const CustomCourseNotFound = () => {
  const { courseId } = useParams();
  const intl = useIntl();
  const outlinePath = courseId ? `/course/${courseId}/` : '/home';

  return (
    <div className="tels-course-not-found px-3 py-4">
      <h2 className="h3 mb-2">
        {intl.formatMessage(customMessages.courseNotFoundTitle)}
      </h2>
      <p className="mb-3 text-muted">
        {intl.formatMessage(customMessages.courseNotFoundBody)}
      </p>
      <Button as={Link} to={outlinePath} variant="primary">
        {intl.formatMessage(customMessages.courseNotFoundBackToOutline)}
      </Button>
    </div>
  );
};

export default CustomCourseNotFound;
