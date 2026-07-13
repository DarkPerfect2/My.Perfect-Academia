import { Server as SocketServer, Socket } from 'socket.io';

export const setupSockets = (io: SocketServer) => {
  io.on('connection', (socket: Socket) => {
    console.log(`Nouvelle socket connectée : ${socket.id}`);

    socket.on('join_student_channel', (studentId: string) => {
      socket.join(studentId);
      console.log(`Étudiant [${studentId}] a rejoint son canal personnel.`);
    });

    socket.on('lesson_completed', (data: { studentId: string; lessonId: string; xpGained: number }) => {
      console.log(`Étudiant [${data.studentId}] a terminé la leçon [${data.lessonId}]. XP gagnés : ${data.xpGained}`);
      
      io.to(data.studentId).emit('dashboard_updated', {
        message: `Félicitations ! Vous venez de gagner ${data.xpGained} XP !`,
        xpGained: data.xpGained
      });

      socket.broadcast.emit('system_notification', {
        message: `Un étudiant vient de valider une nouvelle compétence !`
      });
    });

    socket.on('disconnect', () => {
      console.log(`Socket déconnectée : ${socket.id}`);
    });
  });
};
