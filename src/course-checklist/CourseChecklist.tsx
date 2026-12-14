import { getConfig } from '@edx/frontend-platform';
import { useIntl } from '@edx/frontend-platform/i18n';
import { Helmet } from 'react-helmet';
import { useQueryClient } from '@tanstack/react-query';
import { Container, Stack } from '@openedx/paragon';
import { PluginSlot } from '@openedx/frontend-plugin-framework';
import { useCourseAuthoringContext } from '@src/CourseAuthoringContext';
import { useCourseUserPermissions } from '@src/authz/hooks';
import { getChecklistsPermissions } from '@src/authz/permissionHelpers';

import SubHeader from '../generic/sub-header/SubHeader';
import messages from './messages';
import AriaLiveRegion from './AriaLiveRegion';
import ChecklistSection from './ChecklistSection';
import ConnectionErrorAlert from '../generic/ConnectionErrorAlert';
import Loading from '@src/generic/Loading';
import PermissionDeniedAlert from '@src/generic/PermissionDeniedAlert';
import useCopilotPageChange from '@src/generic/useCopilotPageChange';
import { courseChecklistQueryKeys, useCourseBestPractices, useCourseLaunch } from './data/apiHooks';

const CourseChecklist = () => {
  const intl = useIntl();
  const { courseId, courseDetails } = useCourseAuthoringContext();
  // TELS Copilot fixes checklist items on this page (dates, grading, updates, certificate…); the checklist follows.
  const queryClient = useQueryClient();
  useCopilotPageChange(
    [
      'tels:course-details-changed',
      'tels:grading-changed',
      'tels:course-updates-changed',
      'tels:certificates-changed',
      'tels:course-team-changed',
    ],
    () => queryClient.invalidateQueries({ queryKey: courseChecklistQueryKeys.all }),
  );
  const enableQuality = getConfig().ENABLE_CHECKLIST_QUALITY === 'true';

  const {
    data: bestPracticeData,
    isPending: isPendingBestPacticeData,
  } = useCourseBestPractices({ courseId });

  const {
    data: launchData,
    isPending: isPendingLaunchData,
    failureReason: launchError,
  } = useCourseLaunch({ courseId });

  const isLoadingDenied = launchError?.response?.status === 403;

  const {
    isLoading: isLoadingUserPermissions,
    canViewChecklists,
  } = useCourseUserPermissions(courseId, getChecklistsPermissions(courseId));

  if (isLoadingUserPermissions) {
    return <Loading />;
  }

  if (!canViewChecklists) {
    return <PermissionDeniedAlert />;
  }

  if (isLoadingDenied) {
    return (
      <Container size="xl" className="course-unit px-4 mt-4">
        <ConnectionErrorAlert />
      </Container>
    );
  }

  return (
    <>
      <Helmet>
        <title>
          {intl.formatMessage(messages.pageTitle, {
            headingTitle: intl.formatMessage(messages.headingTitle),
            courseName: courseDetails?.name,
            siteName: process.env.SITE_NAME,
          })}
        </title>
      </Helmet>
      <PluginSlot
        id="course_checklist_plugin_slot"
        pluginProps={{
          courseId,
          courseDetails,
          enableQuality,
          launchData,
          bestPracticeData,
          isCourseLaunchChecklistLoading: isPendingLaunchData,
          isCourseBestPracticeChecklistLoading: isPendingBestPacticeData,
          intl,
          messages,
          formatMessage: intl.formatMessage,
          headingSubtitle: intl.formatMessage(messages.headingSubtitle),
          headingTitle: intl.formatMessage(messages.headingTitle),
          launchChecklistLabel: intl.formatMessage(messages.launchChecklistLabel),
          bestPracticesChecklistLabel: intl.formatMessage(messages.bestPracticesChecklistLabel),
        }}
      >
        <Container size="xl" className="p-4 pt-4.5">
          <SubHeader
            title={intl.formatMessage(messages.headingTitle)}
            subtitle={intl.formatMessage(messages.headingSubtitle)}
          />
          <AriaLiveRegion
            {...{
              isCourseLaunchChecklistLoading: isPendingLaunchData,
              isCourseBestPracticeChecklistLoading: isPendingBestPacticeData,
              enableQuality,
            }}
          />
          <Stack gap={4}>
            <ChecklistSection
              courseId={courseId}
              dataHeading={intl.formatMessage(messages.launchChecklistLabel)}
              data={launchData}
              idPrefix="launchChecklist"
              isLoading={isPendingLaunchData}
            />
            {enableQuality && (
              <ChecklistSection
                courseId={courseId}
                dataHeading={intl.formatMessage(messages.bestPracticesChecklistLabel)}
                data={bestPracticeData}
                idPrefix="bestPracticesChecklist"
                isLoading={isPendingBestPacticeData}
              />
            )}
          </Stack>
        </Container>
      </PluginSlot>
    </>
  );
};

export default CourseChecklist;
