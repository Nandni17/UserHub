import { Users2 as Users2Icon, UserCheck, UserX } from "lucide-react";

const Cards = ({ icon, description, value, title }) => {
  return (
      <div className="border rounded-lg p-6 shadow-sm bg-white">
        <div className="flex justify-between items-center mb-3">
          {icon === Users2Icon && <Users2Icon className="text-blue-800" size={22} />}
          {icon === UserCheck && <UserCheck className="text-blue-800" size={22} />}
          {icon === UserX && <UserX className="text-blue-800" size={22} />}
          <span className="bg-blue-100 px-3 py-1 rounded-full text-blue-500 text-sm">
            {description}
          </span>
        </div>
        <h1 className="text-2xl font-bold">{value}</h1>
        <p className="text-gray-500 text-sm">{title}</p>
      </div>
  );
};

export default Cards;
