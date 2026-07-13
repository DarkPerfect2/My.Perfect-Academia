import { resend } from '../resend';
import { getWelcomeEmailHtml } from '../templates/welcome.html';

export const sendWelcomeEmail = async (email: string, name: string) => {
  try {
    const htmlContent = getWelcomeEmailHtml(name);
    
    if (process.env.RESEND_API_KEY === 're_placeholder' || !process.env.RESEND_API_KEY) {
      console.log(`[E-mail Simulation] Envoi d'un e-mail de Bienvenue à ${email} (${name}).`);
      return { success: true, simulated: true };
    }

    const { data, error } = await resend.emails.send({
      from: 'My.Perfect|Academia <education@perfect-academia.com>',
      to: [email],
      subject: 'Devenez un dev parfait - Bienvenue !',
      html: htmlContent,
    });

    if (error) {
      console.error('Erreur lors de l’envoi de l’e-mail via Resend:', error);
      return { success: false, error };
    }

    return { success: true, data };
  } catch (err: any) {
    console.error('Erreur Service Mailer:', err);
    return { success: false, error: err.message };
  }
};

export const sendProgressionAlert = async (email: string, courseName: string, progress: number) => {
  console.log(`[E-mail Simulation] Progression pour ${email} sur "${courseName}" : ${progress}%.`);
  return { success: true, simulated: true };
};

export const sendRappelEmail = async (email: string, streak: number) => {
  console.log(`[E-mail Simulation] Rappel d'activité pour ${email} (Streak actuel: ${streak} jours).`);
  return { success: true, simulated: true };
};
