"use client";

import React, { useState, useEffect } from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler } from 'chart.js';

// Register ChartJS components
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

const SupportDashboard = () => {
  const [selectedWeek, setSelectedWeek] = useState('This Week');
  const [selectedCountry, setSelectedCountry] = useState('Country');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRows, setSelectedRows] = useState([]);

  // Chart data and configuration
  const chartData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Solved Tickets',
        data: [30000, 35000, 32000, 40000, 45000, 42000, 48000],
        borderColor: '#48c741',
        backgroundColor: 'rgba(72, 199, 65, 0.1)',
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        pointRadius: 6,
        pointBackgroundColor: '#48c741',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointHoverRadius: 8,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: '#fff',
        titleColor: '#000',
        bodyColor: '#000',
        borderColor: '#e5e7eb',
        borderWidth: 1,
        padding: 12,
        displayColors: false,
        callbacks: {
          label: function(context) {
            return context.parsed.y.toLocaleString() + ' tickets';
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 60000,
        ticks: {
          stepSize: 10000,
          callback: function(value) {
            return value / 1000 + 'K';
          },
          color: '#7f7f7f',
          font: {
            family: 'Poppins',
            size: 14,
          },
        },
        grid: {
          color: '#e5e7eb',
          drawBorder: false,
        },
      },
      x: {
        ticks: {
          color: '#7f7f7f',
          font: {
            family: 'Poppins',
            size: 14,
          },
        },
        grid: {
          display: false,
          drawBorder: false,
        },
      },
    },
    interaction: {
      intersect: false,
      mode: 'index',
    },
  };

  // Sample data for tickets
  const ticketsData = [
    {
      id: '54830-XF',
      name: 'Daniel',
      subject: 'I Need Help With Aading A New Contact....',
      priority: 'High',
      date: '02/10/2025',
      status: 'Closed',
      statusColor: 'bg-[#ff6a001a]',
      textColor: 'text-[#ff6a00]',
    },
    {
      id: '54831-JG',
      name: 'Álvaro Modine',
      subject: 'I Need Help With Aading A New Contact....',
      priority: 'Medium',
      date: '11/10/2025',
      status: 'Open',
      statusColor: 'bg-[#00ff721a]',
      textColor: 'text-[#1b9452]',
    },
    {
      id: '54832-EW',
      name: 'Rafael Blanka',
      subject: 'I Need Help With Aading A New Contact....',
      priority: 'Low',
      date: '06/10/2025',
      status: 'Pending',
      statusColor: 'bg-[#dfdfdf]',
      textColor: 'text-[#454545]',
    },
  ];

  // Customers data
  const customersData = [
    { name: 'Alejandro Spruce', tickets: 4, country: 'German' },
    { name: 'Archibald Northbottom', tickets: 2, country: 'Italian' },
    { name: 'Rodney Artichoke', tickets: 1, country: 'America' },
  ];

  // Stats cards data
  const statsCards = [
    {
      icon: 'https://c.animaapp.com/mh1026jlXWBfw9/img/cardholder.svg',
      value: '3,690',
      title: 'Total Ticket',
      subtitle: '+18.4 week',
      trend: '+4%',
    },
    {
      icon: 'https://c.animaapp.com/mh1026jlXWBfw9/img/chartbar.svg',
      value: '423',
      title: 'New Tickets',
      subtitle: '+58.4 week',
      trend: '+8%',
    },
    {
      icon: 'https://c.animaapp.com/mh1026jlXWBfw9/img/users.svg',
      value: '780',
      title: 'Closed Tickets',
      subtitle: '+18.4 week',
      trend: '+4%',
    },
    {
      icon: 'https://c.animaapp.com/mh1026jlXWBfw9/img/basket.svg',
      value: '340',
      title: 'Pending Tickets',
      subtitle: '+45 week',
      trend: '+0,2%',
    },
  ];

  // Handle row selection
  const handleRowSelect = (id) => {
    setSelectedRows(prev =>
      prev.includes(id)
        ? prev.filter(rowId => rowId !== id)
        : [...prev, id]
    );
  };

  // Handle select all
  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedRows(ticketsData.map(ticket => ticket.id));
    } else {
      setSelectedRows([]);
    }
  };

  // Initialize chart
  useEffect(() => {
    const initChart = async () => {
      const { Chart } = await import('chart.js/auto');
      const ctx = document.getElementById('ticketsChart');
      if (ctx) {
        new Chart(ctx, {
          type: 'line',
          data: chartData,
          options: chartOptions,
        });
      }
    };
    initChart();
  }, []);

  return (
    <div className="min-h-screen bg-[#f4f6f8] font-poppins p-8">
      {/* Header Section */}
      <header className="mb-8 flex items-center bg-white p-[20px] rounded-lg px-[30px] justify-between">
        <div className="flex items-center gap-4 bg-white px-4 py-2.5 rounded-lg shadow-sm min-w-[400px]">
          <img 
            src="https://c.animaapp.com/mh1026jlXWBfw9/img/search-icon.svg" 
            alt="Search" 
            className="w-6 h-6"
          />
          <input
            type="text"
            placeholder="Search products"
            className="flex-1 outline-none text-sm text-gray-600 bg-transparent"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <img 
            src="https://c.animaapp.com/mh1026jlXWBfw9/img/filter-icon.svg" 
            alt="Filter" 
            className="w-4 h-4 cursor-pointer"
          />
        </div>

        <div className="flex items-center gap-6">
          <button className="relative p-2 hover:bg-gray-100 rounded-lg transition">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 8C18 6.4087 17.3679 4.88258 16.2426 3.75736C15.1174 2.63214 13.5913 2 12 2C10.4087 2 8.88258 2.63214 7.75736 3.75736C6.63214 4.88258 6 6.4087 6 8C6 15 3 17 3 17H21C21 17 18 15 18 8Z" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M13.73 21C13.5542 21.3031 13.3019 21.5547 12.9982 21.7295C12.6946 21.9044 12.3504 21.9965 12 21.9965C11.6496 21.9965 11.3054 21.9044 11.0018 21.7295C10.6982 21.5547 10.4458 21.3031 10.27 21" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          <button className="relative p-2 hover:bg-gray-100 rounded-lg transition">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M21 15C21 15.5304 20.7893 16.0391 20.4142 16.4142C20.0391 16.7893 19.5304 17 19 17H7L3 21V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V15Z" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
        </div>
      </header>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        {statsCards.map((card, index) => (
          <div key={index} className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-4 mb-4">
              <img src={card.icon} alt={card.title} className="w-10 h-10" />
              <div className="text-[32px] font-medium">{card.value}</div>
            </div>
            <div className="h-px bg-gray-200 mb-4"></div>
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold text-base mb-1">{card.title}</div>
                <div className="text-sm text-black/60">{card.subtitle}</div>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-1 text-[#02cb02] text-sm font-medium mb-1">
                  <img 
                    src="https://c.animaapp.com/mh1026jlXWBfw9/img/trend-icon.svg" 
                    alt="Trend" 
                    className="w-5 h-5"
                  />
                  {card.trend}
                </div>
                <div className="text-xs text-[#7f7f7f]">Last Week</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-3 gap-6">
        {/* Chart Section (2 columns) */}
        <div className="col-span-2 bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-segoe font-bold text-[22px] text-[#313b46]">
              Estimated of Solved Tickets
            </h2>
            <button 
              className="flex items-center gap-1 px-2 py-1 bg-white rounded-lg border border-black/20 text-xs font-medium hover:bg-gray-50 transition"
              onClick={() => setSelectedWeek(selectedWeek === 'This Week' ? 'Last Week' : 'This Week')}
            >
              {selectedWeek}
              <img 
                src="https://c.animaapp.com/mh1026jlXWBfw9/img/caretdown.svg" 
                alt="Dropdown" 
                className="w-4 h-4"
              />
            </button>
          </div>

          <div className="relative h-[300px]">
            <canvas id="ticketsChart"></canvas>
          </div>
        </div>

        {/* Customer Section (1 column) */}
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-segoe font-bold text-[22px] text-[#313b46]">
              Customer with most Tickets
            </h2>
            <button 
              className="flex items-center gap-1 px-2 py-1 bg-white rounded-lg border border-black/20 text-xs font-medium hover:bg-gray-50 transition"
              onClick={() => setSelectedCountry(selectedCountry === 'Country' ? 'All' : 'Country')}
            >
              {selectedCountry}
              <img 
                src="https://c.animaapp.com/mh1026jlXWBfw9/img/caretdown.svg" 
                alt="Dropdown" 
                className="w-4 h-4"
              />
            </button>
          </div>

          <div className="space-y-3 mb-6">
            {customersData.map((customer, index) => (
              <div key={index} className="bg-[#f4f6f8] rounded-xl p-4 flex items-center justify-between">
                <div>
                  <div className="font-medium text-sm mb-1">{customer.name}</div>
                  <div className="font-medium text-sm text-black">
                    {customer.tickets} Ticket{customer.tickets !== 1 ? 's' : ''}
                  </div>
                </div>
                <img 
                  src={`https://c.animaapp.com/mh1026jlXWBfw9/img/${customer.country.toLowerCase()}.svg`}
                  alt={customer.country}
                  className="w-9 h-9"
                />
              </div>
            ))}
          </div>

          <button className="w-full bg-[#00ff721a] text-[#1b9452] font-semibold text-xs py-3 rounded-[10px] hover:bg-[#00ff7230] transition">
            View All
          </button>
        </div>
      </div>

      {/* Latest Tickets Section */}
      <div className="mt-6 bg-white rounded-xl p-6 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-semibold text-xl">Latest Tickets</h2>
          <button className="p-2 hover:bg-gray-100 rounded-lg transition">
            <img 
              src="https://c.animaapp.com/mh1026jlXWBfw9/img/search-bar-1.svg" 
              alt="Search" 
              className="w-7 h-7"
            />
          </button>
        </div>

        {/* Table Header */}
        <div className="grid grid-cols-12 gap-4 pb-3 border-b border-gray-200 mb-4">
          <div className="col-span-1 flex items-center gap-1 opacity-60">
            <input 
              type="checkbox" 
              className="w-4 h-4 rounded border-black/40"
              checked={selectedRows.length === ticketsData.length && ticketsData.length > 0}
              onChange={handleSelectAll}
            />
            <span className="font-medium text-xs">ID</span>
            <img 
              src="https://c.animaapp.com/mh1026jlXWBfw9/img/arrowsdownup.svg" 
              alt="Sort" 
              className="w-4 h-4"
            />
          </div>
          <div className="col-span-2 flex items-center gap-1 opacity-60">
            <span className="font-medium text-xs">NAME</span>
            <img 
              src="https://c.animaapp.com/mh1026jlXWBfw9/img/arrowsdownup.svg" 
              alt="Sort" 
              className="w-4 h-4"
            />
          </div>
          <div className="col-span-4 flex items-center gap-1 opacity-60">
            <span className="font-medium text-xs">SUBJECTS</span>
            <img 
              src="https://c.animaapp.com/mh1026jlXWBfw9/img/arrowsdownup.svg" 
              alt="Sort" 
              className="w-4 h-4"
            />
          </div>
          <div className="col-span-2 flex items-center gap-1 opacity-60">
            <span className="font-medium text-xs">PRIORITY</span>
            <img 
              src="https://c.animaapp.com/mh1026jlXWBfw9/img/arrowsdownup.svg" 
              alt="Sort" 
              className="w-4 h-4"
            />
          </div>
          <div className="col-span-2 flex items-center gap-1 opacity-60">
            <span className="font-medium text-xs">DATE</span>
            <img 
              src="https://c.animaapp.com/mh1026jlXWBfw9/img/arrowsdownup.svg" 
              alt="Sort" 
              className="w-4 h-4"
            />
          </div>
          <div className="col-span-1 flex items-center gap-1 opacity-60">
            <span className="font-medium text-xs">STATUS</span>
            <img 
              src="https://c.animaapp.com/mh1026jlXWBfw9/img/arrowsdownup.svg" 
              alt="Sort" 
              className="w-4 h-4"
            />
          </div>
        </div>

        {/* Table Rows */}
        <div className="space-y-3">
          {ticketsData.map((ticket) => (
            <div 
              key={ticket.id} 
              className="grid grid-cols-12 gap-4 items-center py-3 hover:bg-gray-50 rounded-lg transition"
            >
              <div className="col-span-1 flex items-center gap-2">
                <input 
                  type="checkbox" 
                  className="w-4 h-4 rounded border-black/40"
                  checked={selectedRows.includes(ticket.id)}
                  onChange={() => handleRowSelect(ticket.id)}
                />
                <span className="font-medium text-sm">{ticket.id}</span>
              </div>
              <div className="col-span-2 font-medium text-sm">{ticket.name}</div>
              <div className="col-span-4 font-medium text-sm">{ticket.subject}</div>
              <div className="col-span-2 font-medium text-sm">{ticket.priority}</div>
              <div className="col-span-2 font-medium text-sm">{ticket.date}</div>
              <div className="col-span-1">
                <span className={`inline-block px-3 py-1 ${ticket.statusColor} ${ticket.textColor} font-medium text-sm rounded-full`}>
                  {ticket.status}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 text-center">
          <button className="bg-[#00ff721a] text-[#1b9452] font-semibold text-xs px-6 py-3 rounded-[10px] hover:bg-[#00ff7230] transition">
            View All
          </button>
        </div>
      </div>
    </div>
  );
};

export default SupportDashboard;