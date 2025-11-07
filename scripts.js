
// Apply button ke click event ke liye
document.addEventListener("DOMContentLoaded", function () {
  const applyButtons = document.querySelectorAll(".apply-btn");

  applyButtons.forEach(button => {
    button.addEventListener("click", function () {
      alert("Applied successfully! Congratulations!");
    });
  });
});


const jobs = [
  { title: "Frontend Developer", company: "TechSoft", location: "New York", description: "Build and maintain websites using HTML, CSS, JS." },
  { title: "Backend Developer", company: "DataWorks", location: "San Francisco", description: "Work with Node.js and databases to build APIs." },
  { title: "UI/UX Designer", company: "Designify", location: "Remote", description: "Design user-friendly web interfaces." },
  { title: "Software Tester", company: "TestPro", location: "Chicago", description: "Ensure quality and reliability of software products." },
{ title: "Driver", company: "PSO", location: "Shikarpur Sindh", description: "Ensure that you have at least four or five years experience of driving." },
{ title: "Manager",company: "Total Parko", location: "Faizu Shikarpur", description: "You should qualify your degree from Efeeliated Board or University." },
{ title: "Software Tester", company: "TestPro", location: "Chicago", description: "Ensure quality and reliability of software products." },
{ title: "Mobile App Developer", company: "AppNest", location: "Austin", description: "Create Android and iOS apps using Flutter and React Native." },
  { title: "DevOps Engineer", company: "CloudSync", location: "Seattle", description: "Implement CI/CD pipelines and manage cloud infrastructure." },
  { title: "Data Analyst", company: "InsightCorp", location: "Denver", description: "Analyze datasets and provide business insights using SQL and Python." },
  { title: "Machine Learning Engineer", company: "AI Innovate", location: "Remote", description: "Build and deploy machine learning models and pipelines." },
  { title: "Cybersecurity Specialist", company: "SecureNet", location: "Washington D.C.", description: "Protect systems and networks from security breaches." },
  { title: "Technical Writer", company: "DocuTech", location: "Remote", description: "Write clear documentation for software products and APIs." },
  { title: "Project Manager", company: "AgileWorks", location: "New York", description: "Lead project teams and manage deliverables using Agile methodology." },
  { title: "Game Developer", company: "PixelPlay", location: "Los Angeles", description: "Develop 2D and 3D games using Unity and Unreal Engine." },
  { title: "Cloud Architect", company: "SkyHigh Tech", location: "Remote", description: "Design scalable cloud infrastructure on AWS and Azure." },
  { title: "Blockchain Developer", company: "CryptoLabs", location: "Miami", description: "Develop decentralized applications using Solidity and Ethereum." },
  { title: "Database Administrator", company: "DataGuard", location: "Houston", description: "Manage and optimize large-scale databases using MySQL and PostgreSQL." },
  { title: "System Administrator", company: "NetOps", location: "Atlanta", description: "Maintain servers, networks, and ensure high system uptime." },
  { title: "Product Manager", company: "BrightTech", location: "San Diego", description: "Collaborate with engineering and design to launch new products." },
  { title: "IT Support Specialist", company: "HelpDesk Co.", location: "Phoenix", description: "Provide technical support and troubleshooting for clients." },
  { title: "QA Automation Engineer", company: "AutoTest", location: "Dallas", description: "Develop automated tests using Selenium and Cypress." },






];

function displayJobs(jobList) {
  const container = document.getElementById("job-listings");
  container.innerHTML = "";

  jobList.forEach(job => {
    const jobCard = document.createElement("div");
    jobCard.classList.add("job");
    jobCard.innerHTML = `
      <h3>${job.title}</h3>
      <p><strong>Company:</strong> ${job.company}</p>
      <p><strong>Location:</strong> ${job.location}</p>
      <p>${job.description}</p>
      <button class="apply-btn" onclick="applyNow('${job.title}')">Apply Now</button>
    `;
    container.appendChild(jobCard);
  });
}

function searchJobs() {
  const query = document.getElementById("searchBox").value.toLowerCase();
  const filteredJobs = jobs.filter(job =>
    job.title.toLowerCase().includes(query) ||
    job.company.toLowerCase().includes(query) ||
    job.location.toLowerCase().includes(query)
  );
  displayJobs(filteredJobs);
}

function applyNow(title) {
  alert(`You clicked apply for ${title}`);
}

displayJobs(jobs);
