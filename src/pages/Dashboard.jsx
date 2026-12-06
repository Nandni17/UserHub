import Cards from "../components/Cards"
import Header from "../components/Header"
import UserTable from "../components/UserTable"

const Dashboard = () => {
  return (
    <>
    <div>
    <Header/>

    <div className="m-3">
    <h1 className="text-3xl text-black">Dashboard Overview</h1>
    <p className="text-gray-800">Manage and monitor all registered users</p>
    </div>

    <Cards/>
    <UserTable/>
    </div>
    </>
  )
}

export default Dashboard