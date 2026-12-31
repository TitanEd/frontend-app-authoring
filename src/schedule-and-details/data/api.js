import { camelCaseObject, getConfig } from '@edx/frontend-platform';
import { getAuthenticatedHttpClient } from '@edx/frontend-platform/auth';
import { convertObjectToSnakeCase } from '../../utils';
import { withPlainCertificateBehavior } from '../utils';

const getApiBaseUrl = () => getConfig().STUDIO_BASE_URL;
export const getCourseDetailsApiUrl = (courseId) => `${getApiBaseUrl()}/api/contentstore/v1/course_details/${courseId}`;
const getStoredInstructorsUrl = (courseId) =>
  `${getApiBaseUrl()}/api/contentstore/v0/advanced_settings/${courseId}?filter_fields=instructor_info`;
export const getUploadAssetsUrl = (courseId) => `${getApiBaseUrl()}/assets/${courseId}/`;

/**
 * Course details with the instructors as they are stored.
 *
 * The course details API leaves out the instructors' titles, so the next save of the page would erase them. The
 * advanced settings hold the same field complete. When they cannot be read, the details come without instructors:
 * the page then neither shows nor saves them.
 */
async function withStoredInstructors(courseId, details) {
  if (!details?.instructorInfo?.instructors?.length) {
    return details;
  }
  try {
    const { data } = await getAuthenticatedHttpClient().get(getStoredInstructorsUrl(courseId));
    return { ...details, instructorInfo: camelCaseObject(data.instructor_info.value) };
  } catch {
    const { instructorInfo, ...otherDetails } = details;
    return otherDetails;
  }
}

const readCourseDetails = (courseId, data) =>
  withStoredInstructors(courseId, withPlainCertificateBehavior(camelCaseObject(data)));

/**
 * Get course details.
 * @param {string} courseId
 * @returns {Promise<Object>}
 */
export async function getCourseDetails(courseId) {
  const { data } = await getAuthenticatedHttpClient().get(
    `${getCourseDetailsApiUrl(courseId)}`,
  );
  return readCourseDetails(courseId, data);
}

/**
 * Update course details.
 * @param {string} courseId
 * @param {object} details
 * @returns {Promise<Object>}
 */
export async function updateCourseDetails(courseId, details) {
  const { data } = await getAuthenticatedHttpClient().put(
    `${getCourseDetailsApiUrl(courseId)}`,
    convertObjectToSnakeCase(details, true),
  );
  return readCourseDetails(courseId, data);
}
