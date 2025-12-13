const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'momease_default_secret_key';

// Middleware
app.use(cors());
app.use(express.json());
app.use('/static', express.static('../static'));
app.use(express.static('../'));

// In-memory storage (in a real app, you would use a database)
let users = [];
let profiles = [];
let routines = [];
let tasks = [];
let reminders = [];

// Helper function to find user
const findUser = (username, email) => {
  return users.find(user => 
    user.username === username || user.email === email
  );
};

// Helper function to find user by ID
const findUserById = (id) => {
  return users.find(user => user.id === id);
};

// Helper function to find routine by user ID
const findRoutineByUserId = (userId) => {
  return routines.find(routine => routine.userId === userId);
};

// Helper function to find tasks by user ID
const findTasksByUserId = (userId) => {
  return tasks.filter(task => task.userId === userId);
};

// Helper function to find reminders by user ID
const findRemindersByUserId = (userId) => {
  return reminders.filter(reminder => reminder.userId === userId);
};

// Helper function to call Python AI service
async function callPythonAIService(endpoint, data) {
  // In a real implementation, this would make an HTTP request to the Python service
  // For now, we'll simulate the response
  return {
    data: {
      tip: "Sample AI-generated tip based on child's age and category",
      explanation: "This is a simulated response from the Python AI engine"
    }
  };
}

// Routes
// Register endpoint
app.post('/api/register', async (req, res) => {
  try {
    const { fullname, email, username, password } = req.body;
    
    // Check if user already exists
    const existingUser = findUser(username, email);
    if (existingUser) {
      return res.status(400).json({ 
        success: false, 
        message: 'User already exists with this username or email' 
      });
    }
    
    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    
    // Create new user
    const newUser = {
      id: Date.now().toString(),
      fullname,
      email,
      username,
      password: hashedPassword,
      createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    
    // Create default profile
    const newProfile = {
      userId: newUser.id,
      firstName: fullname.split(' ')[0],
      lastName: fullname.split(' ').slice(1).join(' ') || '',
      email,
      phone: '',
      dob: '',
      language: 'English',
      address: '',
      familyMembers: []
    };
    
    profiles.push(newProfile);
    
    // Generate JWT token
    const token = jwt.sign({ id: newUser.id }, JWT_SECRET, { expiresIn: '7d' });
    
    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      token,
      user: {
        id: newUser.id,
        fullname: newUser.fullname,
        email: newUser.email,
        username: newUser.username
      }
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Server error during registration' 
    });
  }
});

// Login endpoint
app.post('/api/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    
    // Find user
    const user = users.find(u => u.username === username || u.email === username);
    if (!user) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid credentials' 
      });
    }
    
    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid credentials' 
      });
    }
    
    // Generate JWT token
    const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: '7d' });
    
    res.json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        fullname: user.fullname,
        email: user.email,
        username: user.username
      }
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Server error during login' 
    });
  }
});

// Get user profile
app.get('/api/profile/:userId', (req, res) => {
  try {
    const { userId } = req.params;
    
    // Find profile
    const profile = profiles.find(p => p.userId === userId);
    if (!profile) {
      return res.status(404).json({ 
        success: false, 
        message: 'Profile not found' 
      });
    }
    
    res.json({
      success: true,
      profile
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Server error fetching profile' 
    });
  }
});

// Update user profile
app.put('/api/profile/:userId', (req, res) => {
  try {
    const { userId } = req.params;
    const updates = req.body;
    
    // Find profile index
    const profileIndex = profiles.findIndex(p => p.userId === userId);
    if (profileIndex === -1) {
      return res.status(404).json({ 
        success: false, 
        message: 'Profile not found' 
      });
    }
    
    // Update profile
    profiles[profileIndex] = { ...profiles[profileIndex], ...updates };
    
    res.json({
      success: true,
      message: 'Profile updated successfully',
      profile: profiles[profileIndex]
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Server error updating profile' 
    });
  }
});

// AI Poems and Stories endpoint
app.post('/api/ai/generate-content', (req, res) => {
  try {
    const { type, childName, age, language, topic } = req.body;
    
    // In a real implementation, this would call a Python AI service
    // For now, we'll simulate AI-generated content
    
    let content = '';
    
    if (type === 'poem') {
      content = `A beautiful poem for ${childName} about ${topic}.
      
In a land of wonder and delight,
Where dreams take flight both day and night,
Lived a child whose heart was bright,
${childName}, a lovely sight!

With eyes that sparkle, smile so wide,
In adventures they would confide,
Learning new things far and wide,
With joy as their lifelong guide.`;
    } else if (type === 'story') {
      content = `An exciting story for ${childName} about ${topic}.
      
Once upon a time, in a cozy little house, lived ${childName}, a curious ${age}-year-old who loved to explore. One sunny morning, they discovered a magical garden in their backyard where flowers could talk and butterflies shared secrets. 

"${childName}, we've been waiting for you!" whispered a wise old oak tree. "We need your help to save our garden from the Grumpy Cloud who's blocking our sunshine."

With courage in their heart, ${childName} embarked on a journey to find the Grumpy Cloud and convince it to share the sunshine fairly with all the plants in the garden.`;
    }
    
    res.json({
      success: true,
      content,
      title: `${type === 'poem' ? 'Poem' : 'Story'} for ${childName}`,
      language
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Server error generating content' 
    });
  }
});

// Health tips endpoint
app.get('/api/health/tips/:category', (req, res) => {
  try {
    const { category } = req.params;
    
    // In a real implementation, this would call a Python AI service
    // For now, we'll provide sample tips
    
    const tips = {
      nutrition: [
        "Include colorful fruits and vegetables in every meal",
        "Choose whole grains over refined grains",
        "Ensure adequate protein intake from varied sources",
        "Limit processed foods and sugary drinks",
        "Encourage family meals without distractions"
      ],
      sleep: [
        "Maintain consistent bedtimes and wake-up times",
        "Create a calming bedtime routine",
        "Keep bedrooms cool, dark, and quiet",
        "Limit screen time 1 hour before bedtime",
        "Encourage physical activity during the day"
      ],
      exercise: [
        "Aim for at least 60 minutes of active play daily",
        "Include both structured activities and free play",
        "Make physical activity a family affair",
        "Encourage outdoor play when possible",
        "Limit sedentary time, especially screen time"
      ]
    };
    
    res.json({
      success: true,
      category,
      tips: tips[category] || []
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Server error fetching health tips' 
    });
  }
});

// Auth middleware
const authMiddleware = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  
  if (!token) {
    return res.status(401).json({ 
      success: false, 
      message: 'No token, authorization denied' 
    });
  }
  
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ 
      success: false, 
      message: 'Token is not valid' 
    });
  }
};

// Protected route example
app.get('/api/user/dashboard', authMiddleware, (req, res) => {
  const user = findUserById(req.user.id);
  if (!user) {
    return res.status(404).json({ 
      success: false, 
      message: 'User not found' 
    });
  }
  
  res.json({
    success: true,
    user: {
      id: user.id,
      fullname: user.fullname,
      email: user.email,
      username: user.username
    }
  });
});

// === Daily Routine APIs ===

// Get user's routine
app.get('/api/routine', authMiddleware, (req, res) => {
  try {
    const routine = findRoutineByUserId(req.user.id) || {
      userId: req.user.id,
      morning: [],
      study: [],
      sleep: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    res.json({
      success: true,
      routine
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Server error fetching routine' 
    });
  }
});

// Update user's routine
app.put('/api/routine', authMiddleware, (req, res) => {
  try {
    const { morning, study, sleep } = req.body;
    const userId = req.user.id;
    
    // Find existing routine or create new one
    let routine = findRoutineByUserId(userId);
    
    if (routine) {
      // Update existing routine
      routine.morning = morning || routine.morning;
      routine.study = study || routine.study;
      routine.sleep = sleep || routine.sleep;
      routine.updatedAt = new Date().toISOString();
    } else {
      // Create new routine
      routine = {
        userId,
        morning: morning || [],
        study: study || [],
        sleep: sleep || [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      routines.push(routine);
    }
    
    res.json({
      success: true,
      message: 'Routine updated successfully',
      routine
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Server error updating routine' 
    });
  }
});

// Get user's tasks
app.get('/api/tasks', authMiddleware, (req, res) => {
  try {
    const userTasks = findTasksByUserId(req.user.id);
    
    res.json({
      success: true,
      tasks: userTasks
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Server error fetching tasks' 
    });
  }
});

// Add new task
app.post('/api/tasks', authMiddleware, (req, res) => {
  try {
    const { name, description, time, category, completed } = req.body;
    const userId = req.user.id;
    
    // Create new task
    const newTask = {
      id: Date.now().toString(),
      userId,
      name,
      description,
      time,
      category,
      completed: completed || false,
      createdAt: new Date().toISOString()
    };
    
    tasks.push(newTask);
    
    res.status(201).json({
      success: true,
      message: 'Task added successfully',
      task: newTask
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Server error adding task' 
    });
  }
});

// Update task
app.put('/api/tasks/:taskId', authMiddleware, (req, res) => {
  try {
    const { taskId } = req.params;
    const updates = req.body;
    const userId = req.user.id;
    
    // Find task
    const taskIndex = tasks.findIndex(t => t.id === taskId && t.userId === userId);
    if (taskIndex === -1) {
      return res.status(404).json({ 
        success: false, 
        message: 'Task not found' 
      });
    }
    
    // Update task
    tasks[taskIndex] = { ...tasks[taskIndex], ...updates, updatedAt: new Date().toISOString() };
    
    res.json({
      success: true,
      message: 'Task updated successfully',
      task: tasks[taskIndex]
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Server error updating task' 
    });
  }
});

// Delete task
app.delete('/api/tasks/:taskId', authMiddleware, (req, res) => {
  try {
    const { taskId } = req.params;
    const userId = req.user.id;
    
    // Find task index
    const taskIndex = tasks.findIndex(t => t.id === taskId && t.userId === userId);
    if (taskIndex === -1) {
      return res.status(404).json({ 
        success: false, 
        message: 'Task not found' 
      });
    }
    
    // Remove task
    tasks.splice(taskIndex, 1);
    
    res.json({
      success: true,
      message: 'Task deleted successfully'
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Server error deleting task' 
    });
  }
});

// Get user's reminders
app.get('/api/reminders', authMiddleware, (req, res) => {
  try {
    const userReminders = findRemindersByUserId(req.user.id);
    
    res.json({
      success: true,
      reminders: userReminders
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Server error fetching reminders' 
    });
  }
});

// Add new reminder
app.post('/api/reminders', authMiddleware, (req, res) => {
  try {
    const { title, description, time, type } = req.body;
    const userId = req.user.id;
    
    // Create new reminder
    const newReminder = {
      id: Date.now().toString(),
      userId,
      title,
      description,
      time,
      type,
      createdAt: new Date().toISOString()
    };
    
    reminders.push(newReminder);
    
    res.status(201).json({
      success: true,
      message: 'Reminder added successfully',
      reminder: newReminder
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Server error adding reminder' 
    });
  }
});

// Update reminder
app.put('/api/reminders/:reminderId', authMiddleware, (req, res) => {
  try {
    const { reminderId } = req.params;
    const updates = req.body;
    const userId = req.user.id;
    
    // Find reminder
    const reminderIndex = reminders.findIndex(r => r.id === reminderId && r.userId === userId);
    if (reminderIndex === -1) {
      return res.status(404).json({ 
        success: false, 
        message: 'Reminder not found' 
      });
    }
    
    // Update reminder
    reminders[reminderIndex] = { ...reminders[reminderIndex], ...updates, updatedAt: new Date().toISOString() };
    
    res.json({
      success: true,
      message: 'Reminder updated successfully',
      reminder: reminders[reminderIndex]
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Server error updating reminder' 
    });
  }
});

// Delete reminder
app.delete('/api/reminders/:reminderId', authMiddleware, (req, res) => {
  try {
    const { reminderId } = req.params;
    const userId = req.user.id;
    
    // Find reminder index
    const reminderIndex = reminders.findIndex(r => r.id === reminderId && r.userId === userId);
    if (reminderIndex === -1) {
      return res.status(404).json({ 
        success: false, 
        message: 'Reminder not found' 
      });
    }
    
    // Remove reminder
    reminders.splice(reminderIndex, 1);
    
    res.json({
      success: true,
      message: 'Reminder deleted successfully'
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Server error deleting reminder' 
    });
  }
});

// AI Integration APIs

// Generate morning routine suggestions
app.post('/api/ai/morning-routine', authMiddleware, async (req, res) => {
  try {
    const { childName, childAge } = req.body;
    
    // Call Python AI service for morning routine
    const aiResponse = await callPythonAIService('http://localhost:5000/api/parenting-tip', {
      age: childAge,
      category: 'morning'
    });
    
    res.json({
      success: true,
      suggestions: aiResponse.data || {},
      childName,
      childAge
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Server error generating morning routine suggestions' 
    });
  }
});

// Generate study time suggestions
app.post('/api/ai/study-time', authMiddleware, async (req, res) => {
  try {
    const { childName, childAge } = req.body;
    
    // Call Python AI service for study time
    const aiResponse = await callPythonAIService('http://localhost:5000/api/parenting-tip', {
      age: childAge,
      category: 'study'
    });
    
    res.json({
      success: true,
      suggestions: aiResponse.data || {},
      childName,
      childAge
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Server error generating study time suggestions' 
    });
  }
});

// Generate sleep schedule suggestions
app.post('/api/ai/sleep-schedule', authMiddleware, async (req, res) => {
  try {
    const { childName, childAge } = req.body;
    
    // Call Python AI service for sleep schedule
    const aiResponse = await callPythonAIService('http://localhost:5000/api/parenting-tip', {
      age: childAge,
      category: 'sleep'
    });
    
    res.json({
      success: true,
      suggestions: aiResponse.data || {},
      childName,
      childAge
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Server error generating sleep schedule suggestions' 
    });
  }
});

// Serve frontend files
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/../index.html');
});

// Route for routine page
app.get('/routine', (req, res) => {
  res.sendFile(__dirname + '/../templates/routine.html');
});

// Route for poems and stories page
app.get('/poems_stories', (req, res) => {
  res.sendFile(__dirname + '/../templates/poems_stories.html');
});

// Start server
app.listen(PORT, () => {
  console.log(`MomEase backend server running on port ${PORT}`);
  console.log(`API endpoints available at http://localhost:${PORT}/api`);
});

module.exports = app;