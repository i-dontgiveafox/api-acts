import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ChatService } from './chat.service';

@Controller('chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Post('rooms')
  createRoom(@Body('name') name: string) {
    return this.chatService.createRoom(name);
  }

  @Get('rooms')
  getRooms() {
    return this.chatService.getRooms();
  }

  @Post('rooms/:id/messages')
  addMessage(
    @Param('id') id: number,
    @Body('text') text: string,
    @Body('username') username: string,
  ) {
    return this.chatService.addMessage(+id, text, username);
  }

  @Get('rooms/:id/messages')
  getMessages(@Param('id') id: number) {
    return this.chatService.getMessages(+id);
  }
}
