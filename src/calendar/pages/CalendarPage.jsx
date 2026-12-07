/*
 * Studio route /calendar: the teaching calendar (the courses of the person's course-team
 * roles). The page itself is ../CalendarPage.jsx, the same file as in the learner dashboard.
 */
import React from 'react';

import CalendarPage from '../CalendarPage';

const TeachingCalendarPage = () => <CalendarPage audience="instructor" />;

export default TeachingCalendarPage;
