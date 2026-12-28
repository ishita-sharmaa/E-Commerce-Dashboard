const orders = [
  { productId: "JCK2204", orderId: "#2034110", date: "Jun 23rd, 2026", status: "Pending" },
  { productId: "BDN2786", orderId: "#2034111", date: "Jun 23rd, 2026", status: "Pending" },
  { productId: "RNG3456", orderId: "#2034112", date: "Jun 20th, 2026", status: "Completed" },
  { productId: "SND1987", orderId: "#2034113", date: "Jun 19th, 2026", status: "Pending" },
  { productId: "JNS7789", orderId: "#2034114", date: "Jun 19th, 2026", status: "Pending" },
  { productId: "JCK2134", orderId: "#2034115", date: "Jun 17th, 2026", status: "Completed" },
];

const table = document.getElementById("table");

function render(list) {
  table.innerHTML = "";

  if (list.length === 0) {
    table.innerHTML = '<p class="empty_msg">No orders found</p>';
    return;
  }

  list.forEach((order) => {
    const row = document.createElement("div");
    row.className = "table_contents";
    const statusClass = order.status === "Completed" ? "status_completed" : "status_pending";
    row.innerHTML = `
      <span>${order.productId}</span>
      <span>${order.orderId}</span>
      <span>${order.date}</span>
      <span class="${statusClass}">${order.status}</span>`;
    table.appendChild(row);
  });
}

render(orders);

const searchInput = document.getElementById("search_navbar");
let currentStatus = "All";

function applyFilters() {
  const text = searchInput.value.toLowerCase().trim();

  const filtered = orders.filter((order) => {
    const matchesStatus = currentStatus === "All" || order.status === currentStatus;
    const matchesText = [order.productId, order.orderId, order.status, order.date]
      .some((field) => field.toLowerCase().includes(text));
    return matchesStatus && matchesText;
  });

  render(filtered);
}

searchInput.addEventListener("input", applyFilters);

document.querySelectorAll(".filter_btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    currentStatus = btn.dataset.status;
    document.querySelectorAll(".filter_btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    applyFilters();
  });
});

const stats = [
  { label: "Total Customers", value: "3000+" },
  { label: "Total Products", value: "230+" },
  { label: "Total Orders", value: "1800+" },
  { label: "Total Sales", value: "2500+" },
];

const statsContainer = document.getElementById("stats");

function renderStats() {
  statsContainer.innerHTML = "";
  stats.forEach((stat) => {
    const card = document.createElement("div");
    card.className = "Stats_in_Dashboard_Overview";
    card.innerHTML = `
      <span class="no_in_stats">${stat.value}</span>
      <span class="heading_of_stats">${stat.label}</span>`;
    statsContainer.appendChild(card);
  });
}

renderStats();

const monthlySales = [
  { month: "January", value: 40 },
  { month: "February", value: 50 },
  { month: "March", value: 70 },
  { month: "April", value: 60 },
  { month: "May", value: 80 },
  { month: "June", value: 100 },
];

const barGraph = document.getElementById("Actual_Bar_Graph");
const xAxis = document.getElementById("x_axis");

function renderBarChart() {
  barGraph.innerHTML = "";
  xAxis.innerHTML = "";

  const maxValue = Math.max(...monthlySales.map((m) => m.value));

  monthlySales.forEach((m) => {
    const bar = document.createElement("div");
    bar.className = "month";
    bar.style.height = `${(m.value / maxValue) * 300}px`;
    bar.title = `${m.month}: ${m.value}k sales`;
    barGraph.appendChild(bar);

    const label = document.createElement("div");
    label.className = "month_label";
    label.innerHTML = `<span>${m.month}</span>`;
    xAxis.appendChild(label);
  });
}

renderBarChart();

const topSold = [
  { name: "Jeans", percent: 90, color: "#6a759b" },
  { name: "Jacket", percent: 85, color: "#21273d" },
  { name: "Sunglasses", percent: 70, color: "#1839ad" },
  { name: "Bandana", percent: 65, color: "#111e4b" },
  { name: "Sandals", percent: 60, color: "#3b4772" },
];

const topSoldBox = document.getElementById("top_sold_items");

function renderTopSold() {
  topSoldBox.querySelectorAll(".item_name, .item_bar").forEach((el) => el.remove());

  topSold.forEach((item) => {
    const name = document.createElement("div");
    name.className = "item_name";
    name.innerHTML = `<span class="item_names">${item.name}</span>`;

    const bar = document.createElement("div");
    bar.className = "item_bar";
    bar.style.width = `${item.percent}%`;
    bar.style.backgroundColor = item.color;
    bar.style.border = `2px solid ${item.color}`;

    topSoldBox.appendChild(name);
    topSoldBox.appendChild(bar);
  });
}

renderTopSold();

const salesSplit = [
  { label: "Online Sales", percent: 70, color: "#2e5885" },
  { label: "In-Store Sales", percent: 30, color: "#b5cce3" },
];

const pie = document.getElementById("Pie_Chart");
const pieLegend = document.getElementById("Pie_Legend");

function renderPieChart() {
  let start = 0;
  const stops = salesSplit.map((slice) => {
    const end = start + slice.percent;
    const stop = `${slice.color} ${start}% ${end}%`;
    start = end;
    return stop;
  });
  pie.style.background = `conic-gradient(${stops.join(", ")})`;

  pieLegend.innerHTML = "";
  salesSplit.forEach((slice) => {
    const item = document.createElement("div");
    item.className = "legend_item";
    item.innerHTML = `
      <span class="legend_dot" style="background-color: ${slice.color}"></span>
      ${slice.label} (${slice.percent}%)`;
    pieLegend.appendChild(item);
  });
}

renderPieChart();
