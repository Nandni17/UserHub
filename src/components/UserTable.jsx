import users from "../data/Users"
const UserTable = () => {
  return (
<>
  <div className="flex justify-between items-center bg-gray-100 p-4">
    <div>
      <h1 className="text-2xl font-semibold">All Users</h1>
      <p className="text-sm text-gray-500">
        Registered users records
      </p>
    </div>

    <button className="px-5 py-3 bg-gray-900 rounded-lg text-white hover:bg-gray-700">
      + Add User
    </button>
  </div>

  <div className="p-4">
    <h1 className="font-semibold text-lg">USER RECORDS TABLE</h1>
    <p className="text-sm text-gray-500">
      The table should contain all eight fields and action buttons.
    </p>
  </div>

  <div className="overflow-x-auto p-4">
    <table className="w-full border-collapse">

      <thead className="bg-gray-200 text-black">
        <tr>
          <th className="p-4 text-left">ID</th>
          <th className="p-4 text-left">Name</th>
          <th className="p-4 text-left">Email</th>
          <th className="p-4 text-left">Phone</th>
          <th className="p-4 text-left">Gender</th>
          <th className="p-4 text-left">City</th>
          <th className="p-4 text-left">Status</th>
          <th className="p-4 text-left">Created At</th>
        </tr>
      </thead>

      <tbody>
        {users.map((u) => (
          <tr key={u.id} className="border-b hover:bg-gray-50">

            <td className="p-4">{u.id}</td>
            <td className="p-4">{u.name}</td>
            <td className="p-4">{u.email}</td>
            <td className="p-4">{u.phone}</td>
            <td className="p-4">{u.gender}</td>
            <td className="p-4">{u.City}</td>

            <td className="p-4">
              <span className={`px-3 py-1 rounded-full text-sm ${
                u.status === "Active"
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}>
                {u.status}
              </span>
            </td>
            <td className="p-4">{u.createdat}</td>
          </tr>
        ))}
      </tbody>

    </table>
  </div>
</>

  )
}

export default UserTable