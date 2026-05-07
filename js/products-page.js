
document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("productGrid");
  const categoryFilter = document.getElementById("categoryFilter");
  const brandFilter = document.getElementById("brandFilter");
  const sortFilter = document.getElementById("sortFilter");
  const searchInput = document.getElementById("searchProducts");

  
  const params = new URLSearchParams(window.location.search);
  if (params.get("category")) categoryFilter.value = params.get("category");
  if (params.get("brand")) brandFilter.value = params.get("brand");
  if (params.get("search")) searchInput.value = params.get("search");
  const skinTypeFilter = params.get("skinType");

  function render() {
    let list = [...PRODUCTS];
    if (categoryFilter.value) list = list.filter(p => p.category === categoryFilter.value);
    if (brandFilter.value) list = list.filter(p => p.brand === brandFilter.value);
    if (skinTypeFilter) list = list.filter(p => p.skinType?.includes(skinTypeFilter));
    const q = searchInput.value.trim().toLowerCase();
    if (q) list = list.filter(p => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q));

    if (sortFilter.value === "low") list.sort((a,b) => a.price - b.price);
    else if (sortFilter.value === "high") list.sort((a,b) => b.price - a.price);
    else if (sortFilter.value === "name") list.sort((a,b) => a.name.localeCompare(b.name));

    grid.innerHTML = list.length
      ? list.map(createProductCard).join("")
      : '<p style="grid-column:1/-1;text-align:center;color:var(--muted);padding:3rem">No products found.</p>';
  }

  [categoryFilter, brandFilter, sortFilter].forEach(el => el.addEventListener("change", render));
  searchInput.addEventListener("input", render);

  
  document.getElementById("hamburger")?.addEventListener("click", () => {
    document.getElementById("navLinks")?.classList.toggle("open");
  });

  render();
});
