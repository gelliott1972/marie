import { useState } from 'react';
import {
  Box,
  Typography,
  TextField,
  Button,
  IconButton,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import { useNavigate } from 'react-router-dom';
import { categories } from '../data/mockData';

const GoalForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    targetDate: '',
  });
  const [tasks, setTasks] = useState([{ id: 1, title: '', completed: false }]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleTaskChange = (id, value) => {
    setTasks(prev => prev.map(task =>
      task.id === id ? { ...task, title: value } : task
    ));
  };

  const addTask = () => {
    const newId = Math.max(...tasks.map(t => t.id), 0) + 1;
    setTasks(prev => [...prev, { id: newId, title: '', completed: false }]);
  };

  const removeTask = (id) => {
    if (tasks.length > 1) {
      setTasks(prev => prev.filter(t => t.id !== id));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newGoal = {
      ...formData,
      id: `goal-${Date.now()}`,
      progress: 0,
      tasks: tasks.filter(t => t.title.trim()),
      createdAt: new Date().toISOString(),
    };
    console.log('New goal:', newGoal);
    alert('Goal created! (Demo mode - check console)');
    navigate('/goals');
  };

  return (
    <Box sx={{ pb: 10 }}>
      {/* Header */}
      <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
        <IconButton onClick={() => navigate(-1)} sx={{ color: '#222' }}>
          <ArrowBackIcon />
        </IconButton>
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          New Goal
        </Typography>
      </Box>

      {/* Form */}
      <Box component="form" onSubmit={handleSubmit} sx={{ px: 3 }}>
        <TextField
          fullWidth
          label="Goal Title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
          sx={{ mb: 2 }}
          placeholder="e.g., Run a marathon"
        />

        <TextField
          fullWidth
          label="Description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          multiline
          rows={3}
          sx={{ mb: 2 }}
          placeholder="Why is this goal important to you?"
        />

        <FormControl fullWidth sx={{ mb: 2 }}>
          <InputLabel>Category</InputLabel>
          <Select
            name="category"
            value={formData.category}
            label="Category"
            onChange={handleChange}
            required
          >
            {categories.map((cat) => (
              <MenuItem key={cat.value} value={cat.value}>
                {cat.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <TextField
          fullWidth
          label="Target Date"
          name="targetDate"
          type="date"
          value={formData.targetDate}
          onChange={handleChange}
          required
          InputLabelProps={{ shrink: true }}
          sx={{ mb: 3 }}
        />

        {/* Tasks Section */}
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, color: '#222' }}>
          Break it into tasks
        </Typography>

        {tasks.map((task, index) => (
          <Box key={task.id} sx={{ display: 'flex', gap: 1, mb: 1 }}>
            <TextField
              fullWidth
              size="small"
              placeholder={`Task ${index + 1}`}
              value={task.title}
              onChange={(e) => handleTaskChange(task.id, e.target.value)}
            />
            <IconButton
              onClick={() => removeTask(task.id)}
              disabled={tasks.length === 1}
              sx={{ color: '#717171' }}
            >
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Box>
        ))}

        <Button
          startIcon={<AddIcon />}
          onClick={addTask}
          sx={{ mt: 1, mb: 3, textTransform: 'none' }}
        >
          Add Task
        </Button>

        {/* Submit Button */}
        <Button
          type="submit"
          variant="contained"
          fullWidth
          sx={{
            py: 1.5,
            bgcolor: '#FF5A5F',
            '&:hover': { bgcolor: '#E04A4F' },
            textTransform: 'none',
            fontWeight: 600,
            fontSize: '1rem',
          }}
        >
          Create Goal
        </Button>
      </Box>
    </Box>
  );
};

export default GoalForm;
