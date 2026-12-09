(function () {
  var form = document.getElementById('application');
  if (!form) return;
  var f = form.elements;
  var params = new URLSearchParams(window.location.search);
  var preset = params.get('leg');
  if (preset && f['leg']) { f['leg'].value = preset; }

  function show(id, bad, field) {
    var err = document.getElementById(id);
    if (err) err.hidden = !bad;
    if (field) field.setAttribute('aria-invalid', bad ? 'true' : 'false');
  }
  function filled(name) { return f[name].value.trim().length > 0; }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var checks = {
      forename: filled('forename'),
      surname: filled('surname'),
      dob: filled('dob'),
      email: /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f['email'].value.trim()),
      phone: filled('phone'),
      address: filled('address'),
      citizenship: filled('citizenship'),
      exp: filled('exp'),
      emergency: filled('emergency'),
      swim: f['swim'].value !== '',
      leg: f['leg'].value !== '',
      agree: f['agree'].checked,
      signature: filled('signature'),
      consent: f['consent'].checked
    };
    var ok = true;
    Object.keys(checks).forEach(function (k) {
      show(k + '-err', !checks[k], f[k]);
      if (!checks[k]) ok = false;
    });
    if (!ok) {
      var first = form.querySelector('[aria-invalid="true"]');
      if (first) first.focus();
      return;
    }

    var host = window.location.hostname;
    if (host === 'sail-athena-the-arc.com' || host === 'www.sail-athena-the-arc.com' || /\.netlify\.app$/.test(host)) {
      HTMLFormElement.prototype.submit.call(form);
      return;
    }

    var legText = f['leg'].options[f['leg'].selectedIndex].text;
    var today = new Date().toISOString().slice(0, 10);
    var v = function (n) { return f[n].value.trim() || '-'; };
    var lines = [
      'Hello Alf,', '',
      'Here is my crew application.', '',
      'Forename: ' + v('forename'),
      'Surname: ' + v('surname'),
      'Nickname: ' + v('nickname'),
      'Date of birth: ' + v('dob'),
      'Email: ' + v('email'),
      'Phone: ' + v('phone'),
      'Address: ' + v('address'),
      'Country of citizenship: ' + v('citizenship'),
      'Gender: ' + v('gender'),
      'Height / weight: ' + v('heightweight'),
      'Swims at least 250 m: ' + f['swim'].value,
      '', 'Sailing experience:', v('exp'),
      '', 'Emergency contact:', v('emergency'),
      '', 'Leg: ' + legText,
      'Date of reservation: ' + today,
      'I have read and agree to the deposit, cancellation and risk terms: yes',
      'Signed (typed name): ' + v('signature')
    ];
    var res = document.getElementById('form-result');
    if (res) { res.hidden = false; }
    window.location.href = 'mailto:alf.grell@me.com?subject=' + encodeURIComponent('Crew application: ' + legText) + '&body=' + encodeURIComponent(lines.join('\n'));
  });
})();
