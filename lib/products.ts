export type Product = { id:string; name:string; category:string; price:number; oldPrice?:number; badge?:string; image:string; tone:string; description:string; seller:string };
export const products:Product[] = [
 {id:'p1',name:'Headphone Studio Lite',category:'Elektronik',price:89,oldPrice:129,badge:'Terlaris',image:'photo-1505740420928-5e560c06d30e',tone:'sand',description:'Audio jernih dengan reka bentuk ringan untuk belajar dan bergerak.',seller:'AudioLab Kampus'},
 {id:'p2',name:'Beg Harian Canvas',category:'Gaya hidup',price:59,badge:'Pilihan kampus',image:'photo-1553062407-98eeb64c6a62',tone:'sage',description:'Beg serbaguna yang tahan lasak untuk kelas dan hujung minggu.',seller:'Ruang Reka'},
 {id:'p3',name:'Botol Termal 650ml',category:'Gaya hidup',price:35,image:'photo-1602143407151-7111542de6e8',tone:'blue',description:'Kekal segar sepanjang hari dengan botol keluli tahan karat.',seller:'Daily Goods'},
 {id:'p4',name:'Lampu Meja Minimal',category:'Rumah',price:72,oldPrice:88,image:'photo-1507473885765-e6ed057f782c',tone:'cream',description:'Pencahayaan lembut untuk fokus pada setiap sesi ulang kaji.',seller:'Ruang Reka'},
 {id:'p5',name:'Kamera Instax Mini',category:'Elektronik',price:299,badge:'Stok terhad',image:'photo-1516035069371-29a1b244cc32',tone:'pink',description:'Simpan memori kampus dalam cetakan segera yang comel.',seller:'Kamera Kita'},
 {id:'p6',name:'Notebook Grid Set',category:'Alat tulis',price:22,image:'photo-1531346878377-a5be20888e57',tone:'lavender',description:'Set buku nota berkualiti untuk idea, lakaran dan rancangan.',seller:'Kertas & Co.'},
 {id:'p7',name:'Papan Kekunci Kompak',category:'Elektronik',price:115,oldPrice:149,image:'photo-1587829741301-dc798b83add3',tone:'blue',description:'Papan kekunci mekanikal ringkas untuk ruang belajar anda.',seller:'Tech Corner'},
 {id:'p8',name:'Kopi Drip Kampus',category:'Makanan',price:18,badge:'Buatan lokal',image:'photo-1495474472287-4d71bcdd2085',tone:'sand',description:'Kopi drip panggang segar daripada kafe pelajar tempatan.',seller:'Kopi Sore'}
];
export const categories=['Semua','Elektronik','Gaya hidup','Rumah','Alat tulis','Makanan'];
