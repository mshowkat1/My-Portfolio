import dotenv from 'dotenv';
import { connectDB } from '../config/db.js';
import Question from '../models/Question.js';
import { seedQuestions } from '../data/questions.js';

dotenv.config({ path: '../../.env' });

const seed = async () => {
  try {
    await connectDB();
    await Question.deleteMany({});
    await Question.insertMany(seedQuestions);
    console.log('✅ Questions seeded successfully');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed failed', error);
    process.exit(1);
  }
};

seed();
