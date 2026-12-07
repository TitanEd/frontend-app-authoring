import { defineMessages } from '@edx/frontend-platform/i18n';

// Messages of the custom UI shell (sidebar).
const messages = defineMessages({
  sidebarDashboardTitle: {
    id: 'sidebar.dashboard.title',
    defaultMessage: 'Dashboard',
    description: 'Title of the dashboard sidebar item',
  },
  sidebarCreateNewCourseTitle: {
    id: 'sidebar.create-new-course.title',
    defaultMessage: 'Create New Course',
    description: 'Title of the create new course sidebar item',
  },
  sidebarMyAssessmentsTitle: {
    id: 'sidebar.my-assessments.title',
    defaultMessage: 'My Assessments',
    description: 'Title of the my assessments sidebar item',
  },
  sidebarMyMeetingsTitle: {
    id: 'sidebar.my-meetings.title',
    defaultMessage: 'My Meetings',
    description: 'Title of the my meetings (Zoom live classes) sidebar item',
  },
  sidebarMyCoursesTitle: {
    id: 'sidebar.my-courses.title',
    defaultMessage: 'My Courses',
    description: 'Title of the my courses sidebar item',
  },
  sidebarContentLibrariesTitle: {
    id: 'sidebar.content-libraries.title',
    defaultMessage: 'Content Libraries',
    description: 'Title of the content libraries sidebar item',
  },
  sidebarCalendarTitle: {
    id: 'sidebar.calendar.title',
    defaultMessage: 'Calendar',
    description: 'Title of the calendar sidebar item',
  },
  sidebarClassPlannerTitle: {
    id: 'sidebar.class-planner.title',
    defaultMessage: 'Class Planner',
    description: 'Title of the class planner sidebar item',
  },
  sidebarInsightsReportsTitle: {
    id: 'sidebar.insights-reports.title',
    defaultMessage: 'Insights & Reports',
    description: 'Title of the insights & reports sidebar item',
  },
  sidebarTitanAITitle: {
    id: 'sidebar.titan-ai.title',
    defaultMessage: 'TitanAI Assistant',
    description: 'Title of the titan ai assistant sidebar item',
  },
  sidebarSharedResourcesTitle: {
    id: 'sidebar.shared-resources.title',
    defaultMessage: 'Shared Resources',
    description: 'Title of the shared resources sidebar item',
  },
  sidebarTaxonomiesTitle: {
    id: 'sidebar.taxonomies.title',
    defaultMessage: 'Taxonomies',
    description: 'Title of the taxonomies sidebar item',
  },
  sidebarAssignmentsTitle: {
    id: 'sidebar.Assignments.title',
    defaultMessage: 'Assignments',
    description: 'Title of the Assignments sidebar item',
  },
  breadcrumbMyCourses: {
    id: 'course-authoring.custom.breadcrumb.my-courses',
    defaultMessage: 'My Courses',
    description: 'Breadcrumb link back to My Courses on course pages',
  },
  loading: {
    id: 'course-authoring.custom.loading',
    defaultMessage: 'Loading...',
    description: 'Shown while the course name is loading',
  },
  navCourseOutline: {
    id: 'course-authoring.custom.course-nav.outline',
    defaultMessage: 'Course Outline',
    description: 'Course navigation item: course outline page',
  },
  navScheduleDetails: {
    id: 'course-authoring.custom.course-nav.schedule-details',
    defaultMessage: 'Schedule & Details',
    description: 'Course navigation item: schedule and details page',
  },
  navGrading: {
    id: 'course-authoring.custom.course-nav.grading',
    defaultMessage: 'Grading',
    description: 'Course navigation item: grading settings page',
  },
  navCourseTeam: {
    id: 'course-authoring.custom.course-nav.course-team',
    defaultMessage: 'Course Team',
    description: 'Course navigation item: course team page',
  },
  navCertificates: {
    id: 'course-authoring.custom.course-nav.certificates',
    defaultMessage: 'Certificates',
    description: 'Course navigation item: certificates page',
  },
  navUpdates: {
    id: 'course-authoring.custom.course-nav.updates',
    defaultMessage: 'Updates',
    description: 'Course navigation item: course updates page',
  },
  navGroupConfigurations: {
    id: 'course-authoring.custom.course-nav.group-configurations',
    defaultMessage: 'Group Configurations',
    description: 'Course navigation item: group configurations page',
  },
  navAdvancedSettings: {
    id: 'course-authoring.custom.course-nav.advanced-settings',
    defaultMessage: 'Advanced Settings',
    description: 'Course navigation item: advanced settings page',
  },
  navImport: {
    id: 'course-authoring.custom.course-nav.import',
    defaultMessage: 'Import',
    description: 'Course navigation item: course import page',
  },
  navExport: {
    id: 'course-authoring.custom.course-nav.export',
    defaultMessage: 'Export',
    description: 'Course navigation item: course export page',
  },
  navFiles: {
    id: 'course-authoring.custom.course-nav.files',
    defaultMessage: 'Files',
    description: 'Course navigation item: files page',
  },
  navPagesResources: {
    id: 'course-authoring.custom.course-nav.pages-resources',
    defaultMessage: 'Pages & Resources',
    description: 'Course navigation item: pages and resources page',
  },
  scheduleDetailsTitle: {
    id: 'course-authoring.custom.schedule-details.title',
    defaultMessage: 'Schedule & Details',
    description: 'Title of the custom schedule and details page',
  },
  contentLibraries: {
    id: 'course-authoring.custom.content-libraries',
    defaultMessage: 'Content Libraries',
    description: 'Title / breadcrumb of the content libraries pages',
  },
  newLibrary: {
    id: 'course-authoring.custom.new-library',
    defaultMessage: 'New Library',
    description: 'Button that creates a new content library',
  },
  search: {
    id: 'course-authoring.custom.search',
    defaultMessage: 'Search',
    description: 'Placeholder of the My Courses search field',
  },
  createCourse: {
    id: 'course-authoring.custom.create-course',
    defaultMessage: 'Create Course',
    description: 'Button that opens the new course form',
  },
  viewLive: {
    id: 'course-authoring.custom.course-card.view-live',
    defaultMessage: 'View live',
    description: 'Course card button that opens the course in the LMS',
  },
  editCourse: {
    id: 'course-authoring.custom.course-card.edit-course',
    defaultMessage: 'Edit course',
    description: 'Course card button that opens the course outline',
  },
  reRun: {
    id: 'course-authoring.custom.course-card.re-run',
    defaultMessage: 'Re-run',
    description: 'Course card button that re-runs the course',
  },
  courseCoverAlt: {
    id: 'course-authoring.custom.course-card.cover-alt',
    defaultMessage: 'Course cover',
    description: 'Alt text of the course card image',
  },
  courseNotFoundTitle: {
    id: 'course-authoring.custom.course-not-found.title',
    defaultMessage: 'Page not found',
    description: 'Heading of the course catch-all not-found page',
  },
  courseNotFoundBody: {
    id: 'course-authoring.custom.course-not-found.body',
    defaultMessage: 'This course page is not available yet.',
    description: 'Short explanation on the course catch-all not-found page',
  },
  courseNotFoundBackToOutline: {
    id: 'course-authoring.custom.course-not-found.back-to-outline',
    defaultMessage: 'Back to course outline',
    description: 'Button on the course catch-all not-found page that opens the course outline',
  },
});

export default messages;
