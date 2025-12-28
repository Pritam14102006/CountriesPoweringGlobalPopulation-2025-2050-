// Population data for countries driving global growth to 2050
const populationData = [
    { country: 'India', pop2024: 1441, pop2050: 1668, growthRate: 0.9 },
    { country: 'Nigeria', pop2024: 227, pop2050: 401, growthRate: 2.4 },
    { country: 'Pakistan', pop2024: 245, pop2050: 367, growthRate: 1.8 },
    { country: 'Democratic Republic of Congo', pop2024: 105, pop2050: 217, growthRate: 3.0 },
    { country: 'Ethiopia', pop2024: 129, pop2050: 205, growthRate: 2.0 },
    { country: 'Tanzania', pop2024: 69, pop2050: 138, growthRate: 2.8 },
    { country: 'Egypt', pop2024: 114, pop2050: 160, growthRate: 1.4 },
    { country: 'Philippines', pop2024: 118, pop2050: 157, growthRate: 1.2 },
    { country: 'Bangladesh', pop2024: 174, pop2050: 202, growthRate: 0.7 },
    { country: 'Uganda', pop2024: 49, pop2050: 106, growthRate: 3.2 },
    { country: 'Indonesia', pop2024: 279, pop2050: 317, growthRate: 0.6 },
    { country: 'Kenya', pop2024: 56, pop2050: 95, growthRate: 2.3 },
    { country: 'Iraq', pop2024: 46, pop2050: 80, growthRate: 2.2 },
    { country: 'Sudan', pop2024: 49, pop2050: 81, growthRate: 2.1 },
    { country: 'Angola', pop2024: 37, pop2050: 72, growthRate: 2.7 }
];

// Regional data
const regionalData = [
    { region: 'Africa', increase: 1200, color: '#f093fb' },
    { region: 'Asia', increase: 600, color: '#4facfe' },
    { region: 'Middle East', increase: 200, color: '#10b981' },
    { region: 'Latin America', increase: 150, color: '#fa709a' },
    { region: 'Other', increase: 50, color: '#667eea' }
];

// Timeline data (2024-2050)
const timelineData = {
    years: [2024, 2025, 2030, 2035, 2040, 2045, 2050],
    global: [8100, 8200, 8500, 8900, 9300, 9600, 9800],
    top5: [2100, 2150, 2300, 2500, 2700, 2900, 3100]
};

// Chart.js configuration
Chart.defaults.color = '#475569';
Chart.defaults.borderColor = 'rgba(226, 232, 240, 0.8)';
Chart.defaults.font.family = "'Inter', sans-serif";

// Initialize dashboard
document.addEventListener('DOMContentLoaded', function() {
    initializeStats();
    createTopCountriesChart();
    createTimelineChart();
    createGrowthRateChart();
    createRegionalChart();
    populateTable();
});

// Initialize header statistics
function initializeStats() {
    document.getElementById('global-pop-2024').textContent = '8.1B';
    document.getElementById('global-pop-2050').textContent = '9.8B';
    document.getElementById('growth-percentage').textContent = '+21%';
}

// Top Countries Bar Chart
function createTopCountriesChart() {
    const ctx = document.getElementById('topCountriesChart').getContext('2d');
    
    const sortedData = [...populationData].sort((a, b) => (b.pop2050 - b.pop2024) - (a.pop2050 - a.pop2024));
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: sortedData.map(d => d.country),
            datasets: [
                {
                    label: '2024 Population (Millions)',
                    data: sortedData.map(d => d.pop2024),
                    backgroundColor: 'rgba(102, 126, 234, 0.8)',
                    borderColor: 'rgba(102, 126, 234, 1)',
                    borderWidth: 3
                },
                {
                    label: '2050 Projection (Millions)',
                    data: sortedData.map(d => d.pop2050),
                    backgroundColor: 'rgba(16, 185, 129, 0.8)',
                    borderColor: 'rgba(16, 185, 129, 1)',
                    borderWidth: 3
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        padding: 15,
                        font: {
                            size: 12
                        }
                    }
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    backgroundColor: 'rgba(255, 255, 255, 0.98)',
                    titleColor: '#1e293b',
                    bodyColor: '#475569',
                    borderColor: 'rgba(102, 126, 234, 0.3)',
                    borderWidth: 1,
                    padding: 12,
                    titleFont: {
                        size: 14,
                        weight: 'bold'
                    },
                    bodyFont: {
                        size: 13
                    },
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ' + context.parsed.y.toLocaleString() + 'M';
                        }
                    },
                    boxPadding: 6
                }
            },
            scales: {
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        maxRotation: 45,
                        minRotation: 45,
                        font: {
                            size: 11
                        }
                    }
                },
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(226, 232, 240, 0.6)'
                    },
                    ticks: {
                        callback: function(value) {
                            return value + 'M';
                        }
                    }
                }
            },
            animation: {
                duration: 1500,
                easing: 'easeInOutQuart'
            }
        }
    });
}

// Timeline Chart
function createTimelineChart() {
    const ctx = document.getElementById('timelineChart').getContext('2d');
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: timelineData.years,
            datasets: [
                {
                    label: 'Global Population (Millions)',
                    data: timelineData.global,
                    borderColor: 'rgba(102, 126, 234, 1)',
                    backgroundColor: 'rgba(102, 126, 234, 0.2)',
                    borderWidth: 4,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 7,
                    pointHoverRadius: 10,
                    pointBackgroundColor: 'rgba(102, 126, 234, 1)',
                    pointBorderColor: '#ffffff',
                    pointBorderWidth: 3
                },
                {
                    label: 'Top 5 Countries Combined (Millions)',
                    data: timelineData.top5,
                    borderColor: 'rgba(240, 147, 251, 1)',
                    backgroundColor: 'rgba(240, 147, 251, 0.2)',
                    borderWidth: 4,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 7,
                    pointHoverRadius: 10,
                    pointBackgroundColor: 'rgba(240, 147, 251, 1)',
                    pointBorderColor: '#ffffff',
                    pointBorderWidth: 3
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        padding: 15,
                        font: {
                            size: 12
                        }
                    }
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    backgroundColor: 'rgba(255, 255, 255, 0.98)',
                    titleColor: '#1e293b',
                    bodyColor: '#475569',
                    borderColor: 'rgba(102, 126, 234, 0.3)',
                    borderWidth: 1,
                    padding: 12,
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ' + context.parsed.y.toLocaleString() + 'M';
                        }
                    },
                    boxPadding: 6
                }
            },
            scales: {
                x: {
                    grid: {
                        color: 'rgba(226, 232, 240, 0.6)'
                    }
                },
                y: {
                    beginAtZero: false,
                    grid: {
                        color: 'rgba(226, 232, 240, 0.6)'
                    },
                    ticks: {
                        callback: function(value) {
                            return value + 'M';
                        }
                    }
                }
            },
            animation: {
                duration: 2000,
                easing: 'easeInOutQuart'
            }
        }
    });
}

// Growth Rate Chart
function createGrowthRateChart() {
    const ctx = document.getElementById('growthRateChart').getContext('2d');
    
    const sortedByGrowth = [...populationData].sort((a, b) => b.growthRate - a.growthRate).slice(0, 10);
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: sortedByGrowth.map(d => d.country.length > 15 ? d.country.substring(0, 15) + '...' : d.country),
            datasets: [{
                label: 'Annual Growth Rate (%)',
                data: sortedByGrowth.map(d => d.growthRate),
                backgroundColor: sortedByGrowth.map((d, i) => {
                    const colors = [
                        'rgba(102, 126, 234, 0.9)',
                        'rgba(240, 147, 251, 0.9)',
                        'rgba(79, 172, 254, 0.9)',
                        'rgba(16, 185, 129, 0.9)',
                        'rgba(250, 112, 154, 0.9)',
                        'rgba(245, 158, 11, 0.9)',
                        'rgba(139, 92, 246, 0.9)',
                        'rgba(236, 72, 153, 0.9)',
                        'rgba(14, 165, 233, 0.9)',
                        'rgba(254, 225, 64, 0.9)'
                    ];
                    return colors[i % colors.length];
                }),
                borderColor: sortedByGrowth.map((d, i) => {
                    const colors = [
                        'rgba(102, 126, 234, 1)',
                        'rgba(240, 147, 251, 1)',
                        'rgba(79, 172, 254, 1)',
                        'rgba(16, 185, 129, 1)',
                        'rgba(250, 112, 154, 1)',
                        'rgba(245, 158, 11, 1)',
                        'rgba(139, 92, 246, 1)',
                        'rgba(236, 72, 153, 1)',
                        'rgba(14, 165, 233, 1)',
                        'rgba(254, 225, 64, 1)'
                    ];
                    return colors[i % colors.length];
                }),
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            indexAxis: 'y',
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(255, 255, 255, 0.98)',
                    titleColor: '#1e293b',
                    bodyColor: '#475569',
                    borderColor: 'rgba(102, 126, 234, 0.3)',
                    borderWidth: 1,
                    padding: 12,
                    callbacks: {
                        label: function(context) {
                            return 'Growth Rate: ' + context.parsed.x.toFixed(1) + '%';
                        }
                    },
                    boxPadding: 6
                }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(226, 232, 240, 0.6)'
                    },
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                },
                y: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        font: {
                            size: 11
                        }
                    }
                }
            },
            animation: {
                duration: 1500,
                easing: 'easeInOutQuart'
            }
        }
    });
}

// Regional Pie Chart
function createRegionalChart() {
    const ctx = document.getElementById('regionalChart').getContext('2d');
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: regionalData.map(d => d.region),
            datasets: [{
                data: regionalData.map(d => d.increase),
                backgroundColor: regionalData.map(d => d.color + 'CC'),
                borderColor: regionalData.map(d => d.color),
                borderWidth: 3,
                hoverOffset: 15
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'right',
                    labels: {
                        padding: 15,
                        font: {
                            size: 12
                        },
                        generateLabels: function(chart) {
                            const data = chart.data;
                            if (data.labels.length && data.datasets.length) {
                                return data.labels.map((label, i) => {
                                    const value = data.datasets[0].data[i];
                                    const total = data.datasets[0].data.reduce((a, b) => a + b, 0);
                                    const percentage = ((value / total) * 100).toFixed(1);
                                    return {
                                        text: `${label}: ${value}M (${percentage}%)`,
                                        fillStyle: data.datasets[0].backgroundColor[i],
                                        strokeStyle: data.datasets[0].borderColor[i],
                                        lineWidth: data.datasets[0].borderWidth,
                                        hidden: false,
                                        index: i
                                    };
                                });
                            }
                            return [];
                        }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(255, 255, 255, 0.98)',
                    titleColor: '#1e293b',
                    bodyColor: '#475569',
                    borderColor: 'rgba(102, 126, 234, 0.3)',
                    borderWidth: 1,
                    padding: 12,
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = context.parsed || 0;
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((value / total) * 100).toFixed(1);
                            return label + ': ' + value.toLocaleString() + 'M (' + percentage + '%)';
                        }
                    },
                    boxPadding: 6
                }
            },
            animation: {
                animateRotate: true,
                animateScale: true,
                duration: 2000,
                easing: 'easeInOutQuart'
            }
        }
    });
}

// Populate Table
function populateTable() {
    const tbody = document.getElementById('tableBody');
    const sortedData = [...populationData].sort((a, b) => (b.pop2050 - b.pop2024) - (a.pop2050 - a.pop2024));
    
    tbody.innerHTML = sortedData.map((country, index) => {
        const increase = country.pop2050 - country.pop2024;
        const growthPercent = ((increase / country.pop2024) * 100).toFixed(1);
        
        return `
            <tr>
                <td>${index + 1}</td>
                <td class="country-name">${country.country}</td>
                <td>${country.pop2024.toLocaleString()}M</td>
                <td>${country.pop2050.toLocaleString()}M</td>
                <td class="growth-positive">+${increase.toLocaleString()}M</td>
                <td class="growth-positive">+${growthPercent}%</td>
                <td>${country.growthRate.toFixed(1)}%</td>
            </tr>
        `;
    }).join('');
}

// Add smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

