import Card from "../../components/Card";
import DataTable from "../../components/DataTable";
import {
  CheckCircleIcon,
  PlusCircleIcon,
  ClipboardDocumentCheckIcon,
  TagIcon
} from "@heroicons/react/24/outline";
import PreviewCard from "../../components/PreviewCard";
import PieChart from "../../components/PieChart";
import { useState, useEffect } from "react";
import FormDialog from "../../components/FormDialog";
import { fetchHabitCategories, fetchHabits } from "../../api/HabitApi";
import { CircularProgress } from "@mui/material";
import { generateCategoryColorMap} from "../../utilities/ColorMap";
import { habitColumns } from "../../columns/habitColumns";
import HabitForm from "./HabitForm";

function HabitList() {

  const [habits, setHabits] = useState([]);
   const [open, setOpen] = useState(false);
  const [categories, setCategories] = useState();
  const [loading,setLoading] =useState(true);
  const [editHabit, setEditHabit] =useState(null);
  const [refreshTrigger, setRefreshTrigger] = useState(false);
  

  //reflect change in table when data is added or submitted

  const handleFormSubmitSuccess = ()=>{
    setRefreshTrigger(prev=>!prev)
  }
 const newestHabits = [...habits]
  .filter(habit => habit.createdAt)
  .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  .slice(0, 5);

  //counting habits by category
  const categoryCounts = habits.reduce((acc, habit) => {
  const category = habit.category?.name || 'Uncategorized';
  acc[category] = (acc[category] || 0) + 1;
  return acc;
}, {});

//converting to pie chart form
const categoryData = Object.entries(categoryCounts).map(([name, count], index) => ({
  id: index,
  value: count,
  label: name,
}));



  useEffect(()=>{
    fetchHabits() 
    .then((response)=>setHabits(response.data))
    .catch((error)=>console.error(error))
    .finally(()=>setLoading(false))
  },[refreshTrigger]);


  useEffect(()=>{
    fetchHabitCategories() 
    .then((response)=>
      {setCategories(response.data)
        generateCategoryColorMap(response.data);
      })
    .catch((error)=>console.error(error))
    .finally()
  },[]);


  const rows = habits.map(habit=>({
    id: habit.id,
    name: habit.name,
    description: habit.description,
    category:habit.category.name,
    frequency: habit.frequency.name,
    customDays: habit.customDays?habit.customDays.map((day) => day.name).join(', '):"",
    isActive: habit.isActive,
    createdAt: new Date(habit.createdAt).toLocaleDateString()
    
  }))

  //edit form
  const handleEdit = (habitId)=>{
  const habit = habits.find(h => h.id == habitId);
  if (habit) {
    setEditHabit(habit); 
    setOpen(true);
  } 
  }

  return (
    <div className="flex flex-col   gap-4 h-full ">
      <div className="grid grid-cols-[4fr_1fr] gap-3 ">
        <div className=" flex flex-col gap-3">
          <div className=" grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4">
            <Card
              title="Total Habits"
              value={habits.length}
              icon={<ClipboardDocumentCheckIcon/>}
              className="bg-green-700"
            />
            <Card
              title="Active Habits"
              value={habits.filter((habit)=>habit.isActive).length}
              icon={<CheckCircleIcon />}
              className="bg-yellow-700"
            />
            <Card
              title="Habit Category"
               value={[...new Set(habits.map(habit => habit.category.name))].length}
              icon={<TagIcon />}
              className="bg-blue-700"
            />
          </div>
          <PieChart data={categoryData} />
        </div>

        <PreviewCard
          className="bg-white"
          title="Newest Habits"
          items={newestHabits}
        />
      </div>
      <div>
        <div className="flex  justify-end">  
        <button className="flex items-center gap-1 text-white bg-green-600 hover:bg-green-700 px-3 mb-2 py-2 rounded-xl" onClick={()=>{setOpen(true)}}>
          <PlusCircleIcon className="w-5 h-5" />
          New
        </button>
        </div>

               {!loading ?<DataTable rows={rows} columns={habitColumns(handleEdit)} />: <CircularProgress color="secondary" />
        }
      </div>
      
       {categories && <HabitForm open={open} onClose={() => {setOpen(false); setEditHabit(null)}} categories={categories} initialValues={editHabit} handleFormSubmitSuccess={handleFormSubmitSuccess}/>}

    </div> 
  )

}

export default HabitList;
