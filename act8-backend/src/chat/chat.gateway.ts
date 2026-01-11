import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';

@WebSocketGateway({ cors: true })
export class ChatGateway {
  @WebSocketServer()
  server: Server;

  @SubscribeMessage('joinRoom')
  handleJoinRoom(
    @MessageBody() roomId: number,
    @ConnectedSocket() client: Socket,
  ) {
    client.join(String(roomId));
  }

  @SubscribeMessage('sendMessage')
  handleSendMessage(
    @MessageBody() data: { roomId: number; text: string; username: string },
  ) {
    const { roomId, text, username } = data;

    // Broadcast to the room
    this.server.to(String(roomId)).emit('newMessage', {
      id: Date.now(), // temporary ID for frontend
      room: { id: roomId },
      text,
      username,
    });
  }

  // 💡 Handle typing event
  @SubscribeMessage('typing')
  handleTyping(
    @MessageBody() data: { roomId: number; username: string },
  ) {
    const { roomId, username } = data;

    // Broadcast to everyone in the room except the sender
    this.server.to(String(roomId)).emit('userTyping', { username });
  }
}
