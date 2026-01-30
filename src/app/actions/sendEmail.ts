'use server'

import nodemailer from 'nodemailer';

export async function sendEmail(prevState: any, formData: FormData) {
  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const subject = formData.get('subject') as string;
  const message = formData.get('message') as string;

  if (!name || !email || !message) {
    return { success: false, message: 'Faltan campos obligatorios' };
  }

  // Configuración del transporte (usando variables de entorno)
  const transporter = nodemailer.createTransport({
    service: 'gmail', // O usa host/port si prefieres SMTP genérico
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: 'nonoavawork@gmail.com', // Correo del destinatario (tú)
    replyTo: email, // Para responder directamente al usuario
    subject: `Nuevo mensaje de Portfolio: ${subject || 'Sin asunto'}`,
    text: `
      Nombre: ${name}
      Email: ${email}
      Asunto: ${subject}
      
      Mensaje:
      ${message}
    `,
    html: `
      <h3>Nuevo mensaje de contacto</h3>
      <p><strong>Nombre:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Asunto:</strong> ${subject}</p>
      <br/>
      <p><strong>Mensaje:</strong></p>
      <p>${message.replace(/\n/g, '<br/>')}</p>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    return { success: true, message: 'Mensaje enviado con éxito' };
  } catch (error) {
    console.error('Error enviando email:', error);
    return { success: false, message: 'Error al enviar el mensaje. Inténtalo más tarde.' };
  }
}
