import { WebSocketGateway, SubscribeMessage, MessageBody } from '@nestjs/websockets';
import { Websocket2Service } from './websocket-2.service';
import { CreateWebsocket2Dto } from './dto/create-websocket-2.dto';
import { UpdateWebsocket2Dto } from './dto/update-websocket-2.dto';

@WebSocketGateway()
export class Websocket2Gateway {
  constructor(private readonly websocket2Service: Websocket2Service) {}

  @SubscribeMessage('createWebsocket2')
  create(@MessageBody() createWebsocket2Dto: CreateWebsocket2Dto) {
    return this.websocket2Service.create(createWebsocket2Dto);
  }

  @SubscribeMessage('findAllWebsocket2')
  findAll() {
    return this.websocket2Service.findAll();
  }

  @SubscribeMessage('findOneWebsocket2')
  findOne(@MessageBody() id: number) {
    return this.websocket2Service.findOne(id);
  }

  @SubscribeMessage('updateWebsocket2')
  update(@MessageBody() updateWebsocket2Dto: UpdateWebsocket2Dto) {
    return this.websocket2Service.update(updateWebsocket2Dto.id, updateWebsocket2Dto);
  }

  @SubscribeMessage('removeWebsocket2')
  remove(@MessageBody() id: number) {
    return this.websocket2Service.remove(id);
  }
}
