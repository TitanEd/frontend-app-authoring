import { initializeMocks } from '@src/testUtils';

import { getCourseDetails, getCourseDetailsApiUrl, updateCourseDetails } from './api';

const courseId = 'course-v1:Test+T101+2026';
const detailsUrl = getCourseDetailsApiUrl(courseId);
const advancedSettingsUrl = /\/api\/contentstore\/v0\/advanced_settings\//;
const stored = { instructors: [{ name: 'Alex Morgan', title: 'Course lead' }] };
// Studio's course details API gives every instructor an empty title.
const answer = {
  duration: '3 weeks',
  self_paced: false,
  certificates_display_behavior: 'CertificatesDisplayBehaviors.EARLY_NO_INFO',
  instructor_info: { instructors: [{ name: 'Alex Morgan', title: '' }] },
};

describe('course details API', () => {
  let axiosMock;

  beforeEach(() => {
    ({ axiosMock } = initializeMocks());
    axiosMock.onGet(detailsUrl).reply(200, answer);
    axiosMock.onPut(detailsUrl).reply(200, answer);
  });

  it('gives the instructors with their titles, when loading and after a save', async () => {
    axiosMock.onGet(advancedSettingsUrl).reply(200, { instructor_info: { value: stored } });

    expect((await getCourseDetails(courseId)).instructorInfo).toEqual(stored);
    expect((await updateCourseDetails(courseId, { duration: '3 weeks' })).instructorInfo).toEqual(stored);
  });

  it('leaves the instructors out when they cannot be read, so that a save does not change them', async () => {
    axiosMock.onGet(advancedSettingsUrl).reply(403);

    const details = await getCourseDetails(courseId);
    expect(details).not.toHaveProperty('instructorInfo');
    expect(details.duration).toBe('3 weeks');

    await updateCourseDetails(courseId, details);
    expect(JSON.parse(axiosMock.history.put[0].data)).not.toHaveProperty('instructor_info');
  });

  it('asks for nothing more when the course has no instructors', async () => {
    axiosMock.onGet(detailsUrl).reply(200, { ...answer, instructor_info: { instructors: [] } });

    expect((await getCourseDetails(courseId)).instructorInfo).toEqual({ instructors: [] });
    expect(axiosMock.history.get).toHaveLength(1);
  });

  it('sends the certificate setting back as a value Studio understands', async () => {
    axiosMock.onGet(advancedSettingsUrl).reply(200, { instructor_info: { value: stored } });

    await updateCourseDetails(courseId, await getCourseDetails(courseId));
    expect(JSON.parse(axiosMock.history.put[0].data).certificates_display_behavior).toBe('early_no_info');
  });
});
