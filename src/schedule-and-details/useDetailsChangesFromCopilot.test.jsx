import { act, renderHook } from '@testing-library/react';

import { getCourseDetails } from './data/api';
import { DETAILS_CHANGED, useDetailsChangesFromCopilot } from './useDetailsChangesFromCopilot';

const mockDispatch = jest.fn();
jest.mock('react-redux', () => ({ useDispatch: () => mockDispatch }));
jest.mock('./data/api', () => ({ getCourseDetails: jest.fn() }));

const DETAILS = { overview: '<p>New</p>', effort: '04:00', courseImageAssetPath: '/asset/x.png' };

const announce = (fields) => {
  const detail = { fields, refreshed: false };
  window.dispatchEvent(new CustomEvent(DETAILS_CHANGED, { detail }));
  return detail;
};

describe('useDetailsChangesFromCopilot', () => {
  beforeEach(() => {
    getCourseDetails.mockResolvedValue(DETAILS);
    mockDispatch.mockClear();
    document.body.innerHTML = '<div id="details-introducing"></div><div id="details-requirements"></div>';
    jest.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => cb());
  });

  it('loads the saved values, puts the changed fields in the form and re-opens the editors', async () => {
    const setField = jest.fn();
    const forgetBaseline = jest.fn();
    const { result, unmount } = renderHook(() =>
      useDetailsChangesFromCopilot({
        courseId: 'course-v1:A+B+C',
        setField,
        forgetBaseline,
      })
    );
    expect(result.current).toBe(0);
    let detail;
    await act(async () => {
      detail = announce(['overview', 'effort', 'course_image_asset_path']);
    });
    expect(detail.refreshed).toBe(true);
    expect(getCourseDetails).toHaveBeenCalledWith('course-v1:A+B+C');
    expect(mockDispatch.mock.calls[0][0].type).toBe('scheduleAndDetails/fetchCourseDetailsSuccess');
    expect(setField.mock.calls).toEqual([
      ['<p>New</p>', 'overview'],
      ['04:00', 'effort'],
      ['/asset/x.png', 'courseImageAssetPath'],
    ]);
    expect(forgetBaseline).toHaveBeenCalledWith('overview');
    expect(result.current).toBe(1);
    expect(document.getElementById('details-introducing').classList.contains('is-copilot-changed')).toBe(true);
    expect(document.getElementById('details-requirements').classList.contains('is-copilot-changed')).toBe(true);
    unmount();
    expect(announce([]).refreshed).toBe(false);
  });

  it('leaves the editors alone when no text changed, and the page as it is when loading fails', async () => {
    const setField = jest.fn();
    const { result } = renderHook(() =>
      useDetailsChangesFromCopilot({
        courseId: 'c',
        setField,
        forgetBaseline: jest.fn(),
      })
    );
    await act(async () => {
      announce(['effort']);
    });
    expect(result.current).toBe(0);
    getCourseDetails.mockRejectedValue(new Error('down'));
    setField.mockClear();
    await act(async () => {
      announce(['overview']);
    });
    expect(setField).not.toHaveBeenCalled();
  });
});
