'use client'
export function PrintButton() {
  return <button className="btn r" type="button" onClick={() => window.print()}>Cetak atau simpan PDF</button>
}
