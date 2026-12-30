(function () {
  var form = document.getElementById('hitung');
  if (!form) return;
  var el = function (id) { return document.getElementById(id); };
  var angka = function (i) { return Number(i.value.replace(/\D/g, '').slice(0, 12)); };
  var rupiah = function (n) { return 'Rp' + n.toLocaleString('id-ID'); };

  function hitung() {
    var target = angka(el('target')), punya = angka(el('punya')), setor = angka(el('setor'));
    var jeda = form.elements.jeda.value;
    var kurang = Math.max(target - punya, 0);
    var persen = target ? Math.min(Math.floor(punya / target * 100), 100) : 0;
    var lama, rinci = 'Kurang ' + rupiah(kurang);

    el('persen').textContent = persen + '%';
    el('cincin').style.setProperty('--p', persen);

    if (!target) { lama = 'Isi harga target'; rinci = ''; }
    else if (!kurang) { lama = 'Target tercapai'; rinci = 'Uangmu sudah cukup.'; }
    else if (!setor) { lama = 'Isi setoran'; }
    else {
      var kali = Math.ceil(kurang / setor);
      var tgl = new Date();
      if (jeda === 'bulan') { tgl.setDate(1); tgl.setMonth(tgl.getMonth() + kali); }
      else tgl.setDate(tgl.getDate() + kali * (jeda === 'minggu' ? 7 : 1));
      lama = kali.toLocaleString('id-ID') + ' ' + jeda + ' lagi';
      if (tgl.getFullYear() < 2100) {
        rinci += ', selesai sekitar ' + tgl.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });
      }
    }
    el('lama').textContent = lama;
    el('rinci').textContent = rinci;
  }

  form.addEventListener('input', function (e) {
    if (e.target.inputMode === 'numeric') {
      var n = angka(e.target);
      e.target.value = n ? n.toLocaleString('id-ID') : '';
    }
    hitung();
  });
  hitung();
})();
