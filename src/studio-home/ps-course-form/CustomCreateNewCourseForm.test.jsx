import userEvent from '@testing-library/user-event';

import {
  fireEvent,
  initializeMocks,
  render,
  screen,
  waitFor,
  within,
} from '../../testUtils';
import { useSiteFeatures } from '../../useSiteFeatures';
import * as courseApi from './createCourse';
import CustomCreateNewCourseForm from './CustomCreateNewCourseForm';

jest.mock('../../useSiteFeatures', () => ({ useSiteFeatures: jest.fn() }));
jest.mock('./createCourse', () => ({
  ...jest.requireActual('./createCourse'),
  createCourse: jest.fn(),
  fetchCreateCourseOptions: jest.fn(),
  fetchPrerequisiteOptions: jest.fn(),
  fetchSiteCurrency: jest.fn(),
}));

const field = (name) => document.getElementById(`create-course-${name}`);
const type = (name, value) => fireEvent.change(field(name), { target: { value } });
const openTab = () => screen.getByRole('tab', { selected: true });
const submit = () => userEvent.click(screen.getByRole('button', { name: 'Create course' }));
const fillBasics = () => {
  type('title', 'Course');
  type('shortDescription', 'Short');
  type('organization', 'Org');
  type('courseNumber', 'C1');
  type('courseRun', '2026');
};

const renderForm = async (features = { ecommerce: true }) => {
  useSiteFeatures.mockReturnValue(features);
  render(<CustomCreateNewCourseForm />);
  await waitFor(() => expect(field('prerequisiteCourse')).toHaveTextContent('None'));
};

describe('<CustomCreateNewCourseForm />', () => {
  beforeEach(() => {
    initializeMocks();
    courseApi.fetchCreateCourseOptions.mockResolvedValue({ organizations: [], canCreateOrganization: true });
    courseApi.fetchPrerequisiteOptions.mockResolvedValue([]);
    courseApi.fetchSiteCurrency.mockResolvedValue({ code: 'USD', symbol: '$' });
    courseApi.createCourse.mockReset().mockResolvedValue({ courseKey: 'course-v1:Org+C1+2026', failedImages: [] });
  });

  it('shows one section at a time and keeps every field in the page', async () => {
    await renderForm();
    expect(screen.getAllByRole('tab').map((tab) => tab.textContent)).toEqual([
      'Basics',
      'Schedule',
      'Presentation',
      'Course details',
      'Requirements',
      'Pricing',
      'Licence',
    ]);
    expect(screen.getAllByRole('tabpanel')).toHaveLength(1);

    await userEvent.click(screen.getByRole('tab', { name: 'Course details' }));
    expect(field('duration')).toBeVisible();
    expect(field('title')).toBeInTheDocument();
    expect(field('title')).not.toBeVisible();
  });

  it('has no pricing tab on a site that does not sell courses', async () => {
    await renderForm({});
    expect(screen.queryByRole('tab', { name: 'Pricing' })).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole('tab', { name: 'Requirements' }));
    expect(screen.getByRole('button', { name: 'Next: Licence' })).toBeInTheDocument();
  });

  it('moves with the Back and Next buttons and with the arrow keys', async () => {
    await renderForm();
    expect(screen.queryByRole('button', { name: 'Back' })).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Next: Schedule' }));
    expect(openTab()).toHaveTextContent('Schedule');
    await userEvent.click(screen.getByRole('button', { name: 'Back' }));
    expect(openTab()).toHaveTextContent('Basics');

    fireEvent.keyDown(openTab(), { key: 'ArrowLeft' });
    expect(openTab()).toHaveTextContent('Licence');
    expect(openTab()).toHaveFocus();
    fireEvent.keyDown(openTab(), { key: 'ArrowRight' });
    expect(openTab()).toHaveTextContent('Basics');
  });

  it('opens the tab of the first field to correct and counts the fields on the tabs', async () => {
    await renderForm();
    await userEvent.click(screen.getByRole('tab', { name: 'Licence' }));
    await submit();
    expect(openTab()).toHaveTextContent('Basics');
    expect(within(openTab()).getByText('5 fields need your attention')).toBeInTheDocument();
    expect(field('title')).toHaveFocus();

    fillBasics();
    type('introVideo', 'not a video!!');
    await submit();
    expect(openTab()).toHaveTextContent('Presentation');
    expect(field('introVideo')).toHaveFocus();
    expect(courseApi.createCourse).not.toHaveBeenCalled();
  });

  it('knows the tab of every field that can be wrong', async () => {
    await renderForm();
    type('startDate', '');
    await userEvent.click(field('panel-pricing').querySelector('input[value="paid"]'));
    await userEvent.click(field('panel-requirements').querySelector('input[type="checkbox"]'));
    type('entranceExamMinimumScorePct', '');
    type('certificatesDisplayBehavior', courseApi.CERTIFICATE_BEHAVIOR.endWithDate);
    type('introVideo', 'not a video!!');
    await submit();
    const counts = screen.getAllByRole('tab').map((tab) => tab.querySelector('[aria-hidden]')?.textContent);
    expect(counts).toEqual(['5', '2', '1', undefined, '1', '1', undefined]);
    expect(screen.getByRole('status')).toHaveTextContent('10 fields need your attention');
  });

  it('creates the course with the values of all tabs', async () => {
    await renderForm();
    fillBasics();
    type('duration', '6 weeks');
    await submit();
    expect(courseApi.createCourse).toHaveBeenCalledWith(
      expect.objectContaining({ title: 'Course', courseNumber: 'C1', duration: '6 weeks' }),
      expect.anything(),
    );
  });
});
