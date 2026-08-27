import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
 
export default function DashboardPage() {
  const { logoutUser } = useAuth();
  const navigate = useNavigate();

  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;
  
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState('Engineering');
  const [designation, setDesignation] = useState('');
  const [status, setStatus] = useState('Active');
  const [joiningDate, setJoiningDate] = useState('');

  // UI state for hover/focus effects
  const [focusedInput, setFocusedInput] = useState('');
  const [hoveredBtn, setHoveredBtn] = useState('');

  const loadEmployees = () => {
    setLoading(true);
    fetch('http://localhost:5000/employees')
      .then((res) => res.json())
      .then((data) => {
        setEmployees(data);
        setLoading(false);
      })
      .catch((err) => {
        console.log('Error loading data:', err);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const filteredEmployees = employees.filter((emp) => {
    const matchSearch = emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchDept = selectedDept === '' || emp.department === selectedDept;
    const matchStatus = selectedStatus === '' || emp.status === selectedStatus;

    return matchSearch && matchDept && matchStatus;
  });

  const totalPages = Math.ceil(filteredEmployees.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentEmployees = filteredEmployees.slice(startIndex, startIndex + itemsPerPage);

  const handleDelete = (id) => {
    if (window.confirm('Do you really want to delete this employee?')) {
      fetch(`http://localhost:5000/employees/${id}`, {
        method: 'DELETE',
      })
        .then(() => {
          loadEmployees();
        })
        .catch((err) => console.log(err));
    }
  };

  const handleOpenAddModal = () => {
    setEditId(null);
    setName('');
    setEmail('');
    setDepartment('Engineering');
    setDesignation('');
    setStatus('Active');
    setJoiningDate('');
    setShowModal(true);
  };

  const handleOpenEditModal = (emp) => {
    setEditId(emp.id);
    setName(emp.name);
    setEmail(emp.email);
    setDepartment(emp.department);
    setDesignation(emp.designation);
    setStatus(emp.status);
    setJoiningDate(emp.joiningDate);
    setShowModal(true);
  };

  const handleSaveEmployee = (e) => {
    e.preventDefault();
    const employeeData = { name, email, department, designation, status, joiningDate };

    if (editId === null) {
      fetch('http://localhost:5000/employees', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(employeeData),
      }).then(() => {
        setShowModal(false);
        loadEmployees();
      });
    } else {
      fetch(`http://localhost:5000/employees/${editId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(employeeData),
      }).then(() => {
        setShowModal(false);
        loadEmployees();
      });
    }
  };

  const totalCount = employees.length;
  const activeCount = employees.filter((e) => e.status === 'Active').length;

  const getInputStyle = (id) => ({
    padding: '9px 12px',
    borderRadius: '8px',
    border: focusedInput === id ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
    outline: 'none',
    fontSize: '14px',
    color: '#1e293b',
    backgroundColor: '#ffffff',
    transition: 'all 0.2s ease',
    boxShadow: focusedInput === id ? '0 0 0 3px rgba(37, 99, 235, 0.15)' : 'none'
  });

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8fafc', padding: '32px 40px', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', color: '#1e293b', boxSizing: 'border-box' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
        <div>
          <h2 style={{ margin: 0, fontSize: '24px', fontWeight: '700', color: '#0f172a' }}>Employee Management</h2>
          <p style={{ margin: '4px 0 0 0', fontSize: '14px', color: '#64748b' }}>Overview of team members and department distribution</p>
        </div>
        <button
          onClick={() => { logoutUser(); navigate('/login'); }}
          onMouseEnter={() => setHoveredBtn('logout')}
          onMouseLeave={() => setHoveredBtn('')}
          style={{
            padding: '9px 16px',
            backgroundColor: hoveredBtn === 'logout' ? '#fef2f2' : '#ffffff',
            color: '#dc2626',
            border: '1px solid #fecaca',
            borderRadius: '8px',
            fontSize: '14px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.2s ease'
          }}
        >
          Logout
        </button>
      </div>

      {/* Stats Overview */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', marginBottom: '28px' }}>
        <div style={{ backgroundColor: '#ffffff', padding: '20px 24px', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
          <span style={{ fontSize: '13px', fontWeight: '600', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Total Employees</span>
          <h1 style={{ margin: '8px 0 0 0', fontSize: '32px', fontWeight: '700', color: '#0f172a' }}>{totalCount}</h1>
        </div>
        <div style={{ backgroundColor: '#ffffff', padding: '20px 24px', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
          <span style={{ fontSize: '13px', fontWeight: '600', color: '#166534', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Active Members</span>
          <h1 style={{ margin: '8px 0 0 0', fontSize: '32px', fontWeight: '700', color: '#15803d' }}>{activeCount}</h1>
        </div>
      </div>

      {/* Control Bar: Filters & Actions */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '20px', alignItems: 'center' }}>
        <input
          type="text"
          placeholder="Search by name or email..."
          value={searchQuery}
          onFocus={() => setFocusedInput('search')}
          onBlur={() => setFocusedInput('')}
          onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
          style={{ ...getInputStyle('search'), flex: '1 1 240px', minWidth: '220px' }}
        />

        <select
          value={selectedDept}
          onFocus={() => setFocusedInput('dept')}
          onBlur={() => setFocusedInput('')}
          onChange={(e) => { setSelectedDept(e.target.value); setCurrentPage(1); }}
          style={{ ...getInputStyle('dept'), cursor: 'pointer' }}
        >
          <option value="">All Departments</option>
          <option value="Engineering">Engineering</option>
          <option value="HR">HR</option>
          <option value="Design">Design</option>
          <option value="Marketing">Marketing</option>
        </select>

        <select
          value={selectedStatus}
          onFocus={() => setFocusedInput('status')}
          onBlur={() => setFocusedInput('')}
          onChange={(e) => { setSelectedStatus(e.target.value); setCurrentPage(1); }}
          style={{ ...getInputStyle('status'), cursor: 'pointer' }}
        >
          <option value="">All Statuses</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>

        <button
          onClick={handleOpenAddModal}
          onMouseEnter={() => setHoveredBtn('add')}
          onMouseLeave={() => setHoveredBtn('')}
          style={{
            marginLeft: 'auto',
            padding: '9px 18px',
            backgroundColor: hoveredBtn === 'add' ? '#1d4ed8' : '#2563eb',
            color: '#ffffff',
            border: 'none',
            borderRadius: '8px',
            fontSize: '14px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            boxShadow: '0 2px 4px rgba(37, 99, 235, 0.2)'
          }}
        >
          + Add Employee
        </button>
      </div>

      {/* Employee Data Table */}
      <div style={{ backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid #e2e8f0', overflow: 'hidden', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.03)' }}>
        {loading ? (
          <div style={{ padding: '40px', textAlign: 'center', color: '#64748b' }}>Loading employees...</div>
        ) : currentEmployees.length === 0 ? (
          <div style={{ padding: '40px', textAlign: 'center', color: '#64748b' }}>No employees found matching parameters.</div>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '14px' }}>
            <thead>
              <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
                <th style={{ padding: '14px 20px', color: '#475569', fontWeight: '600', fontSize: '12px', textTransform: 'uppercase' }}>Name</th>
                <th style={{ padding: '14px 20px', color: '#475569', fontWeight: '600', fontSize: '12px', textTransform: 'uppercase' }}>Email</th>
                <th style={{ padding: '14px 20px', color: '#475569', fontWeight: '600', fontSize: '12px', textTransform: 'uppercase' }}>Department</th>
                <th style={{ padding: '14px 20px', color: '#475569', fontWeight: '600', fontSize: '12px', textTransform: 'uppercase' }}>Designation</th>
                <th style={{ padding: '14px 20px', color: '#475569', fontWeight: '600', fontSize: '12px', textTransform: 'uppercase' }}>Status</th>
                <th style={{ padding: '14px 20px', color: '#475569', fontWeight: '600', fontSize: '12px', textTransform: 'uppercase' }}>Joining Date</th>
                <th style={{ padding: '14px 20px', color: '#475569', fontWeight: '600', fontSize: '12px', textTransform: 'uppercase', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentEmployees.map((emp) => (
                <tr key={emp.id} style={{ borderBottom: '1px solid #f1f5f9', transition: 'background-color 0.15s ease' }}>
                  <td style={{ padding: '14px 20px', fontWeight: '600', color: '#0f172a' }}>{emp.name}</td>
                  <td style={{ padding: '14px 20px', color: '#475569' }}>{emp.email}</td>
                  <td style={{ padding: '14px 20px', color: '#475569' }}>{emp.department}</td>
                  <td style={{ padding: '14px 20px', color: '#475569' }}>{emp.designation}</td>
                  <td style={{ padding: '14px 20px' }}>
                    <span style={{
                      display: 'inline-block',
                      padding: '3px 10px',
                      borderRadius: '12px',
                      fontSize: '12px',
                      fontWeight: '600',
                      backgroundColor: emp.status === 'Active' ? '#dcfce7' : '#f1f5f9',
                      color: emp.status === 'Active' ? '#15803d' : '#64748b'
                    }}>
                      {emp.status}
                    </span>
                  </td>
                  <td style={{ padding: '14px 20px', color: '#475569' }}>{emp.joiningDate}</td>
                  <td style={{ padding: '14px 20px', textAlign: 'right' }}>
                    <button
                      onClick={() => handleOpenEditModal(emp)}
                      style={{ padding: '5px 10px', marginRight: '8px', backgroundColor: '#f1f5f9', color: '#2563eb', border: '1px solid #cbd5e1', borderRadius: '6px', cursor: 'pointer', fontWeight: '500', fontSize: '12px' }}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(emp.id)}
                      style={{ padding: '5px 10px', backgroundColor: '#fef2f2', color: '#dc2626', border: '1px solid #fecaca', borderRadius: '6px', cursor: 'pointer', fontWeight: '500', fontSize: '12px' }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Pagination Bar */}
      <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '13px', color: '#64748b' }}>
          Page <strong>{currentPage}</strong> of <strong>{totalPages || 1}</strong>
        </span>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
            style={{
              padding: '7px 14px',
              backgroundColor: '#ffffff',
              border: '1px solid #cbd5e1',
              borderRadius: '6px',
              fontSize: '13px',
              fontWeight: '500',
              color: currentPage === 1 ? '#94a3b8' : '#334155',
              cursor: currentPage === 1 ? 'not-allowed' : 'pointer'
            }}
          >
            Previous
          </button>
          <button
            disabled={currentPage >= totalPages}
            onClick={() => setCurrentPage(currentPage + 1)}
            style={{
              padding: '7px 14px',
              backgroundColor: '#ffffff',
              border: '1px solid #cbd5e1',
              borderRadius: '6px',
              fontSize: '13px',
              fontWeight: '500',
              color: currentPage >= totalPages ? '#94a3b8' : '#334155',
              cursor: currentPage >= totalPages ? 'not-allowed' : 'pointer'
            }}
          >
            Next
          </button>
        </div>
      </div>

      {/* Modal Dialog */}
      {showModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(15, 23, 42, 0.4)', backdropFilter: 'blur(2px)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 100 }}>
          <div style={{ backgroundColor: '#ffffff', padding: '28px 32px', borderRadius: '12px', width: '360px', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)', border: '1px solid #e2e8f0' }}>
            <h3 style={{ margin: '0 0 20px 0', fontSize: '18px', fontWeight: '700', color: '#0f172a' }}>
              {editId ? 'Edit Employee' : 'Add New Employee'}
            </h3>
            <form onSubmit={handleSaveEmployee}>
              <div style={{ marginBottom: '14px' }}>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#475569', marginBottom: '4px' }}>Name</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} required style={{ ...getInputStyle('modalName'), width: '100%', boxSizing: 'border-box' }} onFocus={() => setFocusedInput('modalName')} onBlur={() => setFocusedInput('')} />
              </div>

              <div style={{ marginBottom: '14px' }}>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#475569', marginBottom: '4px' }}>Email</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required style={{ ...getInputStyle('modalEmail'), width: '100%', boxSizing: 'border-box' }} onFocus={() => setFocusedInput('modalEmail')} onBlur={() => setFocusedInput('')} />
              </div>

              <div style={{ marginBottom: '14px' }}>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#475569', marginBottom: '4px' }}>Department</label>
                <select value={department} onChange={(e) => setDepartment(e.target.value)} style={{ ...getInputStyle('modalDept'), width: '100%', boxSizing: 'border-box' }} onFocus={() => setFocusedInput('modalDept')} onBlur={() => setFocusedInput('')}>
                  <option value="Engineering">Engineering</option>
                  <option value="HR">HR</option>
                  <option value="Design">Design</option>
                  <option value="Marketing">Marketing</option>
                </select>
              </div>

              <div style={{ marginBottom: '14px' }}>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#475569', marginBottom: '4px' }}>Designation</label>
                <input type="text" value={designation} onChange={(e) => setDesignation(e.target.value)} required style={{ ...getInputStyle('modalDesig'), width: '100%', boxSizing: 'border-box' }} onFocus={() => setFocusedInput('modalDesig')} onBlur={() => setFocusedInput('')} />
              </div>

              <div style={{ marginBottom: '14px' }}>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#475569', marginBottom: '4px' }}>Status</label>
                <select value={status} onChange={(e) => setStatus(e.target.value)} style={{ ...getInputStyle('modalStatus'), width: '100%', boxSizing: 'border-box' }} onFocus={() => setFocusedInput('modalStatus')} onBlur={() => setFocusedInput('')}>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#475569', marginBottom: '4px' }}>Joining Date</label>
                <input type="date" value={joiningDate} onChange={(e) => setJoiningDate(e.target.value)} required style={{ ...getInputStyle('modalDate'), width: '100%', boxSizing: 'border-box' }} onFocus={() => setFocusedInput('modalDate')} onBlur={() => setFocusedInput('')} />
              </div>

              <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  style={{ padding: '8px 16px', backgroundColor: '#ffffff', border: '1px solid #cbd5e1', borderRadius: '6px', fontSize: '13px', fontWeight: '600', color: '#475569', cursor: 'pointer' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{ padding: '8px 16px', backgroundColor: '#2563eb', color: '#ffffff', border: 'none', borderRadius: '6px', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}