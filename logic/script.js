//katalog baca daftar json
async function loadKatalog() {
    const container = document.getElementById("daftarVilla");
    const selectContainer = document.getElementById("pilihanVilla");
    
    if (!container && !selectContainer) return; 

    try {
        const response = await fetch('../data/daftarVilla.json');
        const data = await response.json();

        if (container) {
            container.innerHTML = ""; 

            data.forEach(item => {
                container.innerHTML += `
                    <div class="bg-white rounded-lg shadow-lg overflow-hidden transition hover:shadow-2xl">
                        <img src="${item.image}" alt="${item.nama}" class="h-48 w-full object-cover">
                        <div class="p-6">
                            <h3 class="font-bold text-xl mb-2">${item.nama}</h3>
                            <p class="text-gray-600 text-sm mb-4">${item.deskripsi}</p>
                            <p class="text-green-600 font-bold mb-4">${item.harga}</p>
                            <a href="booking.html?id=${item.id}" class="block text-center bg-green-600 text-white py-2 rounded hover:bg-green-700 transition">
                                Pesan Sekarang
                            </a>
                        </div>
                    </div>
                `;
            });
        }

        if (selectContainer) {
            selectContainer.innerHTML = '<option value="">-- Pilih Lahan Sawit --</option>';
            data.forEach(item => {
                selectContainer.innerHTML += `<option value="${item.nama}">${item.nama}</option>`;
            });
            
            // pre-select option if id is provided in URL
            const urlParams = new URLSearchParams(window.location.search);
            const idParam = urlParams.get('id');
            if (idParam) {
                const selectedItem = data.find(item => item.id === idParam);
                if (selectedItem) {
                    selectContainer.value = selectedItem.nama;
                }
            }
        }
    } catch (error) {
        console.error("Gagal memuat data:", error);
    }
}

// load halamannya
document.addEventListener('DOMContentLoaded', loadKatalog);

// buat DOM form nya
function kirimData() {
    var nama = document.getElementById("nama").value;
    var villa = document.getElementById("pilihanVilla").value;
    var tanggal = document.getElementById("tanggal").value;

    if (!nama || !villa || !tanggal) {
        alert("Mohon lengkapi semua data ya!");
        return;
    }

    alert(
        "Konfirmasi Pemesanan Lahan:" +
        "\n-------------------" +
        "\nNama Lengkap   : " + nama +
        "\nLahan Dipilih  : " + villa +
        "\nTanggal Survey : " + tanggal
    );

    clearForm();
}

function clearForm() {
    document.getElementById("nama").value = "";
    document.getElementById("pilihanVilla").selectedIndex = 0; // Kembali ke pilihan pertama
    document.getElementById("tanggal").value = "";
}