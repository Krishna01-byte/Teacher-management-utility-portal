"use client";
import { useState } from 'react';

export default function Salary() {
  const [isEditing, setIsEditing] = useState(false);
  const [salaryData, setSalaryData] = useState({
    basicSalary: 50000,
    extraClassAllowance: 5000,
    transportAllowance: 3000,
    medicalAllowance: 2000,
    deductions: 4500,
    netSalary: 55500
  });
  
  const [editData, setEditData] = useState({...salaryData});

  const calculateNetSalary = (data: any) => {
    const total = data.basicSalary + data.extraClassAllowance + 
                 data.transportAllowance + data.medicalAllowance - 
                 data.deductions;
    return total;
  };

  const handleSave = () => {
    const netSalary = calculateNetSalary(editData);
    setSalaryData({...editData, netSalary});
    setIsEditing(false);
  };

  const [transactions] = useState([
    { date: '2025-09-30', amount: 55500, type: 'Salary', status: 'Paid' },
    { date: '2025-09-15', amount: 5000, type: 'Extra Class Allowance', status: 'Paid' },
    { date: '2025-08-31', amount: 55500, type: 'Salary', status: 'Paid' },
  ]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-blue-300 p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Salary Overview */}
        <div className="bg-white/90 backdrop-blur rounded-xl shadow-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-black">Salary Details</h1>
            {!isEditing && (
              <button
                onClick={() => setIsEditing(true)}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                Edit Salary
              </button>
            )}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <h3 className="text-black font-medium">Basic Salary</h3>
                {isEditing ? (
                  <input
                    type="number"
                    value={editData.basicSalary}
                    onChange={(e) => setEditData({...editData, basicSalary: Number(e.target.value)})}
                    className="w-full p-2 border border-gray-300 rounded placeholder-black"
                    placeholder="Enter basic salary"
                  />
                ) : (
                  <p className="text-2xl font-bold text-black">₹{salaryData.basicSalary}</p>
                )}
              </div>
              <div>
                <h3 className="text-black font-medium">Extra Class Allowance</h3>
                {isEditing ? (
                  <input
                    type="number"
                    value={editData.extraClassAllowance}
                    onChange={(e) => setEditData({...editData, extraClassAllowance: Number(e.target.value)})}
                    className="w-full p-2 border border-gray-300 rounded placeholder-black"
                    placeholder="Enter extra class allowance"
                  />
                ) : (
                  <p className="text-2xl font-bold text-black">₹{salaryData.extraClassAllowance}</p>
                )}
              </div>
              <div>
                <h3 className="text-black font-medium">Transport Allowance</h3>
                {isEditing ? (
                  <input
                    type="number"
                    value={editData.transportAllowance}
                    onChange={(e) => setEditData({...editData, transportAllowance: Number(e.target.value)})}
                    className="w-full p-2 border border-gray-300 rounded placeholder-black"
                    placeholder="Enter transport allowance"
                  />
                ) : (
                  <p className="text-2xl font-bold text-black">₹{salaryData.transportAllowance}</p>
                )}
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <h3 className="text-black font-medium">Medical Allowance</h3>
                {isEditing ? (
                  <input
                    type="number"
                    value={editData.medicalAllowance}
                    onChange={(e) => setEditData({...editData, medicalAllowance: Number(e.target.value)})}
                    className="w-full p-2 border border-gray-300 rounded placeholder-black"
                    placeholder="Enter medical allowance"
                  />
                ) : (
                  <p className="text-2xl font-bold text-black">₹{salaryData.medicalAllowance}</p>
                )}
              </div>
              <div>
                <h3 className="text-black font-medium">Deductions</h3>
                {isEditing ? (
                  <input
                    type="number"
                    value={editData.deductions}
                    onChange={(e) => setEditData({...editData, deductions: Number(e.target.value)})}
                    className="w-full p-2 border border-gray-300 rounded placeholder-black"
                    placeholder="Enter deductions"
                  />
                ) : (
                  <p className="text-2xl font-bold text-red-600">-₹{salaryData.deductions}</p>
                )}
              </div>
              <div className="pt-4 border-t">
                <h3 className="text-black font-medium">Net Salary</h3>
                <p className="text-3xl font-bold text-black">₹{salaryData.netSalary}</p>
              </div>
              {isEditing && (
                <div className="flex gap-4 pt-4">
                  <button
                    onClick={handleSave}
                    className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700"
                  >
                    Save Changes
                  </button>
                  <button
                    onClick={() => {
                      setEditData({...salaryData});
                      setIsEditing(false);
                    }}
                    className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="bg-white/90 backdrop-blur rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-black mb-4">Recent Transactions</h2>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-3 text-black font-semibold">Date</th>
                  <th className="text-left p-3 text-black font-semibold">Type</th>
                  <th className="text-left p-3 text-black font-semibold">Amount</th>
                  <th className="text-left p-3 text-black font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((transaction, index) => (
                  <tr key={index} className="border-b">
                    <td className="p-3 text-black">{transaction.date}</td>
                    <td className="p-3 text-black">{transaction.type}</td>
                    <td className="p-3 text-black">₹{transaction.amount}</td>
                    <td className="p-3">
                      <span className="inline-block px-2 py-1 bg-green-100 text-black rounded">
                        {transaction.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}