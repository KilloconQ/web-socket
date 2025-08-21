import { PartialType } from '@nestjs/mapped-types';
import { CreateWebsocket2Dto } from './create-websocket-2.dto';

export class UpdateWebsocket2Dto extends PartialType(CreateWebsocket2Dto) {
  id: number;
}
