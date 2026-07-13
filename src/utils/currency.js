// Kurs perkiraan, silakan sesuaikan jika perlu
const USD_TO_IDR_RATE = 15600;

export function formatRupiah(usdPrice) {
  const idr = Math.round(usdPrice * USD_TO_IDR_RATE);
  return `Rp${idr.toLocaleString('id-ID')}`;
}
