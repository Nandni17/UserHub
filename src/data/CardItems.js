import { Users2 as Users2Icon, UserCheck, UserX } from "lucide-react";
import users from "./Users";
const TotalUsers = users.length;
const ActiveUsers = users.filter(user => user.status === "Active").length;
const InactiveUsers = users.filter(user => user.status === "Inactive").length;
const MaleUsers = users.filter(user => user.gender === "Male").length;
const FemaleUsers = users.filter(user => user.gender === "Female").length;

const CardItems = [
    {
        icon : Users2Icon,
        description : "Users",
        value : TotalUsers,
        title : "Total Users"
    },
     {
        icon : UserCheck,
        description : "Active",
        value : ActiveUsers,
        title : "Active Users"
    },
     {
        icon : UserX,
        description : "Inactive",
        value : InactiveUsers,
        title : "Inactive Users"
    },
     {
        icon : Users2Icon,
        description : "Genders",
        value : `${MaleUsers} / ${FemaleUsers}`,
        title : "Male/Female"
    }
];

export default CardItems;