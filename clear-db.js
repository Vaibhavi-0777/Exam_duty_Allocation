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

const AllotmentSchema = new mongoose.Schema({
  data: {
    type: mongoose.Schema.Types.Mixed,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Faculty = mongoose.model('Faculty', FacultySchema);
const Allotment = mongoose.model('Allotment', AllotmentSchema);

async function clearDatabase() {
  try {
    console.log('🧹 Clearing database...');

    const facultyCount = await Faculty.countDocuments();
    const allotmentCount = await Allotment.countDocuments();

    console.log(`📊 Current data:`);
    console.log(`   Faculty records: ${facultyCount}`);
    console.log(`   Allotment records: ${allotmentCount}`);

    if (facultyCount > 0) {
      await Faculty.deleteMany({});
      console.log(`✅ Deleted ${facultyCount} faculty records`);
    }

    if (allotmentCount > 0) {
      await Allotment.deleteMany({});
      console.log(`✅ Deleted ${allotmentCount} allotment records`);
    }

    const newFacultyCount = await Faculty.countDocuments();
    const newAllotmentCount = await Allotment.countDocuments();

    console.log(`\n✨ Database cleared successfully!`);
    console.log(`📊 New data:`);
    console.log(`   Faculty records: ${newFacultyCount}`);
    console.log(`   Allotment records: ${newAllotmentCount}`);
    console.log(`\n✅ Ready to start fresh!`);

    process.exit(0);
  } catch (err) {
    console.error('❌ Error clearing database:', err);
    process.exit(1);
  }
}

clearDatabase();
