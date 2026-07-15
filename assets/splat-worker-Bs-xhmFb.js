var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// ../../external/egs-core/node_modules/.pnpm/fflate@0.8.3/node_modules/fflate/esm/browser.js
var u8 = Uint8Array;
var u16 = Uint16Array;
var i32 = Int32Array;
var fleb = new u8([
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  1,
  1,
  1,
  1,
  2,
  2,
  2,
  2,
  3,
  3,
  3,
  3,
  4,
  4,
  4,
  4,
  5,
  5,
  5,
  5,
  0,
  /* unused */
  0,
  0,
  /* impossible */
  0
]);
var fdeb = new u8([
  0,
  0,
  0,
  0,
  1,
  1,
  2,
  2,
  3,
  3,
  4,
  4,
  5,
  5,
  6,
  6,
  7,
  7,
  8,
  8,
  9,
  9,
  10,
  10,
  11,
  11,
  12,
  12,
  13,
  13,
  /* unused */
  0,
  0
]);
var clim = new u8([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
var freb = function(eb, start) {
  var b = new u16(31);
  for (var i2 = 0; i2 < 31; ++i2) {
    b[i2] = start += 1 << eb[i2 - 1];
  }
  var r = new i32(b[30]);
  for (var i2 = 1; i2 < 30; ++i2) {
    for (var j = b[i2]; j < b[i2 + 1]; ++j) {
      r[j] = j - b[i2] << 5 | i2;
    }
  }
  return { b, r };
};
var _a = freb(fleb, 2);
var fl = _a.b;
var revfl = _a.r;
fl[28] = 258, revfl[258] = 28;
var _b = freb(fdeb, 0);
var fd = _b.b;
var revfd = _b.r;
var rev = new u16(32768);
for (i = 0; i < 32768; ++i) {
  x = (i & 43690) >> 1 | (i & 21845) << 1;
  x = (x & 52428) >> 2 | (x & 13107) << 2;
  x = (x & 61680) >> 4 | (x & 3855) << 4;
  rev[i] = ((x & 65280) >> 8 | (x & 255) << 8) >> 1;
}
var x;
var i;
var hMap = (function(cd, mb, r) {
  var s = cd.length;
  var i2 = 0;
  var l = new u16(mb);
  for (; i2 < s; ++i2) {
    if (cd[i2])
      ++l[cd[i2] - 1];
  }
  var le = new u16(mb);
  for (i2 = 1; i2 < mb; ++i2) {
    le[i2] = le[i2 - 1] + l[i2 - 1] << 1;
  }
  var co;
  if (r) {
    co = new u16(1 << mb);
    var rvb = 15 - mb;
    for (i2 = 0; i2 < s; ++i2) {
      if (cd[i2]) {
        var sv = i2 << 4 | cd[i2];
        var r_1 = mb - cd[i2];
        var v = le[cd[i2] - 1]++ << r_1;
        for (var m = v | (1 << r_1) - 1; v <= m; ++v) {
          co[rev[v] >> rvb] = sv;
        }
      }
    }
  } else {
    co = new u16(s);
    for (i2 = 0; i2 < s; ++i2) {
      if (cd[i2]) {
        co[i2] = rev[le[cd[i2] - 1]++] >> 15 - cd[i2];
      }
    }
  }
  return co;
});
var flt = new u8(288);
for (i = 0; i < 144; ++i)
  flt[i] = 8;
var i;
for (i = 144; i < 256; ++i)
  flt[i] = 9;
var i;
for (i = 256; i < 280; ++i)
  flt[i] = 7;
var i;
for (i = 280; i < 288; ++i)
  flt[i] = 8;
var i;
var fdt = new u8(32);
for (i = 0; i < 32; ++i)
  fdt[i] = 5;
var i;
var flrm = /* @__PURE__ */ hMap(flt, 9, 1);
var fdrm = /* @__PURE__ */ hMap(fdt, 5, 1);
var max = function(a) {
  var m = a[0];
  for (var i2 = 1; i2 < a.length; ++i2) {
    if (a[i2] > m)
      m = a[i2];
  }
  return m;
};
var bits = function(d, p, m) {
  var o = p / 8 | 0;
  return (d[o] | d[o + 1] << 8) >> (p & 7) & m;
};
var bits16 = function(d, p) {
  var o = p / 8 | 0;
  return (d[o] | d[o + 1] << 8 | d[o + 2] << 16) >> (p & 7);
};
var shft = function(p) {
  return (p + 7) / 8 | 0;
};
var slc = function(v, s, e) {
  if (s == null || s < 0)
    s = 0;
  if (e == null || e > v.length)
    e = v.length;
  return new u8(v.subarray(s, e));
};
var ec = [
  "unexpected EOF",
  "invalid block type",
  "invalid length/literal",
  "invalid distance",
  "stream finished",
  "no stream handler",
  ,
  // determined by compression function
  "no callback",
  "invalid UTF-8 data",
  "extra field too long",
  "date not in range 1980-2099",
  "filename too long",
  "stream finishing",
  "invalid zip data"
  // determined by unknown compression method
];
var err = function(ind, msg, nt) {
  var e = new Error(msg || ec[ind]);
  e.code = ind;
  if (Error.captureStackTrace)
    Error.captureStackTrace(e, err);
  if (!nt)
    throw e;
  return e;
};
var inflt = function(dat, st, buf, dict) {
  var sl = dat.length, dl = dict ? dict.length : 0;
  if (!sl || st.f && !st.l)
    return buf || new u8(0);
  var noBuf = !buf;
  var resize = noBuf || st.i != 2;
  var noSt = st.i;
  if (noBuf)
    buf = new u8(sl * 3);
  var cbuf = function(l2) {
    var bl = buf.length;
    if (l2 > bl) {
      var nbuf = new u8(Math.max(bl * 2, l2));
      nbuf.set(buf);
      buf = nbuf;
    }
  };
  var final = st.f || 0, pos = st.p || 0, bt = st.b || 0, lm = st.l, dm = st.d, lbt = st.m, dbt = st.n;
  var tbts = sl * 8;
  do {
    if (!lm) {
      final = bits(dat, pos, 1);
      var type = bits(dat, pos + 1, 3);
      pos += 3;
      if (!type) {
        var s = shft(pos) + 4, l = dat[s - 4] | dat[s - 3] << 8, t = s + l;
        if (t > sl) {
          if (noSt)
            err(0);
          break;
        }
        if (resize)
          cbuf(bt + l);
        buf.set(dat.subarray(s, t), bt);
        st.b = bt += l, st.p = pos = t * 8, st.f = final;
        continue;
      } else if (type == 1)
        lm = flrm, dm = fdrm, lbt = 9, dbt = 5;
      else if (type == 2) {
        var hLit = bits(dat, pos, 31) + 257, hcLen = bits(dat, pos + 10, 15) + 4;
        var tl = hLit + bits(dat, pos + 5, 31) + 1;
        pos += 14;
        var ldt = new u8(tl);
        var clt = new u8(19);
        for (var i2 = 0; i2 < hcLen; ++i2) {
          clt[clim[i2]] = bits(dat, pos + i2 * 3, 7);
        }
        pos += hcLen * 3;
        var clb = max(clt), clbmsk = (1 << clb) - 1;
        var clm = hMap(clt, clb, 1);
        for (var i2 = 0; i2 < tl; ) {
          var r = clm[bits(dat, pos, clbmsk)];
          pos += r & 15;
          var s = r >> 4;
          if (s < 16) {
            ldt[i2++] = s;
          } else {
            var c = 0, n = 0;
            if (s == 16)
              n = 3 + bits(dat, pos, 3), pos += 2, c = ldt[i2 - 1];
            else if (s == 17)
              n = 3 + bits(dat, pos, 7), pos += 3;
            else if (s == 18)
              n = 11 + bits(dat, pos, 127), pos += 7;
            while (n--)
              ldt[i2++] = c;
          }
        }
        var lt = ldt.subarray(0, hLit), dt = ldt.subarray(hLit);
        lbt = max(lt);
        dbt = max(dt);
        lm = hMap(lt, lbt, 1);
        dm = hMap(dt, dbt, 1);
      } else
        err(1);
      if (pos > tbts) {
        if (noSt)
          err(0);
        break;
      }
    }
    if (resize)
      cbuf(bt + 131072);
    var lms = (1 << lbt) - 1, dms = (1 << dbt) - 1;
    var lpos = pos;
    for (; ; lpos = pos) {
      var c = lm[bits16(dat, pos) & lms], sym = c >> 4;
      pos += c & 15;
      if (pos > tbts) {
        if (noSt)
          err(0);
        break;
      }
      if (!c)
        err(2);
      if (sym < 256)
        buf[bt++] = sym;
      else if (sym == 256) {
        lpos = pos, lm = null;
        break;
      } else {
        var add = sym - 254;
        if (sym > 264) {
          var i2 = sym - 257, b = fleb[i2];
          add = bits(dat, pos, (1 << b) - 1) + fl[i2];
          pos += b;
        }
        var d = dm[bits16(dat, pos) & dms], dsym = d >> 4;
        if (!d)
          err(3);
        pos += d & 15;
        var dt = fd[dsym];
        if (dsym > 3) {
          var b = fdeb[dsym];
          dt += bits16(dat, pos) & (1 << b) - 1, pos += b;
        }
        if (pos > tbts) {
          if (noSt)
            err(0);
          break;
        }
        if (resize)
          cbuf(bt + 131072);
        var end = bt + add;
        if (bt < dt) {
          var shift = dl - dt, dend = Math.min(dt, end);
          if (shift + bt < 0)
            err(3);
          for (; bt < dend; ++bt)
            buf[bt] = dict[shift + bt];
        }
        for (; bt < end; ++bt)
          buf[bt] = buf[bt - dt];
      }
    }
    st.l = lm, st.p = lpos, st.b = bt, st.f = final;
    if (lm)
      final = 1, st.m = lbt, st.d = dm, st.n = dbt;
  } while (!final);
  return bt != buf.length && noBuf ? slc(buf, 0, bt) : buf.subarray(0, bt);
};
var et = /* @__PURE__ */ new u8(0);
var b2 = function(d, b) {
  return d[b] | d[b + 1] << 8;
};
var b4 = function(d, b) {
  return (d[b] | d[b + 1] << 8 | d[b + 2] << 16 | d[b + 3] << 24) >>> 0;
};
var b8 = function(d, b) {
  return b4(d, b) + b4(d, b + 4) * 4294967296;
};
function inflateSync(data, opts) {
  return inflt(data, { i: 2 }, opts && opts.out, opts && opts.dictionary);
}
var td = typeof TextDecoder != "undefined" && /* @__PURE__ */ new TextDecoder();
var tds = 0;
try {
  td.decode(et, { stream: true });
  tds = 1;
} catch (e) {
}
var dutf8 = function(d) {
  for (var r = "", i2 = 0; ; ) {
    var c = d[i2++];
    var eb = (c > 127) + (c > 223) + (c > 239);
    if (i2 + eb > d.length)
      return { s: r, r: slc(d, i2 - 1) };
    if (!eb)
      r += String.fromCharCode(c);
    else if (eb == 3) {
      c = ((c & 15) << 18 | (d[i2++] & 63) << 12 | (d[i2++] & 63) << 6 | d[i2++] & 63) - 65536, r += String.fromCharCode(55296 | c >> 10, 56320 | c & 1023);
    } else if (eb & 1)
      r += String.fromCharCode((c & 31) << 6 | d[i2++] & 63);
    else
      r += String.fromCharCode((c & 15) << 12 | (d[i2++] & 63) << 6 | d[i2++] & 63);
  }
};
function strFromU8(dat, latin1) {
  if (latin1) {
    var r = "";
    for (var i2 = 0; i2 < dat.length; i2 += 16384)
      r += String.fromCharCode.apply(null, dat.subarray(i2, i2 + 16384));
    return r;
  } else if (td) {
    return td.decode(dat);
  } else {
    var _a2 = dutf8(dat), s = _a2.s, r = _a2.r;
    if (r.length)
      err(8);
    return s;
  }
}
var slzh = function(d, b) {
  return b + 30 + b2(d, b + 26) + b2(d, b + 28);
};
var zh = function(d, b, z) {
  var fnl = b2(d, b + 28), efl = b2(d, b + 30), fn = strFromU8(d.subarray(b + 46, b + 46 + fnl), !(b2(d, b + 8) & 2048)), es = b + 46 + fnl;
  var _a2 = z64hs(d, es, efl, z, b4(d, b + 20), b4(d, b + 24), b4(d, b + 42)), sc = _a2[0], su = _a2[1], off = _a2[2];
  return [b2(d, b + 10), sc, su, fn, es + efl + b2(d, b + 32), off];
};
var z64hs = function(d, b, l, z, sc, su, off) {
  var nsc = sc == 4294967295, nsu = su == 4294967295, noff = off == 4294967295, e = b + l;
  var nf = nsc + nsu + noff;
  if (z && nf) {
    for (; b + 4 < e; b += 4 + b2(d, b + 2)) {
      if (b2(d, b) == 1) {
        return [
          nsc ? b8(d, b + 4 + 8 * nsu) : sc,
          nsu ? b8(d, b + 4) : su,
          noff ? b8(d, b + 4 + 8 * (nsu + nsc)) : off,
          1
        ];
      }
    }
    if (z < 2)
      err(13);
  }
  return [sc, su, off, 0];
};
function unzipSync(data, opts) {
  var files = {};
  var e = data.length - 22;
  for (; b4(data, e) != 101010256; --e) {
    if (!e || data.length - e > 65558)
      err(13);
  }
  ;
  var c = b2(data, e + 8);
  if (!c)
    return {};
  var o = b4(data, e + 16);
  var z = b4(data, e - 20) == 117853008;
  if (z) {
    var ze = b4(data, e - 12);
    z = b4(data, ze) == 101075792;
    if (z) {
      c = b4(data, ze + 32);
      o = b4(data, ze + 48);
    }
  }
  var fltr = opts && opts.filter;
  for (var i2 = 0; i2 < c; ++i2) {
    var _a2 = zh(data, o, z), c_2 = _a2[0], sc = _a2[1], su = _a2[2], fn = _a2[3], no = _a2[4], off = _a2[5], b = slzh(data, off);
    o = no;
    if (!fltr || fltr({
      name: fn,
      size: sc,
      originalSize: su,
      compression: c_2
    })) {
      if (!c_2)
        files[fn] = slc(data, b, b + sc);
      else if (c_2 == 8)
        files[fn] = inflateSync(data.subarray(b, b + sc), { out: new u8(su) });
      else
        err(14, "unknown compression type " + c_2);
    }
  }
  return files;
}

// ../../external/egs-core/packages/loaders/splat-loader/utils.ts
function createSingleSplat() {
  return {
    x: 0,
    y: 0,
    z: 0,
    sx: 0,
    sy: 0,
    sz: 0,
    qx: 0,
    qy: 0,
    qz: 0,
    qw: 0,
    r: 0,
    g: 0,
    b: 0,
    a: 0
  };
}
var SH_C0 = 0.28209479177387814;
var SH_MAPS = {
  0: 0,
  1: 9,
  2: 24,
  3: 45
};
var NUM_F_REST_TO_SH_DEGREE = {
  0: 0,
  9: 1,
  24: 2,
  45: 3
};
function computeTextureSize(counts, maxTextureSize) {
  if (counts === 0) {
    return { w: 0, h: 0, d: 0 };
  }
  const width = Math.min(2 ** Math.ceil(Math.log2(Math.sqrt(counts))), maxTextureSize);
  const height = Math.min(Math.ceil(counts / width), maxTextureSize);
  const depth = Math.ceil(counts / (width * height));
  return { w: width, h: height, d: depth };
}
var canvas;
var context;
async function decodeImage(fileBytes) {
  if (!context) {
    canvas = new OffscreenCanvas(1, 1);
    context = canvas.getContext("2d", { willReadFrequently: true }) ?? void 0;
  }
  if (!context) {
    throw new Error("Failed to create context");
  }
  const imageBlob = new Blob([fileBytes]);
  const bitmap = await createImageBitmap(imageBlob, {
    premultiplyAlpha: "none"
  });
  const { width, height } = bitmap;
  canvas.width = width;
  canvas.height = height;
  context.drawImage(bitmap, 0, 0, width, height);
  const data = context.getImageData(0, 0, width, height);
  return {
    data: new Uint8Array(data.data.buffer, data.data.byteOffset, data.data.length),
    width,
    height
  };
}
var f32buffer = new Float32Array(1);
var u32buffer = new Uint32Array(f32buffer.buffer);
function toHalf(f) {
  f32buffer[0] = f;
  const bits2 = u32buffer[0];
  const sign = bits2 >> 31 & 1;
  const exp = bits2 >> 23 & 255;
  const frac = bits2 & 8388607;
  const halfSign = sign << 15;
  if (exp === 255) {
    if (frac !== 0) {
      return halfSign | 32767;
    }
    return halfSign | 31744;
  }
  const newExp = exp - 127 + 15;
  if (newExp >= 31) {
    return halfSign | 31744;
  }
  if (newExp <= 0) {
    if (newExp < -10) {
      return halfSign;
    }
    const subFrac = (frac | 8388608) >> 1 - newExp + 13;
    return halfSign | subFrac;
  }
  const halfFrac = frac >> 13;
  return halfSign | newExp << 10 | halfFrac;
}
function fromHalf(h) {
  const sign = h >> 15 & 1;
  const exp = h >> 10 & 31;
  const frac = h & 1023;
  let f32bits;
  if (exp === 0) {
    if (frac === 0) {
      f32bits = sign << 31;
    } else {
      let mant = frac;
      let e = -14;
      while ((mant & 1024) === 0) {
        mant <<= 1;
        e--;
      }
      mant &= 1023;
      const newExp = e + 127;
      const newFrac = mant << 13;
      f32bits = sign << 31 | newExp << 23 | newFrac;
    }
  } else if (exp === 31) {
    if (frac === 0) {
      f32bits = sign << 31 | 2139095040;
    } else {
      f32bits = sign << 31 | 2143289344;
    }
  } else {
    const newExp = exp - 15 + 127;
    const newFrac = frac << 13;
    f32bits = sign << 31 | newExp << 23 | newFrac;
  }
  u32buffer[0] = f32bits;
  return f32buffer[0];
}
function encode111011s(a, b, c) {
  return clamp((a * 0.5 + 0.5) * 2047 | 0, 0, 2047) << 21 | clamp((b * 0.5 + 0.5) * 1023 | 0, 0, 1023) << 11 | clamp((c * 0.5 + 0.5) * 2047 | 0, 0, 2047);
}
function decode111011s(decode, out, offset) {
  out[offset + 0] = (decode >>> 21 & 2047) / 2047 * 2 - 1;
  out[offset + 1] = (decode >>> 11 & 1023) / 1023 * 2 - 1;
  out[offset + 2] = (decode & 2047) / 2047 * 2 - 1;
}
function clamp(v, min, max2) {
  return Math.min(Math.max(v, min), max2);
}
function isUrl(str) {
  let url;
  try {
    url = new URL(str);
  } catch {
    return false;
  }
  return url.protocol === "http:" || url.protocol === "https:";
}
function extractFromRootDir(entries) {
  let dir = "";
  for (const path in entries) {
    if (path.endsWith("/")) {
      dir = path;
      break;
    }
  }
  const result = {};
  for (const path in entries) {
    result[path.replace(dir, "")] = entries[path];
  }
  return result;
}
var Vector3 = class {
  constructor(x2, y, z) {
    this.x = x2;
    this.y = y;
    this.z = z;
  }
  set(x2, y, z) {
    this.x = x2;
    this.y = y;
    this.z = z;
    return this;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
  }
  divideScalar(scalar) {
    const invLength = 1 / scalar;
    this.x *= invLength;
    this.y *= invLength;
    this.z *= invLength;
    return this;
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
};
var Quaternion = class {
  constructor(x2, y, z, w) {
    this.x = x2;
    this.y = y;
    this.z = z;
    this.w = w;
  }
  set(x2, y, z, w) {
    this.x = x2;
    this.y = y;
    this.z = z;
    this.w = w;
    return this;
  }
  normalize() {
    const length = Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
    if (length === 0) {
      return this;
    }
    const invLength = 1 / length;
    this.x *= invLength;
    this.y *= invLength;
    this.z *= invLength;
    this.w *= invLength;
    return this;
  }
};
var tempArr = new Array(4);
var tempVec = new Vector3(0, 0, 0);
var tempQuat = new Quaternion(0, 0, 0, 1);
function encodeQuatOct(x2, y, z, w) {
  const q = tempQuat.set(x2, y, z, w).normalize();
  if (q.w < 0) {
    q.set(-q.x, -q.y, -q.z, -q.w);
  }
  const theta = 2 * Math.acos(q.w);
  const xyz_norm = Math.sqrt(q.x * q.x + q.y * q.y + q.z * q.z);
  const axis = xyz_norm < 1e-6 ? tempVec.set(1, 0, 0) : tempVec.set(q.x, q.y, q.z).divideScalar(xyz_norm);
  const sum = Math.abs(axis.x) + Math.abs(axis.y) + Math.abs(axis.z);
  let p_x = axis.x / sum;
  let p_y = axis.y / sum;
  if (axis.z < 0) {
    const tmp = p_x;
    p_x = (1 - Math.abs(p_y)) * (p_x >= 0 ? 1 : -1);
    p_y = (1 - Math.abs(tmp)) * (p_y >= 0 ? 1 : -1);
  }
  tempArr[0] = p_x;
  tempArr[1] = p_y;
  tempArr[2] = theta / Math.PI;
  return tempArr;
}
function decodeQuatOct(u, v, angle) {
  let f_x = u;
  let f_y = v;
  const f_z = 1 - (Math.abs(f_x) + Math.abs(f_y));
  const t = Math.max(-f_z, 0);
  f_x += f_x >= 0 ? -t : t;
  f_y += f_y >= 0 ? -t : t;
  const axis = tempVec.set(f_x, f_y, f_z).normalize();
  const theta = angle * Math.PI;
  const halfTheta = theta * 0.5;
  const s = Math.sin(halfTheta);
  tempArr[0] = axis.x * s;
  tempArr[1] = axis.y * s;
  tempArr[2] = axis.z * s;
  tempArr[3] = Math.cos(halfTheta);
  return tempArr;
}
var ByteStreamCursor = class {
  constructor(stream) {
    this.chunkOffset = 0;
    this.reader = stream.getReader();
  }
  cancel(reason) {
    this.chunk = void 0;
    this.chunkOffset = 0;
    return this.reader.cancel(reason);
  }
  async ensureChunk() {
    while (!this.chunk || this.chunkOffset >= this.chunk.byteLength) {
      const { done, value } = await this.reader.read();
      if (done || !value) {
        return false;
      }
      this.chunk = value;
      this.chunkOffset = 0;
    }
    return true;
  }
  advance(byteLength) {
    this.chunkOffset += byteLength;
    if (this.chunkOffset === this.chunk.byteLength) {
      this.chunk = void 0;
      this.chunkOffset = 0;
    }
  }
  async readInto(target, offset = 0, byteLength = target.byteLength - offset) {
    if (!Number.isSafeInteger(offset) || !Number.isSafeInteger(byteLength) || offset < 0 || byteLength < 0 || offset + byteLength > target.byteLength) {
      throw new RangeError("Invalid stream read range");
    }
    const end = offset + byteLength;
    while (offset < end) {
      if (!await this.ensureChunk()) {
        throw new Error("Stream ended unexpectedly");
      }
      const copyLength = Math.min(end - offset, this.chunk.byteLength - this.chunkOffset);
      target.set(this.chunk.subarray(this.chunkOffset, this.chunkOffset + copyLength), offset);
      this.advance(copyLength);
      offset += copyLength;
    }
  }
  async readChunks(byteLength, onChunk) {
    if (!Number.isSafeInteger(byteLength) || byteLength < 0) {
      throw new RangeError(`Invalid stream read length: ${byteLength}`);
    }
    let remaining = byteLength;
    while (remaining > 0) {
      if (!await this.ensureChunk()) {
        throw new Error("Stream ended unexpectedly");
      }
      const chunkLength = Math.min(remaining, this.chunk.byteLength - this.chunkOffset);
      const chunk = this.chunk.subarray(this.chunkOffset, this.chunkOffset + chunkLength);
      this.advance(chunkLength);
      remaining -= chunkLength;
      await onChunk(chunk);
    }
  }
  async skip(byteLength) {
    await this.readChunks(byteLength, () => {
    });
  }
  async readUntil(delimiter) {
    if (delimiter.byteLength === 0) {
      throw new RangeError("Stream delimiter must not be empty");
    }
    const prefix = new Uint32Array(delimiter.byteLength);
    for (let i2 = 1, matched2 = 0; i2 < delimiter.byteLength; i2++) {
      while (matched2 > 0 && delimiter[i2] !== delimiter[matched2]) {
        matched2 = prefix[matched2 - 1];
      }
      if (delimiter[i2] === delimiter[matched2]) {
        matched2++;
      }
      prefix[i2] = matched2;
    }
    const chunks = [];
    let byteLength = 0;
    let matched = 0;
    while (await this.ensureChunk()) {
      const source = this.chunk;
      const start = this.chunkOffset;
      let end = start;
      for (; end < source.byteLength; end++) {
        const value = source[end];
        while (matched > 0 && value !== delimiter[matched]) {
          matched = prefix[matched - 1];
        }
        if (value === delimiter[matched]) {
          matched++;
        }
        if (matched === delimiter.byteLength) {
          end++;
          const chunk2 = source.subarray(start, end);
          this.advance(chunk2.byteLength);
          if (chunks.length === 0) {
            return chunk2;
          }
          chunks.push(chunk2);
          byteLength += chunk2.byteLength;
          const result = new Uint8Array(byteLength);
          let offset = 0;
          for (const part of chunks) {
            result.set(part, offset);
            offset += part.byteLength;
          }
          return result;
        }
      }
      const chunk = source.subarray(start, end);
      chunks.push(chunk);
      byteLength += chunk.byteLength;
      this.advance(chunk.byteLength);
    }
    throw new Error("Stream ended unexpectedly");
  }
  async readExact(byteLength) {
    if (!Number.isSafeInteger(byteLength) || byteLength < 0) {
      throw new RangeError(`Invalid stream read length: ${byteLength}`);
    }
    if (byteLength === 0) {
      return new Uint8Array(0);
    }
    if (!await this.ensureChunk()) {
      throw new Error("Stream ended unexpectedly");
    }
    const available = this.chunk.byteLength - this.chunkOffset;
    if (byteLength <= available) {
      const result2 = this.chunk.subarray(this.chunkOffset, this.chunkOffset + byteLength);
      this.advance(byteLength);
      return result2;
    }
    const result = new Uint8Array(byteLength);
    await this.readInto(result);
    return result;
  }
  async readUint32(littleEndian = true) {
    const buffer2 = await this.readExact(4);
    return new DataView(buffer2.buffer, buffer2.byteOffset, buffer2.byteLength).getUint32(0, littleEndian);
  }
};
var StreamChunkDecoder = class {
  constructor(cursor) {
    this.cursor = cursor;
  }
  async decode(decoders) {
    for (const decoder of decoders) {
      const [totals, itemSize] = await decoder.init();
      if (totals === 0 || itemSize === 0) {
        continue;
      }
      const pending = new Uint8Array(itemSize);
      let pendingByteLength = 0;
      let decoded = 0;
      await this.cursor.readChunks(totals * itemSize, (chunk) => {
        let chunkOffset = 0;
        if (pendingByteLength > 0) {
          const copyLength = Math.min(itemSize - pendingByteLength, chunk.byteLength);
          pending.set(chunk.subarray(0, copyLength), pendingByteLength);
          pendingByteLength += copyLength;
          chunkOffset += copyLength;
          if (pendingByteLength === itemSize) {
            decoder.decode(decoded, 1, pending);
            decoded++;
            pendingByteLength = 0;
          }
        }
        const counts = Math.floor((chunk.byteLength - chunkOffset) / itemSize);
        if (counts > 0) {
          const batchByteLength = counts * itemSize;
          decoder.decode(decoded, counts, chunk.subarray(chunkOffset, chunkOffset + batchByteLength));
          decoded += counts;
          chunkOffset += batchByteLength;
        }
        if (chunkOffset < chunk.byteLength) {
          const remainder = chunk.subarray(chunkOffset);
          pending.set(remainder);
          pendingByteLength = remainder.byteLength;
        }
      });
      if (pendingByteLength !== 0 || decoded !== totals) {
        throw new Error(`Invalid stream data: expected ${totals} items, got ${decoded}`);
      }
    }
  }
};

// ../../external/egs-core/packages/loaders/splat-loader/file/ksplat.ts
var KSPLAT_COMPRESSION = {
  0: {
    bytesPerCenter: 12,
    bytesPerScale: 12,
    bytesPerRotation: 16,
    bytesPerColor: 4,
    bytesPerSphericalHarmonicsComponent: 4,
    scaleOffsetBytes: 12,
    rotationOffsetBytes: 24,
    colorOffsetBytes: 40,
    sphericalHarmonicsOffsetBytes: 44,
    scaleRange: 1
  },
  1: {
    bytesPerCenter: 6,
    bytesPerScale: 6,
    bytesPerRotation: 8,
    bytesPerColor: 4,
    bytesPerSphericalHarmonicsComponent: 2,
    scaleOffsetBytes: 6,
    rotationOffsetBytes: 12,
    colorOffsetBytes: 20,
    sphericalHarmonicsOffsetBytes: 24,
    scaleRange: 32767
  },
  2: {
    bytesPerCenter: 6,
    bytesPerScale: 6,
    bytesPerRotation: 8,
    bytesPerColor: 4,
    bytesPerSphericalHarmonicsComponent: 1,
    scaleOffsetBytes: 6,
    rotationOffsetBytes: 12,
    colorOffsetBytes: 20,
    sphericalHarmonicsOffsetBytes: 24,
    scaleRange: 32767
  }
};
var SHIndex = [
  0,
  3,
  6,
  1,
  4,
  7,
  2,
  5,
  8,
  // sh1
  9,
  14,
  19,
  10,
  15,
  20,
  11,
  16,
  21,
  12,
  17,
  22,
  13,
  18,
  23,
  // sh2
  24,
  31,
  38,
  25,
  32,
  39,
  26,
  33,
  40,
  27,
  34,
  41,
  28,
  35,
  42,
  29,
  36,
  43,
  30,
  37,
  44
  // sh3
];
var HEADER_BYTES = 4096;
var SECTION_BYTES = 1024;
var KsplatFile = class {
  constructor() {
    this.counts = 0;
    this.shDegree = 0;
  }
  load(buffer2) {
    this.buffer = buffer2;
    const header = new DataView(buffer2.buffer, 0, HEADER_BYTES);
    const versionMajor = header.getUint8(0);
    const versionMinor = header.getUint8(1);
    if (versionMajor !== 0 || versionMinor < 1) {
      throw new Error(`Unsupported .ksplat version: ${versionMajor}.${versionMinor}`);
    }
    const maxSectionCount = header.getUint32(4, true);
    const sectionCount = header.getUint32(8, true);
    const maxSplatCount = header.getUint32(12, true);
    const splatCount = header.getUint32(16, true);
    const compressionLevel = header.getUint16(20, true);
    if (compressionLevel < 0 || compressionLevel > 2) {
      throw new Error(`Invalid .ksplat compression level: ${compressionLevel}`);
    }
    const sceneCenterX = header.getFloat32(24, true);
    const sceneCenterY = header.getFloat32(28, true);
    const sceneCenterZ = header.getFloat32(32, true);
    const minSH = header.getFloat32(36, true) || -1.5;
    const maxSH = header.getFloat32(40, true) || 1.5;
    let maxSHDegree = 0;
    const sections = [];
    for (let i2 = 0; i2 < maxSectionCount; i2++) {
      const section = new DataView(buffer2.buffer, HEADER_BYTES + i2 * SECTION_BYTES, SECTION_BYTES);
      const sectionSplatCount = section.getUint32(0, true);
      const sectionMaxSplatCount = section.getUint32(4, true);
      const bucketSize = section.getUint32(8, true);
      const bucketCount = section.getUint32(12, true);
      const bucketBlockSize = section.getFloat32(16, true);
      const bucketStorageSizeBytes = section.getUint16(20, true);
      const compressionScaleRange = section.getUint32(24, true);
      const fullBucketCount = section.getUint32(32, true);
      const partiallyFilledBucketCount = section.getUint32(36, true);
      const shDegree = section.getUint16(40, true);
      maxSHDegree = Math.max(maxSHDegree, shDegree);
      sections.push({
        sectionSplatCount,
        sectionMaxSplatCount,
        bucketSize,
        bucketCount,
        bucketBlockSize,
        bucketStorageSizeBytes,
        compressionScaleRange: compressionScaleRange || KSPLAT_COMPRESSION[compressionLevel].scaleRange,
        fullBucketCount,
        partiallyFilledBucketCount,
        shDegree
      });
    }
    this.header = {
      versionMajor,
      versionMinor,
      maxSectionCount,
      sectionCount,
      maxSplatCount,
      splatCount,
      compressionLevel,
      sceneCenter: [sceneCenterX, sceneCenterY, sceneCenterZ],
      shRange: [minSH, maxSH]
    };
    this.sections = sections;
    this.counts = splatCount;
    this.shDegree = maxSHDegree;
  }
  async read(stream, contentLength, data) {
    let BlockOffset = 0;
    {
      const buffer3 = new Uint8Array(contentLength);
      const reader = stream.getReader();
      let offset = 0;
      while (true) {
        const { done, value } = await reader.read();
        if (done) {
          break;
        }
        buffer3.set(value, offset);
        offset += value.length;
      }
      this.load(buffer3);
      BlockOffset = await data.initBlock(this.counts, this.shDegree);
    }
    const setFn = data.set.bind(data);
    const setShFn = data.setShN.bind(data);
    const { buffer: buffer2, header, sections, shDegree: maxSHDegree } = this;
    const {
      maxSectionCount,
      compressionLevel,
      shRange: [minSH, maxSH]
    } = header;
    const isHighQualitySplatData = compressionLevel === 0;
    const single = {
      x: 0,
      y: 0,
      z: 0,
      sx: 0,
      sy: 0,
      sz: 0,
      qx: 0,
      qy: 0,
      qz: 0,
      qw: 0,
      r: 0,
      g: 0,
      b: 0,
      a: 0
    };
    const maxSHSize = SH_MAPS[maxSHDegree];
    const shData = new Array(maxSHSize);
    let sectionBase = HEADER_BYTES + maxSectionCount * SECTION_BYTES;
    for (let i2 = 0; i2 < maxSectionCount; i2++) {
      const {
        sectionSplatCount,
        sectionMaxSplatCount,
        bucketSize,
        bucketCount,
        bucketBlockSize,
        bucketStorageSizeBytes,
        fullBucketCount,
        partiallyFilledBucketCount,
        compressionScaleRange,
        shDegree
      } = sections[i2];
      const fullBucketSplats = fullBucketCount * bucketSize;
      const bucketsMetaDataSizeBytes = partiallyFilledBucketCount * 4;
      const bucketsStorageSizeBytes = bucketStorageSizeBytes * bucketCount + bucketsMetaDataSizeBytes;
      const shComponents = SH_MAPS[shDegree];
      const {
        bytesPerCenter,
        bytesPerScale,
        bytesPerRotation,
        bytesPerColor,
        bytesPerSphericalHarmonicsComponent,
        scaleOffsetBytes,
        rotationOffsetBytes,
        colorOffsetBytes,
        sphericalHarmonicsOffsetBytes
      } = KSPLAT_COMPRESSION[compressionLevel];
      const bytesPerSplat = bytesPerCenter + bytesPerScale + bytesPerRotation + bytesPerColor + shComponents * bytesPerSphericalHarmonicsComponent;
      const splatDataStorageSizeBytes = bytesPerSplat * sectionMaxSplatCount;
      const storageSizeBytes = splatDataStorageSizeBytes + bucketsStorageSizeBytes;
      const compressionScaleFactor = bucketBlockSize / 2 / compressionScaleRange;
      const bucketsBase = sectionBase + bucketsMetaDataSizeBytes;
      const dataBase = sectionBase + bucketsStorageSizeBytes;
      const data2 = new DataView(buffer2.buffer, dataBase, splatDataStorageSizeBytes);
      const bucketArray = new Float32Array(buffer2.buffer, bucketsBase, bucketCount * 3);
      const partiallyFilledBucketLengths = new Uint32Array(
        buffer2.buffer,
        sectionBase,
        partiallyFilledBucketCount
      );
      let partialBucketIndex = fullBucketCount;
      let partialBucketBase = fullBucketSplats;
      for (let j = 0; j < sectionSplatCount; j++) {
        const splatOffset = j * bytesPerSplat;
        let bucketIndex;
        if (j < fullBucketSplats) {
          bucketIndex = Math.floor(j / bucketSize);
        } else {
          const bucketLength = partiallyFilledBucketLengths[partialBucketIndex - fullBucketCount];
          if (j >= partialBucketBase + bucketLength) {
            partialBucketIndex += 1;
            partialBucketBase += bucketLength;
          }
          bucketIndex = partialBucketIndex;
        }
        if (isHighQualitySplatData) {
          single.x = data2.getFloat32(splatOffset + 0, true);
          single.y = data2.getFloat32(splatOffset + 4, true);
          single.z = data2.getFloat32(splatOffset + 8, true);
          single.sx = data2.getFloat32(splatOffset + scaleOffsetBytes + 0, true);
          single.sy = data2.getFloat32(splatOffset + scaleOffsetBytes + 4, true);
          single.sz = data2.getFloat32(splatOffset + scaleOffsetBytes + 8, true);
          single.qw = data2.getFloat32(splatOffset + rotationOffsetBytes + 0, true);
          single.qx = data2.getFloat32(splatOffset + rotationOffsetBytes + 4, true);
          single.qy = data2.getFloat32(splatOffset + rotationOffsetBytes + 8, true);
          single.qz = data2.getFloat32(splatOffset + rotationOffsetBytes + 12, true);
        } else {
          single.x = (data2.getUint16(splatOffset + 0, true) - compressionScaleRange) * compressionScaleFactor + bucketArray[3 * bucketIndex + 0];
          single.y = (data2.getUint16(splatOffset + 2, true) - compressionScaleRange) * compressionScaleFactor + bucketArray[3 * bucketIndex + 1];
          single.z = (data2.getUint16(splatOffset + 4, true) - compressionScaleRange) * compressionScaleFactor + bucketArray[3 * bucketIndex + 2];
          single.sx = fromHalf(data2.getUint16(splatOffset + scaleOffsetBytes + 0, true));
          single.sy = fromHalf(data2.getUint16(splatOffset + scaleOffsetBytes + 2, true));
          single.sz = fromHalf(data2.getUint16(splatOffset + scaleOffsetBytes + 4, true));
          single.qw = fromHalf(data2.getUint16(splatOffset + rotationOffsetBytes + 0, true));
          single.qx = fromHalf(data2.getUint16(splatOffset + rotationOffsetBytes + 2, true));
          single.qy = fromHalf(data2.getUint16(splatOffset + rotationOffsetBytes + 4, true));
          single.qz = fromHalf(data2.getUint16(splatOffset + rotationOffsetBytes + 6, true));
        }
        single.r = data2.getUint8(splatOffset + colorOffsetBytes + 0) / 255;
        single.g = data2.getUint8(splatOffset + colorOffsetBytes + 1) / 255;
        single.b = data2.getUint8(splatOffset + colorOffsetBytes + 2) / 255;
        single.a = data2.getUint8(splatOffset + colorOffsetBytes + 3) / 255;
        setFn(j + BlockOffset, single);
        const shOffsetBytes = splatOffset + sphericalHarmonicsOffsetBytes;
        for (let k = 0; k < shComponents; k++) {
          shData[k] = compressionLevel === 0 ? data2.getFloat32(shOffsetBytes + SHIndex[k] * 4, true) : compressionLevel === 1 ? fromHalf(data2.getUint16(shOffsetBytes + SHIndex[k] * 2, true)) : minSH + data2.getUint8(shOffsetBytes + SHIndex[k]) / 255 * (maxSH - minSH);
        }
        for (let k = maxSHSize - 1; k >= shComponents; k--) {
          shData[k] = 0;
        }
        setShFn(j + BlockOffset, shData);
      }
      sectionBase += storageSizeBytes;
    }
    data.finishBlock();
  }
  async write(_stream, _data) {
    throw new Error("Method not implemented.");
  }
};

// ../../external/egs-core/packages/loaders/splat-loader/file/ply.ts
var F_REST_REGEX = /^f_rest_([0-9]{1,2})$/;
function createEmptyBlock(properties, shDegree) {
  const result = {
    f_rest: new Array(SH_MAPS[shDegree])
  };
  for (const name of Object.keys(properties)) {
    if (F_REST_REGEX.test(name)) {
      continue;
    }
    result[name] = 0;
  }
  return result;
}
var FIELD_BYTES = {
  char: 1,
  uchar: 1,
  short: 2,
  ushort: 2,
  int: 4,
  uint: 4,
  float: 4,
  double: 8
};
function createParseFn(properties, littleEndian, shDegree) {
  function createPropertyParse(type) {
    switch (type) {
      case "char":
        return "data.getInt8(offset)";
      case "uchar":
        return "data.getUint8(offset)";
      case "short":
        return `data.getInt16(offset, ${littleEndian})`;
      case "ushort":
        return `data.getUint16(offset, ${littleEndian})`;
      case "int":
        return `data.getInt32(offset, ${littleEndian})`;
      case "uint":
        return `data.getUint32(offset, ${littleEndian})`;
      case "float":
        return `data.getFloat32(offset, ${littleEndian})`;
      case "double":
        return `data.getFloat64(offset, ${littleEndian})`;
    }
  }
  let itemSize = 0;
  const parserSrc = [];
  const shLen = SH_MAPS[shDegree] / 3;
  for (const [propertyName, propertyType] of Object.entries(properties)) {
    const fRestMatch = propertyName.match(F_REST_REGEX);
    if (fRestMatch) {
      let fRestIndex = parseInt(fRestMatch[1], 10);
      fRestIndex = fRestIndex % shLen * 3 + Math.floor(fRestIndex / shLen);
      parserSrc.push(`item.f_rest[${fRestIndex}] = ${createPropertyParse(propertyType)};`);
    } else {
      parserSrc.push(`item.${propertyName} = ${createPropertyParse(propertyType)};`);
    }
    parserSrc.push(`offset += ${FIELD_BYTES[propertyType]};`);
    itemSize += FIELD_BYTES[propertyType];
  }
  return [itemSize, new Function("data", "offset", "item", parserSrc.join("\n"))];
}
var HEADER_TERMINATOR_BYTES = new TextEncoder().encode("end_header\n");
var PlyFile = class {
  constructor() {
    this.littleEndian = true;
    this.comments = [];
    this.elements = {};
    this.isSuperSplatCompressed = false;
    this.counts = 0;
    this.shDegree = 0;
  }
  initHeader(header) {
    let curElement;
    const lines = header.trim().split("\n").map((v) => v.trim()).filter((v) => !!v);
    for (let i2 = 0; i2 < lines.length; i2++) {
      const line = lines[i2];
      if (i2 === 0) {
        if (line !== "ply") {
          throw new Error("Invalid PLY header");
        }
        continue;
      }
      const fields = line.split(" ");
      switch (fields[0]) {
        case "format":
          if (fields[1] === "binary_little_endian") {
            this.littleEndian = true;
          } else if (fields[1] === "binary_big_endian") {
            this.littleEndian = false;
          } else {
            throw new Error(`Unsupported PLY format: ${fields[1]}`);
          }
          if (fields[2] !== "1.0") {
            throw new Error(`Unsupported PLY version: ${fields[2]}`);
          }
          break;
        case "comment":
          this.comments.push(line.slice("comment ".length));
          break;
        case "element": {
          const name = fields[1];
          curElement = this.elements[name] = {
            name,
            count: parseInt(fields[2], 10),
            properties: {}
          };
          break;
        }
        case "property":
          if (!curElement) {
            throw new Error("Property must be inside an element");
          }
          if (!FIELD_BYTES[fields[1]]) {
            throw new Error(`Unsupported property type '${fields[1]}'`);
          }
          curElement.properties[fields[2]] = fields[1];
          break;
        case "end_header":
          break;
        default:
          console.warn(`Skipping unsupported PLY keyword: ${fields[0]}`);
          break;
      }
    }
    const { elements } = this;
    const isSuperSplatCompressed = this.isSuperSplatCompressed = !!elements.chunk;
    this.counts = elements.vertex?.count ?? 0;
    const shElement = isSuperSplatCompressed ? elements.sh : elements.vertex;
    if (shElement) {
      const { properties } = shElement;
      let num_f_rest = 0;
      while (properties[`f_rest_${num_f_rest}`]) {
        num_f_rest += 1;
      }
      const shDegree = NUM_F_REST_TO_SH_DEGREE[num_f_rest];
      if (shDegree === void 0) {
        throw new Error(`Unsupported number of SH coefficients: ${num_f_rest}`);
      }
      this.shDegree = shDegree;
    }
    for (const name in elements) {
      const { properties } = elements[name];
      if (isSuperSplatCompressed) {
        if (name === "chunk") {
          const {
            min_x,
            min_y,
            min_z,
            max_x,
            max_y,
            max_z,
            min_scale_x,
            min_scale_y,
            min_scale_z,
            max_scale_x,
            max_scale_y,
            max_scale_z,
            min_r,
            min_g,
            min_b,
            max_r,
            max_g,
            max_b
          } = properties;
          if (!min_x || !min_y || !min_z || !max_x || !max_y || !max_z || !min_scale_x || !min_scale_y || !min_scale_z || !max_scale_x || !max_scale_y || !max_scale_z || !min_r || !min_g || !min_b || !max_r || !max_g || !max_b) {
            throw new Error("Missing Compressed PLY chunk properties");
          }
        } else if (name === "vertex") {
          const { packed_position, packed_rotation, packed_scale, packed_color } = properties;
          if (!packed_position || !packed_rotation || !packed_scale || !packed_color) {
            throw new Error("Missing Compressed PLY vertex properties");
          }
        }
      } else {
        if (name === "vertex") {
          const {
            x: x2,
            y,
            z,
            scale_0,
            scale_1,
            scale_2,
            rot_0,
            rot_1,
            rot_2,
            rot_3,
            f_dc_0,
            f_dc_1,
            f_dc_2,
            opacity
          } = properties;
          if (!x2 || !y || !z || !scale_0 || !scale_1 || !scale_2 || !rot_0 || !rot_1 || !rot_2 || !rot_3 || !f_dc_0 || !f_dc_1 || !f_dc_2 || !opacity) {
            throw new Error("Missing PLY vertex properties");
          }
        }
      }
    }
  }
  async read(stream, _contentLength, data) {
    const setFn = data.set.bind(data);
    const setShFn = data.setShN.bind(data);
    const cursor = new ByteStreamCursor(stream);
    const header = new TextDecoder().decode(await cursor.readUntil(HEADER_TERMINATOR_BYTES));
    this.initHeader(header);
    const { elements, littleEndian, isSuperSplatCompressed, shDegree } = this;
    const BlockOffset = await data.initBlock(this.counts, this.shDegree);
    const chunks = [];
    const single = createSingleSplat();
    const decoder = new StreamChunkDecoder(cursor);
    await decoder.decode(
      Object.keys(elements).map((name) => {
        const { count, properties } = elements[name];
        const block = createEmptyBlock(properties, shDegree);
        const [itemSize, parseFn] = createParseFn(properties, littleEndian, shDegree);
        let fn = () => {
        };
        if (isSuperSplatCompressed) {
          if (name === "chunk") {
            fn = (i2, item) => {
              chunks[i2 - BlockOffset] = { ...item };
            };
          } else if (name === "sh") {
            fn = (i2, item) => {
              setShFn(
                i2,
                item.f_rest.map((v) => v * 8 / 255 - 4)
              );
            };
          } else if (name === "vertex") {
            fn = (i2, item) => {
              const chunk = chunks[i2 - BlockOffset >>> 8];
              if (!chunk) {
                throw new Error("Missing PLY chunk");
              }
              const {
                min_x,
                min_y,
                min_z,
                max_x,
                max_y,
                max_z,
                min_scale_x,
                min_scale_y,
                min_scale_z,
                max_scale_x,
                max_scale_y,
                max_scale_z,
                min_r,
                min_g,
                min_b,
                max_r,
                max_g,
                max_b
              } = chunk;
              const { packed_position, packed_rotation, packed_scale, packed_color } = item;
              single.x = (packed_position >>> 21 & 2047) / 2047 * (max_x - min_x) + min_x;
              single.y = (packed_position >>> 11 & 1023) / 1023 * (max_y - min_y) + min_y;
              single.z = (packed_position & 2047) / 2047 * (max_z - min_z) + min_z;
              const r0 = ((packed_rotation >>> 20 & 1023) / 1023 - 0.5) * Math.SQRT2;
              const r1 = ((packed_rotation >>> 10 & 1023) / 1023 - 0.5) * Math.SQRT2;
              const r2 = ((packed_rotation & 1023) / 1023 - 0.5) * Math.SQRT2;
              const rr = Math.sqrt(Math.max(0, 1 - r0 * r0 - r1 * r1 - r2 * r2));
              const rOrder = packed_rotation >>> 30;
              single.qx = rOrder === 0 ? r0 : rOrder === 1 ? rr : r1;
              single.qy = rOrder <= 1 ? r1 : rOrder === 2 ? rr : r2;
              single.qz = rOrder <= 2 ? r2 : rr;
              single.qw = rOrder === 0 ? rr : r0;
              single.sx = Math.exp(
                (packed_scale >>> 21 & 2047) / 2047 * (max_scale_x - min_scale_x) + min_scale_x
              );
              single.sy = Math.exp(
                (packed_scale >>> 11 & 1023) / 1023 * (max_scale_y - min_scale_y) + min_scale_y
              );
              single.sz = Math.exp(
                (packed_scale & 2047) / 2047 * (max_scale_z - min_scale_z) + min_scale_z
              );
              single.r = (packed_color >>> 24 & 255) / 255 * (max_r - min_r) + min_r;
              single.g = (packed_color >>> 16 & 255) / 255 * (max_g - min_g) + min_g;
              single.b = (packed_color >>> 8 & 255) / 255 * (max_b - min_b) + min_b;
              single.a = (packed_color & 255) / 255;
              setFn(i2, single);
            };
          }
        } else if (name === "vertex") {
          fn = (i2, item) => {
            single.x = item.x;
            single.y = item.y;
            single.z = item.z;
            single.sx = Math.exp(item.scale_0);
            single.sy = Math.exp(item.scale_1);
            single.sz = Math.exp(item.scale_2);
            single.qx = item.rot_1;
            single.qy = item.rot_2;
            single.qz = item.rot_3;
            single.qw = item.rot_0;
            single.r = item.f_dc_0 * SH_C0 + 0.5;
            single.g = item.f_dc_1 * SH_C0 + 0.5;
            single.b = item.f_dc_2 * SH_C0 + 0.5;
            single.a = 1 / (1 + Math.exp(-item.opacity));
            setFn(i2, single);
            setShFn(i2, item.f_rest);
          };
        }
        return {
          init: () => [count, itemSize],
          decode: (offset, counts, buffer2) => {
            offset += BlockOffset;
            const dataview = new DataView(buffer2.buffer, buffer2.byteOffset, buffer2.byteLength);
            for (let i2 = 0; i2 < counts; i2++) {
              parseFn(dataview, i2 * itemSize, block);
              fn(offset + i2, block);
            }
          }
        };
      })
    );
    data.finishBlock();
  }
  async write(stream, data) {
    const writer2 = stream.getWriter();
    const counts = data.counts;
    const shDegree = data.shDegree;
    const shCounts = SH_MAPS[shDegree];
    const shCoeffs = shCounts / 3;
    const header = [
      "ply",
      "format binary_little_endian 1.0",
      `comment Generated by EGS`,
      `element vertex ${counts}`,
      "property float x",
      "property float y",
      "property float z",
      "property float scale_0",
      "property float scale_1",
      "property float scale_2",
      "property float rot_1",
      "property float rot_2",
      "property float rot_3",
      "property float rot_0",
      "property float f_dc_0",
      "property float f_dc_1",
      "property float f_dc_2",
      "property float opacity",
      new Array(shCounts).fill(0).map((_, i2) => `property float f_rest_${i2}`),
      "end_header",
      ""
    ].flat().join("\n");
    writer2.write(new TextEncoder().encode(header));
    const ItemSize = 14 + shCounts;
    const chunkSize = 1024;
    const chunkCounts = Math.ceil(counts / chunkSize);
    const single = createSingleSplat();
    const shN = new Array(shCounts);
    for (let i2 = 0; i2 < chunkCounts; i2++) {
      const currentChunkSize = Math.min(chunkSize, counts - i2 * chunkSize);
      const chunk = new Float32Array(currentChunkSize * ItemSize);
      const offset = i2 * chunkSize;
      for (let j = 0; j < currentChunkSize; j++) {
        data.get(offset + j, single);
        data.getShN(offset + j, shN);
        const o = j * ItemSize;
        chunk[o + 0] = single.x;
        chunk[o + 1] = single.y;
        chunk[o + 2] = single.z;
        chunk[o + 3] = Math.log(single.sx);
        chunk[o + 4] = Math.log(single.sy);
        chunk[o + 5] = Math.log(single.sz);
        chunk[o + 6] = single.qx;
        chunk[o + 7] = single.qy;
        chunk[o + 8] = single.qz;
        chunk[o + 9] = single.qw;
        chunk[o + 10] = (single.r - 0.5) / SH_C0;
        chunk[o + 11] = (single.g - 0.5) / SH_C0;
        chunk[o + 12] = (single.b - 0.5) / SH_C0;
        chunk[o + 13] = single.a === 0 ? -100 : -Math.log(1 / single.a - 1);
        for (let k = 0; k < shCounts; k++) {
          chunk[o + 14 + k] = shN[k % shCoeffs * 3 + (k / shCoeffs | 0)];
        }
      }
      writer2.write(new Uint8Array(chunk.buffer));
      if (writer2.desiredSize <= 0) {
        await writer2.ready;
      }
    }
    await writer2.close();
  }
};

// ../../external/egs-core/packages/loaders/splat-loader/file/sog.ts
var ZIP_MAGIC = 67324752;
var PERM_TABLE = [
  // original quat idx ---> actual storage idx
  [0, 1, 2, 3],
  [3, 1, 2, 0],
  [1, 3, 2, 0],
  [1, 2, 3, 0]
];
var TEMP_ROT = new Float32Array(4);
var SogFile = class {
  constructor() {
    this.counts = 0;
    this.shDegree = 0;
    /**
     * @internal
     */
    this.refs = {};
  }
  async load(stream, contentLength) {
    const buffer2 = new Uint8Array(contentLength);
    const reader = stream.getReader();
    let offset = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) {
        break;
      }
      buffer2.set(value, offset);
      offset += value.length;
    }
    let metaBuffer = buffer2;
    const view = new DataView(buffer2.buffer);
    if (view.getUint32(0, true) === ZIP_MAGIC) {
      this.refs = extractFromRootDir(unzipSync(buffer2));
      metaBuffer = this.refs["meta.json"];
      if (!metaBuffer) {
        throw new Error("SOG meta.json not found in the zip archive.");
      }
    }
    this.meta = JSON.parse(new TextDecoder().decode(metaBuffer));
    if (this.meta.version === void 0) {
      const { means, quats, shN } = this.meta;
      if (quats.encoding !== "quaternion_packed") {
        throw new Error("Unsupported quaternion encoding");
      }
      this.counts = means.shape[0];
      this.shDegree = shN ? NUM_F_REST_TO_SH_DEGREE[shN.shape[1]] : 0;
      this.version = 1;
    } else {
      const { version, count, shN } = this.meta;
      if (version !== 2) {
        throw new Error(`Unsupported SOGS version: ${version}`);
      }
      this.counts = count;
      this.shDegree = shN?.bands ?? 0;
      this.version = version;
    }
  }
  parse_v1(data, offset) {
    const setFn = data.set.bind(data);
    const setShFn = data.setShN.bind(data);
    const { meta, counts, shDegree, cached } = this;
    const [mean0, mean1, scale0, quat0, color0, centroids, labels] = cached.map((v) => v.data);
    const {
      means: {
        mins: [centerMinX, centerMinY, centerMinZ],
        maxs: [centerMaxX, centerMaxY, centerMaxZ]
      },
      scales: {
        mins: [scaleMinX, scaleMinY, scaleMinZ],
        maxs: [scaleMaxX, scaleMaxY, scaleMaxZ]
      },
      sh0: {
        mins: [colorMinR, colorMinG, colorMinB, colorMinA],
        maxs: [colorMaxR, colorMaxG, colorMaxB, colorMaxA]
      },
      shN
    } = meta;
    const rangeX = (centerMaxX - centerMinX) / 65535;
    const rangeY = (centerMaxY - centerMinY) / 65535;
    const rangeZ = (centerMaxZ - centerMinZ) / 65535;
    const SX_LUT = new Float32Array(256);
    const SY_LUT = new Float32Array(256);
    const SZ_LUT = new Float32Array(256);
    const scaleRangeX = (scaleMaxX - scaleMinX) / 255;
    const scaleRangeY = (scaleMaxY - scaleMinY) / 255;
    const scaleRangeZ = (scaleMaxZ - scaleMinZ) / 255;
    for (let i2 = 0; i2 < 256; i2++) {
      SX_LUT[i2] = Math.exp(scaleMinX + scaleRangeX * i2);
      SY_LUT[i2] = Math.exp(scaleMinY + scaleRangeY * i2);
      SZ_LUT[i2] = Math.exp(scaleMinZ + scaleRangeZ * i2);
    }
    const A_LUT = new Float32Array(256);
    const colorRangeR = (colorMaxR - colorMinR) / 255;
    const colorRangeG = (colorMaxG - colorMinG) / 255;
    const colorRangeB = (colorMaxB - colorMinB) / 255;
    const colorRangeA = (colorMaxA - colorMinA) / 255;
    for (let i2 = 0; i2 < 256; i2++) {
      A_LUT[i2] = 1 / (1 + Math.exp(-(colorMinA + colorRangeA * i2)));
    }
    const single = {
      x: 0,
      y: 0,
      z: 0,
      sx: 0,
      sy: 0,
      sz: 0,
      qx: 0,
      qy: 0,
      qz: 0,
      qw: 0,
      r: 0,
      g: 0,
      b: 0,
      a: 0
    };
    for (let i2 = 0; i2 < counts; i2++) {
      const i4 = i2 * 4;
      const x2 = centerMinX + rangeX * (mean0[i4 + 0] + (mean1[i4 + 0] << 8));
      const y = centerMinY + rangeY * (mean0[i4 + 1] + (mean1[i4 + 1] << 8));
      const z = centerMinZ + rangeZ * (mean0[i4 + 2] + (mean1[i4 + 2] << 8));
      single.x = Math.sign(x2) * (Math.exp(Math.abs(x2)) - 1);
      single.y = Math.sign(y) * (Math.exp(Math.abs(y)) - 1);
      single.z = Math.sign(z) * (Math.exp(Math.abs(z)) - 1);
      single.sx = SX_LUT[scale0[i4 + 0]];
      single.sy = SY_LUT[scale0[i4 + 1]];
      single.sz = SZ_LUT[scale0[i4 + 2]];
      TEMP_ROT[0] = (quat0[i4 + 0] / 255 - 0.5) * Math.SQRT2;
      TEMP_ROT[1] = (quat0[i4 + 1] / 255 - 0.5) * Math.SQRT2;
      TEMP_ROT[2] = (quat0[i4 + 2] / 255 - 0.5) * Math.SQRT2;
      TEMP_ROT[3] = Math.sqrt(
        Math.max(0, 1 - TEMP_ROT[0] * TEMP_ROT[0] - TEMP_ROT[1] * TEMP_ROT[1] - TEMP_ROT[2] * TEMP_ROT[2])
      );
      const PERM = PERM_TABLE[quat0[i4 + 3] - 252];
      single.qx = TEMP_ROT[PERM[0]];
      single.qy = TEMP_ROT[PERM[1]];
      single.qz = TEMP_ROT[PERM[2]];
      single.qw = TEMP_ROT[PERM[3]];
      single.r = SH_C0 * (colorMinR + colorRangeR * color0[i4 + 0]) + 0.5;
      single.g = SH_C0 * (colorMinG + colorRangeG * color0[i4 + 1]) + 0.5;
      single.b = SH_C0 * (colorMinB + colorRangeB * color0[i4 + 2]) + 0.5;
      single.a = A_LUT[color0[i4 + 3]];
      setFn(offset + i2, single);
    }
    if (shN) {
      const centroidTexWidth = cached[5].width;
      const { mins: min, maxs: max2 } = shN;
      const range = (max2 - min) / 255;
      const shCounts = SH_MAPS[shDegree];
      const sh = new Array(shCounts);
      const shCoeffs = shCounts / 3;
      for (let i2 = 0; i2 < counts; i2++) {
        const i4 = i2 * 4;
        const label = labels[i4] + (labels[i4 + 1] << 8);
        const o = ((label >>> 6) * centroidTexWidth + (label & 63) * 15) * 4;
        for (let j = 0; j < shCoeffs; j++) {
          sh[j * 3 + 0] = min + range * centroids[o + j * 4 + 0];
          sh[j * 3 + 1] = min + range * centroids[o + j * 4 + 1];
          sh[j * 3 + 2] = min + range * centroids[o + j * 4 + 2];
        }
        setShFn(offset + i2, sh);
      }
    }
  }
  parse_v2(data, offset) {
    const setFn = data.set.bind(data);
    const setShFn = data.setShN.bind(data);
    const { meta, counts, shDegree, cached } = this;
    const { means, scales, sh0, shN } = meta;
    const {
      mins: [centerMinX, centerMinY, centerMinZ],
      maxs: [centerMaxX, centerMaxY, centerMaxZ]
    } = means;
    const { codebook: scaleCodebook } = scales;
    const { codebook: sh0Codebook } = sh0;
    const [mean0, mean1, scale0, quat0, color0, centroids, labels] = cached.map((img) => img.data);
    const rangeX = (centerMaxX - centerMinX) / 65535;
    const rangeY = (centerMaxY - centerMinY) / 65535;
    const rangeZ = (centerMaxZ - centerMinZ) / 65535;
    const SCALE_LUT3 = scaleCodebook.map((v) => Math.exp(v));
    const single = {
      x: 0,
      y: 0,
      z: 0,
      sx: 0,
      sy: 0,
      sz: 0,
      qx: 0,
      qy: 0,
      qz: 0,
      qw: 0,
      r: 0,
      g: 0,
      b: 0,
      a: 0
    };
    for (let i2 = 0; i2 < counts; i2++) {
      const i4 = i2 * 4;
      const x2 = centerMinX + rangeX * (mean0[i4 + 0] + (mean1[i4 + 0] << 8));
      const y = centerMinY + rangeY * (mean0[i4 + 1] + (mean1[i4 + 1] << 8));
      const z = centerMinZ + rangeZ * (mean0[i4 + 2] + (mean1[i4 + 2] << 8));
      single.x = Math.sign(x2) * (Math.exp(Math.abs(x2)) - 1);
      single.y = Math.sign(y) * (Math.exp(Math.abs(y)) - 1);
      single.z = Math.sign(z) * (Math.exp(Math.abs(z)) - 1);
      single.sx = SCALE_LUT3[scale0[i4 + 0]];
      single.sy = SCALE_LUT3[scale0[i4 + 1]];
      single.sz = SCALE_LUT3[scale0[i4 + 2]];
      TEMP_ROT[0] = (quat0[i4 + 0] / 255 - 0.5) * Math.SQRT2;
      TEMP_ROT[1] = (quat0[i4 + 1] / 255 - 0.5) * Math.SQRT2;
      TEMP_ROT[2] = (quat0[i4 + 2] / 255 - 0.5) * Math.SQRT2;
      TEMP_ROT[3] = Math.sqrt(
        Math.max(0, 1 - TEMP_ROT[0] * TEMP_ROT[0] - TEMP_ROT[1] * TEMP_ROT[1] - TEMP_ROT[2] * TEMP_ROT[2])
      );
      const PERM = PERM_TABLE[quat0[i4 + 3] - 252];
      single.qx = TEMP_ROT[PERM[0]];
      single.qy = TEMP_ROT[PERM[1]];
      single.qz = TEMP_ROT[PERM[2]];
      single.qw = TEMP_ROT[PERM[3]];
      single.r = SH_C0 * sh0Codebook[color0[i4 + 0]] + 0.5;
      single.g = SH_C0 * sh0Codebook[color0[i4 + 1]] + 0.5;
      single.b = SH_C0 * sh0Codebook[color0[i4 + 2]] + 0.5;
      single.a = color0[i4 + 3] / 255;
      setFn(offset + i2, single);
    }
    if (shN) {
      const { codebook } = shN;
      const shCounts = SH_MAPS[shDegree];
      const shCoeffs = shCounts / 3;
      const offsetItemSize = shCoeffs * 4;
      const sh = new Array(shCounts);
      for (let i2 = 0; i2 < counts; i2++) {
        const i4 = i2 * 4;
        const o = (labels[i4 + 0] + (labels[i4 + 1] << 8)) * offsetItemSize;
        for (let j = 0; j < shCoeffs; j++) {
          sh[j * 3] = codebook[centroids[o + j * 4 + 0]];
          sh[j * 3 + 1] = codebook[centroids[o + j * 4 + 1]];
          sh[j * 3 + 2] = codebook[centroids[o + j * 4 + 2]];
        }
        setShFn(offset + i2, sh);
      }
    }
  }
  async loadTexture(path) {
    let buffer2 = this.refs[path];
    if (!buffer2 && isUrl(path)) {
      buffer2 = await fetch(path).then((res) => res.arrayBuffer()).then((buf) => new Uint8Array(buf));
    }
    if (!buffer2) {
      throw new Error(`Cannot load texture: ${path}`);
    }
    return decodeImage(buffer2.buffer);
  }
  async read(stream, contentLength, data) {
    await this.load(stream, contentLength);
    const BlockOffset = await data.initBlock(this.counts, this.shDegree);
    const { means, scales, quats, sh0, shN } = this.meta;
    this.cached = await Promise.all(
      [
        means.files[0],
        means.files[1],
        scales.files[0],
        quats.files[0],
        sh0.files[0],
        shN?.files[0],
        shN?.files[1]
      ].filter((path) => !!path).map((path) => this.loadTexture(path))
    );
    if (this.version === 1) {
      this.parse_v1(data, BlockOffset);
    } else if (this.version === 2) {
      this.parse_v2(data, BlockOffset);
    } else {
      throw new Error(`Unsupported SOG version: ${this.version}`);
    }
    data.finishBlock();
  }
  async write(_stream, _data) {
    throw new Error("Method not implemented.");
  }
};

// ../../external/egs-core/packages/loaders/splat-loader/file/splat.ts
var ITEM_SIZE = 32;
var STREAM_CHUNK_BYTE_LENGTH = 128 * 1024;
var STREAM_CHUNK_ITEM_COUNTS = Math.floor(STREAM_CHUNK_BYTE_LENGTH / ITEM_SIZE);
var SplatFile = class {
  async read(stream, contentLength, data) {
    const setFn = data.set.bind(data);
    const counts = Math.floor(contentLength / ITEM_SIZE);
    const BlockOffset = await data.initBlock(counts, 0);
    const single = createSingleSplat();
    const decoder = new StreamChunkDecoder(new ByteStreamCursor(stream));
    await decoder.decode([
      {
        init: () => [counts, ITEM_SIZE],
        decode: (offset, counts2, buffer2) => {
          offset += BlockOffset;
          const view = new DataView(buffer2.buffer, buffer2.byteOffset, buffer2.byteLength);
          for (let i2 = 0; i2 < counts2; i2++) {
            const o = i2 * ITEM_SIZE;
            single.x = view.getFloat32(o, true);
            single.y = view.getFloat32(o + 4, true);
            single.z = view.getFloat32(o + 8, true);
            single.sx = view.getFloat32(o + 12, true);
            single.sy = view.getFloat32(o + 16, true);
            single.sz = view.getFloat32(o + 20, true);
            single.r = buffer2[o + 24] / 255;
            single.g = buffer2[o + 25] / 255;
            single.b = buffer2[o + 26] / 255;
            single.a = buffer2[o + 27] / 255;
            single.qw = (buffer2[o + 28] - 128) / 128;
            single.qx = (buffer2[o + 29] - 128) / 128;
            single.qy = (buffer2[o + 30] - 128) / 128;
            single.qz = (buffer2[o + 31] - 128) / 128;
            setFn(offset + i2, single);
          }
        }
      }
    ]);
    data.finishBlock();
  }
  async write(stream, data) {
    const writer2 = stream.getWriter();
    const single = createSingleSplat();
    for (let i2 = 0; i2 < data.counts; i2 += STREAM_CHUNK_ITEM_COUNTS) {
      const currentChunkSize = Math.min(STREAM_CHUNK_ITEM_COUNTS, data.counts - i2);
      const chunk = new Uint8Array(currentChunkSize * ITEM_SIZE);
      const dataView = new DataView(chunk.buffer);
      for (let j = 0; j < currentChunkSize; j++) {
        data.get(i2 + j, single);
        const o = j * ITEM_SIZE;
        dataView.setFloat32(o, single.x, true);
        dataView.setFloat32(o + 4, single.y, true);
        dataView.setFloat32(o + 8, single.z, true);
        dataView.setFloat32(o + 12, single.sx, true);
        dataView.setFloat32(o + 16, single.sy, true);
        dataView.setFloat32(o + 20, single.sz, true);
        dataView.setUint8(o + 24, clamp(Math.round(single.r * 255), 0, 255));
        dataView.setUint8(o + 25, clamp(Math.round(single.g * 255), 0, 255));
        dataView.setUint8(o + 26, clamp(Math.round(single.b * 255), 0, 255));
        dataView.setUint8(o + 27, clamp(Math.round(single.a * 255), 0, 255));
        dataView.setUint8(o + 28, clamp(Math.round(single.qw * 128 + 128), 0, 255));
        dataView.setUint8(o + 29, clamp(Math.round(single.qx * 128 + 128), 0, 255));
        dataView.setUint8(o + 30, clamp(Math.round(single.qy * 128 + 128), 0, 255));
        dataView.setUint8(o + 31, clamp(Math.round(single.qz * 128 + 128), 0, 255));
      }
      writer2.write(chunk);
      if (writer2.desiredSize <= 0) {
        await writer2.ready;
      }
    }
    await writer2.close();
  }
};

// ../../external/egs-core/packages/egs-lib/src/env.ts
var isDebugEnable;
try {
  if (isDebugEnable == null && (CONFIG.IS_DEV || CONFIG.IS_TESTING || CONFIG.IS_DEV_OR_TESTING)) {
    isDebugEnable = true;
  }
} catch {
}
try {
  if (isDebugEnable == null && true) {
    isDebugEnable = true;
  }
} catch {
}
try {
  if (isDebugEnable == null) {
    const urlParam = new URLSearchParams(location.search);
    if (urlParam.has("__enable_debug__")) {
      isDebugEnable = true;
    } else if (urlParam.has("__disable_debug__")) {
      isDebugEnable = false;
    }
  }
} catch {
}
if (isDebugEnable == null) {
  isDebugEnable = false;
}
var ENV = {
  isDebugEnable
};

// ../../external/egs-core/packages/egs-lib/src/logger.ts
var _Logger = class _Logger {
  constructor() {
    this.exceptionCount = 0;
  }
  info(...param) {
    if (!ENV.isDebugEnable) {
      return;
    }
    console.log("EGS:", ...param);
  }
  warn(...param) {
    if (!ENV.isDebugEnable) {
      return;
    }
    console.warn("EGS:", ...param);
  }
  error(content, type = "Unreachable" /* Unreachable */) {
    if (!ENV.isDebugEnable && this.exceptionCount >= _Logger.MAX_EXCEPTION_SIZE) {
      return;
    }
    const error = typeof content === "string" ? new Error(`EGS Exception: <${type}> ${content}`) : content;
    console.error(error);
  }
  // logic error
  unreachable(content) {
    this.error(content, "Unreachable" /* Unreachable */);
  }
  // platform issue
  unsupported(content) {
    this.error(content, "Unsupported" /* Unsupported */);
  }
  // user input invalid
  invalidInput(content) {
    this.error(content, "InvalidInput" /* InvalidInput */);
  }
  // webgl error
  webglError(content) {
    this.error(content, "WebglError" /* WebglError */);
  }
  webGpuError(content) {
    this.error(content, "WebGpuError" /* WebGpuError */);
  }
};
_Logger.MAX_EXCEPTION_SIZE = 1024;
var Logger = _Logger;
var logger = new Logger();

// ../../external/egs-core/packages/egs-lib/src/promise.ts
function deferred() {
  let resolve = () => {
  };
  let reject = () => {
  };
  const promise = new Promise(function(resolveInner, rejectInner) {
    resolve = resolveInner;
    reject = rejectInner;
  });
  return {
    promise,
    resolve,
    reject
  };
}

// ../../external/egs-core/packages/egs-lib/src/worker.ts
var WorkerFlags = {
  BUSY: 1,
  ALIVE: 2,
  PERMANENT: 4,
  KEEP: 1 | 4
};

// ../../external/egs-core/packages/egs-lib/src/BVH.ts
var EXPAND_TABLE = new Uint32Array(1024);
for (let i2 = 0; i2 < 1024; i2++) {
  let x2 = i2;
  x2 = (x2 | x2 << 16) & 50331903;
  x2 = (x2 | x2 << 8) & 50393103;
  x2 = (x2 | x2 << 4) & 51130563;
  x2 = (x2 | x2 << 2) & 153391689;
  EXPAND_TABLE[i2] = x2 >>> 0;
}
var bucket = new Uint32Array(1 << 16);

// ../../external/egs-core/packages/loaders/splat-loader/zstd/wasm/zstd.js
var zstd_exports = {};
__export(zstd_exports, {
  ZstdDecompressor: () => ZstdDecompressor,
  __wbg___wbindgen_throw_1506f2235d1bdba0: () => __wbg___wbindgen_throw_1506f2235d1bdba0,
  __wbg_call_9c758de292015997: () => __wbg_call_9c758de292015997,
  __wbg_new_50bb5ebeecef71a8: () => __wbg_new_50bb5ebeecef71a8,
  __wbg_new_d90091b82fdf5b91: () => __wbg_new_d90091b82fdf5b91,
  __wbg_new_from_slice_18fa1f71286d66b8: () => __wbg_new_from_slice_18fa1f71286d66b8,
  __wbg_push_a6822215aa43e71c: () => __wbg_push_a6822215aa43e71c,
  __wbg_set_wasm: () => __wbg_set_wasm,
  __wbindgen_cast_0000000000000001: () => __wbindgen_cast_0000000000000001,
  __wbindgen_init_externref_table: () => __wbindgen_init_externref_table,
  setWasmModule: () => setWasmModule
});

// ../../external/egs-core/packages/loaders/splat-loader/zstd/wasm/zstd_bg.js
var ZstdDecompressor = class _ZstdDecompressor {
  static __wrap(ptr) {
    const obj = Object.create(_ZstdDecompressor.prototype);
    obj.__wbg_ptr = ptr;
    ZstdDecompressorFinalization.register(obj, obj.__wbg_ptr, obj);
    return obj;
  }
  __destroy_into_raw() {
    const ptr = this.__wbg_ptr;
    this.__wbg_ptr = 0;
    ZstdDecompressorFinalization.unregister(this);
    return ptr;
  }
  free() {
    const ptr = this.__destroy_into_raw();
    wasm.__wbg_zstddecompressor_free(ptr, 0);
  }
  /**
   * @param {Uint8Array} input
   * @returns {Array<any>}
   */
  feed(input) {
    const ptr0 = passArray8ToWasm0(input, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.zstddecompressor_feed(this.__wbg_ptr, ptr0, len0);
    if (ret[2]) {
      throw takeFromExternrefTable0(ret[1]);
    }
    return takeFromExternrefTable0(ret[0]);
  }
  /**
   * @param {Uint8Array} input
   * @param {Function} callback
   */
  feedView(input, callback) {
    const ptr0 = passArray8ToWasm0(input, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.zstddecompressor_feedView(this.__wbg_ptr, ptr0, len0, callback);
    if (ret[1]) {
      throw takeFromExternrefTable0(ret[0]);
    }
  }
  /**
   * @returns {Array<any>}
   */
  finish() {
    const ret = wasm.zstddecompressor_finish(this.__wbg_ptr);
    if (ret[2]) {
      throw takeFromExternrefTable0(ret[1]);
    }
    return takeFromExternrefTable0(ret[0]);
  }
  /**
   * @param {Function} callback
   */
  finishView(callback) {
    const ret = wasm.zstddecompressor_finishView(this.__wbg_ptr, callback);
    if (ret[1]) {
      throw takeFromExternrefTable0(ret[0]);
    }
  }
  constructor() {
    const ret = wasm.zstddecompressor_new();
    this.__wbg_ptr = ret;
    ZstdDecompressorFinalization.register(this, this.__wbg_ptr, this);
    return this;
  }
  /**
   * @param {number} output_chunk_size
   * @returns {ZstdDecompressor}
   */
  static withOutputChunkSize(output_chunk_size) {
    const ret = wasm.zstddecompressor_withOutputChunkSize(output_chunk_size);
    if (ret[2]) {
      throw takeFromExternrefTable0(ret[1]);
    }
    return _ZstdDecompressor.__wrap(ret[0]);
  }
};
if (Symbol.dispose) ZstdDecompressor.prototype[Symbol.dispose] = ZstdDecompressor.prototype.free;
function __wbg___wbindgen_throw_1506f2235d1bdba0(arg0, arg1) {
  throw new Error(getStringFromWasm0(arg0, arg1));
}
function __wbg_call_9c758de292015997() {
  return handleError(function(arg0, arg1, arg2) {
    const ret = arg0.call(arg1, arg2);
    return ret;
  }, arguments);
}
function __wbg_new_50bb5ebeecef71a8(arg0, arg1) {
  const ret = new Error(getStringFromWasm0(arg0, arg1));
  return ret;
}
function __wbg_new_d90091b82fdf5b91() {
  const ret = new Array();
  return ret;
}
function __wbg_new_from_slice_18fa1f71286d66b8(arg0, arg1) {
  const ret = new Uint8Array(getArrayU8FromWasm0(arg0, arg1));
  return ret;
}
function __wbg_push_a6822215aa43e71c(arg0, arg1) {
  const ret = arg0.push(arg1);
  return ret;
}
function __wbindgen_cast_0000000000000001(arg0, arg1) {
  const ret = getArrayU8FromWasm0(arg0, arg1);
  return ret;
}
function __wbindgen_init_externref_table() {
  const table = wasm.__wbindgen_externrefs;
  const offset = table.grow(4);
  table.set(0, void 0);
  table.set(offset + 0, void 0);
  table.set(offset + 1, null);
  table.set(offset + 2, true);
  table.set(offset + 3, false);
}
var ZstdDecompressorFinalization = typeof FinalizationRegistry === "undefined" ? { register: () => {
}, unregister: () => {
} } : new FinalizationRegistry((ptr) => wasm.__wbg_zstddecompressor_free(ptr, 1));
function addToExternrefTable0(obj) {
  const idx = wasm.__externref_table_alloc();
  wasm.__wbindgen_externrefs.set(idx, obj);
  return idx;
}
function getArrayU8FromWasm0(ptr, len) {
  ptr = ptr >>> 0;
  return getUint8ArrayMemory0().subarray(ptr / 1, ptr / 1 + len);
}
function getStringFromWasm0(ptr, len) {
  return decodeText(ptr >>> 0, len);
}
var cachedUint8ArrayMemory0 = null;
function getUint8ArrayMemory0() {
  if (cachedUint8ArrayMemory0 === null || cachedUint8ArrayMemory0.byteLength === 0) {
    cachedUint8ArrayMemory0 = new Uint8Array(wasm.memory.buffer);
  }
  return cachedUint8ArrayMemory0;
}
function handleError(f, args) {
  try {
    return f.apply(this, args);
  } catch (e) {
    const idx = addToExternrefTable0(e);
    wasm.__wbindgen_exn_store(idx);
  }
}
function passArray8ToWasm0(arg, malloc) {
  const ptr = malloc(arg.length * 1, 1) >>> 0;
  getUint8ArrayMemory0().set(arg, ptr / 1);
  WASM_VECTOR_LEN = arg.length;
  return ptr;
}
function takeFromExternrefTable0(idx) {
  const value = wasm.__wbindgen_externrefs.get(idx);
  wasm.__externref_table_dealloc(idx);
  return value;
}
var cachedTextDecoder = new TextDecoder("utf-8", { ignoreBOM: true, fatal: true });
cachedTextDecoder.decode();
var MAX_SAFARI_DECODE_BYTES = 2146435072;
var numBytesDecoded = 0;
function decodeText(ptr, len) {
  numBytesDecoded += len;
  if (numBytesDecoded >= MAX_SAFARI_DECODE_BYTES) {
    cachedTextDecoder = new TextDecoder("utf-8", { ignoreBOM: true, fatal: true });
    cachedTextDecoder.decode();
    numBytesDecoded = len;
  }
  return cachedTextDecoder.decode(getUint8ArrayMemory0().subarray(ptr, ptr + len));
}
var WASM_VECTOR_LEN = 0;
var wasm;
function __wbg_set_wasm(val) {
  wasm = val;
}
function setWasmModule(module) {
  __wbg_set_wasm(module);
  wasm.__wbindgen_start();
  cachedUint8ArrayMemory0 = null;
}

// ../../external/egs-core/packages/loaders/splat-loader/zstd/wasm/zstd_bg.wasm.js
var buffer = (function(base64Data) {
  const binary = globalThis.atob(base64Data);
  const bytes = new Uint8Array(binary.length);
  for (let i2 = 0; i2 < binary.length; i2 += 1) {
    bytes[i2] = binary.charCodeAt(i2);
  }
  return bytes.buffer;
})("AGFzbQEAAAABlgIkYAJ/fwF/YAN/f38Bf2ACf38AYAV/f39/fwF/YAN/f38AYAF/AGAFf39/f38AYAR/f39/AGAAA39/f2ABfwF/YAAAYAACf39gAn9/AW9gBH9/f38Bf2AAAX9gBn9/f39/fwF/YAd/f39/f39/AGAGf39/f39/AGABfwN/f39gAm9vAX9gA29vbwFvYAABb2AIf39/f39/f38Bf2AJf39/f39/f39/AX9gB39/f39/f38Bf2ABfwF+YA5/f39/f39/f39/f39/fwF/YAZ/f39+f38AYAZ/f399f38AYAZ/f398f38AYAN/f38Df39/YAR/f39vAn9/YAJ/bwJ/f2AFf399f38AYAV/f35/fwBgBX9/fH9/AAL2AggMLi96c3RkX2JnLmpzG19fd2JnX3B1c2hfYTY4MjIyMTVhYTQzZTcxYwATDC4venN0ZF9iZy5qcxtfX3diZ19jYWxsXzljNzU4ZGUyOTIwMTU5OTcAFAwuL3pzdGRfYmcuanMaX193YmdfbmV3X2Q5MDA5MWI4MmZkZjViOTEAFQwuL3pzdGRfYmcuanMlX193YmdfbmV3X2Zyb21fc2xpY2VfMThmYTFmNzEyODZkNjZiOAAMDC4venN0ZF9iZy5qcxpfX3diZ19uZXdfNTBiYjVlYmVlY2VmNzFhOAAMDC4venN0ZF9iZy5qcydfX3diZ19fX3diaW5kZ2VuX3Rocm93XzE1MDZmMjIzNWQxYmRiYTAAAgwuL3pzdGRfYmcuanMfX193YmluZGdlbl9pbml0X2V4dGVybnJlZl90YWJsZQAKDC4venN0ZF9iZy5qcyBfX3diaW5kZ2VuX2Nhc3RfMDAwMDAwMDAwMDAwMDAwMQAMA50BmwEPAwYGBgYDAwkNBhAHAwcAAwMWFwMNBRgEAQEBEQAZBAIHAAECDhoCAAMAAgAEAgMCAQQEBg4QAwMDAwMCEQYJBAACAAYAAAAEBwcFAgEFAgIbHB0AAAEFAQAAAAAEAgcEAAADAAoeBAIfABISIAUPACEDIiMNCQAAAAEBAAQCAgEBAAUBCQYADgUAAgAFAAAKAgoFAgIAAAkCBQQJAnABSUlvAIAIBQMBABEGDwJ/AUGAgMAAC38BQYAICwfKBBYGbWVtb3J5AgAbX193YmdfenN0ZGRlY29tcHJlc3Nvcl9mcmVlADgVenN0ZGRlY29tcHJlc3Nvcl9mZWVkAG4ZenN0ZGRlY29tcHJlc3Nvcl9mZWVkVmlldwBxF3pzdGRkZWNvbXByZXNzb3JfZmluaXNoAHQbenN0ZGRlY29tcHJlc3Nvcl9maW5pc2hWaWV3AHUUenN0ZGRlY29tcHJlc3Nvcl9uZXcAPSR6c3RkZGVjb21wcmVzc29yX3dpdGhPdXRwdXRDaHVua1NpemUAcxpydXN0X3pzdGRfd2FzbV9zaGltX2NhbGxvYwB4GHJ1c3RfenN0ZF93YXNtX3NoaW1fZnJlZQCLARpydXN0X3pzdGRfd2FzbV9zaGltX21hbGxvYwB+GnJ1c3RfenN0ZF93YXNtX3NoaW1fbWVtY21wAIMBGnJ1c3RfenN0ZF93YXNtX3NoaW1fbWVtY3B5AIgBG3J1c3RfenN0ZF93YXNtX3NoaW1fbWVtbW92ZQCIARpydXN0X3pzdGRfd2FzbV9zaGltX21lbXNldACJARlydXN0X3pzdGRfd2FzbV9zaGltX3Fzb3J0ACkUX193YmluZGdlbl9leG5fc3RvcmUAkQEXX19leHRlcm5yZWZfdGFibGVfYWxsb2MALRVfX3diaW5kZ2VuX2V4dGVybnJlZnMBARFfX3diaW5kZ2VuX21hbGxvYwByGV9fZXh0ZXJucmVmX3RhYmxlX2RlYWxsb2MAUxBfX3diaW5kZ2VuX3N0YXJ0AAYJXQEAQQELSIEBlgF2YDRjlwFQSG9vdkuAAWkHekZFRkZaRlFFRXlZfHtGRltFUUZ6d0WCAVF9RmxdamRUMHZeMlySAWaTAZwBdk82RKEBhgGHAZQBJUmfAY8BImKeAQwBEwrS2webAfjGAQErfyMAQZACayIOJABBuH8hFAJAIAAoApTrAQR/IAAoAtDpAQVBgIAICyAESQ0AAn8gAyEJAkAgBEECSQ0AIAMtAAAiB0EDcSEYIAAoApTrAQR/IAAoAtDpAQVBgIAICyEIAkACQAJAAkACQCAYQQFrDgMDAQACCyAAKAKI6gENAEFiDAULIARBBUkNA0EDIRQgCSgAACEDAn8CfwJAAkACQCAHQQJ2QQNxIgdBAmsOAgECAAsgA0EOdkH/B3EhDyADQQR2Qf8HcSEDIAdBAEcMAwsgA0ESdiEPQQQhFCADQQR2Qf//AHEMAQsgCS0ABEEKdCAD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QQhBECAQG2ovAAA7ABAgBSALOwAIIAggBSAIIAUgBigCACgCABEAAEEASCIQGy8AACELIAUgBSAIIBAbLwAAOwAOIAUgCzsAACAFQQhBBCATIAcgBigCACgCABEAAEEASCIQG2ovAAAhCyAFIAVBBEEIIBAbai8AADsACCAFIAs7AAQgBUEQQQYgDSACIAYoAgAoAgARAABBAEgiEBtqLwAAIQsgBSAFQQZBECAQG2ovAAA7ABAgBSALOwAGIAVBDEEKIAVBDGoiECAPIAYoAgAoAgARAABBAEgiCxtqLwAAIREgBSAFQQpBDCALG2ovAAA7AAwgBSAROwAKIAcgBSAHIAUgBigCACgCABEAAEEASCILGy8AACERIAUgBSAHIAsbLwAAOwAEIAUgETsAACAFQQZBAiACIAwgBigCACgCABEAAEEASCILG2ovAAAhESAFIAVBAkEGIAsbai8AADsABiAFIBE7AAIgBUEKQQggDyATIAYoAgAoAgARAABBAEgiCxtqLwAAIREgBSAFQQhBCiALG2ovAAA7AAogBSAROwAIIAVBEEEOIA0gCCAGKAIAKAIAEQAAQQBIIgsbai8AACERIAUgBUEOQRAgCxtqLwAAOwAQIAUgETsADiAFQQhBAiATIAwgBigCACgCABEAAEEASCILG2ovAAAhESAFIAVBAkEIIAsbai8AADsACCAFIBE7AAIgBUEMQQYgECACIAYoAgAoAgARAABBAEgiCxtqLwAAIREgBSAFQQZBDCALG2ovAAA7AAwgBSAROwAGIAVBDkEKIAggDyAGKAIAKAIAEQAAQQBIIgsbai8AACERIAUgBUEKQQ4gCxtqLwAAOwAOIAUgETsACiAMIAUgDCAFIAYoAgAoAgARAABBAEgiCxsvAAAhESAFIAUgDCALGy8AADsAAiAFIBE7AAAgBUEIQQQgEyAHIAYoAgAoAgARAABBAEgiCxtqLwAAIREgBSAFQQRBCCALG2ovAAA7AAggBSAROwAEIAVBCkEGIA8gAiAGKAIAKAIAEQAAQQBIIgsbai8AACERIAUgBUEGQQogCxtqLwAAOwAKIAUgETsABiAFQRBBDCANIBAgBigCACgCABEAAEEASCING2ovAAAhCyAFIAVBDEEQIA0bai8AADsAECAFIAs7AAwgBUEGQQQgAiAHIAYoAgAoAgARAABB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aigAADYAGCAFIBE2ABQgBiAFIAYgBSAHKAIAKAIAEQAAQQBIIgsbKAAAIREgBSAFIAYgCxsoAAA2AAggBSARNgAAIAVBDEEEIAIgDCAHKAIAKAIAEQAAQQBIIgsbaigAACERIAUgBUEEQQwgCxtqKAAANgAMIAUgETYABCAFQRRBECAPIBMgBygCACgCABEAAEEASCILG2ooAAAhESAFIAVBEEEUIAsbaigAADYAFCAFIBE2ABAgBUEgQRwgDSAJIAcoAgAoAgARAABBAEgiCxtqKAAAIREgBSAFQRxBICALG2ooAAA2ACAgBSARNgAcIAVBEEEEIBMgDCAHKAIAKAIAEQAAQQBIIgsbaigAACERIAUgBUEEQRAgCxtqKAAANgAQIAUgETYABCAFQRhBDCAQIAIgBygCACgCABEAAEEASCILG2ooAAAhESAFIAVBDEEYIAsbaigAADYAGCAFIBE2AAwgBUEcQRQgCSAPIAcoAgAoAgARAABBAEgiCxtqKAAAIREgBSAFQRRBHCALG2ooAAA2ABwgBSARNgAUIAwgBSAMIAUgBygCACgCABEAAEEASCILGygAACERIAUgBSAMIAsbKAAANgAEIAUgETYAACAFQRBBCCATIAYgBygCACgCABEAAEEASCILG2ooAAAhESAFIAVBCEEQIAsbaigAADYAECAFIBE2AAggBUEUQQwgDyACIAcoAgAoAgARAABBAEgiCxtqKAAAIREgBSAFQQxBFCALG2ooAAA2ABQgBSARNgAMIAVBIEEYIA0gECAHKAIAKAIAEQAAQQBIIg0baigAACELIAUgBUEYQSAgDRtqKAAANgAgIAUgCzYAGCAFQQxBCCACIAYgBygCACgCABEAAEEASCING2ooAAAhCyAFIAVBCEEMIA0baigAADYADCAFIAs2AAggBUEUQRAgDyATIAcoAgAoAgARAABBAEgiDRtqKAAAIQsgBSAFQRBBFCANG2ooAAA2ABQgBSALNgAQIAVBHEEYIAkgECAHKAIAKAIAEQAAQQBIIgkbaigAACENIAUgBUEYQRwgCRtqKAAANgAcIAUgDTYAGCAFQQhBBCAGIAwgBygCACgCABEAAEEASCIGG2ooAAAhCSAFIAVBBEEIIAYbaigAADYACCAFIAk2AAQgBUEQQQwgEyACIAcoAgAoAgARAABBAEgiAhtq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fyADRQ0DGiABIARqMQAADAMLIAEgBGozAABCgAJ8DAILIAEgBGo1AAAMAQsgASAEaikAAAshByAAIAY2AiAgACACNgIcIAAgBzcDAEEAIQQgAEEANgIUIAAgByAIIAMbIgc3AwggAEKAgAggByAHQoCACFobPgIQCyAEC5IGAQV/IABBCGsiASAAQQRrKAIAIgNBeHEiAGohAgJAAkAgA0EBcQ0AIANBAnFFDQEgASgCACIDIABqIQAgASADayIBQfTXwAAoAgBGBEAgAigCBEEDcUEDRw0BQezXwAAgADYCACACIAIoAgRBfnE2AgQgASAAQQFyNgIEIAIgADYCAA8LIAEgAxAsCwJAAkACQAJAAkAgAigCBCIDQQJxRQRAIAJB+NfAACgCAEYNAiACQfTXwAAoAgBGDQMgAiADQXhxIgIQLCABIAAgAmoiAEEBcjYCBCAAIAFqIAA2AgAgAUH018AAKAIARw0BQezXwAAgADYCAA8LIAIgA0F+cTYCBCABIABBAXI2AgQgACABaiAANgIACyAAQYACSQ0CIAEgABAvQQAhAUGM2MAAQYzYwAAoAgBBAWsiADYCACAADQRB1NXAACgCACIABEADQCABQQFqIQEgACgCCCIADQALC0GM2MAAQf8fIAEgAUH/H00bNgIADwtB+NfAACABNgIAQfDXwABB8NfAACgCACAAaiIANgIAIAEgAEEBcjYCBEH018AAKAIAIAFGBEBB7NfAAEEANgIAQfTXwABBADYCAAsgAEGE2MAAKAIAIgNNDQNB+NfAACgCACICRQ0DQQAhAEHw18AAKAIAIgRBKUkNAkHM1cAAIQEDQCACIAEoAgAiBU8EQCACIAUgASgCBGpJDQQLIAEoAgghAQwACwALQfTXwAAgATYCAEHs18AAQezXwAAoAgAgAGoiADYCACABIABBAXI2AgQgACABaiAANgIADwsCf0Hk18AAKAIAIgJBASAAQQN2dCIDcUUEQEHk18AAIAIgA3I2AgAgAEH4AXFB3NXAAGoiAAwBCyAAQfgBcSICQdzVwABqIQAgAkHk1cAAaigCAAshAiAAIAE2AgggAiABNgIMIAEgADYCDCABIAI2AggPC0HU1cAAKAIAIgEEQANAIABBAWohACABKAIIIgENAAsLQYzYwABB/x8gACAAQf8fTRs2AgAgAyAETw0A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IANBgIAETQRAIAAgAEGI7AFqIgE2AvzrASABIANqIQNBAAwBCyAAIAEgBWoiASADayICQeD/A2oiBCACIAYbNgL86wEgAyAEakGAgARrIAEgBhshA0ECCzYChOwBIAAgAzYCgOwBC6QBAQJ/IANBCE8EQCAAIAAgA0EDdiIDQQR0IgVqIAAgA0EcbCIGaiADIAQQPyEAIAEgASAFaiABIAZqIAMgBBA/IQEgAiACIAVqIAIgBmogAyAEED8hAgsgACABIAQoAgAoAgAoAgARAAAiAyAAIAIgBCgCACgCACgCABEAAHNBAE4EfyACIAEgASACIAQoAgAoAgAoAgARAAAgA3NBAEgbBSAACwukAQECfyADQQhPBEAgACAAIANBA3YiA0ECdCIFaiAAIANBB2wiBmogAyAEEEAhACABIAEgBWogASAGaiADIAQQQCEBIAIgAiAFaiACIAZqIAMgBBBAIQILIAAgASAEKAIAKAIAKAIAEQAAIgMgACACIAQoAgAoAgAoAgARAABzQQBOBH8gAiABIAEgAiAEKAIAKAIAKAIAEQAAIANzQQBIGwUgAAsLpAEBAn8gA0EITwRAIAAgACADQQN2IgNBBXQiBWogACADQThsIgZqIAMgBBBBIQAgASABIAVqIAEgBmogAyAEEEEhASACIAIgBWogAiAGaiADIAQQQSECCyAAIAEgBCgCACgCACgCABEAACIDIAAgAiAEKAIAKAIAKAIAEQAAc0EATgR/IAIgASABIAIgBCgCACgCACgCABEAACADc0EASBsFIAALC6UBAQJ/IANBCE8EQCAAIAAgA0EDdiIDQQZ0IgVqIAAgA0HwAGwiBmogAyAEEEIhACABIAEgBWogASAGaiADIAQQQiEBIAIgAiAFaiACIAZqIAMgBBBCIQILIAAgASAEKAIAKAIAKAIAEQAAIgMgACACIAQoAgAoAgAoAgARAABzQQBOBH8gAiABIAEgAiAEKAIAKAIAKAIAEQAAIANzQQBIGwUgAAsLpAEBAn8gA0EITwRAIAAgACADQXhxIgVqIAAgA0EDdiIDQQ5sIgZqIAMgBBBDIQAgASABIAVqIAEgBmogAyAEEEMhASACIAIgBWogAiAGaiADIAQQQyECCyAAIAEgBCgCACgCACgCABEAACIDIAAgAiAEKAIAKAIAKAIAEQAAc0EATgR/IAIgASABIAIgBCgCACgCACgCABEAACADc0EASBsFIAALC7kBAgN/An4jAEEwayICJAAgASgCAEGAgICAeEYEQCABKAIMIAJBFGoiBEEANgIAIAJCgICAgBA3AgwoAgAiAykCACEFIAMpAgghBiACIAMpAhA3AiggAiAGNwIgIAIgBTcCGCACQQxqQdS2wAAgAkEYahAjGiACQQhqIAQoAgAiAzYCACACIAIpAgwiBTcDACABQQhqIAM2AgAgASAFNwIACyAAQcS4wAA2AgQgACABNgIAIAJBMGokAAsDAAALAwAAC70DAgR/AW8jAEEgayIDJAAgA0EANgIIIANCgICAgBA3AgAgA0GAgMAANgIQIANCoICAgA43AhQgAyADNgIMIANBDGohAiMAQTBrIgEkAAJ/AkACQAJAAkBBASAAKAIAIgRBgICAgHhzIARBAE4bQQFrDgMBAgMACyACKAIAQcmVwABBIiACKAIEKAIMEQEADAMLIAEgADYCDCABIAFBDGqtQoCAgIAQhDcDECACKAIAIAIoAgQgAUIBNwIkIAFBATYCHCABQYCWwAA2AhggASABQRBqNgIgIAFBGGoQIwwCCyACKAIAQYiWwABBFCACKAIEKAIMEQEADAELIAEgAEEEajYCDCABIAFBDGqtQoCAgIAghDcDECACKAIAIAIoAgQgAUIBNwIkIAFBATYCHCABQcyWwAA2AhggASABQRBqNgIgIAFBGGoQIwsgAUEwaiQARQRAIAMoAgAhASADKAIEIgIgAygCCBAEIQUQLSIEIAUmASABBEAgAiABEFgLIAAoAgAiAUEASCABRXJFBEAgACgCBCABEFgLIANBIGokACAEDwtBqIDAAEE3IANBH2pBmIDAAEGMk8AAEEwAC6ABAQR/AkAgACgCACIDKAIADQAgASACEIoBIQEgACgCBCgCACABEH8hAEG01MAAKAIAIQVBsNTAACgCACECQbDUwABCADcCACACQQFGBEAgA0EEaiEEAkAgAygCAEUNACAEKAIAIgZBhAhJDQAgBhBTCyADQQE2AgAgBCAFNgIACyABQYQITwRAIAEQUwsgAkEBRiAAQYQISXINACAAEFMLC40BAQR/IwBBEGsiAiQAAn9BASABKAIAIgNBJyABKAIEIgUoAhAiAREAAA0AGiACIAAoAgBBgQIQIAJAIAIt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IAFrIA4oAgwRAQANACALQSIgDxEAACENCyAKQRBqJAAgDQsbACABIAAoAgAiAEEEaigCACAAQQhqKAIAECELHwAgAEUEQEG0mMAAQTIQmQEACyAAIAIgASgCEBEAAAtMAQN/AkAgAkUNAANAIAAtAAAiBCABLQAAIgVGBEAgAEEBaiEAIAFBAWohASACQQFrIgINAQwCCwsgBCAFayEDCyADQQBKIANBAEhrCxUAIAFBCU8EQCABIAAQKg8LIAAQEAtBACAABEAgACABEJ0BAAsjAEEgayIAJAAgAEEANgIYIABBATYCDCAAQei4wAA2AgggAEIENwIQIABBCGogAhBwAAsfACAAQQhqQfi1wAApAgA3AgAgAEHwtcAAKQIANwIACx8AIABBCGpBiLbAACkCADcCACAAQYC2wAApAgA3AgALEwAgAgRAIAAgASAC/AoAAAsgAAsSACACBEAgACABIAL8CwALIAALFgEBbyAAIAEQByECEC0iACACJgEgAAsQACAAQQRrIgAgACgCABBYCxYAIAAoAgAgASACIAAoAgQoAgwRAQALEgAgAEUEQEEADwsgACgCqNUBC58HAQN/IwBB8ABrIgUkACAFIAM2AgwgBSACNgIIAn8CQAJAAkACQCABQYECTwRAQf0BIQYDQCAAIAZqIgdBA2osAABBv39KDQMgB0ECaiwAAEG/f0oNAiAHQQFqLAAAQb9/Sg0EIAcsAABBv39KDQUgBkEEayIGQX1HDQALQQAhBgwECyAFIAE2AhQgBSAANgIQQQEMBAsgBkECaiEGDAILIAZBA2ohBgwBCyAGQQFqIQYLIAUgADYCECAFIAY2AhRBBUEAIAEgBksiBhshB0GXw8AAQQEgBhsLIQYgBSAHNgIcIAUgBjYCGAJAAkAgBSABIAJPBH8gASADTw0BIAMFIAILNgIoIAVBAzYCNCAFQeDEwAA2AjAgBUIDNwI8IAUgBUEYaq1CgICAgJAIhDcDWCAFIAVBEGqtQoCAgICQCIQ3A1AgBSAFQShqrUKAgICAkAaENwNIDAELIAIgA00EQCACRSABIAJNckUEQCAFQQxqIAVBCGogACACaiwAAEG/f0obKAIAIQMLIAUgAzYCIAJ/AkACQCABIANNDQBBACEHAkAgA0UNAANAIAAgA2osAABBv39KBEAgAyEHDAILIANBAWsiAw0ACwsgASAHRg0AAkACQCAAIAdqIgIsAAAiA0EASARAIAItAAFBP3EhACADQR9xIQEgA0FfSw0BIAFBBnQgAHIhBgwCCyAFIANB/wFxNgIkQQEMBAsgAi0AAkE/cSAAQQZ0ciEAIANBcEkEQCAAIAFBDHRyIQYMAQsgAUESdEGAgPAAcSACLQADQT9xIABBBnRyciIGQYCAxABGDQELIAUgBjYCJCAGQYABTw0BQQEMAgsgBBCVAQALQQIgBkGAEEkNABpBA0EEIAZBgIAESRsLIQAgBSAHNgIoIAUgACAHajYCLCAFQQU2AjQgBUGgxMAANgIwIAVCBTcCPCAFIAVBGGqtQoCAgICQCIQ3A2ggBSAFQRBqrUKAgICAkAiENwNgIAUgBUEoaq1CgICAgKAIhDcDWCAFIAVBJGqtQoCAgICwCIQ3A1AgBSAFQSBqrUKAgICAkAaENwNIDAELIAVBBDYCNCAFQcDDwAA2AjAgBUIENwI8IAUgBUEYaq1CgICAgJAIhDcDYCAFIAVBEGqtQoCAgICQCIQ3A1ggBSAFQQxqrUKAgICAkAaENwNQIAUgBUEIaq1CgICAgJAGhDcDSAsgBSAFQcgAajYCOCAFQTBqIAQQcAALFAAgACgCACABIAAoAgQoAgwRAAALFAIBbwF/EAIhABAtIgEgACYBIAELFgBBtNTAACAANgIAQbDUwABBATYCAAsRACABIAAoAgAgACgCBBCMAQsTACAAQbS3wAA2AgQgACABNgIACxAAIAEgACgCACAAKAIEECELDgBB/MbAAEErIAAQaAALCwAgACgCACABEDALDgAgAUHUlMAAQQUQjAELDQBB5pjAAEEbEJkBAAsJACAAIAEQBQALDgBBgZnAAEHPABCZAQAL5AEBBH8gACgCACIABEACQCAAKAKQ6wENACAAKAKE6wEhAyAAKAKA6wEhASAAKAKY6wEQViAAQQA2AqjrASAAQgA3A5jrAQJAIAAoAsDrASICRQ0AIAEEQCADIAIgARECAAwBCyACEIsBCyAAQQA2AsDrASAAKAKs6wEiAgRAAkACQAJAIAIoAgAiBARAIAFFDQEgAyAEIAERAgAgAyACIAERAgAMAwsgAUUNASADIAIgARECAAwCCyAEEIsBCyACEIsBCyAAQQA2AqzrAQsgAQRAIAMgACABEQIADAELIAAQiwELCwsMACAAIAEpAgA3AwALGQAgACABQZDYwAAoAgAiAEEwIAAbEQIAAAsNACAAQfTAwAAgARAjCw0AIAFBjtTAAEEYECELCAAgAEGIf0sLCQAgAEEANgIAC0wBAX8jAEEwayIBJAAgAUEBNgIMIAFB+MTAADYCCCABQgE3AhQgASABQS9qrUKAgICAwAiENwMgIAEgAUEgajYCECABQQhqIAAQcAALC+JSEwBBgIDAAAsVAwAAAAwAAAAEAAAABAAAAAUAAAAGAEGggMAAC5AdAQAAAAcAAABhIERpc3BsYXkgaW1wbGVtZW50YXRpb24gcmV0dXJuZWQgYW4gZXJyb3IgdW5leHBlY3RlZGx5T3BlcmF0aW9uIG1hZGUgbm8gcHJvZ3Jlc3Mgb3ZlciBtdWx0aXBsZSBjYWxscywgZHVlIHRvIGlucHV0IGJlaW5nIGVtcHR5AEFsbG9jYXRpb24gZXJyb3IgOiBub3QgZW5vdWdoIG1lbW9yeQBDb250ZXh0IHNob3VsZCBiZSBpbml0IGZpcnN0AFNyYyBzaXplIGlzIGluY29ycmVjdABVbnN1cHBvcnRlZCBjb21iaW5hdGlvbiBvZiBwYXJhbWV0ZXJzAGxpYnJhcnkvY29yZS9zcmMvc2xpY2Uvc29ydC9zaGFyZWQvc21hbGxzb3J0LnJzAEM6XFVzZXJzXGhlaW1laVwuY2FyZ29ccmVnaXN0cnlcc3JjXHJzcHJveHkuY24tZTNkZTAzOWIyNTU0YzgzN1x3YXNtLWJpbmRnZW4tMC4yLjEyMlxzcmNcY29udmVydFxzbGljZXMucnMAQzpcVXNlcnNcaGVpbWVpXC5jYXJnb1xyZWdpc3RyeVxzcmNccnNwcm94eS5jbi1lM2RlMDM5YjI1NTRjODM3XHpzdGQtc3lzLTIuMC4xNit6c3RkLjEuNS43XHNyY1x3YXNtX3NoaW0ucnMAQzpcVXNlcnNcaGVpbWVpXC5ydXN0dXBcdG9vbGNoYWluc1xzdGFibGUteDg2XzY0LXBjLXdpbmRvd3MtbXN2Y1xsaWIvcnVzdGxpYi9zcmMvcnVzdFxsaWJyYXJ5L2FsbG9jL3NyYy9zdHJpbmcucnMAQzpcVXNlcnNcaGVpbWVpXC5jYXJnb1xyZWdpc3RyeVxzcmNccnNwcm94eS5jbi1lM2RlMDM5YjI1NTRjODM3XHdhc20tYmluZGdlbi0wLjIuMTIyXHNyY1xleHRlcm5yZWYucnMAc3JjXGNvcmUucnMAbGlicmFyeS9jb3JlL3NyYy91bmljb2RlL3ByaW50YWJsZS5ycwBDOlxVc2Vyc1xoZWltZWlcLnJ1c3R1cFx0b29sY2hhaW5zXHN0YWJsZS14ODZfNjQtcGMtd2luZG93cy1tc3ZjXGxpYi9ydXN0bGliL3NyYy9ydXN0XGxpYnJhcnkvYWxsb2Mvc3JjL3NsaWNlLnJzAGxpYnJhcnkvY29yZS9zcmMvZm10L21vZC5ycwBDOlxVc2Vyc1xoZWltZWlcLnJ1c3R1cFx0b29sY2hhaW5zXHN0YWJsZS14ODZfNjQtcGMtd2luZG93cy1tc3ZjXGxpYi9ydXN0bGliL3NyYy9ydXN0XGxpYnJhcnkvYWxsb2Mvc3JjL3Jhd192ZWMvbW9kLnJzAC9ydXN0Yy9lZDYxZTdkN2UyNDI0OTRmYjcwNTdmMjY1NzMwMGQ5ZTc3YmI0ZmNiL2xpYnJhcnkvYWxsb2Mvc3JjL3Jhd192ZWMvbW9kLnJzAC9ydXN0L2RlcHMvZGxtYWxsb2MtMC4yLjEwL3NyYy9kbG1hbGxvYy5ycwBsaWJyYXJ5L3N0ZC9zcmMvYWxsb2MucnMAQzpcVXNlcnNcaGVpbWVpXC5jYXJnb1xyZWdpc3RyeVxzcmNccnNwcm94eS5jbi1lM2RlMDM5YjI1NTRjODM3XHpzdGQtc2FmZS03LjIuNFxzcmNcbGliLnJzAENhbm5vdCBjcmVhdGUgRGljdGlvbmFyeSBmcm9tIHByb3ZpZGVkIHNhbXBsZXMAVW5rbm93biBmcmFtZSBkZXNjcmlwdG9yAFVuc3VwcG9ydGVkIGZyYW1lIHBhcmFtZXRlcgBVbnN1cHBvcnRlZCBwYXJhbWV0ZXIAT3BlcmF0aW9uIG9uIE5VTEwgZGVzdGluYXRpb24gYnVmZmVyAEhlYWRlciBvZiBMaXRlcmFscycgYmxvY2sgZG9lc24ndCByZXNwZWN0IGZvcm1hdCBzcGVjaWZpY2F0aW9uAFJlc3RvcmVkIGRhdGEgZG9lc24ndCBtYXRjaCBjaGVja3N1bQBPcGVyYXRpb24gbWFkZSBubyBwcm9ncmVzcyBvdmVyIG11bHRpcGxlIGNhbGxzLCBkdWUgdG8gb3V0cHV0IGJ1ZmZlciBiZWluZyBmdWxsAERlc3RpbmF0aW9uIGJ1ZmZlciBpcyB0b28gc21hbGwAU3BlY2lmaWVkIG1heFN5bWJvbFZhbHVlIGlzIHRvbyBzbWFsbABUaGlzIG1vZGUgY2Fubm90IGdlbmVyYXRlIGFuIHVuY29tcHJlc3NlZCBibG9jawB3b3JrU3BhY2UgYnVmZmVyIGlzIG5vdCBsYXJnZSBlbm91Z2gARGljdGlvbmFyeSBtaXNtYXRjaABEZXN0aW5hdGlvbiBidWZmZXIgaXMgd3JvbmcAU291cmNlIGJ1ZmZlciBpcyB3cm9uZwBBbiBJL08gZXJyb3Igb2NjdXJyZWQgd2hlbiByZWFkaW5nL3NlZWtpbmcARnJhbWUgcmVxdWlyZXMgdG9vIG11Y2ggbWVtb3J5IGZvciBkZWNvZGluZwBGcmFtZSBpbmRleCBpcyB0b28gbGFyZ2UAVW5zdXBwb3J0ZWQgbWF4IFN5bWJvbCBWYWx1ZSA6IHRvbyBsYXJnZQBPcGVyYXRpb24gbm90IGF1dGhvcml6ZWQgYXQgY3VycmVudCBwcm9jZXNzaW5nIHN0YWdlAEJsb2NrLWxldmVsIGV4dGVybmFsIHNlcXVlbmNlIHByb2R1Y2VyIHJldHVybmVkIGFuIGVycm9yIGNvZGUAVW5zcGVjaWZpZWQgZXJyb3IgY29kZQBQYXJhbWV0ZXIgaXMgb3V0IG9mIGJvdW5kAEV4dGVybmFsIHNlcXVlbmNlcyBhcmUgbm90IHZhbGlkAHRhYmxlTG9nIHJlcXVpcmVzIHRvbyBtdWNoIG1lbW9yeSA6IHVuc3VwcG9ydGVkAFZlcnNpb24gbm90IHN1cHBvcnRlZABEaWN0aW9uYXJ5IGlzIGNvcnJ1cHRlZABObyBlcnJvciBkZXRlY3RlZABEYXRhIGNvcnJ1cHRpb24gZGV0ZWN0ZWQAcGxlZGdlZCBidWZmZXIgc3RhYmlsaXR5IGNvbmRpdGlvbiBpcyBub3QgcmVzcGVjdGVkAEVycm9yIChnZW5lcmljKQAALQIQAHEAAAAFCwAADgAAAAAAAAAIAAAABAAAAAgAAAAJAAAAAAAAAAgAAAAEAAAACAAAAAkAAAAAAAAABAAAAAQAAAAKAAAACwAAAAAAAAAEAAAABAAAAAoAAAALAAAABQMQAAsAAABqAAAAIgAAAAUDEAALAAAANQAAABUAAAAMAAAADAAAAAQAAAANAAAAZGVmYXVsdCBkZWNvbXByZXNzb3IgbGltaXRzIGFyZSB2YWxpZAAAAAUDEAALAAAAJgAAAA4AAABFcnJvcgAAAMQDEAB2AAAAKgIAABEAAABJbnZhbGlkT3V0cHV0Q2h1bmtTaXplAAAAAAAABAAAAAQAAAAOAAAARGVjb2RlclRydW5jYXRlZElucHV0AAAAAAAAAAQAAAAEAAAADwAAAFRyYWlsaW5nQnl0ZXNvdXRwdXRfY2h1bmtfc2l6ZSBtdXN0IGJlIG5vbi16ZXJvenN0ZCBkZWNvZGUgZmFpbGVkOiAA6woQABQAAAB0cnVuY2F0ZWQgenN0ZCBpbnB1dHVuc3VwcG9ydGVkIHRyYWlsaW5nIGJ5dGVzIGFmdGVyIHpzdGQgZnJhbWU6IAAAABwLEAAtAAAAYXR0ZW1wdGVkIHRvIHRha2Ugb3duZXJzaGlwIG9mIFJ1c3QgdmFsdWUgd2hpbGUgaXQgd2FzIGJvcnJvd2VkADcDEABwAAAAvQEAAB0AAABhc3NlcnRpb24gZmFpbGVkOiBzZWxmLnBvcyA8PSBzZWxmLmRzdC5jYXBhY2l0eSgpAAAA0AQQAFoAAAAoBwAACQAAAEdpdmVuIHBvc2l0aW9uIG91dHNpZGUgb2YgdGhlIGJ1ZmZlciBib3VuZHMu0AQQAFoAAAA8BwAADQAAAFYBEABqAAAALQEAAA4AAABjbG9zdXJlIGludm9rZWQgcmVjdXJzaXZlbHkgb3IgYWZ0ZXIgYmVpbmcgZHJvcHBlZG51bGwgcG9pbnRlciBwYXNzZWQgdG8gcnVzdHJlY3Vyc2l2ZSB1c2Ugb2YgYW4gb2JqZWN0IGRldGVjdGVkIHdoaWNoIHdvdWxkIGxlYWQgdG8gdW5zYWZlIGFsaWFzaW5nIGluIHJ1c3SfAhAAZQAAAIQAAAARAAAAnwIQAGUAAACSAAAAEQAAAAAAAAAEAAAABAAAACwAAAAAAAAABAAAAAQAAAAtAAAAVXRmOEVycm9ydmFsaWRfdXBfdG9lcnJvcl9sZW5Ob25lAAAAAAAAAAQAAAAEAAAALgAAAFNvbWUAAAAACAAAAAQAAAAvAAAAYmFkIGVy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UB8GBoDVKwU+IQFwLQMaBAKBQB8ROgUBgdAqgNYrBAGB4ID3KUwECgQCgxFETD2AwjwGAQRVBRs0AoEOLARkDFYKgK44HQ0sBAkHAg4GgJqD2AQRAw0DdwRfBgwEAQ8MBDgICgYoCCwEAj6BVAwdAwoFOAccBgkHgPqEBgABAwUFBgYCBwYIBwkRChwLGQwaDRAODA8EEAMSEhMJFgEXBBgBGQMaBxsBHAIfFiADKwMtCy4BMAQxAjIBpwSpAqoEqwj6AvsF/QL+A/8JrXh5i42iMFdYi4yQHN0OD0tM+/wuLz9cXV/ihI2OkZKpsbq7xcbJyt7k5f8ABBESKTE0Nzo7PUlKXYSOkqmxtLq7xsrOz+TlAAQNDhESKTE0OjtFRklKXmRlhJGbncnOzw0RKTo7RUlXW1xeX2RljZGptLq7xcnf5OXwDRFFSWRlgISyvL6/1dfw8YOFi6Smvr/Fx8/a20iYvc3Gzs9JTk9XWV5fiY6Psba3v8HGx9cRFhdbXPb3/v+AbXHe3w4fbm8cHV99fq6vTbu8FhceH0ZHTk9YWlxefn+1xdTV3PDx9XJzj3R1liYuL6evt7/Hz9ffmgBAl5gwjx/Oz9LUzv9OT1pbBwgPECcv7u9ubzc9P0JFkJFTZ3XIydDR2Nnn/v8AIF8igt8EgkQIGwQGEYGsDoCrBR8IgRwDGQgBBC8ENAQHAwEHBgcRClAPEgdVBwMEHAoJAwgDBwMCAwMDDAQFAwsGAQ4VBU4HGwdXBwIGFwxQBEMDLQMBBBEGDww6BB0lXyBtBGolgMgFgrADGgaC/QNZBxYJGAkUDBQMagYKBhoGWQcrBUYKLAQMBAEDMQssBBoGCwOArAYKBi8xgPQIPAMPAz4FOAgrBYL/ERgILxEtAyEPIQ+AjASCmhYLFYiUBS8FOwcCDhgJgL4idAyA1hqBEAWA4QnyngM3CYFcFIC4CIDdFTsDCgY4CEYIDAZ0Cx4DWgRZCYCDGBwKFglMBICKBqukDBcEMaEEgdomBwwFBYCmEIH1BwEgKgZMBICNBIC+AxsDDw0AAAARAxAAJQAAABoAAAA2AAAAEQMQACUAAAAKAAAAKwAAAC4uUmVmQ2VsbCBhbHJlYWR5IGJvcnJvd2VkICAgIABBrNTAAAsBBADNAQlwcm9kdWNlcnMCCGxhbmd1YWdlAQRSdXN0AAxwcm9jZXNzZWQtYnkEBXJ1c3RjHTEuOTEuMSAoZWQ2MWU3ZDdlIDIwMjUtMTEtMDcpBWNsYW5nVjIyLjEuOCAoaHR0cHM6Ly9naXRodWIuY29tL2xsdm0vbGx2bS1wcm9qZWN0IGNhNzkzM2U0N2QzYTM0NTFkODFlNzJhYzE3NGRjYjVhYTI4YjU5ZDEpBndhbHJ1cwYwLjI2LjQMd2FzbS1iaW5kZ2VuBzAuMi4xMjIAnQEPdGFyZ2V0X2ZlYXR1cmVzCSsPbXV0YWJsZS1nbG9iYWxzKxNub250cmFwcGluZy1mcHRvaW50KwdzaW1kMTI4KwtidWxrLW1lbW9yeSsIc2lnbi1leHQrD3JlZmVyZW5jZS10eXBlcysKbXVsdGl2YWx1ZSsPYnVsay1tZW1vcnktb3B0KxZjYWxsLWluZGlyZWN0LW92ZXJsb25n");
var zstd_bg_wasm_default = buffer;

// ../../external/egs-core/packages/loaders/splat-loader/zstd/index.ts
var initdDeferred;
var WasmImportMap = {
  "./zstd_bg.js": zstd_exports
};
var WASM_INSTANCE;
var WASM_MODULE;
async function init() {
  if (initdDeferred) {
    return initdDeferred.promise;
  }
  initdDeferred = deferred();
  if (WASM_MODULE) {
    WASM_INSTANCE = await WebAssembly.instantiate(WASM_MODULE, WasmImportMap);
  } else {
    const { instance, module } = await WebAssembly.instantiate(zstd_bg_wasm_default, WasmImportMap);
    WASM_INSTANCE = instance;
    WASM_MODULE = module;
  }
  setWasmModule(WASM_INSTANCE.exports);
  initdDeferred.resolve();
}
async function createZstdDecompressor(outputChunkSize = 64 * 1024) {
  await init();
  return ZstdDecompressor.withOutputChunkSize(outputChunkSize);
}

// ../../external/egs-core/packages/loaders/splat-loader/file/spz.ts
var SPZ_MAGIC = 1347635022;
var SPZ_VERSION = 4;
var SPZ_LEGACY_VERSION = 3;
var FLAG_ANTIALIASED = 1;
var MAX_SAFE_STREAM_SIZE = BigInt(Number.MAX_SAFE_INTEGER);
var STREAM_CHUNK_BYTE_LENGTH2 = 128 * 1024;
var COLOR_SCALE = SH_C0 / 0.15;
var rotation = new Array(4);
var SH_SCALE1 = 1 << 3;
var SH_SCALE2 = 1 << 4;
var SCALE_LUT = new Float32Array(256);
var COLOR_LUT = new Float32Array(256);
for (let i2 = 0; i2 < 256; i2++) {
  SCALE_LUT[i2] = Math.exp(i2 / 16 - 10);
  COLOR_LUT[i2] = (i2 / 255 - 0.5) * COLOR_SCALE + 0.5;
}
async function decodeAttributes(cursor, data, blockOffset, version, counts, shCounts, fractionalBits) {
  const isF16 = version < 2;
  const useSmallestThreeQuat = version >= 3;
  const fractionInv = 1 / (1 << fractionalBits);
  const setCenter = data.setCenter.bind(data);
  const setAlpha = data.setAlpha.bind(data);
  const setColor = data.setColor.bind(data);
  const setScale = data.setScale.bind(data);
  const setQuat = data.setQuat.bind(data);
  const setShN = data.setShN.bind(data);
  const shN = new Array(shCounts).fill(0);
  const decoders = [
    {
      init: () => [counts, isF16 ? 6 : 9],
      decode: (offset, counts2, buf) => {
        offset += blockOffset;
        let x2, y, z;
        for (let i2 = 0; i2 < counts2; i2++) {
          if (isF16) {
            const o = i2 * 6;
            x2 = fromHalf(buf[o + 1] << 8 | buf[o]);
            y = fromHalf(buf[o + 3] << 8 | buf[o + 2]);
            z = fromHalf(buf[o + 5] << 8 | buf[o + 4]);
          } else {
            const o = i2 * 9;
            x2 = ((buf[o + 2] << 24 | buf[o + 1] << 16 | buf[o] << 8) >> 8) * fractionInv;
            y = ((buf[o + 5] << 24 | buf[o + 4] << 16 | buf[o + 3] << 8) >> 8) * fractionInv;
            z = ((buf[o + 8] << 24 | buf[o + 7] << 16 | buf[o + 6] << 8) >> 8) * fractionInv;
          }
          setCenter(offset + i2, x2, y, z);
        }
      }
    },
    {
      init: () => [counts, 1],
      decode: (offset, counts2, buf) => {
        offset += blockOffset;
        for (let i2 = 0; i2 < counts2; i2++) {
          setAlpha(offset + i2, buf[i2] / 255);
        }
      }
    },
    {
      init: () => [counts, 3],
      decode: (offset, counts2, buf) => {
        offset += blockOffset;
        for (let i2 = 0; i2 < counts2; i2++) {
          const o = i2 * 3;
          setColor(offset + i2, COLOR_LUT[buf[o]], COLOR_LUT[buf[o + 1]], COLOR_LUT[buf[o + 2]]);
        }
      }
    },
    {
      init: () => [counts, 3],
      decode: (offset, counts2, buf) => {
        offset += blockOffset;
        for (let i2 = 0; i2 < counts2; i2++) {
          const o = i2 * 3;
          setScale(offset + i2, SCALE_LUT[buf[o]], SCALE_LUT[buf[o + 1]], SCALE_LUT[buf[o + 2]]);
        }
      }
    },
    {
      init: () => [counts, useSmallestThreeQuat ? 4 : 3],
      decode: (offset, counts2, buf) => {
        offset += blockOffset;
        let qx, qy, qz, qw;
        for (let i2 = 0; i2 < counts2; i2++) {
          if (!useSmallestThreeQuat) {
            const o = i2 * 3;
            qx = buf[o] / 127.5 - 1;
            qy = buf[o + 1] / 127.5 - 1;
            qz = buf[o + 2] / 127.5 - 1;
            qw = Math.sqrt(Math.max(0, 1 - qx * qx - qy * qy - qz * qz));
          } else {
            const o = i2 * 4;
            const packed = buf[o] | buf[o + 1] << 8 | buf[o + 2] << 16 | buf[o + 3] << 24;
            const largest = packed >>> 30;
            let temp = packed;
            let sum = 0;
            for (let j = 3; j >= 0; j--) {
              if (j === largest) {
                continue;
              }
              const mag = temp & 511;
              const sign = temp >>> 9 & 1;
              temp >>>= 10;
              const v = Math.SQRT1_2 * (mag / 511) * (sign ? -1 : 1);
              rotation[j] = v;
              sum += v * v;
            }
            rotation[largest] = Math.sqrt(1 - sum);
            qx = rotation[0];
            qy = rotation[1];
            qz = rotation[2];
            qw = rotation[3];
          }
          setQuat(offset + i2, qx, qy, qz, qw);
        }
      }
    }
  ];
  if (shCounts > 0) {
    decoders.push({
      init: () => [counts, shCounts],
      decode: (offset, counts2, buf) => {
        offset += blockOffset;
        for (let i2 = 0; i2 < counts2; i2++) {
          const o = i2 * shCounts;
          for (let j = 0; j < shCounts; j++) {
            shN[j] = (buf[o + j] - 128) / 128;
          }
          setShN(offset + i2, shN);
        }
      }
    });
  }
  await new StreamChunkDecoder(cursor).decode(decoders);
}
async function pipeZstdStream(cursor, writer2, compressedSize, uncompressedSize, streamIndex) {
  const decompressor = await createZstdDecompressor(STREAM_CHUNK_BYTE_LENGTH2);
  let produced = 0;
  const writeOutputs = async (chunks) => {
    for (const chunk of chunks) {
      produced += chunk.byteLength;
      if (produced > uncompressedSize) {
        throw new Error(`Invalid SPZ v4 decompressed size at index ${streamIndex}`);
      }
      await writer2.write(chunk);
    }
  };
  try {
    await cursor.readChunks(compressedSize, async (chunk) => {
      await writeOutputs(decompressor.feed(chunk));
    });
    await writeOutputs(decompressor.finish());
  } finally {
    decompressor.free();
  }
  if (produced !== uncompressedSize) {
    throw new Error(`Invalid SPZ v4 decompressed size at index ${streamIndex}`);
  }
}
var SpzFile = class {
  async readStream(stream, data) {
    const cursor = new ByteStreamCursor(stream);
    const header = await cursor.readExact(32);
    const view = new DataView(header.buffer, header.byteOffset, header.byteLength);
    if (view.getUint32(0, true) !== SPZ_MAGIC) {
      throw new Error("Invalid SPZ file");
    }
    const version = view.getUint32(4, true);
    if (version !== SPZ_VERSION) {
      throw new Error(`Unsupported SPZ version: ${version}`);
    }
    const counts = view.getUint32(8, true);
    const shDegree = view.getUint8(12);
    const shCounts = SH_MAPS[shDegree];
    if (shCounts === void 0) {
      throw new Error(`Unsupported SPZ SH degree: ${shDegree}`);
    }
    const fractionalBits = view.getUint8(13);
    const numStreams = view.getUint8(15);
    const tocByteOffset = view.getUint32(16, true);
    const expectedSizes = [counts * 9, counts, counts * 3, counts * 3, counts * 4];
    if (shDegree > 0) {
      expectedSizes.push(counts * shCounts);
    }
    if (numStreams !== expectedSizes.length) {
      throw new Error(`Invalid SPZ v4 stream count: ${numStreams}`);
    }
    if (tocByteOffset < 32) {
      throw new Error(`Invalid SPZ v4 TOC offset: ${tocByteOffset}`);
    }
    if (tocByteOffset > 32) {
      await cursor.skip(tocByteOffset - 32);
    }
    const toc = await cursor.readExact(numStreams * 16);
    const tocView = new DataView(toc.buffer, toc.byteOffset, toc.byteLength);
    const blockOffset = await data.initBlock(counts, shDegree);
    const attributeStream = new TransformStream();
    const attributeCursor = new ByteStreamCursor(attributeStream.readable);
    const writer2 = attributeStream.writable.getWriter();
    const decodePromise = decodeAttributes(
      attributeCursor,
      data,
      blockOffset,
      version,
      counts,
      shCounts,
      fractionalBits
    );
    const feedPromise = (async () => {
      for (let i2 = 0; i2 < numStreams; i2++) {
        const entryOffset = i2 * 16;
        const compressedSize64 = tocView.getBigUint64(entryOffset, true);
        const uncompressedSize64 = tocView.getBigUint64(entryOffset + 8, true);
        if (compressedSize64 > MAX_SAFE_STREAM_SIZE || uncompressedSize64 > MAX_SAFE_STREAM_SIZE) {
          throw new Error(`SPZ stream size is too large at index ${i2}`);
        }
        const compressedSize = Number(compressedSize64);
        const uncompressedSize = Number(uncompressedSize64);
        if (uncompressedSize !== expectedSizes[i2]) {
          throw new Error(`Invalid SPZ v4 stream size at index ${i2}`);
        }
        await pipeZstdStream(cursor, writer2, compressedSize, uncompressedSize, i2);
      }
      await writer2.close();
    })();
    try {
      await Promise.all([feedPromise, decodePromise]);
    } catch (error) {
      await Promise.allSettled([writer2.abort(error), attributeCursor.cancel(error)]);
      await Promise.allSettled([feedPromise, decodePromise]);
      throw error;
    }
  }
  async readLegacyStream(stream, data) {
    const source = stream.pipeThrough(new self.DecompressionStream("gzip"));
    const cursor = new ByteStreamCursor(source);
    const header = await cursor.readExact(16);
    const view = new DataView(header.buffer, header.byteOffset, header.byteLength);
    if (view.getUint32(0, true) !== SPZ_MAGIC) {
      throw new Error("Invalid SPZ file");
    }
    const version = view.getUint32(4, true);
    if (version < 1 || version > SPZ_LEGACY_VERSION) {
      throw new Error(`Unsupported SPZ version: ${version}`);
    }
    const counts = view.getUint32(8, true);
    const shDegree = view.getUint8(12);
    const shCounts = SH_MAPS[shDegree];
    if (shCounts === void 0) {
      throw new Error(`Unsupported SPZ SH degree: ${shDegree}`);
    }
    const fractionalBits = view.getUint8(13);
    const blockOffset = await data.initBlock(counts, shDegree);
    await decodeAttributes(cursor, data, blockOffset, version, counts, shCounts, fractionalBits);
  }
  async read(stream, _contentLength, data) {
    const [probeStream, dataStream] = stream.tee();
    const cursor = new ByteStreamCursor(probeStream);
    let magicCode;
    try {
      magicCode = await cursor.readUint32(true);
    } catch (error) {
      dataStream.cancel(error).catch(() => {
      });
      throw error;
    } finally {
      cursor.cancel().catch(() => {
      });
    }
    if (magicCode === SPZ_MAGIC) {
      await this.readStream(dataStream, data);
    } else {
      await this.readLegacyStream(dataStream, data);
    }
    data.finishBlock();
  }
  async write(writeStream, data) {
    const compressStream = new self.CompressionStream("gzip");
    const pipePromise = compressStream.readable.pipeTo(writeStream);
    const writer2 = compressStream.writable.getWriter();
    const counts = data.counts;
    const shDegree = data.shDegree;
    const fractionalBits = 12;
    const fraction = 1 << fractionalBits;
    const shCounts = SH_MAPS[shDegree];
    {
      const buffer2 = new Uint8Array(16);
      const header = new DataView(buffer2.buffer);
      header.setUint32(0, SPZ_MAGIC, true);
      header.setUint32(4, SPZ_LEGACY_VERSION, true);
      header.setUint32(8, counts, true);
      header.setUint8(12, shDegree);
      header.setUint8(13, fractionalBits);
      header.setUint8(14, FLAG_ANTIALIASED);
      header.setUint8(15, 0);
      writer2.write(buffer2);
    }
    const single = {
      x: 0,
      y: 0,
      z: 0,
      sx: 0,
      sy: 0,
      sz: 0,
      qx: 0,
      qy: 0,
      qz: 0,
      qw: 0,
      r: 0,
      g: 0,
      b: 0,
      a: 0
    };
    {
      const ItemSize = 9;
      const chunkSize = 4096;
      const chunkCounts = Math.ceil(data.counts / chunkSize);
      for (let i2 = 0; i2 < chunkCounts; i2++) {
        if (writer2.desiredSize <= 0) {
          await writer2.ready;
        }
        const currentChunkSize = Math.min(chunkSize, data.counts - i2 * chunkSize);
        const chunk = new Uint8Array(currentChunkSize * ItemSize);
        const offset = i2 * chunkSize;
        for (let j = 0; j < currentChunkSize; j++) {
          data.getCenter(offset + j, single);
          const o = j * ItemSize;
          const ix = clamp(single.x * fraction, -8388607, 8388607);
          chunk[o + 0] = ix & 255;
          chunk[o + 1] = ix >> 8 & 255;
          chunk[o + 2] = ix >> 16 & 255;
          const iy = clamp(single.y * fraction, -8388607, 8388607);
          chunk[o + 3] = iy & 255;
          chunk[o + 4] = iy >> 8 & 255;
          chunk[o + 5] = iy >> 16 & 255;
          const iz = clamp(single.z * fraction, -8388607, 8388607);
          chunk[o + 6] = iz & 255;
          chunk[o + 7] = iz >> 8 & 255;
          chunk[o + 8] = iz >> 16 & 255;
        }
        writer2.write(chunk);
        await Promise.resolve();
      }
    }
    {
      const chunkSize = 65536;
      const chunkCounts = Math.ceil(data.counts / chunkSize);
      for (let i2 = 0; i2 < chunkCounts; i2++) {
        if (writer2.desiredSize <= 0) {
          await writer2.ready;
        }
        const currentChunkSize = Math.min(chunkSize, data.counts - i2 * chunkSize);
        const chunk = new Uint8Array(currentChunkSize);
        const offset = i2 * chunkSize;
        for (let j = 0; j < currentChunkSize; j++) {
          data.getAlpha(offset + j, single);
          chunk[j] = clamp(Math.round(single.a * 255), 0, 255);
        }
        writer2.write(chunk);
        await Promise.resolve();
      }
    }
    {
      const ItemSize = 3;
      const chunkSize = 16384;
      const chunkCounts = Math.ceil(data.counts / chunkSize);
      for (let i2 = 0; i2 < chunkCounts; i2++) {
        if (writer2.desiredSize <= 0) {
          await writer2.ready;
        }
        const currentChunkSize = Math.min(chunkSize, data.counts - i2 * chunkSize);
        const chunk = new Uint8Array(currentChunkSize * ItemSize);
        const offset = i2 * chunkSize;
        for (let j = 0; j < currentChunkSize; j++) {
          data.getColor(offset + j, single);
          const o = j * ItemSize;
          chunk[o + 0] = clamp(Math.round(((single.r - 0.5) / COLOR_SCALE + 0.5) * 255), 0, 255);
          chunk[o + 1] = clamp(Math.round(((single.g - 0.5) / COLOR_SCALE + 0.5) * 255), 0, 255);
          chunk[o + 2] = clamp(Math.round(((single.b - 0.5) / COLOR_SCALE + 0.5) * 255), 0, 255);
        }
        writer2.write(chunk);
        await Promise.resolve();
      }
    }
    {
      const ItemSize = 3;
      const chunkSize = 16384;
      const chunkCounts = Math.ceil(data.counts / chunkSize);
      for (let i2 = 0; i2 < chunkCounts; i2++) {
        if (writer2.desiredSize <= 0) {
          await writer2.ready;
        }
        const currentChunkSize = Math.min(chunkSize, data.counts - i2 * chunkSize);
        const chunk = new Uint8Array(currentChunkSize * ItemSize);
        const offset = i2 * chunkSize;
        for (let j = 0; j < currentChunkSize; j++) {
          data.getScale(offset + j, single);
          const o = j * ItemSize;
          chunk[o + 0] = clamp(Math.round((Math.log(single.sx) + 10) * 16), 0, 255);
          chunk[o + 1] = clamp(Math.round((Math.log(single.sy) + 10) * 16), 0, 255);
          chunk[o + 2] = clamp(Math.round((Math.log(single.sz) + 10) * 16), 0, 255);
        }
        writer2.write(chunk);
        await Promise.resolve();
      }
    }
    {
      const ItemSize = 4;
      const chunkSize = 16384;
      const chunkCounts = Math.ceil(data.counts / chunkSize);
      for (let i2 = 0; i2 < chunkCounts; i2++) {
        if (writer2.desiredSize <= 0) {
          await writer2.ready;
        }
        const currentChunkSize = Math.min(chunkSize, data.counts - i2 * chunkSize);
        const chunk = new Uint8Array(currentChunkSize * ItemSize);
        const offset = i2 * chunkSize;
        for (let j = 0; j < currentChunkSize; j++) {
          data.getQuat(offset + j, single);
          const o = j * ItemSize;
          rotation[0] = single.qx;
          rotation[1] = single.qy;
          rotation[2] = single.qz;
          rotation[3] = single.qw;
          let iLargest = 0;
          for (let i3 = 1; i3 < 4; ++i3) {
            if (Math.abs(rotation[i3]) > Math.abs(rotation[iLargest])) {
              iLargest = i3;
            }
          }
          const negate = rotation[iLargest] < 0 ? 1 : 0;
          let comp = iLargest;
          for (let i3 = 0; i3 < 4; ++i3) {
            if (i3 !== iLargest) {
              const negbit = (rotation[i3] < 0 ? 1 : 0) ^ negate;
              const mag = Math.floor(((1 << 9) - 1) * (Math.abs(rotation[i3]) / Math.SQRT1_2) + 0.5);
              comp = comp << 10 | negbit << 9 | mag;
            }
          }
          chunk[o + 0] = comp & 255;
          chunk[o + 1] = comp >> 8 & 255;
          chunk[o + 2] = comp >> 16 & 255;
          chunk[o + 3] = comp >> 24 & 255;
        }
        writer2.write(chunk);
        await Promise.resolve();
      }
    }
    if (shDegree > 0) {
      const shN = new Array(shCounts);
      const ItemSize = shCounts;
      const chunkSize = 1024;
      const chunkCounts = Math.ceil(data.counts / chunkSize);
      for (let i2 = 0; i2 < chunkCounts; i2++) {
        if (writer2.desiredSize <= 0) {
          await writer2.ready;
        }
        const currentChunkSize = Math.min(chunkSize, data.counts - i2 * chunkSize);
        const chunk = new Uint8Array(currentChunkSize * ItemSize);
        const offset = i2 * chunkSize;
        for (let j = 0; j < currentChunkSize; j++) {
          data.getShN(offset + j, shN);
          const o = j * ItemSize;
          for (let k = 0; k < ItemSize; k++) {
            if (k < 9) {
              chunk[o + k] = clamp(
                Math.floor((Math.round(shN[k] * 128) + 128 + SH_SCALE1 / 2) / SH_SCALE1) * SH_SCALE1,
                0,
                255
              );
              continue;
            }
            chunk[o + k] = clamp(
              Math.floor((Math.round(shN[k] * 128) + 128 + SH_SCALE2 / 2) / SH_SCALE2) * SH_SCALE2,
              0,
              255
            );
          }
        }
        writer2.write(chunk);
        await Promise.resolve();
      }
    }
    await writer2.close();
    await pipePromise;
  }
};

// ../../external/egs-core/packages/loaders/splat-loader/file/lcc.ts
var ZIP_MAGIC2 = 67324752;
var SQRT_2 = 1.414213562373095;
var SQRT_2_INV = 0.7071067811865475;
function decodeRotation(v) {
  const d0 = (v & 1023) / 1023;
  const d1 = (v >> 10 & 1023) / 1023;
  const d2 = (v >> 20 & 1023) / 1023;
  const d3 = v >> 30 & 3;
  const qx = d0 * SQRT_2 - SQRT_2_INV;
  const qy = d1 * SQRT_2 - SQRT_2_INV;
  const qz = d2 * SQRT_2 - SQRT_2_INV;
  let sum = qx * qx + qy * qy + qz * qz;
  sum = Math.min(1, sum);
  const qw = Math.sqrt(1 - sum);
  if (d3 === 0) {
    return [qw, qx, qy, qz];
  } else if (d3 === 1) {
    return [qx, qw, qy, qz];
  } else if (d3 === 2) {
    return [qx, qy, qw, qz];
  }
  return [qx, qy, qz, qw];
}
function DecodePacked_11_10_11(enc) {
  return [(enc & 2047) / 2047, (enc >> 11 & 1023) / 1023, (enc >> 21 & 2047) / 2047];
}
function mix(min, max2, s) {
  return (1 - s) * min + s * max2;
}
var LccFile = class {
  constructor() {
    this.counts = 0;
    this.shDegree = 0;
    this.refs = {};
  }
  load(buffer2) {
    const view = new DataView(buffer2.buffer);
    if (view.getUint32(0, true) !== ZIP_MAGIC2) {
      throw new Error("LCC file is not a valid zip archive.");
    }
    this.refs = extractFromRootDir(unzipSync(buffer2));
    if (!["meta.lcc", "index.bin", "data.bin"].every((name) => !!this.refs[name])) {
      throw new Error("LCC file is missing required files.");
    }
    this.meta = JSON.parse(new TextDecoder().decode(this.refs["meta.lcc"]));
    this.counts = this.meta.splats[0];
    this.shDegree = !!this.refs["shcoef.bin"] ? 3 : 0;
  }
  async read(stream, contentLength, data) {
    let BlockOffset = 0;
    {
      const buffer2 = new Uint8Array(contentLength);
      const reader = stream.getReader();
      let offset = 0;
      while (true) {
        const { done, value } = await reader.read();
        if (done) {
          break;
        }
        buffer2.set(value, offset);
        offset += value.length;
      }
      this.load(buffer2);
      BlockOffset = await data.initBlock(this.counts, this.shDegree);
    }
    const setFn = data.set.bind(data);
    const setShFn = data.setShN.bind(data);
    const { meta, refs } = this;
    const infos = [];
    {
      const index2 = new DataView(refs["index.bin"].buffer);
      const infoCounts = Math.floor(index2.byteLength / (4 + 16 * meta.totalLevel));
      let offset = 0;
      for (let i2 = 0; i2 < infoCounts; i2++) {
        const x2 = index2.getInt16(offset, true);
        offset += 2;
        const y = index2.getInt16(offset, true);
        offset += 2;
        const lods = [];
        for (let j = 0; j < meta.totalLevel; j++) {
          const points = index2.getInt32(offset, true);
          offset += 4;
          const ldOffset = Number(index2.getBigInt64(offset, true));
          offset += 8;
          const size = index2.getInt32(offset, true);
          offset += 4;
          lods.push({ points, offset: ldOffset, size });
        }
        infos.push({ x: x2, y, lods });
      }
    }
    const attributes = meta.attributes.reduce((p, c) => {
      p[c.name] = c;
      return p;
    }, {});
    const {
      scale: { min: scaleMin, max: scaleMax },
      shcoef: { min: shMin, max: shMax }
    } = attributes;
    const single = {
      x: 0,
      y: 0,
      z: 0,
      sx: 0,
      sy: 0,
      sz: 0,
      qx: 0,
      qy: 0,
      qz: 0,
      qw: 0,
      r: 0,
      g: 0,
      b: 0,
      a: 0
    };
    const shData = new Array(45);
    let index = BlockOffset;
    for (let i2 = 0; i2 < infos.length; i2++) {
      const info = infos[i2];
      const { points, offset, size } = info.lods[0];
      const dataview = new DataView(refs["data.bin"].buffer, offset, size);
      const shN = refs["shcoef.bin"] ? new DataView(refs["shcoef.bin"].buffer, offset * 2, size * 2) : void 0;
      for (let j = 0; j < points; j++) {
        const off = j * 32;
        single.x = dataview.getFloat32(off + 0, true);
        single.y = dataview.getFloat32(off + 4, true);
        single.z = dataview.getFloat32(off + 8, true);
        single.r = dataview.getUint8(off + 12) / 255;
        single.g = dataview.getUint8(off + 13) / 255;
        single.b = dataview.getUint8(off + 14) / 255;
        single.a = dataview.getUint8(off + 15) / 255;
        single.sx = mix(scaleMin[0], scaleMax[0], dataview.getUint16(off + 16, true) / 65535);
        single.sy = mix(scaleMin[1], scaleMax[1], dataview.getUint16(off + 18, true) / 65535);
        single.sz = mix(scaleMin[2], scaleMax[2], dataview.getUint16(off + 20, true) / 65535);
        const quat = decodeRotation(dataview.getUint32(off + 22, true));
        single.qx = quat[0];
        single.qy = quat[1];
        single.qz = quat[2];
        single.qw = quat[3];
        setFn(index, single);
        if (shN) {
          const shOff = off * 2;
          for (let k = 0; k < 15; k++) {
            const v = DecodePacked_11_10_11(shN.getUint32(shOff + k * 4, true));
            shData[k * 3] = mix(shMin[0], shMax[0], v[0]);
            shData[k * 3 + 1] = mix(shMin[1], shMax[1], v[1]);
            shData[k * 3 + 2] = mix(shMin[2], shMax[2], v[2]);
          }
          setShFn(index, shData);
        }
        index++;
      }
    }
    data.finishBlock();
  }
  async write(_stream, _data) {
    throw new Error("Method not implemented.");
  }
};

// ../../external/egs-core/packages/loaders/splat-loader/splat/SplatData.ts
var SplatData = class {
  constructor(maxShDegree = 3, maxTextureSize = 16384, blockCounts = 1) {
    this.totalBlockCounts = 0;
    this.totalBlockShDegree = 3;
    this.blockOffsets = [];
    this.blockExecs = [];
    this.currentBlockIndex = 0;
    this.blockCounts = blockCounts;
    this.maxShDegree = maxShDegree;
    this.maxTextureSize = maxTextureSize;
  }
  initBlock(counts, shDegree) {
    this.blockOffsets.push(this.totalBlockCounts);
    this.totalBlockCounts += counts;
    this.totalBlockShDegree = Math.min(shDegree, this.totalBlockShDegree);
    const { promise, resolve } = deferred();
    this.blockExecs.push(resolve);
    if (this.blockOffsets.length === this.blockCounts) {
      this.init(this.totalBlockCounts, this.totalBlockShDegree);
      this.blockExecs[this.currentBlockIndex](this.blockOffsets[0]);
    }
    return promise;
  }
  finishBlock() {
    this.currentBlockIndex++;
    this.blockExecs[this.currentBlockIndex]?.(this.blockOffsets[this.currentBlockIndex]);
  }
};

// ../../external/egs-core/packages/loaders/splat-loader/splat/RawSplatData.ts
var tempQuat2 = new Quaternion(0, 0, 0, 1);
var RawSplatData = class extends SplatData {
  constructor() {
    super(...arguments);
    this.counts = 0;
    this.shDegree = 0;
  }
  init(counts, shDegree) {
    this.counts = counts;
    this.shDegree = Math.min(shDegree, this.maxShDegree);
    const shCounts = this.shCounts = SH_MAPS[shDegree];
    this.table = new Array(14 + shCounts).fill(0).map(() => new Float32Array(counts));
  }
  set(i2, single) {
    const { table } = this;
    table[0 /* x */][i2] = single.x;
    table[1 /* y */][i2] = single.y;
    table[2 /* z */][i2] = single.z;
    table[3 /* sx */][i2] = single.sx;
    table[4 /* sy */][i2] = single.sy;
    table[5 /* sz */][i2] = single.sz;
    tempQuat2.set(single.qx, single.qy, single.qz, single.qw).normalize();
    table[6 /* qx */][i2] = tempQuat2.x;
    table[7 /* qy */][i2] = tempQuat2.y;
    table[8 /* qz */][i2] = tempQuat2.z;
    table[9 /* qw */][i2] = tempQuat2.w;
    table[10 /* r */][i2] = single.r;
    table[11 /* g */][i2] = single.g;
    table[12 /* b */][i2] = single.b;
    table[13 /* a */][i2] = single.a;
  }
  setCenter(i2, x2, y, z) {
    const { table } = this;
    table[0 /* x */][i2] = x2;
    table[1 /* y */][i2] = y;
    table[2 /* z */][i2] = z;
  }
  setScale(i2, sx, sy, sz) {
    const { table } = this;
    table[3 /* sx */][i2] = sx;
    table[4 /* sy */][i2] = sy;
    table[5 /* sz */][i2] = sz;
  }
  setQuat(i2, qx, qy, qz, qw) {
    const { table } = this;
    tempQuat2.set(qx, qy, qz, qw).normalize();
    table[6 /* qx */][i2] = tempQuat2.x;
    table[7 /* qy */][i2] = tempQuat2.y;
    table[8 /* qz */][i2] = tempQuat2.z;
    table[9 /* qw */][i2] = tempQuat2.w;
  }
  setColor(i2, r, g, b) {
    const { table } = this;
    table[10 /* r */][i2] = r;
    table[11 /* g */][i2] = g;
    table[12 /* b */][i2] = b;
  }
  setAlpha(i2, a) {
    const { table } = this;
    table[13 /* a */][i2] = a;
  }
  setShN(i2, shN) {
    const { table, shCounts } = this;
    const offset = 13 /* a */ + 1;
    for (let j = 0; j < shCounts; j++) {
      table[offset + j][i2] = shN[j];
    }
  }
  get(i2, single) {
    const { table } = this;
    single.x = table[0 /* x */][i2];
    single.y = table[1 /* y */][i2];
    single.z = table[2 /* z */][i2];
    single.sx = table[3 /* sx */][i2];
    single.sy = table[4 /* sy */][i2];
    single.sz = table[5 /* sz */][i2];
    single.qx = table[6 /* qx */][i2];
    single.qy = table[7 /* qy */][i2];
    single.qz = table[8 /* qz */][i2];
    single.qw = table[9 /* qw */][i2];
    single.r = table[10 /* r */][i2];
    single.g = table[11 /* g */][i2];
    single.b = table[12 /* b */][i2];
    single.a = table[13 /* a */][i2];
  }
  getCenter(i2, single) {
    const { table } = this;
    single.x = table[0 /* x */][i2];
    single.y = table[1 /* y */][i2];
    single.z = table[2 /* z */][i2];
  }
  getScale(i2, single) {
    const { table } = this;
    single.sx = table[3 /* sx */][i2];
    single.sy = table[4 /* sy */][i2];
    single.sz = table[5 /* sz */][i2];
  }
  getQuat(i2, single) {
    const { table } = this;
    single.qx = table[6 /* qx */][i2];
    single.qy = table[7 /* qy */][i2];
    single.qz = table[8 /* qz */][i2];
    single.qw = table[9 /* qw */][i2];
  }
  getColor(i2, single) {
    const { table } = this;
    single.r = table[10 /* r */][i2];
    single.g = table[11 /* g */][i2];
    single.b = table[12 /* b */][i2];
  }
  getAlpha(i2, single) {
    const { table } = this;
    single.a = table[13 /* a */][i2];
  }
  getShN(i2, shN) {
    const { shCounts, table } = this;
    const offset = 13 /* a */ + 1;
    for (let j = 0; j < shCounts; j++) {
      shN[j] = table[offset + j][i2];
    }
  }
  fillCenters(centers) {
    const { counts, table } = this;
    const xBuffer = table[0 /* x */];
    const yBuffer = table[1 /* y */];
    const zBuffer = table[2 /* z */];
    for (let i2 = 0; i2 < counts; i2++) {
      const i3 = i2 * 3;
      centers[i3 + 0] = xBuffer[i2];
      centers[i3 + 1] = yBuffer[i2];
      centers[i3 + 2] = zBuffer[i2];
    }
  }
  serialize() {
    return {
      counts: this.counts,
      shDegree: this.shDegree,
      samplers: this.table.map((buffer2) => ({
        width: this.counts,
        height: 1,
        depth: 1,
        format: 1 /* RGBA_UINT */,
        source: new Uint8Array(buffer2.buffer)
      }))
    };
  }
  deserialize(data) {
    const { counts, shDegree, samplers } = data;
    this.counts = counts;
    this.shDegree = shDegree;
    this.shCounts = SH_MAPS[shDegree];
    this.table = samplers.map((sampler) => new Float32Array(sampler.source.buffer));
  }
};

// ../../external/egs-core/packages/loaders/splat-loader/splat/CompressedSplatData.ts
var CompressedSplatData = class extends SplatData {
  constructor() {
    super(...arguments);
    this.counts = 0;
    this.shDegree = 0;
  }
  init(counts, shDegree) {
    this.counts = counts;
    this.shDegree = Math.min(shDegree, this.maxShDegree);
    const { w: width, h: height, d: depth } = computeTextureSize(counts, this.maxTextureSize);
    const pixelCounts = width * height * depth;
    const splat1Sampler = this.splat1Sampler = {
      width,
      height,
      depth,
      format: 1 /* RGBA_UINT */,
      source: new Uint8Array(16 * pixelCounts)
    };
    this.splat1Float32Buffer = new Float32Array(splat1Sampler.source.buffer);
    this.splat1Uint16Buffer = new Uint16Array(splat1Sampler.source.buffer);
    const splat2Sampler = this.splat2Sampler = {
      width,
      height,
      depth,
      format: 1 /* RGBA_UINT */,
      source: new Uint8Array(16 * pixelCounts)
    };
    this.splat2Uint16Buffer = new Uint16Array(splat2Sampler.source.buffer);
    this.splat2Uint32Buffer = new Uint32Array(splat2Sampler.source.buffer);
    const sh1Sampler = this.sh1Sampler = {
      width,
      height,
      depth,
      format: 1 /* RGBA_UINT */,
      source: new Uint8Array((this.shDegree >= 1 ? 16 : 0) * pixelCounts)
    };
    this.sh1Uint32Buffer = new Uint32Array(sh1Sampler.source.buffer);
    const sh2Sampler = this.sh2Sampler = {
      width,
      height,
      depth,
      format: 1 /* RGBA_UINT */,
      source: new Uint8Array((this.shDegree >= 2 ? 16 : 0) * pixelCounts)
    };
    this.sh2Uint32Buffer = new Uint32Array(sh2Sampler.source.buffer);
    const sh3Sampler = this.sh3Sampler = {
      width,
      height,
      depth,
      format: 1 /* RGBA_UINT */,
      source: new Uint8Array((this.shDegree >= 3 ? 16 : 0) * pixelCounts)
    };
    this.sh3Uint32Buffer = new Uint32Array(sh3Sampler.source.buffer);
    const sh4Sampler = this.sh4Sampler = {
      width,
      height,
      depth,
      format: 1 /* RGBA_UINT */,
      source: new Uint8Array((this.shDegree >= 3 ? 16 : 0) * pixelCounts)
    };
    this.sh4Uint32Buffer = new Uint32Array(sh4Sampler.source.buffer);
  }
  set(i2, single) {
    const { splat1Float32Buffer, splat1Uint16Buffer, splat2Uint16Buffer, splat2Uint32Buffer } = this;
    const i4 = i2 * 4;
    const i8 = i2 * 8;
    splat1Float32Buffer[i4 + 0] = single.x;
    splat1Float32Buffer[i4 + 1] = single.y;
    splat1Float32Buffer[i4 + 2] = single.z;
    splat1Uint16Buffer[i8 + 6] = toHalf(single.a);
    splat2Uint16Buffer[i8 + 0] = toHalf(single.r);
    splat2Uint16Buffer[i8 + 1] = toHalf(single.g);
    splat2Uint16Buffer[i8 + 2] = toHalf(single.b);
    splat2Uint16Buffer[i8 + 3] = toHalf(Math.log(single.sx));
    splat2Uint16Buffer[i8 + 4] = toHalf(Math.log(single.sy));
    splat2Uint16Buffer[i8 + 5] = toHalf(Math.log(single.sz));
    const oct = encodeQuatOct(single.qx, single.qy, single.qz, single.qw);
    const quantU = clamp((oct[0] * 0.5 + 0.5) * 1023 | 0, 0, 1023);
    const quantV = clamp((oct[1] * 0.5 + 0.5) * 1023 | 0, 0, 1023);
    const angleInt = clamp(oct[2] * 4095 | 0, 0, 4095);
    splat2Uint32Buffer[i4 + 3] = angleInt << 20 | quantV << 10 | quantU;
  }
  setCenter(i2, x2, y, z) {
    const { splat1Float32Buffer } = this;
    const i4 = i2 * 4;
    splat1Float32Buffer[i4 + 0] = x2;
    splat1Float32Buffer[i4 + 1] = y;
    splat1Float32Buffer[i4 + 2] = z;
  }
  setScale(i2, sx, sy, sz) {
    const { splat2Uint16Buffer } = this;
    const i8 = i2 * 8;
    splat2Uint16Buffer[i8 + 3] = toHalf(Math.log(sx));
    splat2Uint16Buffer[i8 + 4] = toHalf(Math.log(sy));
    splat2Uint16Buffer[i8 + 5] = toHalf(Math.log(sz));
  }
  setQuat(i2, qx, qy, qz, qw) {
    const { splat2Uint32Buffer } = this;
    const i4 = i2 * 4;
    const oct = encodeQuatOct(qx, qy, qz, qw);
    const quantU = clamp((oct[0] * 0.5 + 0.5) * 1023 | 0, 0, 1023);
    const quantV = clamp((oct[1] * 0.5 + 0.5) * 1023 | 0, 0, 1023);
    const angleInt = clamp(oct[2] * 4095 | 0, 0, 4095);
    splat2Uint32Buffer[i4 + 3] = angleInt << 20 | quantV << 10 | quantU;
  }
  setColor(i2, r, g, b) {
    const { splat2Uint16Buffer } = this;
    const i8 = i2 * 8;
    splat2Uint16Buffer[i8 + 0] = toHalf(r);
    splat2Uint16Buffer[i8 + 1] = toHalf(g);
    splat2Uint16Buffer[i8 + 2] = toHalf(b);
  }
  setAlpha(i2, a) {
    const { splat1Uint16Buffer } = this;
    const i8 = i2 * 8;
    splat1Uint16Buffer[i8 + 6] = toHalf(a);
  }
  setShN(i2, shN) {
    const { shDegree, sh1Uint32Buffer, sh2Uint32Buffer } = this;
    const o = i2 * 4;
    if (shDegree >= 1) {
      sh1Uint32Buffer[o + 0] = encode111011s(shN[0], shN[1], shN[2]);
      sh1Uint32Buffer[o + 1] = encode111011s(shN[3], shN[4], shN[5]);
      sh1Uint32Buffer[o + 2] = encode111011s(shN[6], shN[7], shN[8]);
    }
    if (shDegree >= 2) {
      sh1Uint32Buffer[o + 3] = encode111011s(shN[9], shN[10], shN[11]);
      sh2Uint32Buffer[o + 0] = encode111011s(shN[12], shN[13], shN[14]);
      sh2Uint32Buffer[o + 1] = encode111011s(shN[15], shN[16], shN[17]);
      sh2Uint32Buffer[o + 2] = encode111011s(shN[18], shN[19], shN[20]);
      sh2Uint32Buffer[o + 3] = encode111011s(shN[21], shN[22], shN[23]);
    }
    if (shDegree >= 3) {
      const { sh3Uint32Buffer, sh4Uint32Buffer } = this;
      sh3Uint32Buffer[o + 0] = encode111011s(shN[24], shN[25], shN[26]);
      sh3Uint32Buffer[o + 1] = encode111011s(shN[27], shN[28], shN[29]);
      sh3Uint32Buffer[o + 2] = encode111011s(shN[30], shN[31], shN[32]);
      sh3Uint32Buffer[o + 3] = encode111011s(shN[33], shN[34], shN[35]);
      sh4Uint32Buffer[o + 0] = encode111011s(shN[36], shN[37], shN[38]);
      sh4Uint32Buffer[o + 1] = encode111011s(shN[39], shN[40], shN[41]);
      sh4Uint32Buffer[o + 2] = encode111011s(shN[42], shN[43], shN[44]);
    }
  }
  get(i2, single) {
    const { splat1Float32Buffer, splat1Uint16Buffer, splat2Uint16Buffer, splat2Uint32Buffer } = this;
    const i4 = i2 * 4;
    const i8 = i2 * 8;
    single.x = splat1Float32Buffer[i4 + 0];
    single.y = splat1Float32Buffer[i4 + 1];
    single.z = splat1Float32Buffer[i4 + 2];
    single.a = fromHalf(splat1Uint16Buffer[i8 + 6]);
    single.r = fromHalf(splat2Uint16Buffer[i8 + 0]);
    single.g = fromHalf(splat2Uint16Buffer[i8 + 1]);
    single.b = fromHalf(splat2Uint16Buffer[i8 + 2]);
    single.sx = Math.exp(fromHalf(splat2Uint16Buffer[i8 + 3]));
    single.sy = Math.exp(fromHalf(splat2Uint16Buffer[i8 + 4]));
    single.sz = Math.exp(fromHalf(splat2Uint16Buffer[i8 + 5]));
    const quatEncode = splat2Uint32Buffer[i4 + 3];
    const u = (quatEncode & 1023 / 1023) * 2 - 1;
    const v = (quatEncode >>> 10 & 1023 / 1023) * 2 - 1;
    const angle = quatEncode >>> 20 & 4095 / 4095;
    const quat = decodeQuatOct(u, v, angle);
    single.qx = quat[0];
    single.qy = quat[1];
    single.qz = quat[2];
    single.qw = quat[3];
  }
  getCenter(i2, single) {
    const { splat1Float32Buffer } = this;
    const i4 = i2 * 4;
    single.x = splat1Float32Buffer[i4 + 0];
    single.y = splat1Float32Buffer[i4 + 1];
    single.z = splat1Float32Buffer[i4 + 2];
  }
  getScale(i2, single) {
    const { splat2Uint16Buffer } = this;
    const i8 = i2 * 8;
    single.sx = Math.exp(fromHalf(splat2Uint16Buffer[i8 + 3]));
    single.sy = Math.exp(fromHalf(splat2Uint16Buffer[i8 + 4]));
    single.sz = Math.exp(fromHalf(splat2Uint16Buffer[i8 + 5]));
  }
  getQuat(i2, single) {
    const { splat2Uint32Buffer } = this;
    const i4 = i2 * 4;
    const quatEncode = splat2Uint32Buffer[i4 + 3];
    const u = (quatEncode & 1023 / 1023) * 2 - 1;
    const v = (quatEncode >>> 10 & 1023 / 1023) * 2 - 1;
    const angle = quatEncode >>> 20 & 4095 / 4095;
    const quat = decodeQuatOct(u, v, angle);
    single.qx = quat[0];
    single.qy = quat[1];
    single.qz = quat[2];
    single.qw = quat[3];
  }
  getColor(i2, single) {
    const { splat2Uint16Buffer } = this;
    const i8 = i2 * 8;
    single.r = fromHalf(splat2Uint16Buffer[i8 + 0]);
    single.g = fromHalf(splat2Uint16Buffer[i8 + 1]);
    single.b = fromHalf(splat2Uint16Buffer[i8 + 2]);
  }
  getAlpha(i2, single) {
    const { splat1Uint16Buffer } = this;
    const i8 = i2 * 8;
    single.a = fromHalf(splat1Uint16Buffer[i8 + 6]);
  }
  getShN(i2, shN) {
    const { shDegree, sh1Uint32Buffer, sh2Uint32Buffer } = this;
    const o = i2 * 4;
    if (shDegree >= 1) {
      decode111011s(sh1Uint32Buffer[o + 0], shN, 0);
      decode111011s(sh1Uint32Buffer[o + 1], shN, 3);
      decode111011s(sh1Uint32Buffer[o + 2], shN, 6);
    }
    if (shDegree >= 2) {
      decode111011s(sh1Uint32Buffer[o + 3], shN, 9);
      decode111011s(sh2Uint32Buffer[o + 0], shN, 12);
      decode111011s(sh2Uint32Buffer[o + 1], shN, 15);
      decode111011s(sh2Uint32Buffer[o + 2], shN, 18);
      decode111011s(sh2Uint32Buffer[o + 3], shN, 21);
    }
    if (shDegree >= 3) {
      const { sh3Uint32Buffer, sh4Uint32Buffer } = this;
      decode111011s(sh3Uint32Buffer[o + 0], shN, 24);
      decode111011s(sh3Uint32Buffer[o + 1], shN, 27);
      decode111011s(sh3Uint32Buffer[o + 2], shN, 30);
      decode111011s(sh3Uint32Buffer[o + 3], shN, 33);
      decode111011s(sh4Uint32Buffer[o + 0], shN, 36);
      decode111011s(sh4Uint32Buffer[o + 1], shN, 39);
      decode111011s(sh4Uint32Buffer[o + 2], shN, 42);
    }
  }
  fillCenters(centers) {
    const { counts, splat1Float32Buffer } = this;
    for (let i2 = 0; i2 < counts; i2++) {
      const i3 = i2 * 3;
      const i4 = i2 * 4;
      centers[i3 + 0] = splat1Float32Buffer[i4 + 0];
      centers[i3 + 1] = splat1Float32Buffer[i4 + 1];
      centers[i3 + 2] = splat1Float32Buffer[i4 + 2];
    }
  }
  serialize() {
    return {
      counts: this.counts,
      shDegree: this.shDegree,
      samplers: [
        this.splat1Sampler,
        this.splat2Sampler,
        this.sh1Sampler,
        this.sh2Sampler,
        this.sh3Sampler,
        this.sh4Sampler
      ]
    };
  }
  deserialize(data) {
    const { counts, shDegree, samplers } = data;
    this.counts = counts;
    this.shDegree = shDegree;
    const { w: width, h: height, d: depth } = computeTextureSize(counts, this.maxTextureSize);
    const pixelCounts = width * height * depth;
    const splat1Sampler = this.splat1Sampler = samplers[0] ?? {
      width,
      height,
      depth,
      format: 1 /* RGBA_UINT */,
      source: new Uint8Array(16 * pixelCounts)
    };
    this.splat1Float32Buffer = new Float32Array(splat1Sampler.source.buffer);
    this.splat1Uint16Buffer = new Uint16Array(splat1Sampler.source.buffer);
    const splat2Sampler = this.splat2Sampler = samplers[1] ?? {
      width,
      height,
      depth,
      format: 1 /* RGBA_UINT */,
      source: new Uint8Array(16 * pixelCounts)
    };
    this.splat2Uint16Buffer = new Uint16Array(splat2Sampler.source.buffer);
    this.splat2Uint32Buffer = new Uint32Array(splat2Sampler.source.buffer);
    const sh1Sampler = this.sh1Sampler = samplers[2] ?? {
      width,
      height,
      depth,
      format: 1 /* RGBA_UINT */,
      source: new Uint8Array((shDegree >= 1 ? 16 : 0) * pixelCounts)
    };
    this.sh1Uint32Buffer = new Uint32Array(sh1Sampler.source.buffer);
    const sh2Sampler = this.sh2Sampler = samplers[3] ?? {
      width,
      height,
      depth,
      format: 1 /* RGBA_UINT */,
      source: new Uint8Array((shDegree >= 2 ? 16 : 0) * pixelCounts)
    };
    this.sh2Uint32Buffer = new Uint32Array(sh2Sampler.source.buffer);
    const sh3Sampler = this.sh3Sampler = samplers[4] ?? {
      width,
      height,
      depth,
      format: 1 /* RGBA_UINT */,
      source: new Uint8Array((shDegree >= 3 ? 16 : 0) * pixelCounts)
    };
    this.sh3Uint32Buffer = new Uint32Array(sh3Sampler.source.buffer);
    const sh4Sampler = this.sh4Sampler = samplers[5] ?? {
      width,
      height,
      depth,
      format: 1 /* RGBA_UINT */,
      source: new Uint8Array((shDegree >= 3 ? 16 : 0) * pixelCounts)
    };
    this.sh4Uint32Buffer = new Uint32Array(sh4Sampler.source.buffer);
  }
};

// ../../external/egs-core/packages/loaders/splat-loader/splat/SuperCompressedSplatData.ts
function packSint5x9ToUint32x2(data, out, offset) {
  const q0 = clamp(data[0] * 16 + 16.5 | 0, 0, 31);
  const q1 = clamp(data[1] * 16 + 16.5 | 0, 0, 31);
  const q2 = clamp(data[2] * 16 + 16.5 | 0, 0, 31);
  const q3 = clamp(data[3] * 16 + 16.5 | 0, 0, 31);
  const q4 = clamp(data[4] * 16 + 16.5 | 0, 0, 31);
  const q5 = clamp(data[5] * 16 + 16.5 | 0, 0, 31);
  const q6 = clamp(data[6] * 16 + 16.5 | 0, 0, 31);
  const q7 = clamp(data[7] * 16 + 16.5 | 0, 0, 31);
  const q8 = clamp(data[8] * 16 + 16.5 | 0, 0, 31);
  let low = 0;
  let high = 0;
  low |= q0 << 0;
  low |= q1 << 5;
  low |= q2 << 10;
  low |= q3 << 15;
  low |= q4 << 20;
  low |= q5 << 25;
  low |= (q6 & 3) << 30;
  high |= q6 >>> 2;
  high |= q7 << 3;
  high |= q8 << 8;
  out[offset] = low;
  out[offset + 1] = high;
}
function unpackSint5x9FromUint32x2(low, high, out, offset) {
  out[offset + 0] = ((low >>> 0 & 31) - 16) * 0.0625;
  out[offset + 1] = ((low >>> 5 & 31) - 16) * 0.0625;
  out[offset + 2] = ((low >>> 10 & 31) - 16) * 0.0625;
  out[offset + 3] = ((low >>> 15 & 31) - 16) * 0.0625;
  out[offset + 4] = ((low >>> 20 & 31) - 16) * 0.0625;
  out[offset + 5] = ((low >>> 25 & 31) - 16) * 0.0625;
  const lowBits = low >>> 30 & 3;
  const highBits = (high & 7) << 2;
  out[offset + 6] = ((lowBits | highBits) - 16) * 0.0625;
  out[offset + 7] = ((high >>> 3 & 31) - 16) * 0.0625;
  out[offset + 8] = ((high >>> 8 & 31) - 16) * 0.0625;
}
function packSint4ToUint8(v0, v1) {
  const l = clamp(v0 * 8 + 8.5 | 0, 0, 15);
  const h = clamp(v1 * 8 + 8.5 | 0, 0, 15);
  return h << 4 | l;
}
function unpackUint8ToSint4x2(value, out, offset) {
  out[offset] = (value & 15) * 0.125 - 1;
  out[offset + 1] = (value >> 4 & 15) * 0.125 - 1;
}
function toUnsignedChar(v) {
  return clamp(v * 128 + 128.5 | 0, 0, 255);
}
function fromUnsignedChar(v) {
  return (v - 128) / 128;
}
function toUnsignedCharV2(v) {
  return clamp(v * 255 + 0.5 | 0, 0, 255);
}
var LN_SCALE_MIN = -12;
var LN_SCALE_MAX = 9;
var LN_SCALE = 254 / (LN_SCALE_MAX - LN_SCALE_MIN);
var LN_SCALE_INV = 1 / LN_SCALE;
var SuperCompressedSplatData = class extends SplatData {
  constructor() {
    super(...arguments);
    this.counts = 0;
    this.shDegree = 0;
  }
  init(counts, shDegree) {
    this.counts = counts;
    this.shDegree = Math.min(shDegree, this.maxShDegree);
    const { w: width, h: height, d: depth } = computeTextureSize(counts, this.maxTextureSize);
    const pixelCounts = width * height * depth;
    const splatSampler = this.splatSampler = {
      width,
      height,
      depth,
      format: 1 /* RGBA_UINT */,
      source: new Uint8Array(16 * pixelCounts)
    };
    this.splatUint8Buffer = splatSampler.source;
    this.splatUint16Buffer = new Uint16Array(splatSampler.source.buffer);
    const sh1Sampler = this.sh1Sampler = {
      width,
      height,
      depth,
      format: shDegree === 1 ? 0 /* RG_UINT */ : 1 /* RGBA_UINT */,
      source: new Uint8Array((shDegree >= 1 ? shDegree === 1 ? 8 : 16 : 0) * pixelCounts)
    };
    this.sh1Uint8Buffer = sh1Sampler.source;
    this.sh1Uint32Buffer = new Uint32Array(sh1Sampler.source.buffer);
    const sh2Sampler = this.sh2Sampler = {
      width,
      height,
      depth,
      format: 1 /* RGBA_UINT */,
      source: new Uint8Array((shDegree >= 3 ? 16 : 0) * pixelCounts)
    };
    this.sh2Uint8Buffer = sh2Sampler.source;
  }
  set(i2, single) {
    const { splatUint16Buffer, splatUint8Buffer } = this;
    const i8 = i2 * 8;
    const i16 = i2 * 16;
    splatUint16Buffer[i8 + 0] = toHalf(single.x);
    splatUint16Buffer[i8 + 1] = toHalf(single.y);
    splatUint16Buffer[i8 + 2] = toHalf(single.z);
    splatUint8Buffer[i16 + 6] = clamp((Math.log(single.sx) - LN_SCALE_MIN) * LN_SCALE + 1.5 | 0, 0, 255);
    splatUint8Buffer[i16 + 7] = clamp((Math.log(single.sy) - LN_SCALE_MIN) * LN_SCALE + 1.5 | 0, 0, 255);
    splatUint8Buffer[i16 + 8] = clamp((Math.log(single.sz) - LN_SCALE_MIN) * LN_SCALE + 1.5 | 0, 0, 255);
    const oct = encodeQuatOct(single.qx, single.qy, single.qz, single.qw);
    splatUint8Buffer[i16 + 9] = toUnsignedChar(oct[0]);
    splatUint8Buffer[i16 + 10] = toUnsignedChar(oct[1]);
    splatUint8Buffer[i16 + 11] = toUnsignedCharV2(oct[2]);
    splatUint8Buffer[i16 + 12] = toUnsignedCharV2(single.r);
    splatUint8Buffer[i16 + 13] = toUnsignedCharV2(single.g);
    splatUint8Buffer[i16 + 14] = toUnsignedCharV2(single.b);
    splatUint8Buffer[i16 + 15] = toUnsignedCharV2(single.a);
  }
  setCenter(i2, x2, y, z) {
    const { splatUint16Buffer } = this;
    const offset = i2 * 8;
    splatUint16Buffer[offset + 0] = toHalf(x2);
    splatUint16Buffer[offset + 1] = toHalf(y);
    splatUint16Buffer[offset + 2] = toHalf(z);
  }
  setScale(i2, sx, sy, sz) {
    const { splatUint8Buffer } = this;
    const offset = i2 * 16;
    splatUint8Buffer[offset + 6] = clamp((Math.log(sx) - LN_SCALE_MIN) * LN_SCALE + 1.5 | 0, 0, 255);
    splatUint8Buffer[offset + 7] = clamp((Math.log(sy) - LN_SCALE_MIN) * LN_SCALE + 1.5 | 0, 0, 255);
    splatUint8Buffer[offset + 8] = clamp((Math.log(sz) - LN_SCALE_MIN) * LN_SCALE + 1.5 | 0, 0, 255);
  }
  setQuat(i2, qx, qy, qz, qw) {
    const { splatUint8Buffer } = this;
    const offset = i2 * 16;
    const oct = encodeQuatOct(qx, qy, qz, qw);
    splatUint8Buffer[offset + 9] = toUnsignedChar(oct[0]);
    splatUint8Buffer[offset + 10] = toUnsignedChar(oct[1]);
    splatUint8Buffer[offset + 11] = toUnsignedCharV2(oct[2]);
  }
  setColor(i2, r, g, b) {
    const { splatUint8Buffer } = this;
    const offset = i2 * 16;
    splatUint8Buffer[offset + 12] = toUnsignedCharV2(r);
    splatUint8Buffer[offset + 13] = toUnsignedCharV2(g);
    splatUint8Buffer[offset + 14] = toUnsignedCharV2(b);
  }
  setAlpha(i2, a) {
    const { splatUint8Buffer } = this;
    const offset = i2 * 16;
    splatUint8Buffer[offset + 15] = toUnsignedCharV2(a);
  }
  setShN(i2, shN) {
    const { shDegree, sh1Uint32Buffer, sh1Uint8Buffer, sh2Uint8Buffer } = this;
    if (shDegree >= 1) {
      const offset = (shDegree === 1 ? 2 : 4) * i2;
      packSint5x9ToUint32x2(shN, sh1Uint32Buffer, offset);
    }
    if (shDegree >= 2) {
      const offset = 16 * i2 + 8;
      sh1Uint8Buffer[offset + 0] = packSint4ToUint8(shN[9], shN[10]);
      sh1Uint8Buffer[offset + 1] = packSint4ToUint8(shN[11], shN[12]);
      sh1Uint8Buffer[offset + 2] = packSint4ToUint8(shN[13], shN[14]);
      sh1Uint8Buffer[offset + 3] = packSint4ToUint8(shN[15], shN[16]);
      sh1Uint8Buffer[offset + 4] = packSint4ToUint8(shN[17], shN[18]);
      sh1Uint8Buffer[offset + 5] = packSint4ToUint8(shN[19], shN[20]);
      sh1Uint8Buffer[offset + 6] = packSint4ToUint8(shN[21], shN[22]);
      sh1Uint8Buffer[offset + 7] = packSint4ToUint8(shN[23], 0);
    }
    if (shDegree >= 3) {
      const offset = 16 * i2;
      sh2Uint8Buffer[offset + 0] = packSint4ToUint8(shN[24], shN[25]);
      sh2Uint8Buffer[offset + 1] = packSint4ToUint8(shN[26], shN[27]);
      sh2Uint8Buffer[offset + 2] = packSint4ToUint8(shN[28], shN[29]);
      sh2Uint8Buffer[offset + 3] = packSint4ToUint8(shN[30], shN[31]);
      sh2Uint8Buffer[offset + 4] = packSint4ToUint8(shN[32], shN[33]);
      sh2Uint8Buffer[offset + 5] = packSint4ToUint8(shN[34], shN[35]);
      sh2Uint8Buffer[offset + 6] = packSint4ToUint8(shN[36], shN[37]);
      sh2Uint8Buffer[offset + 7] = packSint4ToUint8(shN[38], shN[39]);
      sh2Uint8Buffer[offset + 8] = packSint4ToUint8(shN[40], shN[41]);
      sh2Uint8Buffer[offset + 9] = packSint4ToUint8(shN[42], shN[43]);
      sh2Uint8Buffer[offset + 10] = packSint4ToUint8(shN[44], 0);
    }
  }
  get(i2, single) {
    const { splatUint16Buffer, splatUint8Buffer } = this;
    const i8 = i2 * 8;
    const i16 = i2 * 16;
    single.x = fromHalf(splatUint16Buffer[i8 + 0]);
    single.y = fromHalf(splatUint16Buffer[i8 + 1]);
    single.z = fromHalf(splatUint16Buffer[i8 + 2]);
    const uScaleX = splatUint8Buffer[i16 + 6];
    const uScaleY = splatUint8Buffer[i16 + 7];
    const uScaleZ = splatUint8Buffer[i16 + 8];
    single.sx = Math.exp(LN_SCALE_MIN + (uScaleX - 1) * LN_SCALE_INV);
    single.sy = Math.exp(LN_SCALE_MIN + (uScaleY - 1) * LN_SCALE_INV);
    single.sz = Math.exp(LN_SCALE_MIN + (uScaleZ - 1) * LN_SCALE_INV);
    const u = fromUnsignedChar(splatUint8Buffer[i16 + 9]);
    const v = fromUnsignedChar(splatUint8Buffer[i16 + 10]);
    const angle = splatUint8Buffer[i16 + 11] / 255;
    const quat = decodeQuatOct(u, v, angle);
    single.qx = quat[0];
    single.qy = quat[1];
    single.qz = quat[2];
    single.qw = quat[3];
    single.r = splatUint8Buffer[i16 + 12] / 255;
    single.g = splatUint8Buffer[i16 + 13] / 255;
    single.b = splatUint8Buffer[i16 + 14] / 255;
    single.a = splatUint8Buffer[i16 + 15] / 255;
  }
  getCenter(i2, single) {
    const { splatUint16Buffer } = this;
    const i8 = i2 * 8;
    single.x = fromHalf(splatUint16Buffer[i8 + 0]);
    single.y = fromHalf(splatUint16Buffer[i8 + 1]);
    single.z = fromHalf(splatUint16Buffer[i8 + 2]);
  }
  getScale(i2, single) {
    const { splatUint8Buffer } = this;
    const i16 = i2 * 16;
    const uScaleX = splatUint8Buffer[i16 + 6];
    const uScaleY = splatUint8Buffer[i16 + 7];
    const uScaleZ = splatUint8Buffer[i16 + 8];
    single.sx = Math.exp(LN_SCALE_MIN + (uScaleX - 1) * LN_SCALE_INV);
    single.sy = Math.exp(LN_SCALE_MIN + (uScaleY - 1) * LN_SCALE_INV);
    single.sz = Math.exp(LN_SCALE_MIN + (uScaleZ - 1) * LN_SCALE_INV);
  }
  getQuat(i2, single) {
    const { splatUint8Buffer } = this;
    const i16 = i2 * 16;
    const u = fromUnsignedChar(splatUint8Buffer[i16 + 9]);
    const v = fromUnsignedChar(splatUint8Buffer[i16 + 10]);
    const angle = splatUint8Buffer[i16 + 11] / 255;
    const quat = decodeQuatOct(u, v, angle);
    single.qx = quat[0];
    single.qy = quat[1];
    single.qz = quat[2];
    single.qw = quat[3];
  }
  getColor(i2, single) {
    const { splatUint8Buffer } = this;
    const i16 = i2 * 16;
    single.r = splatUint8Buffer[i16 + 12] / 255;
    single.g = splatUint8Buffer[i16 + 13] / 255;
    single.b = splatUint8Buffer[i16 + 14] / 255;
  }
  getAlpha(i2, single) {
    const { splatUint8Buffer } = this;
    const i16 = i2 * 16;
    single.a = splatUint8Buffer[i16 + 15] / 255;
  }
  getShN(i2, shN) {
    const { shDegree, sh1Uint32Buffer, sh1Uint8Buffer, sh2Uint8Buffer } = this;
    if (shDegree >= 1) {
      const offset = (shDegree === 1 ? 2 : 4) * i2;
      const low = sh1Uint32Buffer[offset];
      const high = sh1Uint32Buffer[offset + 1];
      unpackSint5x9FromUint32x2(low, high, shN, 0);
    }
    if (shDegree >= 2) {
      const offset = 16 * i2 + 8;
      unpackUint8ToSint4x2(sh1Uint8Buffer[offset + 0], shN, 9);
      unpackUint8ToSint4x2(sh1Uint8Buffer[offset + 1], shN, 11);
      unpackUint8ToSint4x2(sh1Uint8Buffer[offset + 2], shN, 13);
      unpackUint8ToSint4x2(sh1Uint8Buffer[offset + 3], shN, 15);
      unpackUint8ToSint4x2(sh1Uint8Buffer[offset + 4], shN, 17);
      unpackUint8ToSint4x2(sh1Uint8Buffer[offset + 5], shN, 19);
      unpackUint8ToSint4x2(sh1Uint8Buffer[offset + 6], shN, 21);
      shN[23] = (sh1Uint8Buffer[offset + 7] & 15) * 0.125 - 1;
    }
    if (shDegree >= 3) {
      const offset = 16 * i2;
      unpackUint8ToSint4x2(sh2Uint8Buffer[offset + 0], shN, 24);
      unpackUint8ToSint4x2(sh2Uint8Buffer[offset + 1], shN, 26);
      unpackUint8ToSint4x2(sh2Uint8Buffer[offset + 2], shN, 28);
      unpackUint8ToSint4x2(sh2Uint8Buffer[offset + 3], shN, 30);
      unpackUint8ToSint4x2(sh2Uint8Buffer[offset + 4], shN, 32);
      unpackUint8ToSint4x2(sh2Uint8Buffer[offset + 5], shN, 34);
      unpackUint8ToSint4x2(sh2Uint8Buffer[offset + 6], shN, 36);
      unpackUint8ToSint4x2(sh2Uint8Buffer[offset + 7], shN, 38);
      unpackUint8ToSint4x2(sh2Uint8Buffer[offset + 8], shN, 40);
      unpackUint8ToSint4x2(sh2Uint8Buffer[offset + 9], shN, 42);
      shN[44] = (sh2Uint8Buffer[offset + 10] & 15) * 0.125 - 1;
    }
  }
  fillCenters(centers) {
    const { counts, splatUint16Buffer } = this;
    for (let i2 = 0; i2 < counts; i2++) {
      const i3 = i2 * 3;
      const i8 = i2 * 8;
      centers[i3 + 0] = fromHalf(splatUint16Buffer[i8 + 0]);
      centers[i3 + 1] = fromHalf(splatUint16Buffer[i8 + 1]);
      centers[i3 + 2] = fromHalf(splatUint16Buffer[i8 + 2]);
    }
  }
  serialize() {
    return {
      counts: this.counts,
      shDegree: this.shDegree,
      samplers: [this.splatSampler, this.sh1Sampler, this.sh2Sampler]
    };
  }
  deserialize(data) {
    const { counts, shDegree, samplers } = data;
    this.counts = counts;
    this.shDegree = shDegree;
    const { w: width, h: height, d: depth } = computeTextureSize(counts, this.maxTextureSize);
    const pixelCounts = width * height * depth;
    const splatSampler = this.splatSampler = samplers[0] ?? {
      width,
      height,
      depth,
      format: 1 /* RGBA_UINT */,
      source: new Uint8Array(16 * pixelCounts)
    };
    this.splatUint8Buffer = new Uint8Array(splatSampler.source.buffer);
    this.splatUint16Buffer = new Uint16Array(splatSampler.source.buffer);
    const sh1Sampler = this.sh1Sampler = samplers[1] ?? {
      width,
      height,
      depth,
      format: shDegree === 1 ? 0 /* RG_UINT */ : 1 /* RGBA_UINT */,
      source: new Uint8Array((shDegree >= 1 ? shDegree === 1 ? 8 : 16 : 0) * pixelCounts)
    };
    this.sh1Uint8Buffer = sh1Sampler.source;
    this.sh1Uint32Buffer = new Uint32Array(sh1Sampler.source.buffer);
    const sh2Sampler = this.sh2Sampler = samplers[2] ?? {
      width,
      height,
      depth,
      format: 1 /* RGBA_UINT */,
      source: new Uint8Array((shDegree >= 3 ? 16 : 0) * pixelCounts)
    };
    this.sh2Uint8Buffer = sh2Sampler.source;
  }
};

// ../../external/egs-core/packages/loaders/splat-loader/splat/SogSplatData.ts
var SogSplatData = class extends SplatData {
  constructor() {
    super(...arguments);
    this.counts = 0;
    this.shDegree = 0;
  }
  init(_counts, _shDegree) {
    throw new Error("Method not implemented.");
  }
  load(meta, meansL, meansU, quats, scales, colors, shNLabels, shNCentroids) {
    this.meta = meta;
    this.meansL = meansL;
    this.meansU = meansU;
    this.quats = quats;
    this.scales = scales;
    this.colors = colors;
    this.shNLabels = shNLabels;
    this.shNCentroids = shNCentroids;
  }
  set(_i, _single) {
    throw new Error("Method not implemented.");
  }
  setCenter(_i, _x, _y, _z) {
    throw new Error("Method not implemented.");
  }
  setScale(_i, _sx, _sy, _sz) {
    throw new Error("Method not implemented.");
  }
  setQuat(_i, _qx, _qy, _qz, _qw) {
    throw new Error("Method not implemented.");
  }
  setColor(_i, _r, _g, _b2) {
    throw new Error("Method not implemented.");
  }
  setAlpha(_i, _a2) {
    throw new Error("Method not implemented.");
  }
  setShN(_i, _shN) {
    throw new Error("Method not implemented.");
  }
  get(_i, _single) {
    throw new Error("Method not implemented.");
  }
  getCenter(_i, _single) {
    throw new Error("Method not implemented.");
  }
  getScale(_i, _single) {
    throw new Error("Method not implemented.");
  }
  getQuat(_i, _single) {
    throw new Error("Method not implemented.");
  }
  getColor(_i, _single) {
    throw new Error("Method not implemented.");
  }
  getAlpha(_i, _single) {
    throw new Error("Method not implemented.");
  }
  getShN(_i, _shN) {
    throw new Error("Method not implemented.");
  }
  fillCenters(_centers) {
    throw new Error("Method not implemented.");
  }
  serialize() {
    return {
      counts: this.meta.counts,
      shDegree: this.meta.shDegree,
      samplers: [
        this.meansL,
        this.meansU,
        this.quats,
        this.scales,
        this.colors,
        this.shNLabels,
        this.shNCentroids
      ].filter((v) => !!v).map((v) => ({
        width: 1,
        height: 1,
        depth: 1,
        format: 1 /* RGBA_UINT */,
        source: v
      })),
      extras: [this.meta]
    };
  }
  deserialize(data) {
    const { samplers, extras = [] } = data;
    this.meta = extras[0];
    this.meansL = samplers[0].source;
    this.meansU = samplers[1].source;
    this.quats = samplers[2].source;
    this.scales = samplers[3].source;
    this.colors = samplers[4].source;
    if (samplers[5]) {
      this.shNLabels = samplers[5].source;
    }
    if (samplers[6]) {
      this.shNCentroids = samplers[6].source;
    }
  }
};

// ../../external/egs-core/packages/loaders/splat-loader/file/esz.ts
var ESZ_MAGIC = 2500660;
var ESZ_VERSION = 2;
var HIGH_PRECISION_STRIDE = 16;
var TEMP_ROT2 = new Array(4);
var PERM_TABLE2 = [
  // original quat idx ---> actual storage idx
  [0, 1, 2, 3],
  [3, 1, 2, 0],
  [1, 3, 2, 0],
  [1, 2, 3, 0]
];
var COLOR_SCALE2 = SH_C0 / 0.15;
var SCALE_LUT2 = new Float32Array(256);
var COLOR_LUT2 = new Float32Array(256);
for (let i2 = 0; i2 < 256; i2++) {
  SCALE_LUT2[i2] = Math.exp(i2 / 16 - 10);
  COLOR_LUT2[i2] = (i2 / 255 - 0.5) * COLOR_SCALE2 + 0.5;
}
function logTransform(value) {
  return Math.sign(value) * Math.log(Math.abs(value) + 1);
}
var EszFile = class {
  async readLowPrecisionLayout(data, blockOffset, meta, cursor) {
    const {
      counts,
      shDegree,
      box: {
        min: [boxMinX, boxMinY, boxMinZ],
        max: [boxMaxX, boxMaxY, boxMaxZ]
      }
    } = meta;
    const readImage = async () => {
      const size = await cursor.readUint32();
      const buffer2 = await cursor.readExact(size);
      return (await decodeImage(buffer2.buffer)).data;
    };
    {
      const minX = logTransform(boxMinX);
      const minY = logTransform(boxMinY);
      const minZ = logTransform(boxMinZ);
      const maxX = logTransform(boxMaxX);
      const maxY = logTransform(boxMaxY);
      const maxZ = logTransform(boxMaxZ);
      const rangeX = (maxX - minX) / 65535;
      const rangeY = (maxY - minY) / 65535;
      const rangeZ = (maxZ - minZ) / 65535;
      const meansL = await readImage();
      const meansU = await readImage();
      for (let i2 = 0; i2 < counts; i2++) {
        const target = blockOffset + i2;
        const o = i2 * 4;
        const x2 = minX + rangeX * (meansL[o + 0] + (meansU[o + 0] << 8));
        const y = minY + rangeY * (meansL[o + 1] + (meansU[o + 1] << 8));
        const z = minZ + rangeZ * (meansL[o + 2] + (meansU[o + 2] << 8));
        data.setCenter(
          target,
          Math.sign(x2) * (Math.exp(Math.abs(x2)) - 1),
          Math.sign(y) * (Math.exp(Math.abs(y)) - 1),
          Math.sign(z) * (Math.exp(Math.abs(z)) - 1)
        );
      }
    }
    {
      const scales = await readImage();
      for (let i2 = 0; i2 < counts; i2++) {
        const o = i2 * 4;
        data.setScale(
          blockOffset + i2,
          SCALE_LUT2[scales[o + 0]],
          SCALE_LUT2[scales[o + 1]],
          SCALE_LUT2[scales[o + 2]]
        );
      }
    }
    {
      const quats = await readImage();
      for (let i2 = 0; i2 < counts; i2++) {
        const o = i2 * 4;
        TEMP_ROT2[0] = (quats[o + 0] / 255 - 0.5) * Math.SQRT2;
        TEMP_ROT2[1] = (quats[o + 1] / 255 - 0.5) * Math.SQRT2;
        TEMP_ROT2[2] = (quats[o + 2] / 255 - 0.5) * Math.SQRT2;
        TEMP_ROT2[3] = Math.sqrt(
          Math.max(
            0,
            1 - TEMP_ROT2[0] * TEMP_ROT2[0] - TEMP_ROT2[1] * TEMP_ROT2[1] - TEMP_ROT2[2] * TEMP_ROT2[2]
          )
        );
        const perm = PERM_TABLE2[quats[o + 3] - 252];
        data.setQuat(
          blockOffset + i2,
          TEMP_ROT2[perm[0]],
          TEMP_ROT2[perm[1]],
          TEMP_ROT2[perm[2]],
          TEMP_ROT2[perm[3]]
        );
      }
    }
    {
      const colors = await readImage();
      for (let i2 = 0; i2 < counts; i2++) {
        const target = blockOffset + i2;
        const o = i2 * 4;
        data.setColor(target, COLOR_LUT2[colors[o + 0]], COLOR_LUT2[colors[o + 1]], COLOR_LUT2[colors[o + 2]]);
        data.setAlpha(target, colors[o + 3] / 255);
      }
    }
    if (shDegree > 0) {
      const shCounts = SH_MAPS[shDegree];
      const shCoeffs = shCounts / 3;
      const shN = new Array(shCounts).fill(0);
      const buffer2 = await readImage();
      for (let i2 = 0; i2 < counts; i2++) {
        const o = i2 * shCoeffs * 4;
        for (let j = 0; j < shCoeffs; j++) {
          shN[j * 3 + 0] = (buffer2[o + j * 4 + 0] - 128) / 128;
          shN[j * 3 + 1] = (buffer2[o + j * 4 + 1] - 128) / 128;
          shN[j * 3 + 2] = (buffer2[o + j * 4 + 2] - 128) / 128;
        }
        data.setShN(blockOffset + i2, shN);
      }
    }
  }
  async readHighPrecisionLayout(data, blockOffset, meta, cursor) {
    const { counts, shDegree } = meta;
    const shGroups = SH_MAPS[shDegree] / 3;
    const segmentCount = 2 + Math.ceil(shGroups / 4);
    const expectedLength = counts * HIGH_PRECISION_STRIDE;
    if (data instanceof CompressedSplatData) {
      const samplers = data.serialize().samplers;
      for (let segmentIndex = 0; segmentIndex < segmentCount; segmentIndex++) {
        const length = await cursor.readUint32(true);
        if (length !== expectedLength) {
          throw new Error(`Invalid ESZ high segment size: expected ${expectedLength}, got ${length}`);
        }
        const target = samplers[segmentIndex].source;
        if (target.byteLength) {
          await cursor.readInto(target, blockOffset * HIGH_PRECISION_STRIDE, length);
        } else {
          await cursor.skip(length);
        }
      }
      return;
    }
    const decoder = new StreamChunkDecoder(cursor);
    await this.readHighPrecisionSegment(cursor, decoder, counts, (view, start, batchCounts) => {
      for (let i2 = 0; i2 < batchCounts; i2++) {
        const target = blockOffset + start + i2;
        const o = i2 * HIGH_PRECISION_STRIDE;
        data.setCenter(
          target,
          view.getFloat32(o + 0, true),
          view.getFloat32(o + 4, true),
          view.getFloat32(o + 8, true)
        );
        data.setAlpha(target, fromHalf(view.getUint16(o + 12, true)));
      }
    });
    await this.readHighPrecisionSegment(cursor, decoder, counts, (view, start, batchCounts) => {
      for (let i2 = 0; i2 < batchCounts; i2++) {
        const target = blockOffset + start + i2;
        const o = i2 * HIGH_PRECISION_STRIDE;
        data.setColor(
          target,
          fromHalf(view.getUint16(o + 0, true)),
          fromHalf(view.getUint16(o + 2, true)),
          fromHalf(view.getUint16(o + 4, true))
        );
        data.setScale(
          target,
          Math.exp(fromHalf(view.getUint16(o + 6, true))),
          Math.exp(fromHalf(view.getUint16(o + 8, true))),
          Math.exp(fromHalf(view.getUint16(o + 10, true)))
        );
        const packedQuat = view.getUint32(o + 12, true);
        const quat = decodeQuatOct(
          (packedQuat & 1023) / 1023 * 2 - 1,
          (packedQuat >>> 10 & 1023) / 1023 * 2 - 1,
          (packedQuat >>> 20 & 4095) / 4095
        );
        data.setQuat(target, quat[0], quat[1], quat[2], quat[3]);
      }
    });
    const shN = new Array(SH_MAPS[shDegree]).fill(0);
    for (let groupOffset = 0; groupOffset < shGroups; groupOffset += 4) {
      const groupCounts = Math.min(4, shGroups - groupOffset);
      await this.readHighPrecisionSegment(cursor, decoder, counts, (view, start, batchCounts) => {
        for (let i2 = 0; i2 < batchCounts; i2++) {
          const target = blockOffset + start + i2;
          if (groupOffset > 0) {
            data.getShN(target, shN);
          }
          const o = i2 * HIGH_PRECISION_STRIDE;
          for (let j = 0; j < groupCounts; j++) {
            decode111011s(view.getUint32(o + j * 4, true), shN, (groupOffset + j) * 3);
          }
          data.setShN(target, shN);
        }
      });
    }
  }
  async readHighPrecisionSegment(cursor, decoder, counts, decode) {
    const byteLength = await cursor.readUint32(true);
    const expectedByteLength = counts * HIGH_PRECISION_STRIDE;
    if (byteLength !== expectedByteLength) {
      throw new Error(`Invalid ESZ high segment size: expected ${expectedByteLength}, got ${byteLength}`);
    }
    await decoder.decode([
      {
        init: () => [counts, HIGH_PRECISION_STRIDE],
        decode: (start, batchCounts, buffer2) => decode(new DataView(buffer2.buffer, buffer2.byteOffset, buffer2.byteLength), start, batchCounts)
      }
    ]);
  }
  async read(stream, _contentLength, data) {
    const decompressor = await createZstdDecompressor(128 * 1024);
    const decompressed = stream.pipeThrough(
      new TransformStream({
        transform(chunk, controller) {
          for (const output of decompressor.feed(chunk)) {
            controller.enqueue(output);
          }
        },
        flush(controller) {
          for (const output of decompressor.finish()) {
            controller.enqueue(output);
          }
        }
      })
    );
    const cursor = new ByteStreamCursor(decompressed);
    try {
      if (await cursor.readUint32(true) !== ESZ_MAGIC) {
        throw new Error("Invalid ESZ file: missing EGS magic");
      }
      const metaLength = await cursor.readUint32(true);
      const metaBuffer = await cursor.readExact(metaLength);
      const meta = JSON.parse(new TextDecoder().decode(metaBuffer));
      if (meta.version !== ESZ_VERSION) {
        throw new Error(`Unsupported ESZ version: ${meta.version}`);
      }
      if (meta.layout !== "low" && meta.layout !== "high") {
        throw new Error(`Unsupported ESZ layout: ${meta.layout}`);
      }
      const offset = await data.initBlock(meta.counts, meta.shDegree);
      if (meta.layout === "high") {
        await this.readHighPrecisionLayout(data, offset, meta, cursor);
      } else {
        await this.readLowPrecisionLayout(data, offset, meta, cursor);
      }
      data.finishBlock();
    } finally {
      await cursor.cancel().catch(() => {
      });
      decompressor.free();
    }
  }
  async write(_stream, _data) {
    throw new Error("Method not implemented.");
  }
};

// ../../external/egs-core/packages/loaders/splat-loader/helper.ts
function createSplatFile(type) {
  switch (type) {
    case 0 /* PLY */: {
      return new PlyFile();
    }
    case 1 /* SPZ */: {
      return new SpzFile();
    }
    case 3 /* KSPLAT */: {
      return new KsplatFile();
    }
    case 2 /* SPLAT */: {
      return new SplatFile();
    }
    case 4 /* SOG */: {
      return new SogFile();
    }
    case 5 /* LCC */: {
      return new LccFile();
    }
    case 6 /* ESZ */: {
      return new EszFile();
    }
  }
}
function createSplatData(type, maxShDegree, maxTextureSize) {
  switch (type) {
    case 0 /* Raw */: {
      return new RawSplatData(maxShDegree, maxTextureSize);
    }
    case 1 /* Compressed */: {
      return new CompressedSplatData(maxShDegree, maxTextureSize);
    }
    case 2 /* SuperCompressed */: {
      return new SuperCompressedSplatData(maxShDegree, maxTextureSize);
    }
    case 3 /* Sog */: {
      return new SogSplatData(maxShDegree, maxTextureSize);
    }
  }
}

// ../../external/egs-core/packages/loaders/splat-loader/worker.ts
var writer;
self.onmessage = async (event) => {
  try {
    const message = event.data;
    switch (message.taskType) {
      case "ParseSplat" /* ParseSplat */: {
        const {
          type,
          packType,
          stream,
          contentLength,
          extras: { maxShDegree, maxTextureSize }
        } = event.data.payload;
        const splatData = createSplatData(packType, maxShDegree, maxTextureSize);
        const file = createSplatFile(type);
        let reader = stream;
        if (!reader) {
          const stream2 = new TransformStream();
          writer = stream2.writable.getWriter();
          reader = stream2.readable;
        }
        if (packType === 3 /* Sog */) {
          await file.load(reader, contentLength);
          const { meta, refs } = file;
          let splatMeta;
          if (meta.version === void 0) {
            const m = meta;
            splatMeta = {
              version: 1,
              counts: m.means.shape[0],
              shDegree: NUM_F_REST_TO_SH_DEGREE[m.shN?.shape?.[1] ?? 0],
              means: {
                mins: [m.means.mins[0], m.means.mins[1], m.means.mins[2]],
                maxs: [m.means.maxs[0], m.means.maxs[1], m.means.maxs[2]]
              },
              scales: {
                mins: [m.scales.mins[0], m.scales.mins[1], m.scales.mins[2]],
                maxs: [m.scales.maxs[0], m.scales.maxs[1], m.scales.maxs[2]]
              },
              sh0: {
                mins: [m.sh0.mins[0], m.sh0.mins[1], m.sh0.mins[2], m.sh0.mins[3]],
                maxs: [m.sh0.maxs[0], m.sh0.maxs[1], m.sh0.maxs[2], m.sh0.maxs[3]]
              },
              shN: m.shN ? {
                mins: m.shN.mins,
                maxs: m.shN.maxs
              } : void 0
            };
          } else {
            const m = meta;
            splatMeta = {
              version: 2,
              counts: m.count,
              shDegree: m.shN?.bands ?? 0,
              means: {
                mins: [m.means.mins[0], m.means.mins[1], m.means.mins[2]],
                maxs: [m.means.maxs[0], m.means.maxs[1], m.means.maxs[2]]
              },
              scales: {
                codebook: m.scales.codebook
              },
              sh0: {
                codebook: m.sh0.codebook
              },
              shN: m.shN ? {
                codebook: m.shN.codebook
              } : void 0
            };
          }
          splatData.load(
            splatMeta,
            refs[meta.means.files[0]],
            refs[meta.means.files[1]],
            refs[meta.scales.files[0]],
            refs[meta.quats.files[0]],
            refs[meta.sh0.files[0]],
            ...meta.shN ? [refs[meta.shN.files[0]], refs[meta.shN.files[1]]] : []
          );
        } else {
          await file.read(reader, contentLength, splatData);
        }
        writer = void 0;
        const splats = splatData.serialize();
        const payload = { status: 0 /* Success */, payload: splats };
        postMessage(
          payload,
          splats.samplers.map((v) => v.source.buffer)
        );
        return;
      }
      case "PostStreamChunk" /* PostStreamChunk */: {
        const { chunk } = event.data.payload;
        if (!writer) {
          return;
        }
        if (chunk) {
          writer.write(chunk);
        } else {
          writer.close();
        }
        return;
      }
      default: {
        const check = message.taskType;
        throw new Error(`Unsupported task type: ${check}.`);
      }
    }
  } catch (e) {
    console.error(e);
    postMessage({ status: 1 /* Fail */, payload: e.toString() });
  }
};
//# sourceMappingURL=splat-worker.js.map
