const API_URL = "https://api-do-tiago.vercel.app/api/tiago";
const API_KEY = "f171eb69a2ff11e72c7cee24c0de9dae";

document.getElementById("sendBtn").addEventListener("click", async () => {
  const userInput = document.getElementById("userInput").value;
  const output = document.getElementById("output");
  
  output.textContent = "Carregando...";

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": API_KEY
      },
      body: JSON.stringify({ prompt: userInput })
    });

    const data = await res.json();

    if (data.apiKey) {
      output.textContent = data.apiKey; // resposta da IA
    } else {
      output.textContent = "Nenhuma resposta recebida da API.";
    }
  } catch (err) {
    console.error(err);
    output.textContent = "Erro ao se comunicar com a API.";
  }
});
