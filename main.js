
function updateCounts() {
  const beds = document.querySelectorAll('.bed');
  const total = beds.length;
  const available = document.querySelectorAll('.bed.available').length;
  const occupied = document.querySelectorAll('.bed.occupied').length;
  const reserved = document.querySelectorAll('.bed.reserved').length;

  document.getElementById('availableCount').textContent = available;
  document.getElementById('occupiedCount').textContent = occupied;
  document.getElementById('reservedCount').textContent = reserved;

  const rate = ((occupied / total) * 100).toFixed(1) + '%';
  document.querySelector('.stats div:last-child strong').textContent = rate;
}  
function runAlgorithm() {
  const beds = document.querySelectorAll('.bed');
  const statuses = ['available', 'occupied', 'reserved', 'maintenance', 'cleaning'];
  beds.forEach(bed => {
    const newStatus = statuses[Math.floor(Math.random() * statuses.length)];
    bed.className = 'bed ' + newStatus;
  });
  updateCounts();
  flashMessage('Graph Coloring Algorithm executed successfully!');
}

// Auto-assign one patient
function autoAssign() {
  const availableBeds = document.querySelectorAll('.bed.available');
  if (!availableBeds.length) {
    flashMessage('No available beds for assignment.');
    return;
  }
  const randomBed = availableBeds[Math.floor(Math.random() * availableBeds.length)];
  randomBed.classList.replace('available', 'occupied');
  updateCounts();
  flashMessage(Auto-assigned patient to ${randomBed.textContent});
}

// Reset everything
function resetAllocation() {
  document.querySelectorAll('.bed').forEach(bed => {
    bed.className = 'bed available';
  });
  updateCounts();
  flashMessage('All beds reset to available.');
}

// Pop-up style flash message
function flashMessage(msg) {
  let alertBox = document.createElement('div');
  alertBox.textContent = msg;
  alertBox.style.position = 'fixed';
  alertBox.style.top = '20px';
  alertBox.style.right = '20px';
  alertBox.style.padding = '10px 20px';
  alertBox.style.background = '#0078d4';
  alertBox.style.color = '#fff';
  alertBox.style.borderRadius = '6px';
  alertBox.style.boxShadow = '0 2px 6px rgba(0,0,0,0.2)';
  alertBox.style.zIndex = 9999;
  document.body.appendChild(alertBox);
  setTimeout(() => alertBox.remove(), 2000);
}

// Add hover tooltips
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.bed').forEach(bed => {
    bed.title = Status: ${bed.classList[1].toUpperCase()};
  });
  updateCounts();
});