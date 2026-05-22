// Quick script to check what's currently in MongoDB
const mongoose = require('./db');

const FacultySchema = new mongoose.Schema({
  name: String, branch: String, gmail: String,
  phonenumber: String, designation: String,
  totalDuties: Number, completedDuties: Number
});
const Faculty = mongoose.model('Faculty', FacultySchema);

const AllotmentSchema = new mongoose.Schema({
  data: mongoose.Schema.Types.Mixed,
  createdAt: { type: Date, default: Date.now }
});
const Allotment = mongoose.model('Allotment', AllotmentSchema);

async function check() {
  await new Promise(r => setTimeout(r, 3000)); // wait for connection
  
  const facultyCount = await Faculty.countDocuments();
  const allotmentCount = await Allotment.countDocuments();
  
  console.log(`\n=== MongoDB Status ===`);
  console.log(`Faculty records: ${facultyCount}`);
  console.log(`Allotment records: ${allotmentCount}`);
  
  if (facultyCount > 0) {
    const sample = await Faculty.find({}).limit(5);
    console.log(`\nSample Faculty (first 5):`);
    sample.forEach(f => {
      console.log(`  ${f.name} | ${f.branch} | totalDuties: ${f.totalDuties} | completedDuties: ${f.completedDuties}`);
    });
  }
  
  if (allotmentCount > 0) {
    const allot = await Allotment.findOne().sort({ createdAt: -1 });
    const data = allot.data;
    console.log(`\nAllotment data has:`);
    console.log(`  facultyData: ${data.facultyData ? data.facultyData.length : 0} records`);
    console.log(`  timetableData: ${data.timetableData ? data.timetableData.length : 0} records`);
    console.log(`  bulkAllotments: ${data.bulkAllotments ? data.bulkAllotments.length : 0} slots`);
    
    if (data.bulkAllotments && data.bulkAllotments.length > 0) {
      data.bulkAllotments.forEach((slot, i) => {
        const assigned = slot.allotment.filter(a => a.faculty).length;
        console.log(`    Slot ${i+1}: ${slot.date} ${slot.time} - ${assigned} assigned`);
      });
    }
  }
  
  process.exit(0);
}

check();
