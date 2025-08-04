// Generates a color from a predefined palette or falls back to gray
const predefinedColors = [
  'bg-red-100 text-red-800',
  'bg-green-100 text-green-800',
  'bg-blue-100 text-blue-800',
  'bg-yellow-100 text-yellow-800',
  'bg-purple-100 text-purple-800',
  'bg-pink-100 text-pink-800',
  'bg-indigo-100 text-indigo-800',
  'bg-teal-100 text-teal-800',
];

export let  categoryColorMap = {};

export const generateCategoryColorMap = (categories) => {
  const map = {};
  categories.forEach((category, index) => {
    map[category.name] = predefinedColors[index % predefinedColors.length] || 'bg-gray-100 text-gray-800';
  });
  categoryColorMap = map;
};

// Returns color for a given category name
export const getCategoryColor = (categoryName) => {
  return categoryColorMap[categoryName] || 'bg-gray-100 text-gray-800';
};

 export const frequencyColorMap = {
  daily: 'bg-blue-100 text-blue-800',
  weekly: 'bg-green-100 text-green-800',
  custom: 'bg-purple-100 text-purple-800',
};