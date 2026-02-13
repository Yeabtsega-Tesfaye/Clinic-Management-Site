import React, { useState, useEffect } from 'react';
import { Users, Calendar, Stethoscope, TrendingUp, Activity, Clock } from 'lucide-react';
import Card, { CardContent, CardHeader, CardTitle } from '../components/common/Card';
import { Loader } from '../components/common/Loader';
import { dashboardService } from '../services/dashboard';
import { appointmentService } from '../services/appointments';
import { doctorService } from '../services/doctors';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [recentAppointments, setRecentAppointments] = useState([]);
  const [doctorsOnDuty, setDoctorsOnDuty] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const [statsData, appointmentsData, doctorsData] = await Promise.all([
          dashboardService.getStats(),
          appointmentService.getToday(),
          doctorService.getOnDuty(),
        ]);
        
        setStats(statsData);
        setRecentAppointments(appointmentsData);
        setDoctorsOnDuty(doctorsData);
      } catch (err) {
        setError('Failed to load dashboard data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchDashboardData();
  }, []);
  
  const statCards = stats ? [
    { title: 'Total Patients', value: stats.totalPatients, icon: Users, change: '+12%', color: 'blue' },
    { title: "Today's Appointments", value: stats.todayAppointments, icon: Calendar, change: '+3', color: 'green' },
    { title: 'Doctors on Duty', value: stats.doctorsOnDuty, icon: Stethoscope, change: '4 shifts', color: 'purple' },
    { title: 'Revenue', value: `$${stats.revenue.toLocaleString()}`, icon: TrendingUp, change: `${stats.monthlyGrowth}%`, color: 'yellow' },
  ] : [];
  
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-96">
        <div className="text-red-500 text-5xl mb-4">⚠️</div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{error}</h3>
        <p className="text-gray-600">Please try refreshing the page</p>
      </div>
    );
  }
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome back, Clinic Administrator</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Clock className="w-4 h-4" />
          <span>Last updated: {new Date().toLocaleDateString()}</span>
        </div>
      </div>
      
      {/* Stats Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardContent>
                <div className="h-20 bg-gray-200 rounded"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statCards.map((stat) => (
            <Card key={stat.title} hover>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 bg-${stat.color}-100 rounded-lg`}>
                    <stat.icon className={`w-6 h-6 text-${stat.color}-600`} />
                  </div>
                  <span className={`text-sm font-medium text-${stat.color}-600 bg-${stat.color}-100 px-2.5 py-1 rounded-full`}>
                    {stat.change}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
      
      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Appointments */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Today's Appointments</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="space-y-4">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="flex items-center gap-4 animate-pulse">
                    <div className="w-12 h-12 bg-gray-200 rounded"></div>
                    <div className="flex-1">
                      <div className="h-4 bg-gray-200 rounded w-1/3 mb-2"></div>
                      <div className="h-3 bg-gray-200 rounded w-1/4"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : recentAppointments.length === 0 ? (
              <div className="text-center py-8">
                <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No appointments scheduled for today</p>
              </div>
            ) : (
              <div className="space-y-4">
                {recentAppointments.slice(0, 5).map((appointment) => (
                  <div key={appointment.id} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <Users className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{appointment.patient.name}</p>
                        <p className="text-sm text-gray-600">{appointment.time} • {appointment.type}</p>
                      </div>
                    </div>
                    <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                      appointment.status === 'Scheduled' ? 'bg-yellow-100 text-yellow-800' :
                      appointment.status === 'Completed' ? 'bg-green-100 text-green-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {appointment.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
        
        {/* Doctors on Duty */}
        <Card>
          <CardHeader>
            <CardTitle>Doctors on Duty</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="space-y-4">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="flex items-center gap-3 animate-pulse">
                    <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                    <div className="flex-1">
                      <div className="h-4 bg-gray-200 rounded w-2/3 mb-2"></div>
                      <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : doctorsOnDuty.length === 0 ? (
              <div className="text-center py-8">
                <Stethoscope className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No doctors on duty</p>
              </div>
            ) : (
              <div className="space-y-4">
                {doctorsOnDuty.slice(0, 4).map((doctor) => (
                  <div key={doctor.id} className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{doctor.name}</p>
                      <p className="text-sm text-gray-600">{doctor.specialty}</p>
                    </div>
                    <span className="text-xs text-green-600 bg-green-100 px-2 py-1 rounded-full">
                      {doctor.appointmentsToday} appts
                    </span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
      
      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { id: 1, type: 'appointment', description: 'New appointment scheduled with John Doe', time: '10 min ago' },
              { id: 2, type: 'patient', description: 'Patient Jane Smith updated medical records', time: '25 min ago' },
              { id: 3, type: 'payment', description: 'Payment received from Robert Johnson', time: '1 hour ago' },
              { id: 4, type: 'appointment', description: 'Appointment completed with Dr. Smith', time: '2 hours ago' },
            ].map((activity) => (
              <div key={activity.id} className="flex items-center gap-3 py-2">
                <Activity className={`w-4 h-4 ${
                  activity.type === 'appointment' ? 'text-blue-500' :
                  activity.type === 'patient' ? 'text-green-500' :
                  'text-purple-500'
                }`} />
                <p className="flex-1 text-sm text-gray-700">{activity.description}</p>
                <span className="text-xs text-gray-500">{activity.time}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;