import { useState, useEffect } from 'react'
import axios from 'axios'
import DashboardNavbar from '../components/DashboardNavbar'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'

const Accounting = () => {
  const [bills, setBills] = useState([])
  const [loading, setLoading] = useState(false)
  const [filter, setFilter] = useState('All')

  useEffect(() => {
    const fetchBills = async () => {
      setLoading(true)
      try {
        const res = await axios.get('http://localhost:3000/api/bill/get-all-bills', { withCredentials: true })
        setBills(res.data.bills)
      } catch {
        console.log('Error')
      }
      setLoading(false)
    }
    fetchBills()
  }, [])

  // Stats
  const totalRevenue = bills.filter(b => b.status === 'Paid').reduce((sum, b) => sum + b.amount, 0)
  const totalDue = bills.filter(b => b.status === 'Pending').reduce((sum, b) => sum + b.amount, 0)
  const totalCancelled = bills.filter(b => b.status === 'Cancelled').reduce((sum, b) => sum + b.amount, 0)
  const totalBills = bills.length
  const paidCount = bills.filter(b => b.status === 'Paid').length
  const pendingCount = bills.filter(b => b.status === 'Pending').length

  // Monthly Chart Data
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const monthlyData = monthNames.map((month, index) => {
    const monthBills = bills.filter(b => {
      const date = new Date(b.createdAt)
      return date.getMonth() === index
    })
    return {
      month,
      Revenue: monthBills.filter(b => b.status === 'Paid').reduce((sum, b) => sum + b.amount, 0),
      Pending: monthBills.filter(b => b.status === 'Pending').reduce((sum, b) => sum + b.amount, 0),
    }
  })

  // Filtered Bills
  const filteredBills = filter === 'All' ? bills : bills.filter(b => b.status === filter)

  if (loading) return (
    <div className="min-h-screen bg-gray-100">
      <DashboardNavbar />
      <div className="flex items-center justify-center h-96">
        <p className="text-gray-500 text-xl">Loading...</p>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-100">
      <DashboardNavbar />
      <div className="p-8">

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">📊 Accounting</h1>
          <p className="text-gray-500 mt-1">Financial Overview</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow p-6 text-center border-t-4 border-green-500">
            <div className="text-3xl mb-2">💵</div>
            <p className="text-gray-500 text-sm">Total Revenue</p>
            <p className="text-2xl font-bold text-green-600">Rs. {totalRevenue.toLocaleString()}</p>
            <p className="text-gray-400 text-xs mt-1">{paidCount} bills paid</p>
          </div>
          <div className="bg-white rounded-2xl shadow p-6 text-center border-t-4 border-yellow-500">
            <div className="text-3xl mb-2">⏳</div>
            <p className="text-gray-500 text-sm">Total Due</p>
            <p className="text-2xl font-bold text-yellow-600">Rs. {totalDue.toLocaleString()}</p>
            <p className="text-gray-400 text-xs mt-1">{pendingCount} bills pending</p>
          </div>
          <div className="bg-white rounded-2xl shadow p-6 text-center border-t-4 border-red-500">
            <div className="text-3xl mb-2">❌</div>
            <p className="text-gray-500 text-sm">Cancelled</p>
            <p className="text-2xl font-bold text-red-600">Rs. {totalCancelled.toLocaleString()}</p>
          </div>
          <div className="bg-white rounded-2xl shadow p-6 text-center border-t-4 border-blue-500">
            <div className="text-3xl mb-2">🧾</div>
            <p className="text-gray-500 text-sm">Total Bills</p>
            <p className="text-2xl font-bold text-blue-600">{totalBills}</p>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">

          {/* Bar Chart */}
          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">📈 Monthly Revenue</h2>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => `Rs. ${value.toLocaleString()}`} />
                <Bar dataKey="Revenue" fill="#22c55e" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Pending" fill="#eab308" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
            <div className="flex gap-4 mt-3 justify-center">
              <span className="flex items-center gap-1 text-sm text-gray-600"><span className="w-3 h-3 bg-green-500 rounded-full inline-block"></span> Revenue</span>
              <span className="flex items-center gap-1 text-sm text-gray-600"><span className="w-3 h-3 bg-yellow-500 rounded-full inline-block"></span> Pending</span>
            </div>
          </div>

          {/* Line Chart */}
          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">📉 Revenue Trend</h2>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => `Rs. ${value.toLocaleString()}`} />
                <Line type="monotone" dataKey="Revenue" stroke="#3b82f6" strokeWidth={2} dot={{ fill: '#3b82f6' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

        </div>

        {/* Bills Table */}
        <div className="bg-white rounded-2xl shadow overflow-hidden">
          <div className="p-6 border-b flex justify-between items-center">
            <h2 className="text-xl font-bold text-gray-800">🧾 Bills Detail</h2>
            <div className="flex gap-2">
              {['All', 'Paid', 'Pending', 'Cancelled'].map(f => (
                <button key={f} onClick={() => setFilter(f)}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition ${filter === f
                    ? f === 'Paid' ? 'bg-green-500 text-white'
                    : f === 'Pending' ? 'bg-yellow-500 text-white'
                    : f === 'Cancelled' ? 'bg-red-500 text-white'
                    : 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                  {f}
                </button>
              ))}
            </div>
          </div>
          <table className="w-full">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="p-4 text-left">Bill ID</th>
                <th className="p-4 text-left">Patient</th>
                <th className="p-4 text-left">Doctor</th>
                <th className="p-4 text-left">Description</th>
                <th className="p-4 text-left">Amount</th>
                <th className="p-4 text-left">Date</th>
                <th className="p-4 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredBills.length === 0 ? (
                <tr><td colSpan="7" className="p-8 text-center text-gray-500">No bills found</td></tr>
              ) : (
                filteredBills.map(bill => (
                  <tr key={bill._id} className="border-b hover:bg-gray-50 text-gray-900">
                    <td className="p-4 font-medium text-blue-600">{bill.billId}</td>
                    <td className="p-4">{bill.patient?.user?.name}</td>
                    <td className="p-4">{bill.doctor?.user?.name}</td>
                    <td className="p-4">{bill.description}</td>
                    <td className="p-4 font-medium">Rs. {bill.amount}</td>
                    <td className="p-4">{bill.createdAt?.split('T')[0]}</td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-white text-sm ${bill.status === 'Paid' ? 'bg-green-500' : bill.status === 'Cancelled' ? 'bg-red-500' : 'bg-yellow-500'}`}>
                        {bill.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  )
}

export default Accounting