import { TimeFormatPipe } from './time-format.pipe';

describe('TimeFormatPipe', () => {
  let pipe: TimeFormatPipe;

  beforeAll(() => {
    pipe = new TimeFormatPipe();
  });

  it('should transform seconds to mm:ss format when seconds value < 60', () => {
    const result = pipe.transform(40);
    expect(result).toEqual('00:40');
  });

  it('should transform seconds to mm:ss format when seconds value < 10 minutes', () => {
    const result = pipe.transform(65);
    expect(result).toEqual('01:05');
  });

  it('should transform seconds to mm:ss format when seconds value > 10 minutes', () => {
    const result = pipe.transform(611);
    expect(result).toEqual('10:11');
  });
});
