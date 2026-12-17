import Cards from "../components/Cards"
import Header from "../components/Header"
import UserTable from "../components/UserTable"
import CardItems from "../data/CardItems"
import Counter from "./Counter"

const Dashboard = () => {
  return (
    <>
    <div>
    <Header/>

    <div className="m-3">
    <h1 className="text-3xl text-black">Dashboard Overview</h1>
    <p className="text-gray-800">Manage and monitor all registered users</p>
    </div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-6 m-4">
    {CardItems.map((ci) =>{
        return (
          <Cards 
            key={ci.title}
            icon={ci.icon}
            description={ci.description}
            value={ci.value}
            title={ci.title}
          />
        )
    })}
    </div>
    <UserTable/>
    </div>
    </>
  )
}

export default Dashboard