// =============================
// EXTERNAL DATA DEMO
// =============================
const button = document.getElementById('load-data-btn');
const container = document.getElementById('data-container');

button.addEventListener('click', fetchData);

async function fetchData() {
  container.innerHTML = '<p class="loading">Loading...</p>';
  button.disabled = true;
  button.innerText = 'Loading...';

  try {
    // Fetch user data from API
    const response = await fetch('https://jsonplaceholder.typicode.com/users/1');

    // Check if response is ok
    if (!response.ok) throw new Error('Network response was not ok');

    const data = await response.json();

    // Display data dynamically
    container.innerHTML = `
      <p><strong>Name:</strong> ${data.name}</p>
      <p><strong>Email:</strong> ${data.email}</p>
      <p><strong>Company:</strong> ${data.company.name}</p>
    `;
  } catch (error) {
    container.innerHTML = '<p class="error">Error loading data</p>';
    console.error('Fetch error:', error);
  } finally {
    button.disabled = false;
    button.innerText = 'Load Data';
  }
}

// =============================
// LAST UPDATED
// =============================
const lastUpdated = document.getElementById("lastUpdated");
const today = new Date();
lastUpdated.textContent = `Last updated: ${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,'0')}-${String(today.getDate()).padStart(2,'0')}`;