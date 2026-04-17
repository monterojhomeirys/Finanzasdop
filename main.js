const API_KEY = "8af9bef1a2fa2048be27776a";

const monedas = [
  { code: "USD", flag: "us" },
  { code: "EUR", flag: "eu" },
  { code: "MXN", flag: "mx" },
  { code: "COP", flag: "co" },
  { code: "ARS", flag: "ar" },
  { code: "CLP", flag: "cl" },
  { code: "BRL", flag: "br" },
  { code: "CAD", flag: "ca" },
  { code: "GBP", flag: "gb" },
  { code: "JPY", flag: "jp" },
  { code: "CNY", flag: "cn" },
  { code: "INR", flag: "in" }
];

async function cargar() {

  try {
    const res = await fetch(`https://v6.exchangerate-api.com/v6/${API_KEY}/latest/DOP`);
    const data = await res.json();

    console.log("API DATA:", data);

    if (data.result !== "success") {
      alert("Error con la API");
      return;
    }

    const container = document.getElementById("cards");
    const input = document.getElementById("monto");

    function render() {
      container.innerHTML = "";
      const monto = input.value || 1;

      monedas.forEach(m => {
        const tasa = data.conversion_rates[m.code];
        const total = (monto * tasa).toFixed(2);

        const id = "chart-" + m.code;

        container.innerHTML += `
          <div class="col-md-3 mb-4">
            <div class="card cyber">
              <img src="https://flagcdn.com/w40/${m.flag}.png" class="flag">
              <h5>${m.code}</h5>
              <p class="valor">${total}</p>
              <div id="${id}"></div>
            </div>
          </div>
        `;

        new ApexCharts(document.querySelector("#" + id), {
          chart: { type: 'line', height: 100, sparkline: { enabled: true } },
          series: [{ data: [10,12,9,14,13,15] }],
          stroke: { curve: 'smooth' },
          colors: ['#00ffff']
        }).render();
      });
    }

    input.addEventListener("input", render);
    render();

  } catch (error) {
    console.error("ERROR:", error);
    alert("No conecta la API");
  }
}

cargar();