/* Сборка документов: Word (.docx, без библиотек) и PDF (pdfmake, подгружается при первом экспорте). Глобальный ACDoc. */
(function (g) {
  "use strict";
  var enc = new TextEncoder();
  var CRC = (function () { var t = [], n, c, k; for (n = 0; n < 256; n++) { c = n; for (k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  function crc32(u) { var c = 0xFFFFFFFF, i; for (i = 0; i < u.length; i++) c = CRC[(c ^ u[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
  function zip(files) { /* files: [{name, data:Uint8Array}], без сжатия */
    var parts = [], central = [], off = 0;
    function u16(v) { return [v & 255, (v >> 8) & 255]; } function u32(v) { return [v & 255, (v >> 8) & 255, (v >> 16) & 255, (v >>> 24) & 255]; }
    files.forEach(function (f) {
      var nm = enc.encode(f.name), crc = crc32(f.data), sz = f.data.length;
      var lh = [0x50, 0x4b, 3, 4].concat(u16(20), u16(0x0800), u16(0), u16(0), u16(0x21), u32(crc), u32(sz), u32(sz), u16(nm.length), u16(0));
      parts.push(new Uint8Array(lh), nm, f.data);
      central.push({ nm: nm, crc: crc, sz: sz, off: off });
      off += lh.length + nm.length + sz;
    });
    var cdStart = off, cdLen = 0;
    central.forEach(function (c) {
      var ch = [0x50, 0x4b, 1, 2].concat(u16(20), u16(20), u16(0x0800), u16(0), u16(0), u16(0x21), u32(c.crc), u32(c.sz), u32(c.sz), u16(c.nm.length), u16(0), u16(0), u16(0), u16(0), u32(0), u32(c.off));
      parts.push(new Uint8Array(ch), c.nm); cdLen += ch.length + c.nm.length;
    });
    parts.push(new Uint8Array([0x50, 0x4b, 5, 6].concat(u16(0), u16(0), u16(central.length), u16(central.length), u32(cdLen), u32(cdStart), u16(0))));
    return new Blob(parts, { type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" });
  }
  function x(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function docx(title, lines, lang) {
    var rpr = '<w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/><w:sz w:val="22"/></w:rPr>';
    var rprB = '<w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/><w:b/><w:sz w:val="22"/></w:rPr>';
    var body = '<w:p><w:pPr><w:spacing w:after="240"/></w:pPr><w:r>' + rprB + '<w:t xml:space="preserve">' + x(title) + "</w:t></w:r></w:p>";
    lines.forEach(function (l) { body += '<w:p><w:pPr><w:spacing w:after="120"/></w:pPr><w:r>' + rpr + '<w:t xml:space="preserve">' + x(l) + "</w:t></w:r></w:p>"; });
    var doc = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>' + body
      + '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="708" w:footer="708" w:gutter="0"/></w:sectPr></w:body></w:document>';
    var ct = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>';
    var rels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>';
    return zip([{ name: "[Content_Types].xml", data: enc.encode(ct) }, { name: "_rels/.rels", data: enc.encode(rels) }, { name: "word/document.xml", data: enc.encode(doc) }]);
  }
  function loadScript(src) {
    return new Promise(function (res, rej) { var s = document.createElement("script"); s.src = src; s.onload = res; s.onerror = function () { rej(new Error("load " + src)); }; document.head.appendChild(s); });
  }
  var pdfReady = null;
  function pdf(title, lines) {
    pdfReady = pdfReady || loadScript("vendor/pdfmake.min.js").then(function () { return loadScript("vendor/vfs_fonts.js"); });
    return pdfReady.then(function () {
      return new Promise(function (res, rej) {
        try {
          var def = { pageSize: "A4", pageMargins: [56, 56, 56, 56], defaultStyle: { font: "Roboto", fontSize: 11, lineHeight: 1.2 },
            content: [{ text: title, bold: true, margin: [0, 0, 0, 14] }].concat(lines.map(function (l) { return { text: l, margin: [0, 0, 0, 5] }; })) };
          window.pdfMake.createPdf(def).getBlob(function (b) { res(b); });
        } catch (e) { pdfReady = null; rej(e); }
      });
    });
  }
  g.ACDoc = { docx: docx, pdf: pdf };
})(window);
