export default function Dashboard() {
    return (
      <div className="min-h-screen bg-[#f4f6f8]">
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta charSet="utf-8" />
        <link rel="stylesheet" href="globals.css" />
        
        {/* Main Container */}
        <div className="container mx-auto px-4 py-6 max-w-7xl">
          
          {/* Header Section */}
          <header className="bg-white rounded-xl p-6 mb-6 shadow-sm">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
              {/* Search Bar */}
              <div className="flex-1 max-w-md w-full">
                <div className="flex items-center gap-3 px-4 py-3 bg-[#f4f6f8] rounded-lg">
                  <img 
                    className="w-5 h-5" 
                    src="https://c.animaapp.com/mgzhzbfcKeev6E/img/search-icon.svg" 
                    alt="Search"
                  />
                  <input 
                    type="text" 
                    placeholder="Search products"
                    className="flex-1 bg-transparent text-sm text-[#00000066] outline-none"
                  />
                  <img 
                    className="w-4 h-4 cursor-pointer" 
                    src="https://c.animaapp.com/mgzhzbfcKeev6E/img/filter-icon.svg" 
                    alt="Filter"
                  />
                </div>
              </div>
  
              {/* Header Actions */}
              <div className="flex items-center gap-4">
                <img 
                  className="w-16 h-8 cursor-pointer" 
                  src="https://c.animaapp.com/mgzhzbfcKeev6E/img/search-bar.svg" 
                  alt="Actions"
                />
                <img 
                  className="w-20 h-8 cursor-pointer" 
                  src="https://c.animaapp.com/mgzhzbfcKeev6E/img/notification-and-messages.svg" 
                  alt="Notifications"
                />
              </div>
            </div>
          </header>
  
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-6">
            {statsData.map((stat, index) => (
              <StatCard key={index} {...stat} />
            ))}
          </div>
  
          {/* Charts Section */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-6">
            {/* Revenue Analytics */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-black mb-2 sm:mb-0">
                  Revenue Analytics
                </h2>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-[#d7d7d7] rounded"></div>
                    <span className="text-xs text-black">Previous</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-[#079346] rounded"></div>
                    <span className="text-xs text-black">Current</span>
                  </div>
                  <DropdownButton label="This Week" />
                </div>
              </div>
              <RevenueChart />
            </div>
  
            {/* Payment Gateways */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-black mb-2 sm:mb-0">
                  Payment Gateways
                </h2>
                <DropdownButton label="This Week" />
              </div>
              <PaymentGatewaysList />
              <ViewAllButton text="View all transactions" />
            </div>
          </div>
  
          {/* Bottom Section */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {/* Top Selling Servers */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-black mb-2 sm:mb-0">
                  Top Selling Servers
                </h2>
                <DropdownButton label="This Week" />
              </div>
              <div className="flex flex-col lg:flex-row items-center gap-8">
                <PieChart />
                <LegendList />
              </div>
            </div>
  
            {/* Geography Summary */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-black mb-2 sm:mb-0">
                  Geography Summary
                </h2>
                <DropdownButton label="Country" />
              </div>
              <GeographyList />
              <ViewAllButton text="View all country" />
            </div>
          </div>
        </div>
      </div>
    );
  }
  
  // Reusable Components
  function StatCard({ icon, value, title, subtitle, percentage, trendIcon }) {
    return (
      <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-center gap-4 mb-4">
          <img className="w-10 h-10" src={icon} alt={title} />
          <div className="text-2xl font-medium text-black">{value}</div>
        </div>
        
        <div className="border-b border-gray-200 mb-4"></div>
        
        <div className="flex items-center justify-between">
          <div>
            <div className="font-semibold text-black text-base">{title}</div>
            <div className="text-sm text-gray-600">{subtitle}</div>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-1 justify-end">
              <img className="w-4 h-4" src={trendIcon} alt="Trend" />
              <div className="text-sm font-medium text-[#02cb02]">{percentage}</div>
            </div>
            <div className="text-xs text-gray-500">Last Week</div>
          </div>
        </div>
      </div>
    );
  }
  
  function DropdownButton({ label }) {
    return (
      <button className="inline-flex items-center gap-1 px-3 py-2 bg-white rounded-lg border border-gray-200 hover:border-gray-300 transition-colors">
        <span className="text-xs font-medium text-black">{label}</span>
        <img className="w-3 h-3" src="https://c.animaapp.com/mgzhzbfcKeev6E/img/caretdown.svg" alt="Dropdown" />
      </button>
    );
  }
  
  function ViewAllButton({ text }) {
    return (
      <button className="w-full mt-6 flex items-center justify-center gap-2 px-4 py-3 bg-[#00ff721a] rounded-[10px] hover:bg-[#00ff7230] transition-colors">
        <span className="text-xs font-semibold text-[#1b9452]">{text}</span>
      </button>
    );
  }
  
  function RevenueChart() {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const values = ['50K', '40K', '30K', '20K', '10K', '0'];
    
    const bars = [
      { prev: 94, curr: 195 },
      { prev: 194, curr: 155 },
      { prev: 134, curr: 189 },
      { prev: 139, curr: 119 },
      { prev: 116, curr: 132 },
      { prev: 134, curr: 212 },
      { prev: 170, curr: 155 }
    ];
  
    return (
      <div className="relative h-64">
        {/* Y-axis labels */}
        <div className="absolute left-0 top-0 h-full flex flex-col justify-between py-8">
          {values.map((value, index) => (
            <div key={index} className="text-sm text-gray-500">{value}</div>
          ))}
        </div>
  
        {/* Chart content */}
        <div className="ml-8 h-full relative">
          {/* Grid lines */}
          {values.map((_, index) => (
            <div 
              key={index}
              className="absolute left-0 right-0 border-t border-gray-200"
              style={{ top: `${(index / (values.length - 1)) * 80}%` }}
            ></div>
          ))}
  
          {/* Bars */}
          <div className="flex items-end justify-between h-48 mt-4">
            {bars.map((bar, index) => (
              <div key={index} className="flex flex-col items-center gap-1">
                <div className="flex items-end gap-1">
                  <div 
                    className="w-3 bg-[#d7d7d7] rounded-t"
                    style={{ height: `${bar.prev}px` }}
                  ></div>
                  <div 
                    className="w-3 bg-[#079346] rounded-t"
                    style={{ height: `${bar.curr}px` }}
                  ></div>
                </div>
                <div className="text-sm text-gray-500">{days[index]}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }
  
  function PaymentGatewaysList() {
    const payments = [
      {
        icon: "https://c.animaapp.com/mgzhzbfcKeev6E/img/image-1041.png",
        bgColor: "bg-[#feb766]",
        name: "PayPal",
        amount: "+$12.400"
      },
      {
        icon: "https://c.animaapp.com/mgzhzbfcKeev6E/img/image-1042.png",
        bgColor: "bg-[#ead7ff]",
        name: "Stripe",
        amount: "+$28.700"
      },
      {
        icon: "https://c.animaapp.com/mgzhzbfcKeev6E/img/image-1043.png",
        bgColor: "bg-[#ff9400]",
        name: "Google pay",
        amount: "+$8.780"
      },
      {
        icon: "https://c.animaapp.com/mgzhzbfcKeev6E/img/image-1044.png",
        bgColor: "bg-[#0052b4]",
        name: "Mastercard",
        amount: "+$3.200"
      }
    ];
  
    return (
      <div className="space-y-4">
        {payments.map((payment, index) => (
          <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
            <div className="flex items-center gap-3">
              <div className={`w-9 h-9 rounded-full ${payment.bgColor} flex items-center justify-center`}>
                <img className="w-5 h-5" src={payment.icon} alt={payment.name} />
              </div>
              <div className="font-medium text-sm text-black">{payment.name}</div>
            </div>
            <div className="font-semibold text-sm text-[#1b9452]">{payment.amount}</div>
          </div>
        ))}
      </div>
    );
  }
  
  function PieChart() {
    return (
      <div className="relative w-48 h-48 flex-shrink-0">
        <div className="absolute inset-0 rounded-full border-8 border-transparent"
          style={{
            background: `conic-gradient(
              #63cd80 0% 10%,
              #5bc7e6 10% 54%,
              #51546f 54% 32%,
              #9f00ad 32% 30%,
              #7963cd 30% 40%,
              #ee0a0a 40% 23%,
              #ff8f78 23% 12%
            )`
          }}
        ></div>
        <div className="absolute inset-8 bg-white rounded-full flex items-center justify-center">
          <div className="text-center">
            <div className="text-3xl font-medium text-black">94%</div>
            <div className="text-lg text-gray-600">Success</div>
          </div>
        </div>
      </div>
    );
  }
  
  function LegendList() {
    const legends = [
      { color: "bg-[#63cd80]", label: "10% Lorem Ipsum" },
      { color: "bg-[#5bc7e6]", label: "54% Lorem Ipsum" },
      { color: "bg-[#51546f]", label: "32% Lorem Ipsum" },
      { color: "bg-[#9f00ad]", label: "30% Lorem Ipsum" },
      { color: "bg-[#7963cd]", label: "40% Lorem Ipsum" },
      { color: "bg-[#ee0a0a]", label: "23% Lorem Ipsum" },
      { color: "bg-[#ff8f78]", label: "12% Lorem Ipsum" }
    ];
  
    return (
      <div className="space-y-3">
        {legends.map((legend, index) => (
          <div key={index} className="flex items-center gap-3">
            <div className={`w-4 h-4 rounded ${legend.color}`}></div>
            <div className="text-sm text-black">{legend.label}</div>
          </div>
        ))}
      </div>
    );
  }
  
  function GeographyList() {
    const countries = [
      {
        flag: "https://c.animaapp.com/mgzhzbfcKeev6E/img/sweden.svg",
        name: "Sweden",
        percentage: "40%",
        width: "40%"
      },
      {
        flag: "https://c.animaapp.com/mgzhzbfcKeev6E/img/america.svg",
        name: "United States",
        percentage: "32%",
        width: "32%"
      },
      {
        flag: "https://c.animaapp.com/mgzhzbfcKeev6E/img/italian.svg",
        name: "Italy",
        percentage: "53%",
        width: "53%"
      },
      {
        flag: "https://c.animaapp.com/mgzhzbfcKeev6E/img/image-1045.png",
        name: "Spain",
        percentage: "90%",
        width: "90%"
      }
    ];
  
    return (
      <div className="space-y-4">
        {countries.map((country, index) => (
          <div key={index} className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
            <img className="w-9 h-9 rounded" src={country.flag} alt={country.name} />
            <div className="flex-1">
              <div className="flex justify-between items-center mb-2">
                <div className="font-medium text-sm text-black">{country.name}</div>
                <div className="text-xs text-gray-600">{country.percentage}</div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-[#079346] h-2 rounded-full transition-all duration-300"
                  style={{ width: country.width }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }
  
  // Data
  const statsData = [
    {
      icon: "https://c.animaapp.com/mgzhzbfcKeev6E/img/cardholder.svg",
      value: "$3,690",
      title: "Total Balance",
      subtitle: "+18.4K week",
      percentage: "+4%",
      trendIcon: "https://c.animaapp.com/mgzhzbfcKeev6E/img/trend-icon.svg"
    },
    {
      icon: "https://c.animaapp.com/mgzhzbfcKeev6E/img/chartbar.svg",
      value: "$120,423",
      title: "Total Sales",
      subtitle: "+58.4K week",
      percentage: "+8%",
      trendIcon: "https://c.animaapp.com/mgzhzbfcKeev6E/img/trend-icon.svg"
    },
    {
      icon: "https://c.animaapp.com/mgzhzbfcKeev6E/img/users.svg",
      value: "40,780",
      title: "Total Visitors",
      subtitle: "+18.4K week",
      percentage: "+4%",
      trendIcon: "https://c.animaapp.com/mgzhzbfcKeev6E/img/trend-icon.svg"
    },
    {
      icon: "https://c.animaapp.com/mgzhzbfcKeev6E/img/basket.svg",
      value: "98,340",
      title: "Total Clients",
      subtitle: "+2K week",
      percentage: "+0,2%",
      trendIcon: "https://c.animaapp.com/mgzhzbfcKeev6E/img/trend-icon.svg"
    }
  ];