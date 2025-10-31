import { Server, Socket } from 'socket.io';
import { Player, PlayerMovement } from '../types';

// Store online players
const onlinePlayers = new Map<string, Player>();

export const setupSocketHandlers = (io: Server) => {
  io.on('connection', (socket: Socket) => {
    console.log('User connected:', socket.id);

    // Handle player join
    socket.on('player:join', (playerData: Player) => {
      playerData.id = socket.id;
      onlinePlayers.set(socket.id, playerData);

      // Send current online players to the new player
      socket.emit('players:list', Array.from(onlinePlayers.values()));

      // Broadcast new player to all other players
      socket.broadcast.emit('player:joined', playerData);

      console.log(`Player ${playerData.username} joined. Total players: ${onlinePlayers.size}`);
    });

    // Handle player movement
    socket.on('player:move', (movement: PlayerMovement) => {
      const player = onlinePlayers.get(socket.id);
      if (player) {
        player.position = movement.position;
        onlinePlayers.set(socket.id, player);

        // Broadcast movement to all other players
        socket.broadcast.emit('player:moved', {
          id: socket.id,
          position: movement.position
        });
      }
    });

    // Handle chat messages
    socket.on('chat:message', (data: { message: string }) => {
      const player = onlinePlayers.get(socket.id);
      if (player) {
        io.emit('chat:message', {
          userId: player.userId,
          username: player.username,
          message: data.message,
          timestamp: new Date()
        });
      }
    });

    // Handle player disconnect
    socket.on('disconnect', () => {
      const player = onlinePlayers.get(socket.id);
      if (player) {
        onlinePlayers.delete(socket.id);
        socket.broadcast.emit('player:left', { id: socket.id });
        console.log(`Player ${player.username} left. Total players: ${onlinePlayers.size}`);
      }
    });
  });
};
