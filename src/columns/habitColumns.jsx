import {  getCategoryColor ,frequencyColorMap} from "../utilities/ColorMap";
import { PencilSquareIcon, TrashIcon,} from "@heroicons/react/24/outline";
export const  habitColumns  = (handleEdit)=>([
  { field: "id", headerName: "ID", width: 90 },
  {
    field: "name",
    headerName: "Name",
    width: 130,
    editable: true,
  },
  {
    field: "description",
    headerName: "Description",
    width: 160,
    editable: true,
  },
  {
    field: "category",  
    headerName: "Category ",
    width: 130,
    editable: true,
    renderCell: (params) => {
    const value = params.value
    const style = getCategoryColor(value) ;
    return (
      <span className={`px-2 py-1 rounded-full text-sm font-medium ${style}`}>
        {params.value}
      </span>
    );
  },

  },
  {
    field: "frequency",
    headerName: "Frequency ",
    width: 130,
    description: "This column has a value getter and is not sortable.",
  renderCell: (params) => {
    const value = params.value?.toLowerCase()
    const style = frequencyColorMap[value] || 'bg-gray-100 text-gray-800';
    return (
      <span className={`px-2 py-1 rounded-full text-sm font-medium ${style}`}>
        {params.value}
      </span>
    );
  },
  },
  {
    field: "customDays",
    headerName: "Custom Days",
    width: 160,

    editable: true,
  },
  {
    field: "isActive",
    headerName: "Is Active",

    editable: true,
  },
  {
    field: "createdAt",
    headerName: "Created At",
    width: 130,
    editable: true,
  },
  {
    field: "action",
    headerName: "Action",

    editable: false,
    renderCell: (params) => (
      <div className="flex gap-5 mt-3">
        <button onClick={() => handleEdit(params.row.id)}>
          <PencilSquareIcon className="h-5 w-5 text-blue-600 hover:text-blue-800" />
        </button>
        <button onClick={() => handleDelete(params.row.id)}>
          <TrashIcon className="h-5 w-5 text-red-600 hover:text-red-800" />
        </button>
      </div>
    ),
  },
]);