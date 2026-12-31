(() => {
  const el = id => document.getElementById(id);
  const angka = i => Number(i.value.replace(/\D/g, '').slice(0, 12));
  const rp = n => 'Rp' + n.toLocaleString('id-ID');
  const hitung = e => {
    if (e && e.target.tagName === 'INPUT') e.target.value = e.target.value ? angka(e.target).toLocaleString('id-ID') : '';
    const target = angka(el('target')), ada = angka(el('ada')), setor = angka(el('setor'));
    const kurang = Math.max(target - ada, 0);
    const persen = target ? Math.min(Math.floor(ada / target * 100), 100) : 0;
    let lama;
    if (!target) lama = 'Isi harga yang dituju';
    else if (!kurang) lama = 'Target sudah tercapai';
    else if (!setor) lama = 'Isi jumlah tabungan';
    else lama = `${Math.ceil(kurang / setor).toLocaleString('id-ID')} ${el('tiap').value} lagi`;
    el('lama').textContent = lama;
    el('kurang').textContent = 'Kurang ' + rp(kurang);
    el('persen').textContent = persen + '%';
    el('cincin').style.setProperty('--p', persen);
  };
  document.querySelector('.kaca').addEventListener('input', hitung);
  hitung();
})();
