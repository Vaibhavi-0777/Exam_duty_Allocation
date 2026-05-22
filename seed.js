const mongoose = require('./db');

const FacultySchema = new mongoose.Schema({
  name: { type: String, required: true },
  branch: { type: String, required: true },
  gmail: { type: String, required: true },
  phonenumber: { type: String, required: true },
  designation: { type: String, required: true },
  totalDuties: { type: Number, default: 0 },
  completedDuties: { type: Number, default: 0 }
});

// Avoid OverwriteModelError if the model is already compiled in db.js or elsewhere
const Faculty = mongoose.models.Faculty || mongoose.model('Faculty', FacultySchema);

const dummyData = [
  {
    name: 'Dr. Ramesh Kumar',
    branch: 'Computer Science',
    gmail: 'ramesh.kumar@kle.edu.in',
    phonenumber: '9876543210',
    designation: 'Professor',
    totalDuties: 5,
    completedDuties: 2
  },
  {
    name: 'Prof. Anjali Sharma',
    branch: 'Electronics and Communication',
    gmail: 'anjali.sharma@kle.edu.in',
    phonenumber: '9876543211',
    designation: 'Associate Professor',
    totalDuties: 6,
    completedDuties: 3
  },
  {
    name: 'Mr. Vivek Patil',
    branch: 'Mechanical Engineering',
    gmail: 'vivek.patil@kle.edu.in',
    phonenumber: '9876543212',
    designation: 'Assistant Professor',
    totalDuties: 4,
    completedDuties: 0
  },
  {
    name: 'Dr. Sunita Desai',
    branch: 'Civil Engineering',
    gmail: 'sunita.desai@kle.edu.in',
    phonenumber: '9876543213',
    designation: 'HOD',
    totalDuties: 3,
    completedDuties: 1
  },
  {
    name: 'Ms. Priya Singh',
    branch: 'Information Science',
    gmail: 'priya.singh@kle.edu.in',
    phonenumber: '9876543214',
    designation: 'Assistant Professor',
    totalDuties: 7,
    completedDuties: 7
  }
];

async function seedDatabase() {
  try {
    console.log('Clearing existing faculty data...');
    await Faculty.deleteMany({});
    
    console.log('Inserting dummy faculty data...');
    await Faculty.insertMany(dummyData);
    
    console.log('✅ Successfully seeded the database with dummy faculty data!');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
  } finally {
    // Disconnect so the script automatically exits
    mongoose.disconnect();
  }
}

seedDatabase();
