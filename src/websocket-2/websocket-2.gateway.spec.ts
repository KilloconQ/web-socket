import { Test, TestingModule } from '@nestjs/testing';
import { Websocket2Gateway } from './websocket-2.gateway';
import { Websocket2Service } from './websocket-2.service';

describe('Websocket2Gateway', () => {
  let gateway: Websocket2Gateway;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [Websocket2Gateway, Websocket2Service],
    }).compile();

    gateway = module.get<Websocket2Gateway>(Websocket2Gateway);
  });

  it('should be defined', () => {
    expect(gateway).toBeDefined();
  });
});
