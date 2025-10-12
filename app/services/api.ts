export const ContactService = {
  async sendMessage(payload: { name: string; email: string; subject: string; message: string }) {
    // Stub implementation; replace with real API call
    await new Promise((r) => setTimeout(r, 600));
    return { success: true, message: "Merci, votre message a été envoyé avec succès." };
  },
};
