const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/employee_db';
mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB Connected Successfully'))
  .catch((err) => console.error('MongoDB Connection Error:', err));

const employeeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  department: { type: String, required: true },
  designation: { type: String, required: true },
  status: { type: String, default: 'Active' },
  joiningDate: { type: String, required: true }
}, { timestamps: true });

const Employee = mongoose.model('Employee', employeeSchema);

const formatEmployee = (employeeDoc) => {
  return {
    id: employeeDoc._id,
    name: employeeDoc.name,
    email: employeeDoc.email,
    department: employeeDoc.department,
    designation: employeeDoc.designation,
    status: employeeDoc.status,
    joiningDate: employeeDoc.joiningDate
  };
};

app.get('/employees', async (req, res) => {
  try {
    const employees = await Employee.find();
    const formattedEmployees = employees.map(emp => formatEmployee(emp));
    res.json(formattedEmployees);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/employees', async (req, res) => {
  try {
    const newEmployee = new Employee(req.body);
    const savedEmployee = await newEmployee.save();
    res.status(201).json(formatEmployee(savedEmployee));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.put('/employees/:id', async (req, res) => {
  try {
    const updatedEmployee = await Employee.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedEmployee) return res.status(404).json({ error: 'Employee not found' });
    res.json(formatEmployee(updatedEmployee));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete('/employees/:id', async (req, res) => {
  try {
    const deletedEmployee = await Employee.findByIdAndDelete(req.params.id);
    if (!deletedEmployee) return res.status(404).json({ error: 'Employee not found' });
    res.json({ message: 'Employee deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});