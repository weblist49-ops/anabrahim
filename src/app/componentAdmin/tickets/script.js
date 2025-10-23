// Chart.js configuration for the tickets chart
document.addEventListener('DOMContentLoaded', function() {
    const ctx = document.getElementById('ticketsChart');
    
    if (ctx) {
      new Chart(ctx, {
        type: 'line',
        data: {
          labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
          datasets: [{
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
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: false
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
                }
              }
            }
          },
          scales: {
            y: {
              beginAtZero: true,
              max: 60000,
              ticks: {
                stepSize: 10000,
                callback: function(value) {
                  return (value / 1000) + 'K';
                },
                color: '#7f7f7f',
                font: {
                  family: 'Poppins',
                  size: 14
                }
              },
              grid: {
                color: '#e5e7eb',
                drawBorder: false
              }
            },
            x: {
              ticks: {
                color: '#7f7f7f',
                font: {
                  family: 'Poppins',
                  size: 14
                }
              },
              grid: {
                display: false,
                drawBorder: false
              }
            }
          },
          interaction: {
            intersect: false,
            mode: 'index'
          }
        }
      });
    }
  
    // Add interactive functionality to dropdowns
    const dropdownButtons = document.querySelectorAll('button:has(img[alt="Dropdown"])');
    dropdownButtons.forEach(button => {
      button.addEventListener('click', function(e) {
        e.preventDefault();
        console.log('Dropdown clicked:', this.textContent.trim());
        // Add dropdown menu logic here
      });
    });
  
    // Add checkbox select all functionality
    const headerCheckbox = document.querySelector('input[type="checkbox"]');
    const rowCheckboxes = document.querySelectorAll('.grid.grid-cols-12 input[type="checkbox"]');
    
    if (headerCheckbox) {
      headerCheckbox.addEventListener('change', function() {
        rowCheckboxes.forEach(checkbox => {
          checkbox.checked = this.checked;
        });
      });
    }
  
    // Add search functionality
    const searchInput = document.querySelector('input[placeholder="Search products"]');
    if (searchInput) {
      searchInput.addEventListener('input', function(e) {
        console.log('Search query:', e.target.value);
        // Add search logic here
      });
    }
  
    // Add notification click handlers
    const notificationButtons = document.querySelectorAll('header button');
    notificationButtons.forEach(button => {
      button.addEventListener('click', function() {
        console.log('Notification clicked');
        // Add notification logic here
      });
    });
  });
  