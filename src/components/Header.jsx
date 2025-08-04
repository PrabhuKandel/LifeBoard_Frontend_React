import { BellIcon, UserCircleIcon } from "@heroicons/react/24/outline";
function Header() {
  return (
    <div className="flex items-center  bg-gray-100 my-3 mr-3 rounded-xl p-3  h-16">
      <div>
        <input
          className="bg-white rounded-2xl p-2 w-100 focus:outline-none"
          type="text"
          placeholder="Search....."
        />
      </div>
      <div className="flex items-center  flex-1 justify-end mr-20">
        <BellIcon className="w-10 h-10 mr-6 bg-white  rounded-full p-2" />
        <UserCircleIcon className="w-10 h-10 mr-3 bg-white  rounded-full p-2" />
        <div className="text-sm">
          <p className="font-bold text-md">Prabhu Kandel</p>
          <p className="text-gray-500 text-xs">test@gmaiil.com</p>
        </div>
        
      </div>
    </div>
  );
}

export default Header;
