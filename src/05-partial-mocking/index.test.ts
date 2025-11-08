// Uncomment the code below and write your tests
import { mockOne, mockTwo, mockThree, unmockedFunction } from './index';

jest.mock('./index', () => {
  const originalModule =
    jest.requireActual<typeof import('./index')>('./index');
  return {
    ...originalModule,
    mockOne: jest.fn(),
    mockTwo: jest.fn(),
    mockThree: jest.fn(),
  };
});

describe('partial mocking', () => {
  afterAll(() => {
    jest.unmock('./index');
  });

  test('mockOne, mockTwo, mockThree should not log into console', () => {
    const result = jest.spyOn(console, 'log').mockImplementation(() => {});
    mockOne();
    mockTwo();
    mockThree();
    expect(result).not.toHaveBeenCalled();
    result.mockRestore();
  });

  test('unmockedFunction should log into console', () => {
    const result = jest.spyOn(console, 'log').mockImplementation(() => {});

    unmockedFunction();
    expect(result).toHaveBeenCalledWith('I am not mocked');
    result.mockRestore();
  });
});
