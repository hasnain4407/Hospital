import { useState, useEffect } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import DashboardNavbar from '../components/DashboardNavbar'

const Bills = () => {
  const [bills, setBills] = useState([])
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [showInvoice, setShowInvoice] = useState(false)
  const [selectedBill, setSelectedBill] = useState(null)
  const [form, setForm] = useState({
    appointment: '',
    patient: '',
    doctor: '',
    amount: '',
    description: '',
    status: 'Pending'
  })

  const fetchBills = async () => {
    setLoading(true)
    try {
      const res = await axios.get('http://localhost:3000/api/bill/get-all-bills', { withCredentials: true })
      setBills(res.data.bills)
    } catch {
      toast.error('Failed to fetch bills')
    }
    setLoading(false)
  }

  const fetchAppointments = async () => {
    try {
      const res = await axios.get('http://localhost:3000/api/appointment/get-all-appointments', { withCredentials: true })
      setAppointments(res.data.appointments)
    } catch {
      toast.error('Failed to fetch appointments')
    }
  }

  useEffect(() => {
    fetchBills()//eslint-disable-line
    fetchAppointments()
  }, [])

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleAppointmentSelect = (e) => {
    const appointmentId = e.target.value
    const appointment = appointments.find(a => a._id === appointmentId)
    if (appointment) {
      setForm({ ...form, appointment: appointmentId, patient: appointment.patient?._id, doctor: appointment.doctor?._id })
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (selectedBill) {
        await axios.put(`http://localhost:3000/api/bill/update-bill/${selectedBill._id}`, form, { withCredentials: true })
        toast.success('Bill updated successfully')
      } else {
        await axios.post('http://localhost:3000/api/bill/create-bill', form, { withCredentials: true })
        toast.success('Bill created successfully')
      }
      setShowModal(false)
      setSelectedBill(null)
      setForm({ appointment: '', patient: '', doctor: '', amount: '', description: '', status: 'Pending' })
      fetchBills()
    } catch {
      toast.error('Something went wrong')
    }
  }

  const handleMarkPaid = async (id) => {
    try {
      await axios.put(`http://localhost:3000/api/bill/update-bill/${id}`, { status: 'Paid' }, { withCredentials: true })
      toast.success('Bill marked as paid!')
      fetchBills()
    } catch {
      toast.error('Failed to update bill')
    }
  }

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/api/bill/delete-bill/${id}`, { withCredentials: true })
      toast.success('Bill deleted successfully')
      fetchBills()
    } catch {
      toast.error('Failed to delete bill')
    }
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <DashboardNavbar />

      <div className="p-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Bills</h1>
          <button onClick={() => { setShowModal(true); setSelectedBill(null); setForm({ appointment: '', patient: '', doctor: '', amount: '', description: '', status: 'Pending' }) }}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
            + Create Bill
          </button>
        </div>

        {loading ? (
          <p className="text-center text-gray-500">Loading...</p>
        ) : (
          <div className="bg-white rounded-2xl shadow overflow-hidden">
            <table className="w-full">
              <thead className="bg-blue-600 text-white">
                <tr>
                  <th className="p-4 text-left">Bill ID</th>
                  <th className="p-4 text-left">Patient</th>
                  <th className="p-4 text-left">Doctor</th>
                  <th className="p-4 text-left">Amount</th>
                  <th className="p-4 text-left">Description</th>
                  <th className="p-4 text-left">Status</th>
                  <th className="p-4 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {bills.map((bill) => (
                  <tr key={bill._id} className="border-b hover:bg-gray-50 text-gray-900">
                    <td className="p-4 font-medium text-blue-600">{bill.billId}</td>
                    <td className="p-4">{bill.patient?.user?.name}</td>
                    <td className="p-4">{bill.doctor?.user?.name}</td>
                    <td className="p-4 font-medium">Rs. {bill.amount}</td>
                    <td className="p-4">{bill.description}</td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-white text-sm ${bill.status === 'Paid' ? 'bg-green-500' : bill.status === 'Cancelled' ? 'bg-red-500' : 'bg-yellow-500'}`}>{bill.status}</span>
                    </td>
                    <td className="p-4 flex gap-2">
                      <button onClick={() => { setSelectedBill(bill); setShowInvoice(true) }}
                        className="bg-blue-500 text-white px-3 py-1 rounded-lg hover:bg-blue-600 transition">
                        Invoice
                      </button>
                      {bill.status === 'Pending' && (
                        <button onClick={() => { setSelectedBill(bill); setForm({ amount: bill.amount, description: bill.description, status: bill.status }); setShowModal(true) }}
                          className="bg-yellow-400 text-white px-3 py-1 rounded-lg hover:bg-yellow-500 transition">
                          Edit
                        </button>
                      )}
                      {bill.status === 'Pending' && (
                        <button onClick={() => handleMarkPaid(bill._id)}
                          className="bg-green-500 text-white px-3 py-1 rounded-lg hover:bg-green-600 transition">
                          Mark Paid
                        </button>
                      )}
                      <button onClick={() => handleDelete(bill._id)}
                        className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition">
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Create/Edit Bill Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-xl overflow-y-auto max-h-[90vh]">
            <h2 className="text-2xl font-bold text-blue-700 mb-6">Create Bill</h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-gray-700 font-medium mb-2">Select Appointment</label>
                <select name="appointment" value={form.appointment} onChange={handleAppointmentSelect} className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-900 bg-white focus:outline-none focus:border-blue-500">
                  <option value="">Select Appointment</option>
                  {appointments.map((a) => (
                    <option key={a._id} value={a._id}>{a.patient?.user?.name} - {a.doctor?.user?.name} ({a.appointmentDate?.split('T')[0]})</option>
                  ))}
                </select>
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 font-medium mb-2">Amount (Rs.)</label>
                <input name="amount" value={form.amount} onChange={handleChange} type="number" placeholder="Enter amount" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-900 bg-white focus:outline-none focus:border-blue-500" />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 font-medium mb-2">Description</label>
                <input name="description" value={form.description} onChange={handleChange} type="text" placeholder="Enter description" className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-900 bg-white focus:outline-none focus:border-blue-500" />
              </div>
              <div className="mb-6">
                <label className="block text-gray-700 font-medium mb-2">Status</label>
                <select name="status" value={form.status} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-900 bg-white focus:outline-none focus:border-blue-500">
                  <option value="Pending">Pending</option>
                  <option value="Paid">Paid</option>
                </select>
              </div>
              <div className="flex gap-3">
                <button type="submit" className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 font-semibold transition">
                  {selectedBill ? 'Update Bill' : 'Create Bill'}
                </button>
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300 font-semibold transition">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Invoice Modal */}
      {showInvoice && selectedBill && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 w-full max-w-lg shadow-xl invoice-print">

            <div className="text-center border-b pb-6 mb-6">
              <h1 className="text-3xl font-bold text-blue-700">🏥 Hospital MS</h1>
              <p className="text-gray-500">Medical Invoice</p>
              <p className="text-blue-600 font-medium mt-1">{selectedBill.billId}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <p className="text-gray-500 text-sm">Patient Name</p>
                <p className="font-bold text-gray-800">{selectedBill.patient?.user?.name}</p>
              </div>
              <div>
                <p className="text-gray-500 text-sm">Doctor Name</p>
                <p className="font-bold text-gray-800">{selectedBill.doctor?.user?.name}</p>
              </div>
              <div>
                <p className="text-gray-500 text-sm">Description</p>
                <p className="font-bold text-gray-800">{selectedBill.description}</p>
              </div>
              <div>
                <p className="text-gray-500 text-sm">Date</p>
                <p className="font-bold text-gray-800">{selectedBill.createdAt?.split('T')[0]}</p>
              </div>
              <div>
                <p className="text-gray-500 text-sm">Status</p>
                <span className={`px-3 py-1 rounded-full text-white text-sm ${selectedBill.status === 'Paid' ? 'bg-green-500' : selectedBill.status === 'Cancelled' ? 'bg-red-500' : 'bg-yellow-500'}`}>{selectedBill.status}</span>
              </div>
            </div>

            <div className="bg-blue-50 rounded-xl p-4 mb-6 text-center">
              <p className="text-gray-500 text-sm">Total Amount</p>
              <p className="text-4xl font-bold text-blue-700">Rs. {selectedBill.amount}</p>
            </div>

            <button onClick={() => window.print()}
              className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 font-semibold transition mb-3">
              🖨️ Print Invoice
            </button>
            <button onClick={() => setShowInvoice(false)}
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 font-semibold transition">
              Close Invoice
            </button>

          </div>
        </div>
      )}

    </div>
  )
}

export default Bills