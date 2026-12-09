/* =========================================================
   Pengurusan Stok Ko-Nelayan – Ilustrasi item automatik
   Dipilih ikut kata kunci dalam NAMA item (kemudian kategori).
   Jika item ada Gambar_URL, gambar sebenar digunakan.
   Tambah jenis baharu: tambah satu entri dalam ILUSTRASI.
   ========================================================= */
(function () {
  const S = (bg, body) => ({ bg: bg, svg: '<svg viewBox="0 0 64 64" width="78%" height="78%" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>' });

  const ILUSTRASI = [
    { kata: ['a3', 'a4', 'a5', 'kertas', 'paper', 'rim'], ...S('#E0F2F1',
      '<rect x="14" y="40" width="38" height="12" rx="2" fill="#0B4F5C"/><rect x="14" y="40" width="38" height="4" fill="#127083"/>' +
      '<path d="M18 10h22l8 8v24H18z" fill="#fff" stroke="#9CC9CF" stroke-width="1.5"/><path d="M40 10v8h8" fill="#E6F2F3" stroke="#9CC9CF" stroke-width="1.5"/>' +
      '<path d="M23 24h18M23 29h18M23 34h12" stroke="#9CC9CF" stroke-width="2" stroke-linecap="round"/>' +
      '<rect x="24" y="44" width="18" height="5" rx="1" fill="#F97316"/>') },

    { kata: ['highlighter', 'penanda', 'marker', 'stabilo'], ...S('#FEF9C3',
      '<g transform="rotate(-35 32 32)"><rect x="25" y="8" width="14" height="34" rx="3" fill="#FACC15"/><rect x="25" y="8" width="14" height="9" rx="3" fill="#CA8A04"/>' +
      '<rect x="27" y="42" width="10" height="6" fill="#A3A3A3"/><path d="M28 48h8l-2 8h-4z" fill="#EAB308"/></g>') },

    { kata: ['pensel', 'pencil'], ...S('#FEF3C7',
      '<g transform="rotate(-40 32 32)"><rect x="27" y="6" width="10" height="6" rx="1.5" fill="#F472B6"/><rect x="27" y="12" width="10" height="4" fill="#A8A29E"/>' +
      '<rect x="27" y="16" width="10" height="28" fill="#F59E0B"/><rect x="30.5" y="16" width="3" height="28" fill="#FBBF24"/>' +
      '<path d="M27 44h10l-5 12z" fill="#F5D0A9"/><path d="M30.3 52h3.4L32 56z" fill="#1C1917"/></g>') },

    { kata: ['pen', 'ballpoint', 'gel'], ...S('#DBEAFE',
      '<g transform="rotate(-40 32 32)"><rect x="28" y="6" width="8" height="40" rx="4" fill="#2563EB"/><rect x="28" y="6" width="8" height="14" rx="4" fill="#1E3A8A"/>' +
      '<rect x="35" y="9" width="3" height="14" rx="1.5" fill="#1E3A8A"/><path d="M28 44h8l-3 9h-2z" fill="#CBD5E1"/><circle cx="32" cy="54" r="1.4" fill="#1E3A8A"/></g>') },

    { kata: ['fail', 'file', 'folder', 'binder', 'arch'], ...S('#FFEDD5',
      '<rect x="16" y="8" width="32" height="48" rx="3" fill="#C2410C"/><rect x="16" y="8" width="6" height="48" rx="2" fill="#9A3412"/>' +
      '<rect x="27" y="16" width="16" height="11" rx="1.5" fill="#fff"/><path d="M30 20h10M30 23h7" stroke="#C2410C" stroke-width="1.6" stroke-linecap="round"/>' +
      '<circle cx="35" cy="44" r="4" fill="#fff"/><circle cx="35" cy="44" r="2" fill="#9A3412"/>') },

    { kata: ['klip', 'clip', 'paper clip'], ...S('#E0E7FF',
      '<path d="M26 20v24a6 6 0 0 0 12 0V16a9 9 0 0 0-18 0v28a12 12 0 0 0 24 0V22" fill="none" stroke="#4F46E5" stroke-width="3.5" stroke-linecap="round"/>') },

    { kata: ['stapler', 'pengokot'], ...S('#FCE7F3',
      '<path d="M10 42h44v6a3 3 0 0 1-3 3H13a3 3 0 0 1-3-3z" fill="#334155"/><path d="M12 38c0-6 6-12 14-12h24a4 4 0 0 1 4 4v4a4 4 0 0 1-4 4z" fill="#DB2777"/>' +
      '<rect x="44" y="30" width="6" height="4" rx="1" fill="#F9A8D4"/>') },

    { kata: ['dawai kokot', 'staples', 'isi stapler', 'peluru'], ...S('#F1F5F9',
      '<rect x="12" y="22" width="40" height="22" rx="3" fill="#94A3B8"/><rect x="12" y="22" width="40" height="7" rx="3" fill="#64748B"/>' +
      '<path d="M18 36h28M18 40h28" stroke="#E2E8F0" stroke-width="2"/>') },

    { kata: ['pita', 'tape', 'selotape', 'cellotape', 'selofan'], ...S('#CCFBF1',
      '<circle cx="32" cy="32" r="20" fill="#5EEAD4"/><circle cx="32" cy="32" r="20" fill="none" stroke="#14B8A6" stroke-width="2"/>' +
      '<circle cx="32" cy="32" r="9" fill="#CCFBF1" stroke="#0D9488" stroke-width="2"/><path d="M50 40l8 4-2 6-10-4z" fill="#99F6E4"/>') },

    { kata: ['pemadam', 'eraser', 'getah'], ...S('#FCE7F3',
      '<g transform="rotate(-20 32 32)"><rect x="12" y="22" width="40" height="20" rx="3" fill="#F9A8D4"/><rect x="34" y="22" width="18" height="20" rx="3" fill="#2563EB"/>' +
      '<rect x="34" y="22" width="4" height="20" fill="#1E40AF"/></g>') },

    { kata: ['sampul', 'envelope', 'surat'], ...S('#FEF3C7',
      '<rect x="8" y="16" width="48" height="32" rx="3" fill="#FDE68A" stroke="#D97706" stroke-width="1.5"/><path d="M9 18l23 17 23-17" fill="none" stroke="#D97706" stroke-width="2"/>' +
      '<path d="M9 47l17-14M55 47L38 33" stroke="#D97706" stroke-width="1.5"/>') },

    { kata: ['gam', 'glue'], ...S('#EDE9FE',
      '<rect x="22" y="20" width="20" height="36" rx="4" fill="#7C3AED"/><rect x="22" y="30" width="20" height="14" fill="#fff"/><path d="M26 37h12" stroke="#7C3AED" stroke-width="2" stroke-linecap="round"/>' +
      '<rect x="24" y="10" width="16" height="12" rx="3" fill="#F5F5F4" stroke="#A8A29E" stroke-width="1.5"/>') },

    { kata: ['gunting', 'scissor'], ...S('#FEE2E2',
      '<path d="M30 30L50 10M34 30L14 10" stroke="#94A3B8" stroke-width="4" stroke-linecap="round"/><circle cx="22" cy="44" r="8" fill="none" stroke="#DC2626" stroke-width="4"/>' +
      '<circle cx="42" cy="44" r="8" fill="none" stroke="#DC2626" stroke-width="4"/><circle cx="32" cy="31" r="2" fill="#475569"/>') },

    { kata: ['buku', 'nota', 'notebook', 'note', 'diari'], ...S('#DCFCE7',
      '<rect x="16" y="8" width="34" height="48" rx="3" fill="#16A34A"/><rect x="22" y="8" width="28" height="48" rx="2" fill="#22C55E"/>' +
      '<path d="M14 15h6M14 23h6M14 31h6M14 39h6M14 47h6" stroke="#14532D" stroke-width="2.5" stroke-linecap="round"/>' +
      '<rect x="28" y="16" width="16" height="8" rx="1.5" fill="#fff"/>') },

    { kata: ['sticky', 'post-it', 'post it', 'kertas pelekat'], ...S('#FEF9C3',
      '<rect x="18" y="12" width="34" height="34" rx="2" fill="#FDE047"/><rect x="12" y="18" width="34" height="34" rx="2" fill="#FACC15"/>' +
      '<path d="M46 40v12H34z" fill="#EAB308"/><path d="M18 28h20M18 34h16" stroke="#A16207" stroke-width="2" stroke-linecap="round"/>') },

    { kata: ['toner', 'dakwat', 'ink', 'cartridge', 'katrij'], ...S('#F1F5F9',
      '<rect x="10" y="22" width="44" height="22" rx="4" fill="#1F2937"/><rect x="10" y="22" width="44" height="6" rx="3" fill="#374151"/>' +
      '<rect x="16" y="32" width="18" height="6" rx="1" fill="#F97316"/><circle cx="46" cy="35" r="3" fill="#06B6D4"/>') },

    { kata: ['bateri', 'battery'], ...S('#DCFCE7',
      '<rect x="14" y="20" width="34" height="24" rx="4" fill="#16A34A"/><rect x="48" y="27" width="5" height="10" rx="1.5" fill="#15803D"/>' +
      '<path d="M33 24l-6 9h6l-3 8 8-11h-6l3-6z" fill="#FDE047"/>') },

    { kata: ['pembaris', 'ruler'], ...S('#FEF3C7',
      '<g transform="rotate(-30 32 32)"><rect x="6" y="24" width="52" height="16" rx="2" fill="#F59E0B"/>' +
      '<path d="M12 24v6M18 24v4M24 24v6M30 24v4M36 24v6M42 24v4M48 24v6M54 24v4" stroke="#78350F" stroke-width="1.5"/></g>') },

    { kata: ['tisu', 'tissue'], ...S('#E0F2FE',
      '<rect x="10" y="28" width="44" height="24" rx="4" fill="#38BDF8"/><ellipse cx="32" cy="30" rx="10" ry="3" fill="#0369A1"/>' +
      '<path d="M26 30c0-10 4-16 6-18 2 2 6 8 6 18z" fill="#fff" stroke="#BAE6FD"/>') }
  ];

  // Ikut kategori jika nama tak sepadan
  const IKUT_KATEGORI = { 'kertas': 'kertas', 'alat tulis': 'pen', 'fail': 'fail' };

  const LALAI = S('#E0F2F1',
    '<path d="M32 8l22 12v24L32 56 10 44V20z" fill="#14B8A6"/><path d="M32 8l22 12-22 12-22-12z" fill="#5EEAD4"/>' +
    '<path d="M32 32v24L10 44V20z" fill="#0D9488"/><path d="M21 14l22 12v8" fill="none" stroke="#F97316" stroke-width="3"/>');

  // Pilih kata kunci yang muncul PALING AWAL dalam nama ("Klip Kertas" -> klip, "Sampul Surat A4" -> sampul).
  // Jika sama kedudukan, kata kunci lebih panjang menang.
  function cari(kunci) {
    const n = ' ' + String(kunci || '').toLowerCase() + ' ';
    let terbaik = null, pos = Infinity, panjang = 0;
    ILUSTRASI.forEach((x) => x.kata.forEach((k) => {
      let i = n.indexOf(k);
      if (k === 'pen') { const m = /(^|[^a-z])pen([^a-z]|$)/.exec(n); i = m ? m.index + m[1].length : -1; } // "pen" mesti perkataan sendiri
      if (i >= 0 && (i < pos || (i === pos && k.length > panjang))) { terbaik = x; pos = i; panjang = k.length; }
    }));
    return terbaik;
  }

  /** Pulangkan { bg, svg } untuk item */
  window.ilustrasiItem = function (nama, kategori) {
    return cari(nama) || cari(IKUT_KATEGORI[String(kategori || '').toLowerCase()]) || LALAI;
  };
})();
