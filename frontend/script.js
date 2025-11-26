async function summarizeText() {
  const text = document.getElementById("inputText").value;

  const res = await fetch("http://localhost:5000/summarize", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text })
  });

  const data = await res.json();
  document.getElementById("summaryBox").innerText = data.summary;
}
