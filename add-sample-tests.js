// Script to add sample tests to the database
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Test from './models/Test.js';
dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/nextmcq';

const sampleTests = [
  {
    title: 'General Science Quiz',
    subject: 'Science',
    chapter: 'Basics',
    description: 'A quiz covering basic science concepts.',
    difficulty: 'easy',
    timeLimit: 20,
    isPublic: true
  },
  {
    title: 'Mathematics Challenge',
    subject: 'Mathematics',
    chapter: 'Algebra',
    description: 'Test your algebra skills with this challenge.',
    difficulty: 'medium',
    timeLimit: 30,
    isPublic: true
  },
  {
    title: 'World History Test',
    subject: 'History',
    chapter: 'World Wars',
    description: 'Questions about major events in world history.',
    difficulty: 'hard',
    timeLimit: 25,
    isPublic: true
  },
  {
    title: 'English Grammar Basics',
    subject: 'English',
    chapter: 'Grammar',
    description: 'Test your knowledge of English grammar rules.',
    difficulty: 'easy',
    timeLimit: 15,
    isPublic: true
  },
  {
    title: 'Computer Fundamentals',
    subject: 'Computer Science',
    chapter: 'Fundamentals',
    description: 'A test on basic computer science concepts.',
    difficulty: 'medium',
    timeLimit: 20,
    isPublic: true
  },
  {
    title: 'Geography of India',
    subject: 'Geography',
    chapter: 'India',
    description: 'Quiz on Indian geography and states.',
    difficulty: 'easy',
    timeLimit: 18,
    isPublic: true
  },
  {
    title: 'Physics: Motion & Forces',
    subject: 'Physics',
    chapter: 'Motion',
    description: 'Test your understanding of motion and forces.',
    difficulty: 'medium',
    timeLimit: 22,
    isPublic: true
  },
  {
    title: 'Chemistry: Periodic Table',
    subject: 'Chemistry',
    chapter: 'Periodic Table',
    description: 'Questions about elements and the periodic table.',
    difficulty: 'medium',
    timeLimit: 20,
    isPublic: true
  },
  {
    title: 'Logical Reasoning Test',
    subject: 'Reasoning',
    chapter: 'Logic',
    description: 'Challenge your logical reasoning skills.',
    difficulty: 'hard',
    timeLimit: 25,
    isPublic: true
  }
];

async function addSampleTests() {
  try {
    await mongoose.connect(MONGODB_URI);
    await Test.deleteMany({}); // Remove existing tests (optional)
    await Test.insertMany(sampleTests);
    console.log('Sample tests added successfully!');
    process.exit(0);
  } catch (err) {
    console.error('Error adding sample tests:', err);
    process.exit(1);
  }
}

addSampleTests();
