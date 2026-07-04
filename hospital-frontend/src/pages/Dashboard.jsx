import { useState, useEffect } from 'react'
import axios from 'axios'
import DashboardNavbar from '../components/DashboardNavbar'
import { useAuth } from '../context/useAuth'
import { useNavigate } from 'react-router-dom'

const Dashboard = () => {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [patients, setPatients] = useState([])
  const [doctors, setDoctors] = useState([])
  const [appointments, setAppointments] = useState([])
  const [rooms, setRooms] = useState([])
  const [bills, setBills] = useState([])
  const [loading, setLoading] = useState(false)
  const [roomFilter, setRoomFilter] = useState('All')
  const [billFilter, setBillFilter] = useState('All')
  const [selectedRoom, setSelectedRoom] = useState(null)
  const [showPaidModal, setShowPaidModal] = useState(false)
  const [showPendingModal, setShowPendingModal] = useState(false)
  const [selectedDisease, setSelectedDisease] = useState(null)

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true)
      try {
        const [p, d, a, r, b] = await Promise.all([
          axios.get('http://localhost:3000/api/patient/get-all-patients', { withCredentials: true }),
          axios.get('http://localhost:3000/api/doctor/get-all-doctors', { withCredentials: true }),
          axios.get('http://localhost:3000/api/appointment/get-all-appointments', { withCredentials: true }),
          axios.get('http://localhost:3000/api/room/get-all-rooms', { withCredentials: true }),
          axios.get('http://localhost:3000/api/bill/get-all-bills', { withCredentials: true }),
        ])
        setPatients(p.data.patients)
        setDoctors(d.data.doctors)
        setAppointments(a.data.appointments)
        setRooms(r.data.rooms)
        setBills(b.data.bills)
      } catch { console.log('Error') }
      setLoading(false)
    }
    fetchAll()
  }, [])

  const totalPatients = patients.length
  const totalDoctors = doctors.length
  const totalAppointments = appointments.length
  const totalBills = bills.length
  const paidBills = bills.filter(b => b.status === 'Paid').length
  const pendingBills = bills.filter(b => b.status === 'Pending').length
  const availableRooms = rooms.filter(r => r.availability === 'Available').length
  const occupiedRooms = rooms.filter(r => r.availability === 'Occupied').length
  const totalReceived = bills.filter(b => b.status === 'Paid').reduce((sum, b) => sum + b.amount, 0)
  const totalDue = bills.filter(b => b.status === 'Pending').reduce((sum, b) => sum + b.amount, 0)
  const paidBillsList = bills.filter(b => b.status === 'Paid')
  const pendingBillsList = bills.filter(b => b.status === 'Pending')
  const diseaseGroups = patients.reduce((acc, p) => { if (p.disease) acc[p.disease] = (acc[p.disease] || 0) + 1; return acc }, {})
  const filteredRooms = roomFilter === 'All' ? rooms : rooms.filter(r => r.availability === roomFilter)
  const filteredBills = billFilter === 'All' ? bills : bills.filter(b => b.status === billFilter)
  const getRoomBill = (patientId) => bills.filter(b => b.patient?._id === patientId)
  const diseasePatientsFilter = (disease) => patients.filter(p => p.disease === disease)

  if (loading) return <div className="min-h-screen bg-gray-100"><DashboardNavbar /><div className="flex items-center justify-center h-96"><p className="text-gray-500 text-xl">Loading...</p></div></div>

  return (
    <div className="min-h-screen bg-gray-100">
      <DashboardNavbar />
      <div className="p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Welcome, {user?.name}! 👋</h1>
          <p className="text-gray-500 mt-1">Hospital Management System Dashboard</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Total Patients', value: totalPatients, icon: '👥', color: 'blue', path: '/patients' },
            { label: 'Total Doctors', value: totalDoctors, icon: '👨‍⚕️', color: 'green', path: '/doctors' },
            { label: 'Total Appointments', value: totalAppointments, icon: '📅', color: 'yellow', path: '/appointments' },
            { label: 'Total Bills', value: totalBills, icon: '💰', color: 'red', path: '/bills' },
          ].map(card => (
            <div key={card.label} onClick={() => navigate(card.path)} className={`bg-white rounded-2xl shadow p-6 text-center border-t-4 border-${card.color}-500 cursor-pointer hover:shadow-lg transition`}>
              <div className="text-4xl mb-2">{card.icon}</div>
              <p className="text-gray-500 text-sm">{card.label}</p>
              <p className={`text-4xl font-bold text-${card.color}-600`}>{card.value}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div onClick={() => setShowPaidModal(true)} className="bg-green-50 rounded-2xl shadow p-6 border-l-4 border-green-500 cursor-pointer hover:shadow-lg transition">
            <h3 className="text-gray-500 mb-1">💵 Total Received</h3>
            <p className="text-4xl font-bold text-green-600">Rs. {totalReceived}</p>
            <p className="text-gray-400 text-sm mt-1">{paidBills} bills paid — click to view</p>
          </div>
          <div onClick={() => setShowPendingModal(true)} className="bg-red-50 rounded-2xl shadow p-6 border-l-4 border-red-500 cursor-pointer hover:shadow-lg transition">
            <h3 className="text-gray-500 mb-1">⏳ Total Due</h3>
            <p className="text-4xl font-bold text-red-500">Rs. {totalDue}</p>
            <p className="text-gray-400 text-sm mt-1">{pendingBills} bills pending — click to view</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">🏨 Rooms Status</h2>
            <div className="flex gap-2 mb-4">
              {['All', 'Available', 'Occupied'].map(f => (
                <button key={f} onClick={() => setRoomFilter(f)} className={`px-3 py-1 rounded-full text-sm font-medium transition ${roomFilter === f ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                  {f} {f === 'Available' ? `(${availableRooms})` : f === 'Occupied' ? `(${occupiedRooms})` : ''}
                </button>
              ))}
            </div>
            <hr className="mb-4" />
            {filteredRooms.map(room => (
              <div key={room._id} onClick={() => setSelectedRoom(room)} className="flex justify-between items-center mb-2 text-sm cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition">
                <span className="font-medium text-gray-700">Room {room.room_number}</span>
                <span className="text-gray-500">{room.patient_id?.user?.name || 'Empty'}</span>
                <span className={`px-2 py-1 rounded-full text-white text-xs ${room.availability === 'Available' ? 'bg-green-500' : 'bg-red-500'}`}>{room.availability}</span>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">💰 Bills Status</h2>
            <div className="flex gap-2 mb-4">
              {['All', 'Paid', 'Pending'].map(f => (
                <button key={f} onClick={() => setBillFilter(f)} className={`px-3 py-1 rounded-full text-sm font-medium transition ${billFilter === f ? f === 'Paid' ? 'bg-green-500 text-white' : f === 'Pending' ? 'bg-yellow-500 text-white' : 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                  {f} {f === 'Paid' ? `(${paidBills})` : f === 'Pending' ? `(${pendingBills})` : ''}
                </button>
              ))}
            </div>
            <hr className="mb-4" />
            {filteredBills.slice(0, 5).map(bill => (
              <div key={bill._id} onClick={() => navigate('/bills')} className="flex justify-between items-center mb-2 text-sm p-2 rounded-lg hover:bg-gray-50 transition cursor-pointer">
                <span className="font-medium text-gray-700">{bill.patient?.user?.name}</span>
                <span className="text-gray-500">Rs. {bill.amount}</span>
                <span className={`px-2 py-1 rounded-full text-white text-xs ${bill.status === 'Paid' ? 'bg-green-500' : 'bg-yellow-500'}`}>{bill.status}</span>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">🦠 Disease Summary</h2>
            {Object.keys(diseaseGroups).length === 0 ? <p className="text-gray-500 text-sm">No disease data</p> : (
              Object.entries(diseaseGroups).map(([disease, count]) => (
                <div key={disease} onClick={() => setSelectedDisease(disease)} className="flex justify-between items-center mb-3 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition">
                  <span className="text-gray-700">{disease}</span>
                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-bold">{count} patients</span>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow overflow-hidden mb-8">
          <div className="p-6 border-b flex justify-between items-center">
            <h2 className="text-xl font-bold text-gray-800">📅 Recent Appointments</h2>
            <button onClick={() => navigate('/appointments')} className="text-blue-600 text-sm hover:underline">View All</button>
          </div>
          <table className="w-full">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="p-4 text-left">Patient</th>
                <th className="p-4 text-left">Doctor</th>
                <th className="p-4 text-left">Date</th>
                <th className="p-4 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {appointments.slice(0, 5).map(a => (
                <tr key={a._id} onClick={() => navigate('/appointments')} className="border-b hover:bg-gray-50 text-gray-900 cursor-pointer">
                  <td className="p-4">{a.patient?.user?.name}</td>
                  <td className="p-4">{a.doctor?.user?.name}</td>
                  <td className="p-4">{a.appointmentDate?.split('T')[0]}</td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-white text-sm ${a.status === 'Completed' ? 'bg-green-500' : a.status === 'Cancelled' ? 'bg-red-500' : 'bg-yellow-500'}`}>{a.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selectedRoom && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-xl overflow-y-auto max-h-[90vh]">
            <h2 className="text-2xl font-bold text-blue-700 mb-4">🏨 Room {selectedRoom.room_number}</h2>
            <span className={`px-3 py-1 rounded-full text-white text-sm ${selectedRoom.availability === 'Available' ? 'bg-green-500' : 'bg-red-500'}`}>{selectedRoom.availability}</span>
            {selectedRoom.patient_id ? (
              <>
                <p className="font-bold text-gray-800 mt-4">{selectedRoom.patient_id?.user?.name}</p>
                <hr className="my-4" />
                <h3 className="font-bold text-gray-700 mb-3">Patient Bills:</h3>
                {getRoomBill(selectedRoom.patient_id?._id).length === 0 ? <p className="text-gray-500 text-sm">No bills found</p> : (
                  getRoomBill(selectedRoom.patient_id?._id).map(bill => (
                    <div key={bill._id} className="flex justify-between items-center mb-2 text-sm bg-gray-50 p-3 rounded-lg">
                      <span className="text-gray-700">{bill.description}</span>
                      <span className="font-bold">Rs. {bill.amount}</span>
                      <span className={`px-2 py-1 rounded-full text-white text-xs ${bill.status === 'Paid' ? 'bg-green-500' : 'bg-yellow-500'}`}>{bill.status}</span>
                    </div>
                  ))
                )}
              </>
            ) : <p className="text-gray-500 mt-4">No patient assigned</p>}
            <button onClick={() => setSelectedRoom(null)} className="w-full mt-6 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 font-semibold transition">Close</button>
          </div>
        </div>
      )}

      {showPaidModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-xl overflow-y-auto max-h-[90vh]">
            <h2 className="text-2xl font-bold text-green-600 mb-6">💵 Paid Bills</h2>
            {paidBillsList.map(bill => (
              <div key={bill._id} className="flex justify-between items-center mb-3 bg-green-50 p-3 rounded-lg">
                <span className="font-medium text-gray-800">{bill.patient?.user?.name}</span>
                <span className="text-gray-600 text-sm">{bill.description}</span>
                <span className="font-bold text-green-600">Rs. {bill.amount}</span>
              </div>
            ))}
            <p className="text-right font-bold text-green-700 mt-4">Total: Rs. {totalReceived}</p>
            <button onClick={() => setShowPaidModal(false)} className="w-full mt-4 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 font-semibold transition">Close</button>
          </div>
        </div>
      )}

      {showPendingModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-xl overflow-y-auto max-h-[90vh]">
            <h2 className="text-2xl font-bold text-red-500 mb-6">⏳ Pending Bills</h2>
            {pendingBillsList.map(bill => (
              <div key={bill._id} className="flex justify-between items-center mb-3 bg-red-50 p-3 rounded-lg">
                <span className="font-medium text-gray-800">{bill.patient?.user?.name}</span>
                <span className="text-gray-600 text-sm">{bill.description}</span>
                <span className="font-bold text-red-500">Rs. {bill.amount}</span>
              </div>
            ))}
            <p className="text-right font-bold text-red-600 mt-4">Total Due: Rs. {totalDue}</p>
            <button onClick={() => setShowPendingModal(false)} className="w-full mt-4 bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 font-semibold transition">Close</button>
          </div>
        </div>
      )}

      {selectedDisease && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-xl overflow-y-auto max-h-[90vh]">
            <h2 className="text-2xl font-bold text-blue-700 mb-6">🦠 {selectedDisease} Patients</h2>
            {diseasePatientsFilter(selectedDisease).map(p => (
              <div key={p._id} className="flex justify-between items-center mb-3 bg-blue-50 p-3 rounded-lg">
                <span className="font-medium text-gray-800">{p.user?.name}</span>
                <span className="text-gray-600">{p.age} yrs</span>
                <span className="text-gray-600">{p.contact}</span>
              </div>
            ))}
            <button onClick={() => setSelectedDisease(null)} className="w-full mt-4 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 font-semibold transition">Close</button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Dashboard