async function fetchJobs() {
  const res = await fetch("/jobs/");
  const data = await res.json();

  const tbody = document.querySelector("#jobsTable tbody");
  tbody.innerHTML = "";

  data.forEach(job => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${job.id}</td>
      <td>${job.company}</td>
      <td>${job.position}</td>
      <td>${job.status}</td>
      <td>${job.notes}</td>
      <td>
        <button onclick="editJob(${job.id})">Düzenle</button>
        <button onclick="deleteJob(${job.id})">Sil</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

async function editJob(id) {
  const company = prompt("Şirket adı:");
  const position = prompt("Pozisyon:");
  const status = prompt("Durum:");
  const notes = prompt("Notlar:");
  await fetch(`/jobs/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ company, position, status, notes })
  });
  fetchJobs();
}

async function deleteJob(id) {
  await fetch(`/jobs/${id}`, { method: "DELETE" });
  fetchJobs();
}

fetchJobs();