import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import EmployeeForm from './components/EmployeeForm';
import EmployeeList from './components/EmployeeList';

function App() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Fetch API Asynchronous (Ambil data dari API public)
  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        setLoading(true);
        // Menggunakan fetch untuk ambil data JSONPlaceholder
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) {
          throw new Error('Gagal mengambil data dari API');
        }
        const data = await response.json();
        
        // Memanipulasi data agar sesuai dengan struktur Employee kita
        const formattedData = data.slice(0, 5).map((user, index) => ({
          id: Date.now() + Math.random().toString(), // Generate unique ID
          name: user.name,
          position: user.company.bs, // Menggunakan bs sebagai jabatan dummy
          baseSalary: Math.floor(Math.random() * 5000000) + 3000000, // Gaji antara 3-8 juta
          allowance: Math.floor(Math.random() * 2000000) + 500000,   // Tunjangan 0.5-2.5 juta
          deduction: Math.floor(Math.random() * 500000) + 100000,    // Potongan 100-600 ribu
          nik: '3201' + String(1000000 + index).slice(1),             // Simulasi NIK
          email: user.email,
          phone: user.phone,
          joinDate: new Date(2023, Math.random() * 12, Math.random() * 28 + 1).toISOString().split('T')[0],
          department: ['HR', 'IT', 'Finance', 'Marketing', 'Operations'][index]
        }));
        
        setEmployees(formattedData);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchInitialData();
  }, []);

  const handleAddEmployee = (data) => {
    const newEmployee = {
      ...data,
      id: Date.now().toString()
    };
    // Menggunakan Spread Operator Array (Basic JavaScript)
    setEmployees([...employees, newEmployee]);
  };

  const handleUpdateEmployee = (data) => {
    setEmployees(employees.map(emp => emp.id === data.id ? data : emp));
    setEditingEmployee(null); // Reset form mode edit
  };

  const handleDeleteEmployee = (id) => {
    if(window.confirm('Apakah Anda yakin ingin menghapus data ini?')) {
      // Menggunakan Array Filter (Basic JavaScript)
      setEmployees(employees.filter(emp => emp.id !== id));
    }
  };

  const handleEditClick = (employee) => {
    setEditingEmployee(employee);
    // Scroll ke atas (opsional)
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingEmployee(null);
  };

  // Fungsi pencarian data karyawan (Search Functionality)
  const filteredEmployees = employees.filter((employee) => {
    const searchLower = searchTerm.toLowerCase();
    return (
      employee.name.toLowerCase().includes(searchLower) ||
      employee.email.toLowerCase().includes(searchLower) ||
      employee.nik.toLowerCase().includes(searchLower) ||
      employee.department.toLowerCase().includes(searchLower) ||
      employee.position.toLowerCase().includes(searchLower) ||
      employee.phone.includes(searchLower)
    );
  });

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Error Handling UI */}
        {error && (
          <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6" role="alert">
            <p className="font-bold">Error</p>
            <p>{error}</p>
          </div>
        )}

        {/* Loading State UI */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
              <EmployeeForm 
                key={editingEmployee ? editingEmployee.id : 'new'}
                onSubmit={editingEmployee ? handleUpdateEmployee : handleAddEmployee} 
                initialData={editingEmployee}
                onCancel={handleCancelEdit}
              />
            </div>
            
            <div className="lg:col-span-2">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-800">Daftar Gaji Karyawan</h2>
                <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                  Total: {employees.length} Karyawan
                </span>
              </div>
              
              {/* Search Box */}
              <div className="mb-4">
                <input
                  type="text"
                  placeholder="Cari karyawan berdasarkan nama, email, NIK, departemen, atau nomor telepon..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
                />
              </div>
              
              {/* Search Results Info */}
              {searchTerm && (
                <div className="mb-4 text-sm text-gray-600">
                  Hasil pencarian: <span className="font-semibold text-blue-600">{filteredEmployees.length}</span> dari {employees.length} karyawan
                </div>
              )}
              
              <EmployeeList 
                employees={filteredEmployees} 
                onEdit={handleEditClick}
                onDelete={handleDeleteEmployee}
              />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
