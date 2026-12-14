import {
  BANNER_IMAGE_LIMITS,
  CARD_IMAGE_LIMITS,
  imageValidationMessages,
  validateImageFile,
} from './imageValidation';

// jsdom loads no images: a fake Image reports the size given in the file's name ("1920x640.png").
let realImage;
beforeAll(() => {
  realImage = global.Image;
  global.URL.createObjectURL = (file) => file.name;
  global.Image = class {
    set src(name) {
      const [width, height] = name.split('.')[0].split('x').map(Number);
      this.width = width;
      this.height = height;
      setTimeout(() => this.onload(), 0);
    }
  };
});
afterAll(() => {
  global.Image = realImage;
});

const check = (name, limits) =>
  validateImageFile(
    new File(['x'], name, { type: 'image/png' }),
    ['image/png'],
    limits.minWidth,
    limits.minHeight,
    limits.maxWidth,
    limits.maxHeight,
    limits.minAspectRatio,
  );

describe('validateImageFile', () => {
  it('takes a wide banner that the card limits refuse', async () => {
    expect((await check('1920x640.png', BANNER_IMAGE_LIMITS)).isValid).toBe(true);
    expect((await check('1920x640.png', CARD_IMAGE_LIMITS)).error.message)
      .toBe(imageValidationMessages.tooLargeDimensions);
  });

  it('refuses a banner that is not at least twice as wide as tall', async () => {
    const result = await check('1600x900.png', BANNER_IMAGE_LIMITS);
    expect(result.error.message).toBe(imageValidationMessages.tooNarrow);
    expect(result.error.values).toMatchObject({ ratio: 2, width: 1600, height: 900 });
  });

  it('refuses a banner that is too small', async () => {
    expect((await check('1000x400.png', BANNER_IMAGE_LIMITS)).error.message)
      .toBe(imageValidationMessages.tooSmallDimensions);
  });

  it('keeps the card limits as before (no shape rule)', async () => {
    expect((await check('800x800.png', CARD_IMAGE_LIMITS)).isValid).toBe(true);
  });
});
