import { Test, TestingModule } from '@nestjs/testing';
import { Websocket2Service } from './websocket-2.service';

describe('Websocket2Service', () => {
  let service: Websocket2Service;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [Websocket2Service],
    }).compile();

    service = module.get<Websocket2Service>(Websocket2Service);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
