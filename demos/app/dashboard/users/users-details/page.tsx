const Details = () => {
  const user = {
    name: "John Deo",
    email: "john.doe@example.com",
    role: "Admin",
    status: "Active",
    bio: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.",
    profilePicture: "https://randomuser.me/api/portraits/men/1.jpg",
    activities: [
      { id: 1, descripitons: "Updated password", timestamp: "2025-02-10" },
      { id: 2, descripitons: "Changed email address", timestamp: "2025-01-25" },
      {
        id: 3,
        descripitons: "Logged in from a new device",
        timestamp: "2025-01-15",
      },
    ],
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-xl p-8">
        <div className="flex items-center mb-8">
          <img
            src={user?.profilePicture || "/default.png"}
            alt="profile"
            className="w-20 h-20 rounded-full object-cover mr-6"
          />

          <div className="">
            <h1 className="text-3xl font-bold text-gray-800">{user.name}</h1>
            <p className="text-sm text-gray-800">{user.email}</p>
            <p className="text-sm text-gray-600">{user.role}</p>
            <p
              className={`text-sm mt-2  ${user.status === "Active" ? "text-green-500" : "text-red-500"}`}
            >
              {" "}
              Status: {user.status}
            </p>
          </div>
        </div>
        {/* Bio section */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            About
          </h2>
          <p className="text-gray-600">{user.bio}</p>
        </div>


      {/* Activeites timeline */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-700 mb-4"> Recent Activities</h2>
        <ul className="space-y-4">
          {user.activities.map((acitvity) => (
            <li 
            key={acitvity.id}
            className="flex items-center space-x-4"
            >
              <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center">
                <span>A</span>
              </div>
              <div className="">
                <p className="text-gray-700">{acitvity.descripitons}</p>
                <p className="text-sm text-gray-500">{acitvity.timestamp}</p>
              </div>
            </li>
          ))}
        </ul>
          {/* Action Section
           */}

            <div className="flex justify-end space-x-4">
          <button
          className='px-6 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors'
          >Cancel</button>
          <button className='px-6 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors'>Save Changes</button>
        </div>
      </div>
      </div>
    </div>
  );
};

export default Details;
