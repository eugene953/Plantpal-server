import prisma from '../prismaClient';
import bcrypt from 'bcrypt';
import { generateToken } from '../utils/generateToken';
import { sendNotificationEmail } from '../utils/emailService';

// User Registration
export const createUser = async (name: string, email: string, passwordHash: string) => {
  const hashedPassword = await bcrypt.hash(passwordHash, 10);
  console.log("Original:", passwordHash);
  console.log("Hashed:", hashedPassword);

  const existingUser = await prisma.user.findUnique({
  where: { email },
});

if (existingUser) {
  throw new Error('Email already registered');
}


  const user = await prisma.user.create({
    data: {
      name,
      email,
      passwordHash: hashedPassword,
    },
  });

  const token = generateToken({ id: user.id, role: 'user' });

  console.log('Generated JWT:', token);

  // Send welcome email
const subject = 'Welcome to PlantPal!';
  const text = `Hello ${user.name}, welcome to PlantPal! We're excited to help you manage and care for your plants effortlessly.`;

  const html = `
    <h1>Welcome, ${user.name}!</h1>
    <p>Thank you for registering at <strong>PlantPal</strong>. You're now part of a community dedicated to keeping your plants healthy and thriving.</p>
    <p>With PlantPal, you can track your plants, get reminders for watering, and enjoy a greener home!</p>
    <p>If you have any questions or feedback, feel free to contact us at 
       <a href="mailto:nfouaeugene@gmail.com">nfouaeugene@gmail.com</a>.</p>
    <p><strong>Happy planting! 🌱</strong></p>
  `;

  try {
    await sendNotificationEmail(user.email, subject, text, html);
    console.log(`Welcome email sent to ${user.email}`);
  } catch (error) {
    console.error('Failed to send welcome email:', error);
  }


  return { user, token };
};



// login User
export const loginUser = async (email: string, passwordHash: string) => {
  const user = await prisma.user.findUnique({ where: { email } });

  if (!user) {
    throw new Error('User not found');
  }

  const isPasswordValid = await bcrypt.compare(passwordHash, user.passwordHash);
  if (!isPasswordValid) {
    throw new Error('Invalid credentials');
  }

  const token = generateToken({ id: user.id, role: 'user'});

  return { user, token };
};














