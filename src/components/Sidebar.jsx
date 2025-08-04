import React from 'react'

function Sidebar() {

   const sections = [
    {
      title: "Main",
      items: [
        { title: "Dashboard", icon: "Chart_fill" },
      ],
    },
    {
      title: "Habits",
      items: [
        { title: "Habit Management", icon: "Settings" },
        { title: "Habit Log", icon: "List" },
        { title: "Habit Analytics", icon: "Chart" },
      ],
    },
    {
      title: "Gym",
      items: [
        { title: "Workout Plans", icon: "Dumbbell" },
        { title: "Progress", icon: "BarChart" },
      ],
    },

       {
      title: "General",
      items: [
        { title: "Settings", icon: "Settings" },
        { title: "Logout", icon: "Logout" },
      ],
    },



  ];

 


  return (
    <div className='flex flex-col h-[calc(100vh-1.5rem)] w-72  border-1  border-gray-300 shadow-sm items-center m-3  bg-gray-100 rounded-3xl p-4'>

        <div className='mb-6 mt-2 w-full'>
            <h1 className='font-bold text-2xl text-center'>LIFE <span className='text-green-700'>BOARD</span></h1>
        </div>

      
        <div className='flex-col  w-full mt-10'>
        {sections.map((section, idx) => (
          <div key={idx} className='mb-10'>
            <h2 className='text-sm text-gray-500 uppercase px-2 mb-2'>{section.title}</h2>
            <ul className='space-y-2'>
              {section.items.map((item, index) => (
                <li key={index} className='text-md px-4 py-1 hover:bg-gray-200 rounded-md cursor-pointer'>
                  {item.title}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

     
    </div>
  )
}

export default Sidebar
