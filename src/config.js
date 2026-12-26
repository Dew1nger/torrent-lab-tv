  var portable=buildKind==='public';
  var local = 'http://127.0.0.1:8090';
  var cap = 4 * 1024 * 1024;
  var observing = false, launching = false, serialLaunching = false;
  var observationTTL = 2*60000;
  var pageSize = 24;
  function finite(n) { n=Number(n); return isFinite(n) && n > 0 ? n : 0; }
  function infoHash(magnet) {
    if (!/^magnet:\?/i.test(magnet || '')) return '';
    try {
      var values = new URLSearchParams(magnet.slice(magnet.indexOf('?') + 1)).getAll('xt');
      for (var index=0; index<values.length; index++) {
        var v = values[index].replace(/^urn:btih:/i, '');
        if (/^[0-9a-f]{40}$/i.test(v)) return v.toLowerCase();
        if (/^[a-z2-7]{32}$/i.test(v)) {
          var bits=0, b=0, out='', alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
          for (var i=0;i<v.length;i++) {
            b=(b<<5)|alphabet.indexOf(v[i].toUpperCase());bits+=5;
            if (bits>=8) {bits-=8; out+=('0'+((b>>bits)&255).toString(16)).slice(-2);}
          }
          return out;
        }
      }
    } catch (_) {}
    return '';
  }
  function cleanMagnet(x,h) {
    if (!x || infoHash(x) !== h) return 'magnet:?xt=urn:btih:'+h;
    var params = new URLSearchParams(x.slice(x.indexOf('?')+1));
    var tr=params.getAll('tr').filter(function (v) {
      // Preserve tracker hints, not webseeds/exact-source directives.
      return /^(https?|udp):\/\//i.test(v) && v.length <= 512;
    }).slice(0,20);
    return 'magnet:?xt=urn:btih:'+h+tr.map(function(v){return '&tr='+encodeURIComponent(v);}).join('');
  }
