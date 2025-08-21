import { Module } from '@nestjs/common';
import { Websocket2Service } from './websocket-2.service';
import { Websocket2Gateway } from './websocket-2.gateway';

@Module({
  providers: [Websocket2Gateway, Websocket2Service],
})
export class Websocket2Module {}
