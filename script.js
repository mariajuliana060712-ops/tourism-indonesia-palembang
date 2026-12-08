const photoMap = {
  "Songket Palembang": "Songket Palembang.jpg",
  "Tari Gending Sriwijaya": "Tari Gending Sriwijaya.jpg",
  "Tari Tanggai": "Tari Tanggai.jpg",
  "Lomba Bidar": "Lomba Bidar.jpg",
  "Rumah Limas": "Rumah Limas.jpg",
  "Tradisi Pesta Danau Ranau": "Tradisi Pesta Danau Ranau.jpg",
  "Danau Ranau": "danau ranau2.jpg",
  "Jembatan Ampera": "jembatan ampera.jpg",
  "Benteng Kuto Besak": "Benteng Kuto Besak.jpg",
  "Pulau Kemaro": "Pulau Kemaro.jpg",
  "Bukit Siguntang": "Bukit Siguntang.jpg",
  "Seminung Cottage": "Seminung Cottage.jpg",
  "Hotel Musi Riverside": "Hotel Musi Riverside.jpg",
  "Ampera Heritage Inn": "Ampera Heritage Inn.jpg",
  "Ranau Lakeside Resort": "Ranau Lakeside Resort.jpg",
  "Songket Boutique Hotel": "Songket Boutique Hotel.jpg"
};

function photo(name) {
  const source = encodeURI(photoMap[name] || "tidak-ada.jpg");

  return `
    <div class="ph" data-n="${name}">
      <img
        src="${source}"
        alt="Foto ${name}"
        loading="lazy"
        onerror="this.parentNode.classList.add('kosong');this.remove()"
      >
    </div>
  `;
}

function formatRupiah(amount) {
  return `Rp ${amount.toLocaleString("id-ID")}`;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

function initBeranda() {
  const picker = document.getElementById("pick");
  const recommendation = document.getElementById("rek");
  if (!picker || !recommendation) return;

  const atmospheres = {
    Budaya: [
      "Tari Gending Sriwijaya, Palembang",
      "Tarian penyambutan tamu dengan songket dan mahkota Aesan Gede.",
      "budaya.html"
    ],
    Kota: [
      "Jembatan Ampera, Palembang",
      "Ikon kota di atas Sungai Musi; nikmati pempek di tepinya.",
      "wisata.html"
    ],
    Danau: [
      "Danau Ranau, OKU Selatan",
      "Air biru jernih di kaki Gunung Seminung dengan pemandian air panas.",
      "wisata.html"
    ],
    Menginap: [
      "Ranau Lakeside Resort",
      "Bangun dengan pemandangan danau langsung dari kamar.",
      "hotel.html"
    ]
  };

  Object.entries(atmospheres).forEach(([name, detail]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = name;
    button.setAttribute("aria-pressed", "false");

    button.addEventListener("click", () => {
      picker.querySelectorAll("button").forEach((item) => {
        item.setAttribute("aria-pressed", "false");
      });

      button.setAttribute("aria-pressed", "true");
      recommendation.innerHTML = `
        <h2>${detail[0]}</h2>
        <p>${detail[1]}</p>
        <a class="btn" href="${detail[2]}">Lihat detail</a>
      `;
    });

    picker.appendChild(button);
  });
}

const budaya = [
  ["Songket Palembang", "Palembang", "Tradisi", "Kain tenun benang emas dan perak yang dipakai pada pernikahan dan upacara adat; motifnya menandai status pemakainya."],
  ["Tari Gending Sriwijaya", "Palembang", "Tarian", "Tarian penyambutan tamu agung dengan busana songket dan mahkota Aesan Gede, terinspirasi kejayaan Kerajaan Sriwijaya."],
  ["Tari Tanggai", "Palembang", "Tarian", "Penari memakai kuku palsu panjang (tanggai) dan menyuguhkan tepak sirih kepada tamu kehormatan."],
  ["Lomba Bidar", "Sungai Musi, Palembang", "Tradisi", "Lomba dayung perahu panjang di Sungai Musi yang digelar setiap perayaan hari jadi kota dan hari kemerdekaan."],
  ["Rumah Limas", "Sumatera Selatan", "Tradisi", "Rumah adat panggung bertingkat; tinggi lantainya menunjukkan derajat penghuni dan dipakai dalam upacara adat."],
  ["Tradisi Pesta Danau Ranau", "Danau Ranau, OKU Selatan", "Upacara", "Pesta rakyat tepi danau dengan lomba perahu, tarian daerah, dan kuliner khas masyarakat Ranau."]
];

function renderBudaya() {
  const container = document.getElementById("budaya");
  if (!container) return;

  container.innerHTML = budaya.map((item) => `
    <article class="item">
      ${photo(item[0])}
      <h2>${item[0]}</h2>
      <span class="tag">${item[2]} &middot; ${item[1]}</span>
      <p>${item[3]}</p>
    </article>
  `).join("");
}

const wisata = [
  ["Danau Ranau", "OKU Selatan", "Banding Agung, OKU Selatan", "Danau vulkanik di kaki Gunung Seminung dengan air biru jernih, pemandian air panas, dan batas dengan Lampung."],
  ["Jembatan Ampera", "Palembang", "Sungai Musi, Palembang", "Ikon kota yang menghubungkan Seberang Ulu dan Seberang Ilir; terbaik dilihat saat malam."],
  ["Benteng Kuto Besak", "Palembang", "Jl. Sultan Mahmud Badaruddin II, Palembang", "Benteng peninggalan kesultanan yang kini menjadi tempat bersantai di tepi Sungai Musi."],
  ["Pulau Kemaro", "Palembang", "Sungai Musi, Palembang", "Pulau kecil di tengah sungai dengan pagoda dan kelenteng, ramai saat Cap Go Meh."],
  ["Bukit Siguntang", "Palembang", "Bukit Lama, Palembang", "Situs yang berkaitan dengan Kerajaan Sriwijaya, dengan taman dan makam para tokoh."]
];

function renderWisata(selectedRegion = "Semua") {
  const filterContainer = document.getElementById("filter");
  const destinationContainer = document.getElementById("wisata");
  if (!filterContainer || !destinationContainer) return;

  const regions = ["Semua", ...new Set(wisata.map((item) => item[1]))];

  filterContainer.innerHTML = regions.map((region) => `
    <button
      type="button"
      class="${region === selectedRegion ? "on" : ""}"
      data-region="${region}"
      aria-pressed="${region === selectedRegion}"
    >
      ${region}
    </button>
  `).join("");

  filterContainer.querySelectorAll("[data-region]").forEach((button) => {
    button.addEventListener("click", () => {
      renderWisata(button.dataset.region);
    });
  });

  const filteredDestinations = selectedRegion === "Semua"
    ? wisata
    : wisata.filter((item) => item[1] === selectedRegion);

  destinationContainer.innerHTML = filteredDestinations.map((item) => `
    <article class="item">
      ${photo(item[0])}
      <h2>${item[0]}</h2>
      <span class="tag">${item[1]}</span>
      <dl>
        <dt>Lokasi</dt>
        <dd>${item[2]}</dd>
      </dl>
      <p>${item[3]}</p>
    </article>
  `).join("");
}

// Data hotel adalah contoh untuk tugas; ganti dengan data asli bila perlu.
const hotels = [
  { id: 1, nama: "Hotel Musi Riverside", kota: "Palembang", alamat: "Jl. Merdeka No. 10", harga: 520000, fas: ["Sarapan", "Wi-Fi", "Kolam renang", "Pemandangan Sungai Musi"], info: "Check-in 14.00, check-out 12.00. Telp (0711) 555-0101" },
  { id: 2, nama: "Ampera Heritage Inn", kota: "Palembang", alamat: "Jl. Sudirman No. 25", harga: 380000, fas: ["Sarapan pempek", "Wi-Fi", "Antar ke bandara"], info: "Check-in 14.00, check-out 12.00. Telp (0711) 555-0102" },
  { id: 3, nama: "Ranau Lakeside Resort", kota: "Banding Agung, OKU Selatan", alamat: "Tepi Danau Ranau", harga: 650000, fas: ["Pemandangan danau", "Sewa perahu", "Restoran ikan", "Wi-Fi"], info: "Check-in 14.00, check-out 11.00. Telp (0735) 555-0103" },
  { id: 4, nama: "Seminung Cottage", kota: "Warkuk Ranau Selatan, OKU Selatan", alamat: "Jl. Lintas Barat, dekat Danau Ranau", harga: 300000, fas: ["Air panas", "Sarapan", "Parkir luas"], info: "Check-in 13.00, check-out 11.00. Telp (0735) 555-0104" },
  { id: 5, nama: "Songket Boutique Hotel", kota: "Palembang", alamat: "Jl. Kolonel Atmo No. 7", harga: 780000, fas: ["Spa", "Restoran", "Kolam renang", "Galeri songket"], info: "Check-in 14.00, check-out 12.00. Telp (0711) 555-0105" }
];

const tours = [
  ["Tanpa paket tur", 0],
  ["Tur kota Palembang (Ampera, BKB)", 250000],
  ["Susur Sungai Musi + Pulau Kemaro", 350000],
  ["Tur Danau Ranau seharian", 450000]
];

function renderHotel() {
  const sortElement = document.getElementById("urut");
  const container = document.getElementById("hotel");
  if (!container) return;

  const direction = sortElement?.value || "asc";
  const sortedHotels = [...hotels].sort((first, second) =>
    direction === "asc"
      ? first.harga - second.harga
      : second.harga - first.harga
  );

  container.innerHTML = sortedHotels.map((hotel) => `
    <article class="item">
      ${photo(hotel.nama)}
      <h2>${hotel.nama}</h2>
      <span class="tag">${formatRupiah(hotel.harga)} / malam</span>
      <dl>
        <dt>Kota</dt>
        <dd>${hotel.kota}</dd>
        <dt>Alamat</dt>
        <dd>${hotel.alamat}</dd>
        <dt>Fasilitas</dt>
        <dd>${hotel.fas.join(", ")}</dd>
        <dt>Info</dt>
        <dd>${hotel.info}</dd>
      </dl>
      <p>
        <a class="btn" href="pesan.html?hotel=${hotel.id}">
          Pesan kamar ini
        </a>
      </p>
    </article>
  `).join("");
}

function hitung() {
  const hotelSelect = document.getElementById("selHotel");
  const tourSelect = document.getElementById("selTur");
  const nightsInput = document.getElementById("malam");
  const guestsInput = document.getElementById("tamu");

  const hotel = hotels.find(
    (item) => item.id === Number(hotelSelect.value)
  ) || hotels[0];
  const nights = Math.max(1, Number(nightsInput.value) || 1);
  const guests = Math.max(1, Number(guestsInput.value) || 1);
  const selectedTour = tours[Number(tourSelect.value)] || tours[0];

  const roomCost = hotel.harga * nights;
  const tourCost = selectedTour[1] * guests;
  const subtotal = roomCost + tourCost;
  const tax = Math.round(subtotal * 0.11);

  return {
    hotel,
    nights,
    guests,
    tourName: selectedTour[0],
    roomCost,
    tourCost,
    tax,
    total: subtotal + tax
  };
}

function tampil() {
  const summary = document.getElementById("ringkas");
  if (!summary) return;

  const result = hitung();
  summary.innerHTML = `
    <p>
      <span>Kamar (${result.nights} malam)</span>
      <span>${formatRupiah(result.roomCost)}</span>
    </p>
    <p>
      <span>${result.tourName}</span>
      <span>${formatRupiah(result.tourCost)}</span>
    </p>
    <p>
      <span>PPN 11%</span>
      <span>${formatRupiah(result.tax)}</span>
    </p>
    <p class="total">
      <span>Total</span>
      <span>${formatRupiah(result.total)}</span>
    </p>
  `;
}

function initPesan() {
  const form = document.getElementById("f");
  if (!form) return;

  const hotelSelect = document.getElementById("selHotel");
  const tourSelect = document.getElementById("selTur");
  const dateInput = document.getElementById("tgl");

  hotelSelect.innerHTML = hotels.map((hotel) => `
    <option value="${hotel.id}">
      ${hotel.nama} - ${formatRupiah(hotel.harga)}
    </option>
  `).join("");

  tourSelect.innerHTML = tours.map((tour, index) => `
    <option value="${index}">
      ${tour[0]} (${formatRupiah(tour[1])})
    </option>
  `).join("");

  const selectedHotel = new URLSearchParams(location.search).get("hotel");
  if (hotels.some((hotel) => String(hotel.id) === selectedHotel)) {
    hotelSelect.value = selectedHotel;
  }

  dateInput.min = new Date().toISOString().slice(0, 10);

  ["selHotel", "selTur", "malam", "tamu"].forEach((id) => {
    document.getElementById(id).addEventListener("input", tampil);
  });

  tampil();

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameInput = document.getElementById("nama");
    const emailInput = document.getElementById("email");
    const errorElement = document.getElementById("err");
    const receipt = document.getElementById("struk");

    if (nameInput.value.trim().length < 3) {
      errorElement.textContent = "Isi nama lengkap, minimal 3 huruf.";
      nameInput.focus();
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(emailInput.value)) {
      errorElement.textContent = "Isi email dengan format nama@contoh.com.";
      emailInput.focus();
      return;
    }

    if (!dateInput.value) {
      errorElement.textContent = "Pilih tanggal check-in.";
      dateInput.focus();
      return;
    }

    if (dateInput.value < dateInput.min) {
      errorElement.textContent =
        "Tanggal check-in tidak boleh sebelum hari ini.";
      dateInput.focus();
      return;
    }

    errorElement.textContent = "";
    const result = hitung();
    const code = `IT-${Date.now().toString(36).toUpperCase()}`;

    try {
      localStorage.setItem(code, JSON.stringify({
        nama: nameInput.value,
        tgl: dateInput.value,
        total: result.total
      }));
    } catch (error) {
      console.warn("Pesanan tidak dapat disimpan ke localStorage.", error);
    }

    receipt.hidden = false;
    receipt.innerHTML = `
      <h2>Pesanan diterima</h2>
      <p>Kode pesanan: <strong>${code}</strong></p>
      <p>
        ${escapeHtml(nameInput.value)}, kamu menginap
        ${result.nights} malam di ${result.hotel.nama}
        mulai ${dateInput.value} untuk ${result.guests} tamu.
        Total pembayaran ${formatRupiah(result.total)}.
      </p>
      <p>
        Konfirmasi dikirim ke ${escapeHtml(emailInput.value)}.
      </p>
    `;
    receipt.scrollIntoView({ behavior: "smooth" });
  });
}
