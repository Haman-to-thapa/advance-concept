import React from "react";

const Analytics = () => {
  const metrics = [
    {
      title: "Total Sales",
      value: "$120,000",
      change: "+12%",
      isPositive: true,
    },
    {
      title: "Active Users",
      value: "1,200",
      change: "-8%",
      isPositive: false,
    },
    {
      title: "Website Visits",
      value: "8,500",
      change: "+5%",
      isPositive: true,
    },
    {
      title: "New Sign-Ups",
      value: "350",
      change: "+18%",
      isPositive: true,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-8">
      <div className="max-w-7xl mx-auto bg-white rounded-lg shadow-xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">
          Analytics Dashboard
        </h1>

        {/* Overview Metrics Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {metrics.map((metric, index) => (
            <div
              key={index}
              className={`flex justify-between items-center bg-white rounded-lg shadow-md p-6 border-l-4 ${
                metric.isPositive
                  ? "border-green-500"
                  : "border-red-500"
              }`}
            >
              <div>
                <h3 className="text-gray-700 font-semibold">
                  {metric.title}
                </h3>

                <p className="text-2xl font-bold text-gray-800 mt-2">
                  {metric.value}
                </p>
              </div>

              <div className="text-right">
                <p
                  className={`text-sm font-semibold ${
                    metric.isPositive
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {metric.change}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            Website Traffic
          </h2>

          <div className="bg-gray-100 rounded-lg h-72 flex items-center justify-center text-gray-500">
            Chart Placeholder
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            Sales Analytics
          </h2>

          <div className="bg-gray-100 rounded-lg h-72 flex items-center justify-center text-gray-500">
            Chart Placeholder
          </div>
        </div>

        {/* Recent Activities */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            Recent Activities
          </h2>

          <ul className="space-y-4">
            <li className="flex items-center justify-between bg-white rounded-lg shadow-md p-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-700">
                  User Registration
                </h3>

                <p className="text-sm text-gray-600">
                  New user signed up on 2026-02-16
                </p>
              </div>

              <p className="text-sm text-green-600 font-semibold">
                +200 Users
              </p>
            </li>

            <li className="flex items-center justify-between bg-white rounded-lg shadow-md p-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-700">
                  Website Traffic Surge
                </h3>

                <p className="text-sm text-gray-600">
                  Traffic increased by 8% on 2026-02-13
                </p>
              </div>

              <p className="text-sm text-blue-600 font-semibold">
                +200 Visits
              </p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Analytics;