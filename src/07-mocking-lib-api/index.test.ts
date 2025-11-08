// Uncomment the code below and write your tests
import axios from 'axios';
import { throttledGetDataFromApi, THROTTLE_TIME } from './index';

jest.mock('axios');

describe('throttledGetDataFromApi', () => {
  const mockGet = jest.fn();
  const mockCreate = axios.create as jest.Mock;

  beforeAll(() => {
    jest.useFakeTimers();
  });
  afterAll(() => {
    jest.useRealTimers();
  });
  beforeEach(() => {
    jest.clearAllMocks();
    mockCreate.mockReturnValue({ get: mockGet });
  });

  test('should create instance with provided base url', async () => {
    mockGet.mockResolvedValue({ data: { id: 1 } });
    await throttledGetDataFromApi('/users/1');
    jest.advanceTimersByTime(THROTTLE_TIME);
    await Promise.resolve();
    expect(mockCreate).toHaveBeenCalledWith({
      baseURL: 'https://jsonplaceholder.typicode.com',
    });
  });

  test('should perform request to correct provided url', async () => {
    mockGet.mockResolvedValue({ data: { id: 1 } });
    await throttledGetDataFromApi('/users');
    jest.advanceTimersByTime(THROTTLE_TIME);
    await Promise.resolve();
    expect(mockGet).toHaveBeenCalledWith('/users');
  });

  test('should return response data', async () => {
    const receivedData = { id: 1 };
    mockGet.mockResolvedValue({ data: receivedData });
    const promise = await throttledGetDataFromApi('/users/1');
    jest.advanceTimersByTime(THROTTLE_TIME);
    const result = await promise;
    expect(result).toEqual(receivedData);
  });
});
