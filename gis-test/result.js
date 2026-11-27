// Shows what Google's sign-in handed to the page's callback. Demo only: a real site sends
// response.credential to its server, which verifies the token's signature.
window.showGoogleResult = function (response, expected) {
  var out = document.getElementById('result');
  function decode(part) {
    var b64 = part.replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4) { b64 += '='; }
    return JSON.parse(decodeURIComponent(escape(atob(b64))));
  }
  var claims = {};
  try { claims = decode(String(response.credential).split('.')[1]); } catch (e) { claims = { error: 'could not read the token' }; }
  var inApp = /canvas/i.test(navigator.userAgent);
  var rows = [
    ['Signed in as', (claims.name || '?') + (claims.email ? ' (' + claims.email + ')' : '')],
    ['How', response.select_by + (inApp ? ' — inside the MobiLoud app' : ' — in a browser')],
    ['Issuer', claims.iss],
    ['Audience matches this site\'s client', claims.aud === expected.clientId ? 'yes' : 'NO (' + claims.aud + ')'],
    ['Nonce', expected.nonce ? (claims.nonce === expected.nonce ? 'matches the page\'s nonce' : 'DOES NOT MATCH') : (claims.nonce ? 'app-generated (page set none)' : 'none')],
    ['clientId in response', response.clientId === expected.clientId ? 'yes' : String(response.clientId)],
    ['Token expires', claims.exp ? new Date(claims.exp * 1000).toLocaleTimeString() : '?']
  ];
  out.innerHTML = '<h2>Signed in</h2>' + (claims.picture ? '<img src="' + claims.picture + '" alt="" width="64" height="64" style="border-radius:50%">' : '') +
    '<table>' + rows.map(function (r) { return '<tr><th>' + r[0] + '</th><td>' + String(r[1]).replace(/</g, '&lt;') + '</td></tr>'; }).join('') + '</table>';
  out.hidden = false;
};
