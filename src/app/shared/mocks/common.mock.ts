export const MOCK_DOCUMENT = {
  documentElement: {
    clientWidth: 1024,
  },
  body: {
    appendChild: jest.fn(),
  },
};

export const MOCK_ROUTER = {
  navigateByUrl: jest.fn(),
};

export const MOCK_DIALOG_REF = {
  close: jest.fn(),
};
