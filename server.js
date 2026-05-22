const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const db = require('./db');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json({ limit: '50mb' }));
// Serve the static files in the directory
app.use(express.static(__dirname));

// Define Mongoose Schema and Model
const mongoose = require('./db');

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

const Allotment = mongoose.model('Allotment', AllotmentSchema);

const FacultySchema = new mongoose.Schema({
  name: { type: String, required: true },
  branch: { type: String, required: true },
  gmail: { type: String, required: true },
  phonenumber: { type: String, required: true },
  designation: { type: String, required: true },
  totalDuties: { type: Number, default: 0 },
  completedDuties: { type: Number, default: 0 }
});

const Faculty = mongoose.model('Faculty', FacultySchema);

// API to save bulk allotments
app.post('/api/allotments', async (req, res) => {
  const { appState } = req.body;
  
  if (!appState) {
    return res.status(400).json({ error: 'No data provided' });
  }

  try {
    // 1. Sync Faculty Data from Excel upload
    if (appState.facultyData && appState.facultyData.length > 0) {
      // Calculate duty counts per faculty NAME from the allotment results
      const dutyCounts = {};
      if (appState.bulkAllotments && appState.bulkAllotments.length > 0) {
        appState.bulkAllotments.forEach(slot => {
          if (slot.allotment && Array.isArray(slot.allotment)) {
            slot.allotment.forEach(a => {
              if (a.faculty && a.faculty.name) {
                const name = a.faculty.name.trim();
                dutyCounts[name] = (dutyCounts[name] || 0) + 1;
              }
            });
          }
        });
      }
      
      console.log(`Duty counts calculated for ${Object.keys(dutyCounts).length} faculty members:`, dutyCounts);

      // Preserve existing completedDuties before clearing
      const existingFaculty = await Faculty.find({});
      const completedMap = {};
      existingFaculty.forEach(f => {
        completedMap[f.name.trim()] = f.completedDuties || 0;
      });

      // Clear old faculty data and insert fresh from Excel
      await Faculty.deleteMany({});

      for (const f of appState.facultyData) {
        if (!f.name) continue;

        const nameKey = f.name.trim();
        const assignedDuties = dutyCounts[nameKey] || 0;
        const previousCompleted = completedMap[nameKey] || 0;

        await Faculty.create({
          name: f.name || 'Unknown',
          branch: f.department || '-',
          gmail: f.email || '-',
          phonenumber: f.phone || '-',
          designation: f.designation || '-',
          totalDuties: assignedDuties,
          completedDuties: previousCompleted
        });
      }
      
      console.log(`Saved ${appState.facultyData.length} faculty members to MongoDB.`);
    }

    // 2. Save the Allotment State
    await Allotment.deleteMany({});
    await Allotment.create({ data: appState });
    
    res.json({ success: true, message: 'Allotments and Faculty saved successfully!' });
  } catch (err) {
    console.error('Error saving allotments:', err);
    res.status(500).json({ error: 'Database error' });
  }
});

// API to get all faculty with duty counts
// API to get all faculty or by email
app.get('/api/faculty', async (req, res) => {
  try {
    const email = req.query.email ? req.query.email.toLowerCase().trim() : null;
    
    if (email) {
      const faculty = await Faculty.findOne({ gmail: email });
      if (!faculty) {
        return res.json({ success: false, message: 'Faculty not found.' });
      }
      return res.json({ success: true, data: faculty });
    }
    
    const faculty = await Faculty.find({});
    res.json({ success: true, data: faculty });
  } catch (err) {
    console.error('Error fetching faculty:', err);
    res.status(500).json({ error: 'Database error' });
  }
});

// API to update completedDuties for a faculty member
app.patch('/api/faculty/:id', async (req, res) => {
  try {
    const { completedDuties } = req.body;
    const updated = await Faculty.findByIdAndUpdate(
      req.params.id,
      { completedDuties },
      { new: true }
    );
    if (!updated) return res.status(404).json({ error: 'Faculty not found' });
    res.json({ success: true, data: updated });
  } catch (err) {
    console.error('Error updating faculty:', err);
    res.status(500).json({ error: 'Database error' });
  }
});

// API to retrieve saved allotments
app.get('/api/allotments', async (req, res) => {
  try {
    const latestAllotment = await Allotment.findOne().sort({ createdAt: -1 });
    
    if (latestAllotment && latestAllotment.data) {
      res.json({ success: true, data: latestAllotment.data });
    } else {
      res.json({ success: true, data: null });
    }
  } catch (err) {
    console.error('Error fetching allotments:', err);
    res.status(500).json({ error: 'Database error' });
  }
});

// API to login — checks Faculty collection for role-based redirect
app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Email and password are required.' });
  }

  try {
    // 1. Admin check (hardcoded)
    if (email === 'admin@kletech.ac.in' && password === 'admin@123') {
      return res.json({ success: true, role: 'admin', redirect: 'kle_exam_portal.html' });
    }

    // 2. Look up faculty by email (gmail field) in MongoDB
    const faculty = await Faculty.findOne({ gmail: email });

    if (!faculty) {
      return res.json({ success: false, message: 'Invalid email or password!' });
    }

    // Use phone number as default password for faculty
    if (password !== faculty.phonenumber) {
      return res.json({ success: false, message: 'Invalid email or password!' });
    }

    // 3. Check designation for invigilator role
    const designation = (faculty.designation || '').toLowerCase().trim();
    const isInvigilator = designation.includes('teaching assistant') ||
                          designation.includes('assistant teaching') ||
                          designation.includes('lecturer');

    if (isInvigilator) {
      return res.json({
        success: true,
        role: 'invigilator',
        redirect: 'invigilation-report.html',
        faculty: {
          name: faculty.name,
          email: faculty.gmail,
          designation: faculty.designation,
          branch: faculty.branch
        }
      });
    }

    // 4. Other faculty (non-invigilator designation)
    return res.json({
      success: true,
      role: 'faculty',
      redirect: 'index.html',
      faculty: {
        name: faculty.name,
        email: faculty.gmail,
        designation: faculty.designation,
        branch: faculty.branch
      }
    });

  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ success: false, message: 'Server error. Please try again.' });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
