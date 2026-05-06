// Dark Mode
function toggleDark() {
  document.body.classList.toggle("dark");
}

// PDF Upload
document.getElementById("fileInput").addEventListener("change", async function(e) {
  const file = e.target.files[0];
  const reader = new FileReader();

  reader.onload = async function() {
    const typedarray = new Uint8Array(this.result);

    const pdf = await pdfjsLib.getDocument(typedarray).promise;
    let text = "";

    for (let i = 1; i <= pdf.numPages; i++) {
      let page = await pdf.getPage(i);
      let content = await page.getTextContent();
      content.items.forEach(item => text += item.str + " ");
    }

    document.getElementById("resume").value = text;
  };

  reader.readAsArrayBuffer(file);
});

// Analyze
async function analyze() {
  const resume = document.getElementById("resume").value;
  const job = document.getElementById("job").value;

  document.getElementById("loading").classList.remove("hidden");

  const res = await fetch("http://127.0.0.1:5000/analyze", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ resume, job })
  });

  const data = await res.json();

  document.getElementById("loading").classList.add("hidden");

  // Show progress bar
  const bar = document.getElementById("progress-bar");
  const container = document.querySelector(".progress-container");

  container.classList.remove("hidden");
  bar.style.width = data.score + "%";

  document.getElementById("result").innerHTML = `
    <p>📊 Match Score: <b>${data.score}%</b></p>
    <p>❌ Missing Skills: <b>${data.missing.join(", ")}</b></p>
  `;
}