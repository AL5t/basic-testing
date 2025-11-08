// Uncomment the code below and write your tests
import { doStuffByTimeout, doStuffByInterval, readFileAsynchronously } from '.';
import { existsSync } from 'fs';
import { readFile } from 'fs/promises';
import { join } from 'path';

describe('doStuffByTimeout', () => {
  beforeAll(() => {
    jest.useFakeTimers();
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  test('should set timeout with provided callback and timeout', () => {
    const callback = jest.fn();
    const setTimeoutJest = jest.spyOn(global, 'setTimeout');

    doStuffByTimeout(callback, 2000);
    expect(setTimeoutJest).toHaveBeenCalledWith(callback, 2000);
    setTimeoutJest.mockRestore();
  });

  test('should call callback only after timeout', () => {
    const callback = jest.fn();

    doStuffByTimeout(callback, 2000);

    expect(callback).not.toHaveBeenCalled();

    jest.advanceTimersByTime(2000);

    expect(callback).toHaveBeenCalledTimes(1);
  });
});

describe('doStuffByInterval', () => {
  beforeAll(() => {
    jest.useFakeTimers();
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  test('should set interval with provided callback and timeout', () => {
    const callback = jest.fn();
    const setTimeoutJest = jest.spyOn(global, 'setInterval');

    doStuffByInterval(callback, 2000);
    expect(setTimeoutJest).toHaveBeenCalledWith(callback, 2000);
    setTimeoutJest.mockRestore();
  });

  test('should call callback multiple times after multiple intervals', () => {
    const callback = jest.fn();

    doStuffByInterval(callback, 2000);

    jest.advanceTimersByTime(2000);
    expect(callback).toHaveBeenCalledTimes(1);

    jest.advanceTimersByTime(4000);
    expect(callback).toHaveBeenCalledTimes(3);
  });
});

jest.mock('fs', () => ({
  existsSync: jest.fn(),
}));
jest.mock('fs/promises', () => ({
  readFile: jest.fn(),
}));
jest.mock('path', () => ({
  join: jest.fn(),
}));

describe('readFileAsynchronously', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('should call join with pathToFile', async () => {
    (existsSync as jest.Mock).mockReturnValue(false);
    (join as jest.Mock).mockReturnValue('/folderFirst/folderSecond/file.txt');

    await readFileAsynchronously('file.txt');

    expect(join).toHaveBeenCalledWith(__dirname, 'file.txt');
  });

  test('should return null if file does not exist', async () => {
    (existsSync as jest.Mock).mockReturnValue(false);
    (join as jest.Mock).mockReturnValue('/folderFirst/folderSecond/file.txt');

    const result = await readFileAsynchronously('file.txt');

    expect(result).toBeNull();
    expect(readFile).not.toHaveBeenCalled();
  });

  test('should return file content if file exists', async () => {
    (existsSync as jest.Mock).mockReturnValue(true);
    (join as jest.Mock).mockReturnValue('/folderFirst/folderSecond/file.txt');
    (readFile as jest.Mock).mockResolvedValue('hello 123456!');

    const result = await readFileAsynchronously('file.txt');

    expect(readFile).toHaveBeenCalledWith('/folderFirst/folderSecond/file.txt');
    expect(result).toBe('hello 123456!');
  });
});
