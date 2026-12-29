const DashBoard = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
        <h1 className="bg-emerald-500 text-white p-4">Welcome to the Dashboard</h1>
        <p className="text-gray-700">You are logged in as a user.</p>
        <p className="text-gray-700">You can view your dashboard here.</p>      
        <p className="text-gray-700">Happy coding!</p>
        <p className="text-gray-700">If you have any questions, feel free to ask.</p>
        <p className="text-gray-700">We're here to help you succeed!</p>
        <button className="bg-black hover:bg-gray-700 text-white font-bold py-2 px-4 rounded" onClick={()=>{localStorage.removeItem("token"); window.location.href = "/login";}}>Logout</button>
    </div>
  )
}

export default DashBoard
