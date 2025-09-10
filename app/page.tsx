import React from 'react';
import { getAllStudents } from './actions/์StudentActions';
import Header from './Header';
import Footer from './Footer';
import { getServerSession } from 'next-auth';
import { authOptions } from './api/auth/[...nextauth]/route';

export default async function HomePage() {
  const session = await getServerSession(authOptions);
  const students = await getAllStudents();

  const tableStyle: React.CSSProperties = {
    width: '100%',
    borderCollapse: 'collapse',
    marginTop: '16px',
  };

  const thTdStyle: React.CSSProperties = {
    border: '1px solid #FFA500',
    padding: '8px',
    textAlign: 'left',
  };

  const headerStyle: React.CSSProperties = {
    color: 'white',
    backgroundColor: '#FFA500',
    padding: '8px',
  };

  const linkStyle: React.CSSProperties = {
    color: '#FFA500',
    textDecoration: 'none',
    marginRight: '8px',
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <Header session={session} />

      {/* Main content */}
      <main className="flex-grow p-6">
        <h1 className="text-2xl font-bold mb-4" style={{ color: '#FF8C00' }}>
          รายชื่อนักศึกษา
        </h1>

        {/* ตารางนักศึกษา */}
        {students.length > 0 ? (
          <table className="w-full border-collapse mt-4" style={{ border: '1px solid #FFA500' }}>
            <thead>
              <tr>
                <th style={{ backgroundColor: '#FFA500', color: 'white', padding: '8px' }}>ID</th>
                <th style={{ backgroundColor: '#FFA500', color: 'white', padding: '8px' }}>ชื่อ-นามสกุล</th>
                <th style={{ backgroundColor: '#FFA500', color: 'white', padding: '8px' }}>สาขาวิชา</th>
                <th style={{ backgroundColor: '#FFA500', color: 'white', padding: '8px' }}>คณะ</th>
                <th style={{ backgroundColor: '#FFA500', color: 'white', padding: '8px' }}>อีเมล</th>
                <th style={{ backgroundColor: '#FFA500', color: 'white', padding: '8px' }}>เบอร์โทร</th>
                <th style={{ backgroundColor: '#FFA500', color: 'white', padding: '8px' }}>วันที่สมัคร</th>
              </tr>
            </thead>
            <tbody>
              {students.map(student => (
                <tr key={student.id}>
                  <td style={{ border: '1px solid #FFA500', padding: '8px' }}>{student.id}</td>
                  <td style={{ border: '1px solid #FFA500', padding: '8px' }}>
                    {student.firstName} {student.lastName}
                  </td>
                  <td style={{ border: '1px solid #FFA500', padding: '8px' }}>{student.major}</td>
                  <td style={{ border: '1px solid #FFA500', padding: '8px' }}>{student.faculty}</td>
                  <td style={{ border: '1px solid #FFA500', padding: '8px' }}>
                    <a href={`mailto:${student.email}`} style={{ color: '#FFA500', textDecoration: 'none' }}>
                      {student.email}
                    </a>
                  </td>
                  <td style={{ border: '1px solid #FFA500', padding: '8px' }}>{student.phone}</td>
                  <td style={{ border: '1px solid #FFA500', padding: '8px' }}>
                    {new Date(student.createdAt).toLocaleDateString('th-TH')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>ไม่มีข้อมูลนักศึกษา</p>
        )}
      </main>

      {/* Footer ติดล่างสุด */}
      <Footer />
    </div>
  );
}
