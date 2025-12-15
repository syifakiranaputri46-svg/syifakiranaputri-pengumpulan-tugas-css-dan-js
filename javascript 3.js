// Deklarasikan array kosong untuk daftar belanja
let shoppingList = [];

// Fungsi untuk merender daftar belanja
function renderList() {
    // Kosongkan innerHTML dari ul#itemsBelanja
    const itemsBelanjaElement = document.getElementById('itemsBelanja');
    itemsBelanjaElement.innerHTML = '';
    
    // Gunakan for loop untuk mengiterasi shoppingList
    for (let i = 0; i < shoppingList.length; i++) {
        // Buat elemen li dan tambahkan ke ul
        const listItem = document.createElement('li');
        listItem.textContent = shoppingList[i];
        itemsBelanjaElement.appendChild(listItem);
    }
    
    // Perbarui teks di p#jumlahItem
    const jumlahItemElement = document.getElementById('jumlahItem');
    jumlahItemElement.textContent = 'Jumlah item saat ini: ' + shoppingList.length;
}

// Fungsi untuk menambah item
function tambahItem() {
    // Ambil nilai dari input#newItem
    const newItemElement = document.getElementById('newItem');
    const itemValue = newItemElement.value;
    
    // Jika nilai tidak kosong, gunakan push() untuk menambahkannya ke shoppingList
    if (itemValue.trim() !== '') {
        shoppingList.push(itemValue);
        newItemElement.value = ''; // Kosongkan kembali nilai input
        renderList(); // Panggil renderList()
    }
}

// Fungsi untuk menghapus item terakhir
function hapusItemTerakhir() {
    // Jika shoppingList tidak kosong, gunakan pop() untuk menghapus item terakhir
    if (shoppingList.length > 0) {
        shoppingList.pop();
        renderList(); // Panggil renderList()
    }
}

// Panggil renderList() di awal skrip untuk inisialisasi
renderList();