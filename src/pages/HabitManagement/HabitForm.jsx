import { useState, useEffect } from "react";
import { postHabit, putHabit } from "../../api/HabitApi";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
  Select,
  OutlinedInput,
  FormControlLabel,
  Checkbox,
  FormControl,
  InputLabel,
} from "@mui/material";

function HabitForm({ open, onClose, categories, initialValues = null,handleFormSubmitSuccess }) {
  const defaultFormData = {
    name: "",
    habitCategoryId: "",
    description: "",
    frequency: "",
    habitCustomDay: [],
    isActive: true,
  };
  const [formData, setFormData] = useState(defaultFormData);

  useEffect(() => {
    if (initialValues) {
      setFormData({
        name: initialValues.name || "",
        habitCategoryId: initialValues.category?.id || "",
        description: initialValues.description || "",
        frequency: initialValues.frequency?.value ?? "",
        habitCustomDay:
          initialValues.customDays?.map((item) => item.value) || [],
        isActive: initialValues.isActive ?? true,
      });
    } else {
      setFormData(defaultFormData);
    }
  }, [open, initialValues]);

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;

    setFormData((prev) => {
      if (name === "frequency") {
        return {
          ...prev,
          frequency: Number(value),
          habitCustomDay: [],
        };
      }
      return {
        ...prev,
        [name]: type === "checkbox" ? checked : value,
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...formData,
      habitCustomDay: (Array.isArray(formData.habitCustomDay)
        ? formData.habitCustomDay
        : [formData.habitCustomDay]
      ).map((day) => ({
        day: day,
      })),
    };

    try {
      let response;
      if (initialValues?.id) {
        response = await putHabit(initialValues.id, payload);
  
      } else {
        response = await postHabit(payload);
   
      }

      onClose();
      handleFormSubmitSuccess();
    } catch (error) {
      console.log(error);
    }
  };

  const frequencyOptions = [
    { id: 0, name: "Daily" },
    { id: 1, name: "Weekly" },
    { id: 2, name: "Custom" },
  ];

  const habitCustomDayOptions = [
    { id: 0, name: "Sunday" },
    { id: 1, name: "Monday" },
    { id: 2, name: "Tuesday" },
    { id: 3, name: "Wednesday" },
    { id: 4, name: "Thursday" },
    { id: 5, name: "Friday" },
    { id: 6, name: "Saturday" },
  ];

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle> {initialValues? "Update Habit" :"Add Habit"}</DialogTitle>
      <form onSubmit={handleSubmit}>
        <DialogContent dividers className="space-y-4 mt-2">
          <TextField
            sx={{ mb: 2 }}
            fullWidth
            label="Name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
          />

          <FormControl fullWidth>
            <InputLabel id="demo-multiple-name-label">Category</InputLabel>
            <Select
              sx={{ mb: 2 }}
              name="habitCategoryId"
              id="demo-select-small"
              value={formData.habitCategoryId}
              onChange={handleChange}
              input={<OutlinedInput label="Category" />}
              fullWidth
            >
              <MenuItem value="">
                <em>None</em>
              </MenuItem>

              {categories.map((option) => (
                <MenuItem key={option.name} value={Number(option.id)}>
                  {option.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <TextField
            sx={{ mb: 2 }}
            fullWidth
            label="Description"
            name="description"
            type="text"
            value={formData.description}
            onChange={handleChange}
          />
          <FormControl fullWidth>
            <InputLabel id="demo-multiple-name-label">Frequency</InputLabel>
            <Select
              sx={{ mb: 2 }}
              name="frequency"
              id="demo-select-small"
              value={formData.frequency}
              onChange={handleChange}
              input={<OutlinedInput label="Frequency" />}
              fullWidth
            >
              <MenuItem value="">
                <em>None</em>
              </MenuItem>

              {frequencyOptions.map((option) => (
                <MenuItem key={option.name} value={Number(option.id)}>
                  {option.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          {(formData.frequency === 1 || formData.frequency === 2) && (
            <FormControl fullWidth>
              <InputLabel id="demo-multiple-name-label">Custom Days</InputLabel>
              <Select
                sx={{ mb: 2 }}
                name="habitCustomDay"
                id="demo-select-small"
                value={formData.habitCustomDay}
                multiple={formData.frequency === 2}
                onChange={handleChange}
                input={<OutlinedInput label="Custom Days" />}
                fullWidth
              >
                <MenuItem value="">
                  <em>None</em>
                </MenuItem>

                {habitCustomDayOptions.map((option) => (
                  <MenuItem key={option.name} value={Number(option.id)}>
                    {option.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          )}

          <FormControlLabel
            sx={{ mb: 2 }}
            control={
              <Checkbox
                name="isActive"
                checked={formData.isActive}
                onChange={handleChange}
              />
            }
            label="Is Active"
          />
        </DialogContent>

        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="contained">
            {initialValues? "Update": "Submit"}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}

export default HabitForm;
