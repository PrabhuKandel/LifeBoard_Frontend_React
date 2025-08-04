// FormDialog.js
import React from "react";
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

function FormDialog({
  open,
  onClose,
  onChange,
  title = "Form",
  fields = [],
  values,
  handleSubmit,
}) {
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{title}</DialogTitle>
      <form onSubmit={handleSubmit}>
        <DialogContent dividers className="space-y-4 mt-2">
          {fields.map((field) => {
            switch (field.type) {
              case "select":
                return (
                  <FormControl key={field.name} fullWidth>
                    <InputLabel id="demo-multiple-name-label">
                      {field.label}
                    </InputLabel>
                    <Select
                      sx={{ mb: 2 }}
                      key={field.name}
                      name={field.name}
                      // multiple={field.multiple && true}
                      multiple={!!field.multiple}
                      id="demo-select-small"
                      value={values[field.name]}
                      onChange={onChange}
                      input={<OutlinedInput label={field.label} />}
                      fullWidth
                    >
                      <MenuItem value="">
                        <em>None</em>
                      </MenuItem>

                      {field.options.map((option) => (
                        <MenuItem key={option.name} value={Number(option.id)}>
                          {option.name}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                );

              case "checkbox":
                return (
                  <FormControlLabel
                    sx={{ mb: 2 }}
                    key={field.name}
                    control={
                      <Checkbox
                        name={field.name}
                        checked={values[field.name]}
                        onChange={onChange}
                      />
                    }
                    label={field.label}
                  />
                );
              default:
                return (
                  <TextField
                    sx={{ mb: 2 }}
                    key={field.name}
                    fullWidth
                    label={field.label}
                    name={field.name}
                    type={field.type || "text"}
                    value={values[field.name]}
                    onChange={onChange}
                  />
                );
            }
          })}
        </DialogContent>

        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="contained">
            Submit
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}

export default FormDialog;
