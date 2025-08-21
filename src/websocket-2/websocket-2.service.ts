import { Injectable } from '@nestjs/common';
import { CreateWebsocket2Dto } from './dto/create-websocket-2.dto';
import { UpdateWebsocket2Dto } from './dto/update-websocket-2.dto';

@Injectable()
export class Websocket2Service {
  create(createWebsocket2Dto: CreateWebsocket2Dto) {
    return 'This action adds a new websocket2';
  }

  findAll() {
    return `This action returns all websocket2`;
  }

  findOne(id: number) {
    return `This action returns a #${id} websocket2`;
  }

  update(id: number, updateWebsocket2Dto: UpdateWebsocket2Dto) {
    return `This action updates a #${id} websocket2`;
  }

  remove(id: number) {
    return `This action removes a #${id} websocket2`;
  }
}
