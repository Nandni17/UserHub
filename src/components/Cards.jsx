import {
  Users2 as Users2Icon,
  UserCheck,
  UserX
} from 'lucide-react';

const Cards = () => {
  return (
    
<div className="grid grid-cols-1 md:grid-cols-2 gap-6 m-4">

  <div className="border rounded-lg p-6 shadow-sm bg-white">
    <div className="flex justify-between items-center mb-3">
      <Users2Icon className="text-blue-800" size={22} />
      <span className="bg-blue-100 px-3 py-1 rounded-full text-blue-500 text-sm">
        Users
      </span>
    </div>
    <h1 className="text-2xl font-bold">120</h1>
    <p className="text-gray-500 text-sm">Total Users</p>
  </div>

  <div className="border rounded-lg p-6 shadow-sm bg-white">
    <div className="flex justify-between items-center mb-3">
      <UserCheck className="text-green-600" size={22} />
      <span className="bg-green-100 px-3 py-1 rounded-full text-green-600 text-sm">
        Active
      </span>
    </div>
    <h1 className="text-2xl font-bold">85</h1>
    <p className="text-gray-500 text-sm">Active Users</p>
  </div>

  <div className="border rounded-lg p-6 shadow-sm bg-white">
    <div className="flex justify-between items-center mb-3">
      <UserX className="text-red-500" size={22} />
      <span className="bg-red-100 px-3 py-1 rounded-full text-red-500 text-sm">
        Inactive
      </span>
    </div>
    <h1 className="text-2xl font-bold">35</h1>
    <p className="text-gray-500 text-sm">Inactive Users</p>
  </div>

  <div className="border rounded-lg p-6 shadow-sm bg-white">
    <div className="flex justify-between items-center mb-3">
      <Users2Icon className="text-purple-600" size={22} />
      <span className="bg-purple-100 px-3 py-1 rounded-full text-purple-600 text-sm">
        Gender
      </span>
    </div>
    <h1 className="text-2xl font-bold">65 / 55</h1>
    <p className="text-gray-500 text-sm">Male / Female</p>
  </div>

</div>

  )
}

export default Cards

