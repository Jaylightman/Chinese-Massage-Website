/* ===== Silk Haven — interactions ===== */
(function () {
  'use strict';

  var MONTHS = ['Jan', 'Feb', 'März', 'Apr', 'Mai', 'Juni', 'Juli', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];

  /* --- Live open / closed status (Mo–Fr 09–20, Sa 10–18, So closed) --- */
  function isOpenNow() {
    var d = new Date();
    var day = d.getDay();            // 0 Sun .. 6 Sat
    var mins = d.getHours() * 60 + d.getMinutes();
    if (day >= 1 && day <= 5) return mins >= 540 && mins < 1200;   // Mo–Fr 9–20
    if (day === 6) return mins >= 600 && mins < 1080;              // Sa 10–18
    return false;                                                  // So
  }

  function updateStatus() {
    var pill = document.getElementById('statusPill');
    var text = document.getElementById('statusText');
    if (!pill || !text) return;
    var open = isOpenNow();
    pill.classList.toggle('is-closed', !open);
    text.textContent = open ? 'Jetzt geöffnet' : 'Geschlossen';
  }

  /* --- Booking form --- */
  function buildConfirmWhen(dateVal, timeVal) {
    if (dateVal) {
      var dt = new Date(dateVal + 'T00:00');
      if (!isNaN(dt.getTime())) {
        return 'am ' + dt.getDate() + '. ' + MONTHS[dt.getMonth()] + ' um ' + timeVal + ' Uhr';
      }
    }
    if (timeVal) return 'um ' + timeVal + ' Uhr';
    return '';
  }

  function initForm() {
    var form = document.getElementById('bookingForm');
    var success = document.getElementById('bookingSuccess');
    var resetBtn = document.getElementById('resetBtn');
    if (!form || !success) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var name = form.elements['name'].value.trim();
      var service = form.elements['service'].value;
      var date = form.elements['date'].value;
      var time = form.elements['time'].value;

      document.getElementById('confirmName').textContent = name || 'liebe/r Gast';
      document.getElementById('confirmService').textContent = service;
      document.getElementById('confirmWhen').textContent = buildConfirmWhen(date, time);

      form.hidden = true;
      success.hidden = false;
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        form.reset();
        form.elements['name'].value = '';
        form.elements['phone'].value = '';
        form.elements['msg'].value = '';
        success.hidden = true;
        form.hidden = false;
      });
    }
  }

  updateStatus();
  setInterval(updateStatus, 60 * 1000); // refresh each minute
  initForm();
})();
