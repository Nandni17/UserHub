import { User2Icon } from "lucide-react";
const Header = () => {
  return (
    <>
      <div className="w-full bg-gray-900 p-4 rounded-sm flex justify-between">
        <div className="flex space-x-3">
          <div className="text-black p-3 rounded-xl bg-green-600">
            <User2Icon size={20} />
          </div>

          <div>
            <h1 className="font-bold text-white text-2xl">UserHub</h1>
            <p className="text-sm text-gray-500">Management Dashboard</p>
          </div>
        </div>

        <div className="mt-3">
          <h1 className="text-green-700 bg-gray-800 p-2 rounded-2xl">
            Admin Panel
          </h1>
        </div>
      </div>
    </>
  );
};

export default Header;
