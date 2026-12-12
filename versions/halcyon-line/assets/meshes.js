(function () {
  'use strict';

  var HL = (window.HL = window.HL || {});
  var M = HL.math;
  var W = HL.world;

  // Vertex layout: 12 floats per vertex
  // [px, py, pz, nx, ny, nz, cr, cg, cb, ao, roughness, emissiveMode]
  var VERT_FLOATS = 12;

  function MeshBuilder(initialVerts, initialIndices) {
    this.vCap = initialVerts || 1024;
    this.iCap = initialIndices || 2048;
    this.verts = new Float32Array(this.vCap * VERT_FLOATS);
    this.indices = new Uint32Array(this.iCap);
    this.vCount = 0;
    this.iCount = 0;
  }

  MeshBuilder.prototype.clear = function () {
    this.vCount = 0;
    this.iCount = 0;
  };

  MeshBuilder.prototype.ensure = function (addV, addI) {
    if (this.vCount + addV > this.vCap) {
      while (this.vCount + addV > this.vCap) this.vCap *= 2;
      var nv = new Float32Array(this.vCap * VERT_FLOATS);
      nv.set(this.verts.subarray(0, this.vCount * VERT_FLOATS));
      this.verts = nv;
    }
    if (this.iCount + addI > this.iCap) {
      while (this.iCount + addI > this.iCap) this.iCap *= 2;
      var ni = new Uint32Array(this.iCap);
      ni.set(this.indices.subarray(0, this.iCount));
      this.indices = ni;
    }
  };

  MeshBuilder.prototype.pushVert = function (px, py, pz, nx, ny, nz, r, g, b, ao, rough, em) {
    this.ensure(1, 0);
    var o = this.vCount * VERT_FLOATS;
    var v = this.verts;
    v[o] = px; v[o + 1] = py; v[o + 2] = pz;
    v[o + 3] = nx; v[o + 4] = ny; v[o + 5] = nz;
    v[o + 6] = r; v[o + 7] = g; v[o + 8] = b;
    v[o + 9] = ao; v[o + 10] = rough; v[o + 11] = em || 0;
    return this.vCount++;
  };

  MeshBuilder.prototype.pushTri = function (a, b, c) {
    this.ensure(0, 3);
    var idx = this.indices;
    var o = this.iCount;
    idx[o] = a; idx[o + 1] = b; idx[o + 2] = c;
    this.iCount += 3;
  };

  MeshBuilder.prototype.addQuad = function (p0, p1, p2, p3, col, ao0, ao2, rough, em) {
    var ux = p1[0] - p0[0], uy = p1[1] - p0[1], uz = p1[2] - p0[2];
    var vx = p3[0] - p0[0], vy = p3[1] - p0[1], vz = p3[2] - p0[2];
    var nx = uy * vz - uz * vy;
    var ny = uz * vx - ux * vz;
    var nz = ux * vy - uy * vx;
    var nl = Math.hypot(nx, ny, nz) || 1;
    nx /= nl; ny /= nl; nz /= nl;

    var r = col[0], g = col[1], b = col[2];
    var aBtm = ao0 !== undefined ? ao0 : 1.0;
    var aTop = ao2 !== undefined ? ao2 : aBtm;
    var rg = rough !== undefined ? rough : 0.65;
    var e = em || 0;

    var i0 = this.pushVert(p0[0], p0[1], p0[2], nx, ny, nz, r, g, b, aBtm, rg, e);
    var i1 = this.pushVert(p1[0], p1[1], p1[2], nx, ny, nz, r, g, b, aBtm, rg, e);
    var i2 = this.pushVert(p2[0], p2[1], p2[2], nx, ny, nz, r, g, b, aTop, rg, e);
    var i3 = this.pushVert(p3[0], p3[1], p3[2], nx, ny, nz, r, g, b, aTop, rg, e);
    this.pushTri(i0, i1, i2);
    this.pushTri(i0, i2, i3);
  };

  MeshBuilder.prototype.addTriFlat = function (p0, p1, p2, col, ao, rough, em) {
    var ux = p1[0] - p0[0], uy = p1[1] - p0[1], uz = p1[2] - p0[2];
    var vx = p2[0] - p0[0], vy = p2[1] - p0[1], vz = p2[2] - p0[2];
    var nx = uy * vz - uz * vy;
    var ny = uz * vx - ux * vz;
    var nz = ux * vy - uy * vx;
    var nl = Math.hypot(nx, ny, nz) || 1;
    nx /= nl; ny /= nl; nz /= nl;
    var a = ao !== undefined ? ao : 1.0;
    var rg = rough !== undefined ? rough : 0.65;
    var e = em || 0;
    var i0 = this.pushVert(p0[0], p0[1], p0[2], nx, ny, nz, col[0], col[1], col[2], a, rg, e);
    var i1 = this.pushVert(p1[0], p1[1], p1[2], nx, ny, nz, col[0], col[1], col[2], a, rg, e);
    var i2 = this.pushVert(p2[0], p2[1], p2[2], nx, ny, nz, col[0], col[1], col[2], a, rg, e);
    this.pushTri(i0, i1, i2);
  };

  MeshBuilder.prototype.addBox = function (cx, cy, cz, sx, sy, sz, col, rough, em, aoBottom, aoTop) {
    var hx = sx * 0.5, hy = sy * 0.5, hz = sz * 0.5;
    var x0 = cx - hx, x1 = cx + hx;
    var y0 = cy - hy, y1 = cy + hy;
    var z0 = cz - hz, z1 = cz + hz;
    var ab = aoBottom !== undefined ? aoBottom : 0.78;
    var at = aoTop !== undefined ? aoTop : 1.0;
    var rg = rough !== undefined ? rough : 0.55;
    var e = em || 0;

    // +Z
    this.addQuad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], col, ab, at, rg, e);
    // -Z
    this.addQuad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], col, ab, at, rg, e);
    // +X
    this.addQuad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], col, ab, at, rg, e);
    // -X
    this.addQuad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], col, ab, at, rg, e);
    // +Y
    this.addQuad([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], col, at, at, rg, e);
    // -Y
    this.addQuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], col, ab * 0.85, ab * 0.85, rg, e);
  };

  MeshBuilder.prototype.addTaperedY = function (cx, y0, cz, wx0, wz0, wx1, wz1, h, col, rough, em, aoB, aoT) {
    var y1 = y0 + h;
    var ax0 = cx - wx0 * 0.5, ax1 = cx + wx0 * 0.5;
    var az0 = cz - wz0 * 0.5, az1 = cz + wz0 * 0.5;
    var bx0 = cx - wx1 * 0.5, bx1 = cx + wx1 * 0.5;
    var bz0 = cz - wz1 * 0.5, bz1 = cz + wz1 * 0.5;
    var ab = aoB !== undefined ? aoB : 0.78;
    var at = aoT !== undefined ? aoT : 1.0;
    var rg = rough !== undefined ? rough : 0.65;
    var e = em || 0;

    this.addQuad([ax0, y0, az1], [ax1, y0, az1], [bx1, y1, bz1], [bx0, y1, bz1], col, ab, at, rg, e);
    this.addQuad([ax1, y0, az0], [ax0, y0, az0], [bx0, y1, bz0], [bx1, y1, bz0], col, ab, at, rg, e);
    this.addQuad([ax1, y0, az1], [ax1, y0, az0], [bx1, y1, bz0], [bx1, y1, bz1], col, ab, at, rg, e);
    this.addQuad([ax0, y0, az0], [ax0, y0, az1], [bx0, y1, bz1], [bx0, y1, bz0], col, ab, at, rg, e);
    if (wx1 > 0.001 && wz1 > 0.001) {
      this.addQuad([bx0, y1, bz1], [bx1, y1, bz1], [bx1, y1, bz0], [bx0, y1, bz0], col, at, at, rg, e);
    }
    if (wx0 > 0.001 && wz0 > 0.001) {
      this.addQuad([ax0, y0, az0], [ax1, y0, az0], [ax1, y0, az1], [ax0, y0, az1], col, ab, ab, rg, e);
    }
  };

  // Smooth or faceted cylinder along 'x', 'y', or 'z'
  MeshBuilder.prototype.addCylinder = function (cx, cy, cz, r0, r1, len, segs, axis, col, rough, em, ao0, ao1, caps) {
    var half = len * 0.5;
    var rg = rough !== undefined ? rough : 0.5;
    var e = em || 0;
    var a0 = ao0 !== undefined ? ao0 : 0.85;
    var a1 = ao1 !== undefined ? ao1 : 1.0;
    var withCaps = caps !== false;
    var slopeN = (r0 - r1) / (len || 1e-4);

    var baseRing0 = this.vCount;
    for (var i = 0; i <= segs; i++) {
      var ang = (i / segs) * Math.PI * 2;
      var ca = Math.cos(ang);
      var sa = Math.sin(ang);
      var px0, py0, pz0, px1, py1, pz1, nx, ny, nz;

      if (axis === 'y') {
        px0 = cx + ca * r0; py0 = cy - half; pz0 = cz + sa * r0;
        px1 = cx + ca * r1; py1 = cy + half; pz1 = cz + sa * r1;
        nx = ca; ny = slopeN; nz = sa;
      } else if (axis === 'z') {
        px0 = cx + ca * r0; py0 = cy + sa * r0; pz0 = cz - half;
        px1 = cx + ca * r1; py1 = cy + sa * r1; pz1 = cz + half;
        nx = ca; ny = sa; nz = slopeN;
      } else {
        px0 = cx - half; py0 = cy + ca * r0; pz0 = cz + sa * r0;
        px1 = cx + half; py1 = cy + ca * r1; pz1 = cz + sa * r1;
        nx = slopeN; ny = ca; nz = sa;
      }
      var nl = Math.hypot(nx, ny, nz) || 1;
      nx /= nl; ny /= nl; nz /= nl;

      this.pushVert(px0, py0, pz0, nx, ny, nz, col[0], col[1], col[2], a0, rg, e);
      this.pushVert(px1, py1, pz1, nx, ny, nz, col[0], col[1], col[2], a1, rg, e);
    }

    for (var j = 0; j < segs; j++) {
      var k0 = baseRing0 + j * 2;
      var k1 = k0 + 1;
      var k2 = k0 + 2;
      var k3 = k0 + 3;
      if (axis === 'y') {
        this.pushTri(k0, k2, k3);
        this.pushTri(k0, k3, k1);
      } else {
        this.pushTri(k0, k1, k3);
        this.pushTri(k0, k3, k2);
      }
    }

    if (withCaps && r0 > 0.002) {
      var c0x = axis === 'x' ? cx - half : cx;
      var c0y = axis === 'y' ? cy - half : cy;
      var c0z = axis === 'z' ? cz - half : cz;
      var n0x = axis === 'x' ? -1 : 0;
      var n0y = axis === 'y' ? -1 : 0;
      var n0z = axis === 'z' ? -1 : 0;
      var ic0 = this.pushVert(c0x, c0y, c0z, n0x, n0y, n0z, col[0], col[1], col[2], a0, rg, e);
      var rStart0 = this.vCount;
      for (var c = 0; c <= segs; c++) {
        var ang0 = (c / segs) * Math.PI * 2;
        var ca0 = Math.cos(ang0), sa0 = Math.sin(ang0);
        var vx0 = axis === 'x' ? c0x : cx + ca0 * r0;
        var vy0 = axis === 'y' ? c0y : (axis === 'x' ? cy + ca0 * r0 : cy + sa0 * r0);
        var vz0 = axis === 'z' ? c0z : cz + sa0 * r0;
        this.pushVert(vx0, vy0, vz0, n0x, n0y, n0z, col[0], col[1], col[2], a0, rg, e);
      }
      for (var c2 = 0; c2 < segs; c2++) {
        if (axis === 'y') {
          this.pushTri(ic0, rStart0 + c2, rStart0 + c2 + 1);
        } else {
          this.pushTri(ic0, rStart0 + c2 + 1, rStart0 + c2);
        }
      }
    }

    if (withCaps && r1 > 0.002) {
      var c1x = axis === 'x' ? cx + half : cx;
      var c1y = axis === 'y' ? cy + half : cy;
      var c1z = axis === 'z' ? cz + half : cz;
      var n1x = axis === 'x' ? 1 : 0;
      var n1y = axis === 'y' ? 1 : 0;
      var n1z = axis === 'z' ? 1 : 0;
      var ic1 = this.pushVert(c1x, c1y, c1z, n1x, n1y, n1z, col[0], col[1], col[2], a1, rg, e);
      var rStart1 = this.vCount;
      for (var d = 0; d <= segs; d++) {
        var ang1 = (d / segs) * Math.PI * 2;
        var ca1 = Math.cos(ang1), sa1 = Math.sin(ang1);
        var vx1 = axis === 'x' ? c1x : cx + ca1 * r1;
        var vy1 = axis === 'y' ? c1y : (axis === 'x' ? cy + ca1 * r1 : cy + sa1 * r1);
        var vz1 = axis === 'z' ? c1z : cz + sa1 * r1;
        this.pushVert(vx1, vy1, vz1, n1x, n1y, n1z, col[0], col[1], col[2], a1, rg, e);
      }
      for (var d2 = 0; d2 < segs; d2++) {
        if (axis === 'y') {
          this.pushTri(ic1, rStart1 + d2 + 1, rStart1 + d2);
        } else {
          this.pushTri(ic1, rStart1 + d2, rStart1 + d2 + 1);
        }
      }
    }
  };

  // Faceted low-poly icosphere/octasphere crown for organic trees & bushes
  MeshBuilder.prototype.addFoliageCrown = function (cx, cy, cz, rx, ry, rz, col, rough, jitterSeed) {
    var latSegs = 4;
    var lonSegs = 7;
    var rng = M.createRng(jitterSeed || 1337);
    var grid = [];
    for (var i = 0; i <= latSegs; i++) {
      var v = i / latSegs;
      var phi = v * Math.PI;
      var sinP = Math.sin(phi);
      var cosP = Math.cos(phi);
      var row = [];
      for (var j = 0; j < lonSegs; j++) {
        var u = j / lonSegs;
        var th = u * Math.PI * 2 + (i % 2) * 0.22;
        var jit = (i === 0 || i === latSegs) ? 1.0 : (0.86 + 0.26 * rng());
        var px = cx + Math.cos(th) * sinP * rx * jit;
        var py = cy + cosP * ry * jit;
        var pz = cz + Math.sin(th) * sinP * rz * jit;
        row.push([px, py, pz]);
      }
      grid.push(row);
    }

    var rg = rough !== undefined ? rough : 0.82;
    for (var la = 0; la < latSegs; la++) {
      var ao = M.lerp(0.62, 1.0, 1.0 - la / latSegs);
      for (var lo = 0; lo < lonSegs; lo++) {
        var loNext = (lo + 1) % lonSegs;
        var p00 = grid[la][lo];
        var p01 = grid[la][loNext];
        var p10 = grid[la + 1][lo];
        var p11 = grid[la + 1][loNext];
        if (la > 0) this.addTriFlat(p00, p11, p10, col, ao, rg, 0);
        if (la < latSegs - 1) this.addTriFlat(p00, p01, p11, col, ao, rg, 0);
      }
    }
  };

  MeshBuilder.prototype.toGeometry = function () {
    return {
      verts: this.verts.slice(0, this.vCount * VERT_FLOATS),
      indices: this.indices.slice(0, this.iCount),
      vCount: this.vCount,
      iCount: this.iCount
    };
  };

  // =========================================================================
  // 5-CAR ARTICULATED HALCYON EXPRESS TRAIN MESHES
  // Local coordinates: -Z = forward, +Y = up from railhead (y=0), X = right
  // =========================================================================
  function buildTrainMeshes() {
    var TEAL = [0.09, 0.24, 0.31];
    var TEAL_DARK = [0.06, 0.16, 0.22];
    var CREAM = [0.94, 0.89, 0.79];
    var BRASS = [0.89, 0.68, 0.30];
    var IRON = [0.14, 0.16, 0.19];
    var GRAPHITE = [0.19, 0.22, 0.25];
    var ROOF_SLATE = [0.20, 0.24, 0.28];
    var CRIMSON = [0.72, 0.20, 0.16];
    var STEEL = [0.78, 0.82, 0.86];
    var WINDOW_WARM = [1.0, 0.80, 0.42];
    var HEADLAMP_GOLD = [1.0, 0.94, 0.72];
    var TAIL_RUBY = [1.0, 0.16, 0.12];
    var COAL = [0.11, 0.12, 0.14];

    // 1. Locomotive static body (length ~10.4m, front z=-5.1, rear z=+5.0)
    var mb = new MeshBuilder(2048, 4096);

    // Main chassis spine & underframe
    mb.addBox(0, 0.78, -0.1, 1.48, 0.44, 9.4, IRON, 0.55, 0, 0.45, 0.75);
    // Front buffer beam + crimson pilot / cowcatcher
    mb.addBox(0, 0.66, -4.92, 2.52, 0.38, 0.36, CRIMSON, 0.42, 0, 0.6, 0.95);
    // Sloped cowcatcher wedge
    mb.addQuad([-1.16, 0.18, -5.58], [1.16, 0.18, -5.58], [1.20, 0.56, -4.95], [-1.20, 0.56, -4.95], CRIMSON, 0.6, 0.92, 0.45, 0);
    mb.addQuad([-1.16, 0.18, -5.58], [-1.20, 0.56, -4.95], [-1.20, 0.18, -4.95], [-1.16, 0.18, -5.58], CRIMSON, 0.6, 0.85, 0.45, 0);
    mb.addQuad([1.16, 0.18, -5.58], [1.20, 0.18, -4.95], [1.20, 0.56, -4.95], [1.16, 0.18, -5.58], CRIMSON, 0.6, 0.85, 0.45, 0);
    // Pilot small front wheels (non-driving truck at z=-3.95)
    for (var sgn = -1; sgn <= 1; sgn += 2) {
      mb.addCylinder(sgn * 0.76, 0.34, -3.95, 0.34, 0.34, 0.14, 14, 'x', STEEL, 0.22, 0, 0.65, 0.9);
      mb.addCylinder(sgn * 0.76, 0.34, -3.95, 0.24, 0.24, 0.16, 12, 'x', CRIMSON, 0.42, 0, 0.65, 0.9);
      // Steam cylinders at front sides
      mb.addCylinder(sgn * 1.07, 0.80, -3.05, 0.35, 0.35, 1.25, 14, 'z', GRAPHITE, 0.38, 0, 0.65, 0.95);
      mb.addCylinder(sgn * 1.07, 0.80, -3.05, 0.365, 0.365, 0.10, 14, 'z', BRASS, 0.22, 0, 0.8, 1.0);
      // Side running boards + brass trim
      mb.addBox(sgn * 1.14, 1.28, -0.35, 0.44, 0.10, 8.6, TEAL_DARK, 0.42, 0, 0.7, 0.95);
      mb.addBox(sgn * 1.36, 1.28, -0.35, 0.04, 0.11, 8.6, BRASS, 0.20, 0, 0.85, 1.0);
    }

    // Smokebox (front graphite section z = -4.35 .. -2.55)
    mb.addCylinder(0, 2.18, -3.45, 0.95, 0.95, 1.85, 20, 'z', GRAPHITE, 0.40, 0, 0.68, 1.0);
    // Rounded smokebox front door + brass ring + red number medallion
    mb.addCylinder(0, 2.18, -4.40, 0.86, 0.74, 0.16, 18, 'z', IRON, 0.35, 0, 0.75, 1.0);
    mb.addCylinder(0, 2.18, -4.49, 0.24, 0.24, 0.06, 14, 'z', CRIMSON, 0.35, 0, 0.9, 1.0);
    mb.addCylinder(0, 2.18, -4.47, 0.28, 0.28, 0.03, 14, 'z', BRASS, 0.20, 0, 0.9, 1.0);

    // Golden Headlamp housing & glowing lens
    mb.addBox(0, 3.24, -4.25, 0.46, 0.44, 0.48, BRASS, 0.20, 0, 0.85, 1.0);
    mb.addCylinder(0, 3.24, -4.50, 0.19, 0.19, 0.06, 14, 'z', HEADLAMP_GOLD, 0.1, 2.0, 1.0, 1.0);

    // Flared Smokestack (at z = -3.45, top y = 4.22)
    mb.addCylinder(0, 3.55, -3.45, 0.26, 0.22, 1.05, 16, 'y', GRAPHITE, 0.38, 0, 0.8, 1.0);
    mb.addCylinder(0, 4.14, -3.45, 0.22, 0.33, 0.22, 16, 'y', BRASS, 0.20, 0, 0.9, 1.0);

    // Main Prussian Teal Boiler (z = -2.55 .. +2.15)
    mb.addCylinder(0, 2.20, -0.20, 0.97, 1.01, 4.72, 20, 'z', TEAL, 0.32, 0, 0.68, 1.0);
    // 4 Burnished Brass Boiler Bands
    var bandZs = [-2.48, -1.25, 0.0, 1.25];
    for (var bi = 0; bi < bandZs.length; bi++) {
      mb.addCylinder(0, 2.20, bandZs[bi], 1.005, 1.005, 0.08, 20, 'z', BRASS, 0.18, 0, 0.75, 1.0);
    }

    // Steam dome & Sand dome + brass whistle
    mb.addCylinder(0, 3.32, -1.65, 0.38, 0.32, 0.48, 16, 'y', TEAL, 0.32, 0, 0.85, 1.0);
    mb.addCylinder(0, 3.58, -1.65, 0.32, 0.14, 0.16, 16, 'y', BRASS, 0.20, 0, 0.95, 1.0);
    mb.addCylinder(0, 3.34, 0.25, 0.42, 0.35, 0.54, 16, 'y', TEAL, 0.32, 0, 0.85, 1.0);
    mb.addCylinder(0, 3.63, 0.25, 0.35, 0.16, 0.18, 16, 'y', BRASS, 0.20, 0, 0.95, 1.0);
    mb.addCylinder(0.28, 3.38, 1.15, 0.06, 0.07, 0.34, 10, 'y', BRASS, 0.16, 0, 0.95, 1.0);

    // Engineer's Cab (z = +2.10 .. +4.75)
    mb.addBox(0, 2.02, 3.42, 2.68, 1.46, 2.64, TEAL, 0.34, 0, 0.72, 1.0);
    mb.addBox(0, 2.77, 3.42, 2.72, 0.09, 2.68, BRASS, 0.20, 0, 0.9, 1.0);
    // Cab upper window belt (cream frame + warm glowing interior glass)
    mb.addBox(0, 3.24, 3.42, 2.66, 0.88, 2.58, CREAM, 0.42, 0, 0.85, 1.0);
    // Glowing side & front cab windows
    mb.addBox(0, 3.25, 3.00, 2.70, 0.56, 0.74, WINDOW_WARM, 0.15, 1.0, 1.0, 1.0);
    mb.addBox(0, 3.25, 4.02, 2.70, 0.56, 0.74, WINDOW_WARM, 0.15, 1.0, 1.0, 1.0);
    mb.addBox(0, 3.26, 2.11, 2.10, 0.50, 0.08, WINDOW_WARM, 0.15, 1.0, 1.0, 1.0);
    // Arched Cab Roof overhang
    mb.addBox(0, 3.76, 3.55, 2.86, 0.18, 3.02, CRIMSON, 0.42, 0, 0.9, 1.0);
    mb.addBox(0, 3.89, 3.55, 2.30, 0.14, 2.94, ROOF_SLATE, 0.50, 0, 0.95, 1.0);

    var locoBody = mb.toGeometry();

    // 2. Spoked Crimson Driving Wheel pair (single axle centered at origin, radius = 0.68m)
    mb.clear();
    mb.addCylinder(0, 0, 0, 0.11, 0.11, 1.64, 10, 'x', IRON, 0.45, 0, 0.6, 0.8);
    for (var ws = -1; ws <= 1; ws += 2) {
      var wx = ws * 0.77;
      // Polished steel tread & flange
      mb.addCylinder(wx, 0, 0, 0.68, 0.68, 0.13, 20, 'x', STEEL, 0.18, 0, 0.75, 1.0);
      mb.addCylinder(wx - ws * 0.05, 0, 0, 0.72, 0.72, 0.04, 20, 'x', STEEL, 0.18, 0, 0.75, 1.0);
      // Crimson wheel center & hub
      mb.addCylinder(wx, 0, 0, 0.57, 0.57, 0.145, 18, 'x', CRIMSON, 0.36, 0, 0.75, 1.0);
      mb.addCylinder(wx + ws * 0.04, 0, 0, 0.18, 0.18, 0.16, 12, 'x', BRASS, 0.20, 0, 0.85, 1.0);
      // Counterweight crescent & crankpin (offset along +Y so wheel rotation is super visible!)
      mb.addBox(wx + ws * 0.04, -0.34, 0, 0.15, 0.24, 0.56, STEEL, 0.25, 0, 0.85, 1.0);
      mb.addCylinder(wx + ws * 0.11, 0.32, 0, 0.07, 0.07, 0.14, 8, 'x', BRASS, 0.18, 0, 0.9, 1.0);
    }
    var driveWheel = mb.toGeometry();

    // 3. Reciprocating Steel Coupling Rods (both sides x = ±0.92, spanning the 3 driving axles)
    mb.clear();
    for (var rs = -1; rs <= 1; rs += 2) {
      mb.addBox(rs * 0.92, 0, 0.95, 0.06, 0.13, 3.65, STEEL, 0.18, 0, 0.85, 1.0);
      mb.addBox(rs * 0.95, 0, -0.65, 0.08, 0.18, 0.22, BRASS, 0.20, 0, 0.9, 1.0);
      mb.addBox(rs * 0.95, 0, 0.95, 0.08, 0.18, 0.22, BRASS, 0.20, 0, 0.9, 1.0);
      mb.addBox(rs * 0.95, 0, 2.55, 0.08, 0.18, 0.22, BRASS, 0.20, 0, 0.9, 1.0);
    }
    var sideRods = mb.toGeometry();

    // 4. Shared 4-Wheel Swiveling Bogie (wheel truck for tender & passenger coaches)
    mb.clear();
    mb.addBox(0, 0.48, 0, 1.92, 0.18, 0.48, IRON, 0.55, 0, 0.5, 0.8);
    for (var bs = -1; bs <= 1; bs += 2) {
      mb.addBox(bs * 0.90, 0.46, 0, 0.12, 0.24, 2.35, GRAPHITE, 0.48, 0, 0.6, 0.9);
      for (var bz = -0.82; bz <= 0.83; bz += 1.64) {
        mb.addCylinder(bs * 0.76, 0.42, bz, 0.42, 0.42, 0.13, 14, 'x', STEEL, 0.20, 0, 0.65, 0.95);
        mb.addCylinder(bs * 0.76, 0.42, bz, 0.29, 0.29, 0.15, 12, 'x', IRON, 0.45, 0, 0.65, 0.9);
      }
    }
    var bogie = mb.toGeometry();

    // 5. Coal & Water Tender Body (length 6.8m)
    mb.clear();
    mb.addBox(0, 0.86, 0, 2.54, 0.22, 6.75, IRON, 0.50, 0, 0.5, 0.8);
    mb.addBox(0, 1.88, 0, 2.62, 1.82, 6.60, TEAL, 0.34, 0, 0.72, 1.0);
    // Gold pinstripe & flared upper rim
    mb.addBox(0, 2.58, 0, 2.66, 0.10, 6.64, BRASS, 0.20, 0, 0.9, 1.0);
    mb.addTaperedY(0, 2.78, 0, 2.62, 6.60, 2.78, 6.74, 0.26, TEAL_DARK, 0.36, 0, 0.85, 1.0);
    // Sculpted anthracite coal heap
    mb.addTaperedY(0, 2.86, -0.85, 2.32, 4.30, 1.45, 2.80, 0.56, COAL, 0.85, 0, 0.75, 1.0);
    // Rear water tank deck & hatch + tail lamp
    mb.addCylinder(0, 3.06, 2.35, 0.44, 0.44, 0.24, 12, 'y', IRON, 0.45, 0, 0.85, 1.0);
    var tenderBody = mb.toGeometry();

    // Helper to build Pullman-style Express Coach body (isObservation = true adds veranda & ruby tail lamps)
    function buildCoach(isObservation) {
      mb.clear();
      var zFront = -5.55;
      var zRear = isObservation ? 4.45 : 5.55;
      var bodyLen = zRear - zFront;
      var bodyMidZ = (zFront + zRear) * 0.5;

      // Underframe chassis + battery boxes
      mb.addBox(0, 0.86, 0, 2.56, 0.22, 11.1, IRON, 0.55, 0, 0.45, 0.75);
      mb.addBox(0, 0.62, 0, 1.45, 0.34, 3.6, GRAPHITE, 0.55, 0, 0.4, 0.7);

      // Lower Prussian Teal body panel
      mb.addBox(0, 1.62, bodyMidZ, 2.72, 1.32, bodyLen, TEAL, 0.33, 0, 0.72, 0.96);
      // Burnished Brass belt rail
      mb.addBox(0, 2.31, bodyMidZ, 2.76, 0.09, bodyLen + 0.04, BRASS, 0.20, 0, 0.88, 1.0);

      // Upper Cream-Ivory window band (slightly narrower than mullions so glowing windows sit crisp!)
      mb.addBox(0, 2.84, bodyMidZ, 2.68, 0.98, bodyLen - 0.04, CREAM, 0.40, 0, 0.88, 1.0);

      // Panoramic Warm Glowing Windows along both sides
      var winCount = isObservation ? 6 : 7;
      var winSpan = bodyLen - 1.5;
      for (var wi = 0; wi < winCount; wi++) {
        var wz = zFront + 0.75 + ((wi + 0.5) / winCount) * winSpan;
        mb.addBox(0, 2.84, wz, 2.73, 0.62, (winSpan / winCount) * 0.70, WINDOW_WARM, 0.14, 1.0, 1.0, 1.0);
      }

      // Upper teal letterboard frieze
      mb.addBox(0, 3.42, bodyMidZ, 2.74, 0.22, bodyLen + 0.04, TEAL_DARK, 0.35, 0, 0.9, 1.0);

      // Arched Clerestory Roof (extending over rear observation veranda too!)
      mb.addTaperedY(0, 3.53, 0, 2.80, 11.2, 2.32, 11.0, 0.24, ROOF_SLATE, 0.48, 0, 0.92, 1.0);
      mb.addBox(0, 3.84, 0, 1.56, 0.18, 10.2, GRAPHITE, 0.50, 0, 0.95, 1.0);
      for (var rv = -4.0; rv <= 4.01; rv += 2.0) {
        mb.addCylinder(0, 3.97, rv, 0.14, 0.16, 0.12, 8, 'y', IRON, 0.50, 0, 0.95, 1.0);
      }

      if (isObservation) {
        // Rear lounge bulkhead window
        mb.addBox(0, 2.84, zRear + 0.02, 1.85, 0.62, 0.08, WINDOW_WARM, 0.14, 1.0, 1.0, 1.0);
        // Open Observation Deck Floor (z = 4.45 .. 5.55)
        mb.addBox(0, 0.98, 5.00, 2.68, 0.14, 1.16, GRAPHITE, 0.55, 0, 0.7, 0.95);
        // Brass Observation Railing & Stanchions
        mb.addBox(0, 1.96, 5.54, 2.60, 0.07, 0.07, BRASS, 0.18, 0, 0.9, 1.0);
        mb.addBox(-1.28, 1.96, 5.00, 0.07, 0.07, 1.12, BRASS, 0.18, 0, 0.9, 1.0);
        mb.addBox(1.28, 1.96, 5.00, 0.07, 0.07, 1.12, BRASS, 0.18, 0, 0.9, 1.0);
        for (var sx = -1.26; sx <= 1.27; sx += 0.63) {
          mb.addBox(sx, 1.50, 5.54, 0.05, 0.92, 0.05, BRASS, 0.20, 0, 0.85, 1.0);
        }
        // Brass corner roof pillars
        mb.addBox(-1.26, 2.74, 5.50, 0.07, 1.58, 0.07, BRASS, 0.20, 0, 0.9, 1.0);
        mb.addBox(1.26, 2.74, 5.50, 0.07, 1.58, 0.07, BRASS, 0.20, 0, 0.9, 1.0);
        // Illuminated Drumhead Herald + Twin Ruby-Red Tail Marker Lanterns!
        mb.addCylinder(0, 1.52, 5.59, 0.30, 0.30, 0.08, 14, 'z', BRASS, 0.20, 0, 0.9, 1.0);
        mb.addCylinder(0, 1.52, 5.63, 0.24, 0.24, 0.05, 14, 'z', WINDOW_WARM, 0.12, 1.0, 1.0, 1.0);
        for (var ts = -1; ts <= 1; ts += 2) {
          mb.addBox(ts * 1.32, 3.24, 5.52, 0.18, 0.24, 0.20, IRON, 0.40, 0, 0.85, 1.0);
          mb.addCylinder(ts * 1.32, 3.24, 5.63, 0.09, 0.09, 0.06, 10, 'z', TAIL_RUBY, 0.10, 2.0, 1.0, 1.0);
        }
      }

      return mb.toGeometry();
    }

    var coachBody = buildCoach(false);
    var observationBody = buildCoach(true);

    // 6. Accordion Gangway Bellows between coaches
    mb.clear();
    mb.addBox(0, 2.18, 0, 1.52, 2.26, 0.95, IRON, 0.70, 0, 0.55, 0.85);
    mb.addBox(0, 2.18, -0.25, 1.58, 2.30, 0.14, GRAPHITE, 0.65, 0, 0.6, 0.9);
    mb.addBox(0, 2.18, 0.25, 1.58, 2.30, 0.14, GRAPHITE, 0.65, 0, 0.6, 0.9);
    var gangway = mb.toGeometry();

    return {
      locoBody: locoBody,
      driveWheel: driveWheel,
      sideRods: sideRods,
      bogie: bogie,
      tenderBody: tenderBody,
      coachBody: coachBody,
      observationBody: observationBody,
      gangway: gangway
    };
  }

  // =========================================================================
  // INSTANCED SCENERY PROTOTYPE MESHES
  // Note: White/neutral-tinted foliage/walls get multiplied by per-instance tint!
  // Wait: let's mix per-vertex color * per-instance color in the shader!
  // So prototypes with multi-colored parts (trunks vs leaves, lighthouse stripes)
  // keep neutral white [1,1,1] on tintable parts and pre-colored values on trunks/roofs,
  // OR we apply tint cleanly where vertex color is modulated gently!
  // =========================================================================
  function buildPropPrototypes() {
    var mb = new MeshBuilder(1024, 2048);
    var BARK = [0.34, 0.23, 0.15];
    var BARK_DARK = [0.24, 0.17, 0.12];

    // 0. Pine Tree (base y = 0, height ~9.5m; white-normalized green so instance tint shifts pine shades!)
    mb.clear();
    mb.addCylinder(0, 1.3, 0, 0.34, 0.22, 2.6, 7, 'y', BARK, 0.85, 0, 0.55, 0.85, false);
    var tiers = [
      { y: 1.8, r0: 2.35, h: 2.7, c: [0.76, 0.88, 0.74] },
      { y: 3.5, r0: 1.95, h: 2.6, c: [0.84, 0.94, 0.80] },
      { y: 5.2, r0: 1.50, h: 2.4, c: [0.92, 0.98, 0.86] },
      { y: 6.8, r0: 0.98, h: 2.3, c: [1.00, 1.00, 0.92] }
    ];
    for (var ti = 0; ti < tiers.length; ti++) {
      var tr = tiers[ti];
      mb.addCylinder(0, tr.y + tr.h * 0.5, 0, tr.r0, 0.04, tr.h, 7, 'y', tr.c, 0.80, 0, 0.58, 1.0, true);
    }
    var pine = mb.toGeometry();

    // 1. Snow-Mantled Alpine Spruce (fixed colors, instance tint near [1,1,1])
    mb.clear();
    mb.addCylinder(0, 1.2, 0, 0.32, 0.20, 2.4, 7, 'y', BARK_DARK, 0.85, 0, 0.55, 0.85, false);
    var sTiers = [
      { y: 1.7, r0: 2.25, h: 2.5 },
      { y: 3.4, r0: 1.82, h: 2.4 },
      { y: 5.0, r0: 1.38, h: 2.2 },
      { y: 6.5, r0: 0.90, h: 2.1 }
    ];
    for (var si = 0; si < sTiers.length; si++) {
      var st = sTiers[si];
      mb.addCylinder(0, st.y + st.h * 0.42, 0, st.r0, st.r0 * 0.32, st.h * 0.84, 7, 'y', [0.13, 0.28, 0.26], 0.78, 0, 0.55, 0.9, true);
      // Crisp snow mantle cap on each tier
      mb.addCylinder(0, st.y + st.h * 0.62, 0, st.r0 * 0.86, 0.03, st.h * 0.66, 7, 'y', [0.90, 0.95, 1.0], 0.45, 0, 0.82, 1.0, true);
    }
    var snowPine = mb.toGeometry();

    // 2. Deciduous Canopy Tree (neutral bright canopy -> tinted emerald, gold, orange, crimson per instance!)
    mb.clear();
    // Neutral light bark isn't overly shifted if we only tint foliage? Wait: in shader we can flag tintable vertices or keep trunk dark enough!
    // Actually if trunk is [0.38, 0.28, 0.22] and foliage is [0.96, 0.96, 0.94], multiplying by e.g. [0.92, 0.58, 0.20] keeps trunk warm dark brown AND makes leaves vibrant autumn gold!
    mb.addCylinder(0, 1.6, 0, 0.38, 0.25, 3.2, 7, 'y', [0.46, 0.36, 0.28], 0.85, 0, 0.55, 0.88, false);
    mb.addFoliageCrown(0, 4.9, 0, 2.35, 2.15, 2.35, [0.98, 0.98, 0.96], 0.80, 101);
    mb.addFoliageCrown(-1.15, 4.1, 0.65, 1.55, 1.45, 1.55, [0.88, 0.90, 0.86], 0.82, 202);
    mb.addFoliageCrown(1.10, 4.3, -0.55, 1.50, 1.45, 1.50, [0.92, 0.94, 0.90], 0.82, 303);
    var deciduous = mb.toGeometry();

    // 3. Saguaro Cactus (Red-Rock Desert)
    mb.clear();
    var CACTUS_COL = [0.86, 0.94, 0.82]; // multiplied by sage-green instance tint
    mb.addCylinder(0, 2.5, 0, 0.36, 0.32, 5.0, 8, 'y', CACTUS_COL, 0.72, 0, 0.65, 1.0, true);
    // Left arm
    mb.addBox(-0.62, 2.35, 0, 0.82, 0.44, 0.44, CACTUS_COL, 0.72, 0, 0.75, 0.95);
    mb.addCylinder(-0.96, 3.15, 0, 0.25, 0.22, 1.7, 7, 'y', CACTUS_COL, 0.72, 0, 0.78, 1.0, true);
    // Right arm
    mb.addBox(0.58, 1.75, 0, 0.76, 0.42, 0.42, CACTUS_COL, 0.72, 0, 0.75, 0.95);
    mb.addCylinder(0.90, 2.45, 0, 0.24, 0.21, 1.5, 7, 'y', CACTUS_COL, 0.72, 0, 0.78, 1.0, true);
    var cactus = mb.toGeometry();

    // 4. Sculpted Faceted Boulder / Rock Spire (grounded skirt so never floats on slopes)
    mb.clear();
    mb.addFoliageCrown(0, 0.72, 0, 1.85, 1.48, 1.55, [0.95, 0.95, 0.95], 0.86, 777);
    mb.addFoliageCrown(0.92, 0.42, 0.42, 1.15, 0.98, 1.10, [0.82, 0.82, 0.84], 0.88, 888);
    var boulder = mb.toGeometry();

    // 5. Low Scrub / Wildflower Shrub
    mb.clear();
    mb.addFoliageCrown(0, 0.55, 0, 1.05, 0.75, 1.05, [0.96, 0.98, 0.94], 0.84, 404);
    mb.addFoliageCrown(0.55, 0.42, 0.35, 0.72, 0.55, 0.72, [0.86, 0.90, 0.84], 0.84, 505);
    var shrub = mb.toGeometry();

    // 6. Trackside Telegraph Pole
    mb.clear();
    mb.addCylinder(0, 3.4, 0, 0.14, 0.10, 6.8, 6, 'y', [0.40, 0.29, 0.20], 0.82, 0, 0.65, 1.0, true);
    mb.addBox(0, 6.15, 0, 1.75, 0.12, 0.12, [0.44, 0.32, 0.22], 0.80, 0, 0.85, 1.0);
    mb.addBox(0, 5.55, 0, 1.35, 0.11, 0.11, [0.44, 0.32, 0.22], 0.80, 0, 0.85, 1.0);
    for (var px = -0.72; px <= 0.73; px += 0.48) {
      mb.addCylinder(px, 6.28, 0, 0.05, 0.04, 0.15, 6, 'y', [0.92, 0.95, 0.98], 0.25, 0, 0.95, 1.0, true);
    }
    var pole = mb.toGeometry();

    // 7. Railway Block Signal Mast with Glowing Emerald Aspect Lamp
    mb.clear();
    mb.addBox(0, 0.25, 0, 0.75, 0.50, 0.75, [0.55, 0.57, 0.58], 0.78, 0, 0.65, 0.9);
    mb.addCylinder(0, 3.3, 0, 0.11, 0.09, 5.8, 8, 'y', [0.22, 0.25, 0.28], 0.45, 0, 0.7, 1.0, true);
    // Signal target plate
    mb.addBox(0, 5.55, 0, 0.68, 1.18, 0.18, [0.14, 0.16, 0.18], 0.50, 0, 0.85, 1.0);
    // Glowing signal lamp (front & back so visible from camera & down-track!)
    mb.addCylinder(0, 5.75, 0, 0.17, 0.17, 0.26, 10, 'z', [0.22, 1.0, 0.52], 0.10, 2.0, 1.0, 1.0, true);
    mb.addCylinder(0, 5.25, 0, 0.14, 0.14, 0.23, 10, 'z', [1.0, 0.65, 0.15], 0.15, 0.35, 1.0, 1.0, true);
    var signal = mb.toGeometry();

    // 8. Cozy Chalet / Farmhouse / Harbor Cottage (walls white-neutral so instance tint styles walls; warm glowing windows!)
    mb.clear();
    // Stone foundation
    mb.addBox(0, 0.35, 0, 6.2, 0.70, 4.8, [0.45, 0.45, 0.47], 0.82, 0, 0.55, 0.82);
    // Main walls (tinted per biome: cream plaster, warm timber, barn red, whitewashed coastal)
    mb.addBox(0, 2.15, 0, 5.8, 2.95, 4.4, [0.95, 0.93, 0.89], 0.72, 0, 0.72, 0.98);
    // Gable roof (pitched triangle prism via tapered box)
    mb.addTaperedY(0, 3.55, 0, 6.5, 5.1, 6.5, 0.16, 2.05, [0.28, 0.24, 0.23], 0.68, 0, 0.85, 1.0);
    // Brick/stone chimney
    mb.addBox(1.65, 4.75, -0.85, 0.72, 1.95, 0.72, [0.52, 0.32, 0.26], 0.78, 0, 0.85, 1.0);
    // Glowing warm windows on all 4 walls!
    var WIN_GLOW = [1.0, 0.78, 0.38];
    mb.addBox(-1.4, 2.2, 2.23, 0.92, 0.98, 0.08, WIN_GLOW, 0.15, 1.0, 1.0, 1.0);
    mb.addBox(1.4, 2.2, 2.23, 0.92, 0.98, 0.08, WIN_GLOW, 0.15, 1.0, 1.0, 1.0);
    mb.addBox(-1.4, 2.2, -2.23, 0.92, 0.98, 0.08, WIN_GLOW, 0.15, 1.0, 1.0, 1.0);
    mb.addBox(1.4, 2.2, -2.23, 0.92, 0.98, 0.08, WIN_GLOW, 0.15, 1.0, 1.0, 1.0);
    mb.addBox(2.93, 2.2, 0, 0.08, 0.98, 1.10, WIN_GLOW, 0.15, 1.0, 1.0, 1.0);
    mb.addBox(-2.93, 2.2, 0, 0.08, 0.98, 1.10, WIN_GLOW, 0.15, 1.0, 1.0, 1.0);
    var cottage = mb.toGeometry();

    // 9. Striped Coastal Lighthouse (with glowing golden lantern beacon!)
    mb.clear();
    mb.addCylinder(0, 0.9, 0, 2.7, 2.5, 1.8, 12, 'y', [0.44, 0.46, 0.49], 0.82, 0, 0.6, 0.88, true);
    var lhBands = [
      { y0: 1.8, h: 3.0, r0: 2.25, r1: 1.98, col: [0.96, 0.95, 0.92] },
      { y0: 4.8, h: 3.0, r0: 1.98, r1: 1.72, col: [0.80, 0.20, 0.16] },
      { y0: 7.8, h: 3.0, r0: 1.72, r1: 1.46, col: [0.96, 0.95, 0.92] },
      { y0: 10.8, h: 2.6, r0: 1.46, r1: 1.26, col: [0.80, 0.20, 0.16] }
    ];
    for (var li = 0; li < lhBands.length; li++) {
      var lb = lhBands[li];
      mb.addCylinder(0, lb.y0 + lb.h * 0.5, 0, lb.r0, lb.r1, lb.h, 14, 'y', lb.col, 0.52, 0, 0.78, 1.0, false);
    }
    // Iron gallery deck
    mb.addCylinder(0, 13.55, 0, 1.68, 1.72, 0.34, 14, 'y', [0.18, 0.21, 0.25], 0.48, 0, 0.85, 1.0, true);
    // Glowing Lantern Room!
    mb.addCylinder(0, 14.55, 0, 1.12, 1.12, 1.70, 12, 'y', [1.0, 0.90, 0.55], 0.10, 2.0, 1.0, 1.0, true);
    // Red cupola dome roof
    mb.addCylinder(0, 15.85, 0, 1.32, 0.06, 1.10, 12, 'y', [0.76, 0.18, 0.15], 0.45, 0, 0.9, 1.0, true);
    var lighthouse = mb.toGeometry();

    // 10. Windmill Tower (Autumn & Badlands hills) + 11. Animated Rotating Windmill Blades (pivot at y = 8.2m, z = +1.72m)
    mb.clear();
    mb.addCylinder(0, 0.9, 0, 2.6, 2.45, 1.8, 8, 'y', [0.46, 0.44, 0.42], 0.82, 0, 0.6, 0.85, true);
    mb.addCylinder(0, 4.9, 0, 2.35, 1.48, 6.4, 8, 'y', [0.90, 0.85, 0.76], 0.70, 0, 0.72, 1.0, true);
    mb.addCylinder(0, 8.75, 0, 1.56, 0.25, 1.55, 8, 'y', [0.28, 0.23, 0.20], 0.65, 0, 0.88, 1.0, true);
    mb.addBox(0, 3.8, 1.98, 0.65, 0.82, 0.12, WIN_GLOW, 0.15, 1.0, 1.0, 1.0);
    var windmillBase = mb.toGeometry();

    mb.clear();
    // Centered around pivot (0, 8.2, 1.72) so shader rotates cleanly around (0, 8.2) in local XY!
    var hubY = 8.2;
    var hubZ = 1.72;
    mb.addCylinder(0, hubY, hubZ - 0.1, 0.26, 0.22, 0.7, 8, 'z', [0.32, 0.24, 0.18], 0.65, 0, 0.85, 1.0, true);
    // 4 Wooden Spars & Cream Sail Cloths
    mb.addBox(0, hubY, hubZ + 0.08, 0.18, 10.6, 0.14, [0.38, 0.26, 0.17], 0.70, 0, 0.85, 1.0);
    mb.addBox(0, hubY, hubZ + 0.08, 10.6, 0.18, 0.14, [0.38, 0.26, 0.17], 0.70, 0, 0.85, 1.0);
    mb.addBox(0.46, hubY + 2.95, hubZ + 0.12, 0.76, 4.1, 0.06, [0.96, 0.92, 0.82], 0.65, 0, 0.92, 1.0);
    mb.addBox(-0.46, hubY - 2.95, hubZ + 0.12, 0.76, 4.1, 0.06, [0.96, 0.92, 0.82], 0.65, 0, 0.92, 1.0);
    mb.addBox(2.95, hubY - 0.46, hubZ + 0.12, 4.1, 0.76, 0.06, [0.96, 0.92, 0.82], 0.65, 0, 0.92, 1.0);
    mb.addBox(-2.95, hubY + 0.46, hubZ + 0.12, 4.1, 0.76, 0.06, [0.96, 0.92, 0.82], 0.65, 0, 0.92, 1.0);
    var windmillBlades = mb.toGeometry();

    // 12. Coastal Sailboat (waterline at y = 0)
    mb.clear();
    mb.addTaperedY(0, -0.35, 0, 1.35, 4.4, 1.95, 5.6, 0.95, [0.88, 0.88, 0.90], 0.42, 0, 0.7, 1.0);
    mb.addBox(0, 0.72, 0.2, 1.25, 0.34, 2.2, [0.56, 0.34, 0.20], 0.55, 0, 0.85, 1.0);
    mb.addCylinder(0, 3.6, -0.35, 0.09, 0.06, 6.2, 6, 'y', [0.76, 0.62, 0.42], 0.55, 0, 0.85, 1.0, true);
    // Crisp white triangular mainsail & jib (both sides)
    var SAIL_W = [0.99, 0.98, 0.95];
    mb.addTriFlat([0, 6.5, -0.35], [0.22, 1.15, 2.45], [0, 1.15, -0.35], SAIL_W, 0.96, 0.55, 0);
    mb.addTriFlat([0, 6.5, -0.35], [0, 1.15, -0.35], [0.22, 1.15, 2.45], SAIL_W, 0.96, 0.55, 0);
    mb.addTriFlat([0, 5.8, -0.42], [0, 1.10, -0.45], [-0.16, 1.05, -2.55], SAIL_W, 0.96, 0.55, 0);
    mb.addTriFlat([0, 5.8, -0.42], [-0.16, 1.05, -2.55], [0, 1.10, -0.45], SAIL_W, 0.96, 0.55, 0);
    var sailboat = mb.toGeometry();

    // 13. Classic Railway Timber Water Tower
    mb.clear();
    var legOff = 1.18;
    for (var lx = -1; lx <= 1; lx += 2) {
      for (var lz = -1; lz <= 1; lz += 2) {
        mb.addBox(lx * legOff, 2.25, lz * legOff, 0.26, 4.5, 0.26, [0.42, 0.30, 0.20], 0.82, 0, 0.65, 0.95);
      }
    }
    mb.addBox(0, 2.2, 0, 2.55, 0.18, 2.55, [0.38, 0.27, 0.18], 0.82, 0, 0.75, 0.95);
    mb.addCylinder(0, 6.0, 0, 1.85, 1.85, 3.1, 12, 'y', [0.62, 0.40, 0.24], 0.72, 0, 0.78, 1.0, true);
    mb.addCylinder(0, 8.1, 0, 2.05, 0.08, 1.15, 12, 'y', [0.30, 0.26, 0.25], 0.68, 0, 0.88, 1.0, true);
    var waterTower = mb.toGeometry();

    // 14. Soaring Seabird / Hawk Swept V-Wing
    mb.clear();
    var BIRD_COL = [0.22, 0.25, 0.30];
    mb.addTaperedY(0, -0.04, 0, 0.14, 0.55, 0.06, 0.30, 0.09, BIRD_COL, 0.6, 0, 0.9, 1.0);
    mb.addTriFlat([0, 0.03, -0.18], [-0.95, 0.20, 0.16], [0, 0.02, 0.14], BIRD_COL, 0.95, 0.6, 0);
    mb.addTriFlat([0, 0.03, -0.18], [0, 0.02, 0.14], [-0.95, 0.20, 0.16], BIRD_COL, 0.95, 0.6, 0);
    mb.addTriFlat([0, 0.03, -0.18], [0, 0.02, 0.14], [0.95, 0.20, 0.16], BIRD_COL, 0.95, 0.6, 0);
    mb.addTriFlat([0, 0.03, -0.18], [0.95, 0.20, 0.16], [0, 0.02, 0.14], BIRD_COL, 0.95, 0.6, 0);
    var bird = mb.toGeometry();

    return [
      { name: 'pine', geo: pine, animMode: 0 },
      { name: 'snowPine', geo: snowPine, animMode: 0 },
      { name: 'deciduous', geo: deciduous, animMode: 0 },
      { name: 'cactus', geo: cactus, animMode: 0 },
      { name: 'boulder', geo: boulder, animMode: 0 },
      { name: 'shrub', geo: shrub, animMode: 0 },
      { name: 'pole', geo: pole, animMode: 0 },
      { name: 'signal', geo: signal, animMode: 0 },
      { name: 'cottage', geo: cottage, animMode: 0 },
      { name: 'lighthouse', geo: lighthouse, animMode: 0 },
      { name: 'windmillBase', geo: windmillBase, animMode: 0 },
      { name: 'windmillBlades', geo: windmillBlades, animMode: 1 },
      { name: 'sailboat', geo: sailboat, animMode: 2 },
      { name: 'waterTower', geo: waterTower, animMode: 0 },
      { name: 'bird', geo: bird, animMode: 3 }
    ];
  }

  // =========================================================================
  // PROCEDURAL CHUNK GENERATOR (Terrain + Track/Rails/Viaduct + Water + Props)
  // Coordinates stored relative to chunk anchor (originX, 0, originZ) in Float64
  // so GPU float32 precision stays sub-millimeter forever!
  // =========================================================================
  var LAT_U = [
    -290, -215, -155, -110, -76, -52, -35, -23, -15, -10, -6.5, -4.0, -2.5, -1.3,
    0,
    1.3, 2.5, 4.0, 6.5, 10, 15, 23, 35, 52, 76, 110, 155, 215, 290
  ];
  var NUM_U = LAT_U.length; // 29
  var CHUNK_ROWS = 25;      // 24 intervals of 2.0m = 48.0m chunk

  // Pre-allocated scratch buffers for chunk terrain evaluation (zero GC!)
  var TOTAL_GRID_ROWS = CHUNK_ROWS + 2; // includes i = -1 and i = 25 ghost rows for seamless normals
  var gridX = new Float64Array(TOTAL_GRID_ROWS * NUM_U);
  var gridY = new Float32Array(TOTAL_GRID_ROWS * NUM_U);
  var gridZ = new Float64Array(TOTAL_GRID_ROWS * NUM_U);
  var gridDPerp = new Float32Array(TOTAL_GRID_ROWS * NUM_U);
  var gridBridge = new Float32Array(TOTAL_GRID_ROWS * NUM_U);
  var gridTrackY = new Float32Array(TOTAL_GRID_ROWS * NUM_U);
  var gridWeights = new Float32Array(TOTAL_GRID_ROWS * NUM_U * 5);

  var _tSamp = W.createTerrainSample();
  var _trA = W.createTrackSample();
  var _trB = W.createTrackSample();
  var _bInfoA = { trackY: 0, naturalCenterY: 0, clearance: 0, bridgeFactor: 0 };
  var _bInfoB = { trackY: 0, naturalCenterY: 0, clearance: 0, bridgeFactor: 0 };

  // Shared builders reused across chunk builds (zero per-chunk allocations!)
  var _trackMB = new MeshBuilder(6000, 14000);

  function computeTerrainVertexColor(y, ny, dPerp, bridgeF, trackY, w, x, z, outCol, outRough, outAO) {
    var B = W.BIOMES;
    var slope = 1.0 - M.clamp(ny, 0, 1); // 0 = flat, 1 = vertical cliff
    var nPatch = 0.5 + 0.5 * M.noise2(x * 0.035 + 7.2, z * 0.035 - 3.9);
    var altT = M.clamp((y - 8.0) / 38.0, 0, 1);
    var mixT = M.clamp(0.6 * altT + 0.4 * nPatch, 0, 1);

    var gr = 0, gg = 0, gb = 0;
    var rr = 0, rg = 0, rb = 0;
    for (var bi = 0; bi < 5; bi++) {
      var bw = w[bi];
      if (bw <= 0) continue;
      var bDef = B[bi];
      gr += M.lerp(bDef.groundLow[0], bDef.groundHigh[0], mixT) * bw;
      gg += M.lerp(bDef.groundLow[1], bDef.groundHigh[1], mixT) * bw;
      gb += M.lerp(bDef.groundLow[2], bDef.groundHigh[2], mixT) * bw;

      // Stratified cliff bands (especially vibrant in Red-Rock Badlands!)
      var strata = 0.5 + 0.5 * Math.sin(y * 1.15 + nPatch * 2.2);
      rr += M.lerp(bDef.rockColor[0], bDef.cliffAccent[0], strata * 0.65) * bw;
      rg += M.lerp(bDef.rockColor[1], bDef.cliffAccent[1], strata * 0.65) * bw;
      rb += M.lerp(bDef.rockColor[2], bDef.cliffAccent[2], strata * 0.65) * bw;
    }

    var rockMask = M.smoothstep(0.22, 0.48, slope);
    // In alpine biome (w[4]), keep snow on flatter ridges, expose dark craggy slate on steeper slopes
    if (w[4] > 0.05) {
      var alpineRock = M.smoothstep(0.16, 0.38, slope) * w[4];
      rockMask = Math.max(rockMask, alpineRock);
    }

    var cr = M.lerp(gr, rr, rockMask);
    var cg = M.lerp(gg, rg, rockMask);
    var cb = M.lerp(gb, rb, rockMask);
    var rough = M.lerp(0.84, 0.72, rockMask);

    // Shoreline gravel/sand & wet darkened rim near WATER_Y
    var shoreBand = 1.0 - M.smoothstep(W.WATER_Y - 1.2, W.WATER_Y + 1.35, y);
    if (shoreBand > 0.01) {
      var sandR = 0.60 - 0.18 * w[4];
      var sandG = 0.55 - 0.12 * w[4];
      var sandB = 0.44 + 0.08 * w[4];
      var wetDark = M.lerp(0.68, 1.0, M.smoothstep(W.WATER_Y - 0.3, W.WATER_Y + 0.55, y));
      cr = M.lerp(cr, sandR * wetDark, shoreBand * 0.82);
      cg = M.lerp(cg, sandG * wetDark, shoreBand * 0.82);
      cb = M.lerp(cb, sandB * wetDark, shoreBand * 0.82);
      rough = M.lerp(rough, 0.38, shoreBand * (1.0 - wetDark + 0.3));
    }

    // Crushed granite railway sub-ballast shoulder when on land (not bridge)
    if (bridgeF < 0.5 && dPerp < 4.2) {
      var balMask = (1.0 - M.smoothstep(2.1, 4.2, dPerp)) * (1.0 - bridgeF);
      cr = M.lerp(cr, 0.40, balMask);
      cg = M.lerp(cg, 0.39, balMask);
      cb = M.lerp(cb, 0.38, balMask);
    }

    // Subtle valley & cutting ambient occlusion
    var cutAO = 1.0;
    if (y < W.WATER_Y + 2.0) {
      cutAO *= M.lerp(0.76, 1.0, M.clamp((y - (W.WATER_Y - 2.0)) / 4.0, 0, 1));
    }
    if (dPerp < 11.0 && y > trackY) {
      cutAO *= 0.86;
    }

    outCol[0] = cr;
    outCol[1] = cg;
    outCol[2] = cb;
    outRough[0] = rough;
    outAO[0] = cutAO;
  }

  // Helper to transform local track cross-section point (lx, ly) into chunk-relative 3D
  function trackPointRel(tr, lx, ly, ox, oz) {
    return [
      (tr.x - ox) + tr.rx * lx + tr.ux * ly,
      tr.y + tr.ry * lx + tr.uy * ly,
      (tr.z - oz) + tr.rz * lx + tr.uz * ly
    ];
  }

  function buildTrackAndViaductForChunk(sStart, sEnd, ox, oz) {
    var mb = _trackMB;
    mb.clear();

    var BALLAST_TOP = [0.46, 0.45, 0.44];
    var BALLAST_SIDE = [0.36, 0.35, 0.34];
    var SLEEPER_WOOD = [0.27, 0.19, 0.14];
    var RAIL_HEAD = [0.80, 0.83, 0.87];
    var RAIL_WEB = [0.32, 0.34, 0.37];
    var STONE_LIGHT = [0.68, 0.65, 0.60];
    var STONE_MID = [0.57, 0.54, 0.50];
    var STONE_DARK = [0.44, 0.42, 0.40];

    // 1. Crushed-stone Ballast Bed + Viaduct Deck/Arches every 2.0m
    var stepB = 2.0;
    var nStepsB = Math.round((sEnd - sStart) / stepB);
    for (var i = 0; i < nStepsB; i++) {
      var s0 = sStart + i * stepB;
      var s1 = s0 + stepB;
      W.sampleTrack(s0, _trA);
      W.sampleTrack(s1, _trB);
      var bf0 = W.evalBridgeState(s0, _bInfoA);
      var bf1 = W.evalBridgeState(s1, _bInfoB);
      var bfAvg = 0.5 * (bf0 + bf1);

      // Ballast trapezoid: top width ±1.42 at y = -0.14, bottom width ±2.25 at y = -0.56
      var aTL = trackPointRel(_trA, -1.42, -0.14, ox, oz);
      var aTR = trackPointRel(_trA, 1.42, -0.14, ox, oz);
      var aBL = trackPointRel(_trA, -2.22, -0.56, ox, oz);
      var aBR = trackPointRel(_trA, 2.22, -0.56, ox, oz);

      var bTL = trackPointRel(_trB, -1.42, -0.14, ox, oz);
      var bTR = trackPointRel(_trB, 1.42, -0.14, ox, oz);
      var bBL = trackPointRel(_trB, -2.22, -0.56, ox, oz);
      var bBR = trackPointRel(_trB, 2.22, -0.56, ox, oz);

      mb.addQuad(aTL, aTR, bTR, bTL, BALLAST_TOP, 0.90, 0.90, 0.88, 0);
      mb.addQuad(aBL, aTL, bTL, bBL, BALLAST_SIDE, 0.72, 0.88, 0.90, 0);
      mb.addQuad(aTR, aBR, bBR, bTR, BALLAST_SIDE, 0.72, 0.88, 0.90, 0);

      // Stone-Arch Viaduct superstructure whenever bridgeFactor > 0.18
      if (bfAvg > 0.18) {
        var sMid = 0.5 * (s0 + s1);
        // Arch span = 12.0m; pier centers at s = 12*k; arch crown at 12*k + 6
        var archSpan = 12.0;
        var localArch = ((sMid % archSpan) + archSpan) % archSpan; // [0..12]
        var uArch = (localArch - 6.0) / 4.4; // [-1.36 .. +1.36], arch clear opening |uArch| < 1
        var archRise = Math.abs(uArch) < 1.0 ? Math.sqrt(1.0 - uArch * uArch) * 3.2 : 0.0;
        var soffitY = -4.6 + archRise; // Bottom of masonry spandrel at this slice (-4.6 at springings, -1.4 at crown)

        // Low stone parapets flanking the ballast (top y = +0.14m so wheels & rods remain clearly visible!)
        for (var side = -1; side <= 1; side += 2) {
          var pxIn = side * 2.08;
          var pxOut = side * 2.48;
          var p0In = trackPointRel(_trA, pxIn, -0.55, ox, oz);
          var p0InT = trackPointRel(_trA, pxIn, 0.14, ox, oz);
          var p0OutT = trackPointRel(_trA, pxOut, 0.14, ox, oz);
          var p0OutB = trackPointRel(_trA, pxOut, soffitY, ox, oz);

          var p1In = trackPointRel(_trB, pxIn, -0.55, ox, oz);
          var p1InT = trackPointRel(_trB, pxIn, 0.14, ox, oz);
          var p1OutT = trackPointRel(_trB, pxOut, 0.14, ox, oz);
          var p1OutB = trackPointRel(_trB, pxOut, soffitY, ox, oz);

          // Top coping stone
          mb.addQuad(
            side < 0 ? p0OutT : p0InT,
            side < 0 ? p0InT : p0OutT,
            side < 0 ? p1InT : p1OutT,
            side < 0 ? p1OutT : p1InT,
            STONE_LIGHT, 0.96, 0.96, 0.72, 0
          );
          // Inner parapet face
          if (side < 0) {
            mb.addQuad(p0In, p1In, p1InT, p0InT, STONE_MID, 0.76, 0.94, 0.76, 0);
            // Outer spandrel & arch wall
            mb.addQuad(p1OutB, p0OutB, p0OutT, p1OutT, STONE_MID, 0.72, 0.96, 0.75, 0);
          } else {
            mb.addQuad(p1In, p0In, p0InT, p1InT, STONE_MID, 0.76, 0.94, 0.76, 0);
            mb.addQuad(p0OutB, p1OutB, p1OutT, p0OutT, STONE_MID, 0.72, 0.96, 0.75, 0);
          }
        }

        // Arch soffit barrel vault underside connecting left & right spandrel bottoms
        var sL0 = trackPointRel(_trA, -2.46, soffitY, ox, oz);
        var sR0 = trackPointRel(_trA, 2.46, soffitY, ox, oz);
        var sL1 = trackPointRel(_trB, -2.46, soffitY, ox, oz);
        var sR1 = trackPointRel(_trB, 2.46, soffitY, ox, oz);
        mb.addQuad(sR0, sL0, sL1, sR1, STONE_DARK, 0.52, 0.58, 0.80, 0);
      }
    }

    // 2. Tapered Stone Viaduct Piers grounded into riverbed/canyon floor every 12.0m
    var firstPier = Math.ceil(sStart / 12.0) * 12.0;
    for (var sp = firstPier; sp < sEnd - 0.01; sp += 12.0) {
      var bfp = W.evalBridgeState(sp, _bInfoA);
      if (bfp > 0.30) {
        W.sampleTrack(sp, _trA);
        var topY = _trA.y - 4.35;
        var floorY = Math.min(_bInfoA.naturalCenterY, W.WATER_Y - 1.5) - 2.5;
        if (topY > floorY + 0.5) {
          var cx = _trA.x - ox;
          var cz = _trA.z - oz;
          var rx = _trA.rx, rz = _trA.rz;
          var tx = _trA.tx, tz = _trA.tz;
          var rLen = Math.hypot(rx, rz) || 1;
          rx /= rLen; rz /= rLen;
          var tLen = Math.hypot(tx, tz) || 1;
          tx /= tLen; tz /= tLen;

          // Oriented tapered masonry pier aligned with track heading!
          var wTop = 2.55, dTop = 1.45;
          var wBot = 3.25, dBot = 2.15;
          var pt0 = [cx - rx * wTop + tx * dTop, topY, cz - rz * wTop + tz * dTop];
          var pt1 = [cx + rx * wTop + tx * dTop, topY, cz + rz * wTop + tz * dTop];
          var pt2 = [cx + rx * wTop - tx * dTop, topY, cz + rz * wTop - tz * dTop];
          var pt3 = [cx - rx * wTop - tx * dTop, topY, cz - rz * wTop - tz * dTop];

          var pb0 = [cx - rx * wBot + tx * dBot, floorY, cz - rz * wBot + tz * dBot];
          var pb1 = [cx + rx * wBot + tx * dBot, floorY, cz + rz * wBot + tz * dBot];
          var pb2 = [cx + rx * wBot - tx * dBot, floorY, cz + rz * wBot - tz * dBot];
          var pb3 = [cx - rx * wBot - tx * dBot, floorY, cz - rz * wBot - tz * dBot];

          mb.addQuad(pb0, pb1, pt1, pt0, STONE_MID, 0.58, 0.85, 0.78, 0);
          mb.addQuad(pb1, pb2, pt2, pt1, STONE_LIGHT, 0.58, 0.88, 0.76, 0);
          mb.addQuad(pb2, pb3, pt3, pt2, STONE_MID, 0.58, 0.85, 0.78, 0);
          mb.addQuad(pb3, pb0, pt0, pt3, STONE_DARK, 0.58, 0.82, 0.78, 0);
        }
      }
    }

    // 3. Timber Crossties (Sleepers) every 0.80m
    var sleeperStep = 0.80;
    var nSleepers = Math.round((sEnd - sStart) / sleeperStep);
    for (var si = 0; si < nSleepers; si++) {
      var ss = sStart + (si + 0.5) * sleeperStep;
      W.sampleTrack(ss, _trA);
      var halfW = 1.24;
      var halfL = 0.13;
      var yTop = -0.07;
      var yBot = -0.17;

      var txS = _trA.tx * halfL, tyS = _trA.ty * halfL, tzS = _trA.tz * halfL;
      var pL = trackPointRel(_trA, -halfW, yTop, ox, oz);
      var pR = trackPointRel(_trA, halfW, yTop, ox, oz);
      var pLb = trackPointRel(_trA, -halfW, yBot, ox, oz);
      var pRb = trackPointRel(_trA, halfW, yBot, ox, oz);

      var q0 = [pL[0] - txS, pL[1] - tyS, pL[2] - tzS];
      var q1 = [pR[0] - txS, pR[1] - tyS, pR[2] - tzS];
      var q2 = [pR[0] + txS, pR[1] + tyS, pR[2] + tzS];
      var q3 = [pL[0] + txS, pL[1] + tyS, pL[2] + tzS];
      mb.addQuad(q0, q1, q2, q3, SLEEPER_WOOD, 0.86, 0.86, 0.82, 0);

      // Front & side faces of sleeper for crisp 3D depth
      var qb0 = [pLb[0] - txS, pLb[1] - tyS, pLb[2] - tzS];
      var qb1 = [pRb[0] - txS, pRb[1] - tyS, pRb[2] - tzS];
      mb.addQuad(qb0, qb1, q1, q0, SLEEPER_WOOD, 0.65, 0.82, 0.84, 0);
    }

    // 4. Twin Continuous Polished Steel Rails at x = ±0.74m (1.0m longitudinal slices)
    var railStep = 1.0;
    var nRails = Math.round((sEnd - sStart) / railStep);
    for (var ri = 0; ri < nRails; ri++) {
      var rs0 = sStart + ri * railStep;
      var rs1 = rs0 + railStep;
      W.sampleTrack(rs0, _trA);
      W.sampleTrack(rs1, _trB);

      for (var rSide = -1; rSide <= 1; rSide += 2) {
        var rc = rSide * 0.74;
        var hw = 0.055;
        var r0TL = trackPointRel(_trA, rc - hw, 0.0, ox, oz);
        var r0TR = trackPointRel(_trA, rc + hw, 0.0, ox, oz);
        var r0BL = trackPointRel(_trA, rc - hw, -0.09, ox, oz);
        var r0BR = trackPointRel(_trA, rc + hw, -0.09, ox, oz);

        var r1TL = trackPointRel(_trB, rc - hw, 0.0, ox, oz);
        var r1TR = trackPointRel(_trB, rc + hw, 0.0, ox, oz);
        var r1BL = trackPointRel(_trB, rc - hw, -0.09, ox, oz);
        var r1BR = trackPointRel(_trB, rc + hw, -0.09, ox, oz);

        // Gleaming polished steel railhead
        mb.addQuad(r0TL, r0TR, r1TR, r1TL, RAIL_HEAD, 0.98, 0.98, 0.16, 0);
        // Dark steel web flanks
        mb.addQuad(r0BL, r0TL, r1TL, r1BL, RAIL_WEB, 0.65, 0.85, 0.40, 0);
        mb.addQuad(r0TR, r0BR, r1BR, r1TR, RAIL_WEB, 0.65, 0.85, 0.40, 0);
      }
    }

    return mb;
  }

  // Deterministic prop scattering per chunk into per-prototype instance lists
  // Each instance = 8 floats: [worldX (stored relative at upload), worldY, worldZ, yaw, scale, tintR, tintG, tintB]
  // Note: store float64 x, z in JS object array or typed buffer relative to chunk origin (ox, oz)!
  // Storing (relX, worldY, relZ, yaw, scale, r, g, b) relative to chunk (ox, oz) keeps float32 exact forever!
  // Exact triangle-plane height sampler over the chunk's rendered terrain mesh
  // Guarantees zero floating props on convex mountain silhouettes!
  function sampleChunkMeshSurface(sStart, ds, s, u, outInfo) {
    var fr = M.clamp((s - sStart) / ds, 0, CHUNK_ROWS - 1.0001);
    var r0 = Math.floor(fr);
    var tr = fr - r0;
    var gi0 = r0 + 1; // +1 because gi=0 is ghost row sStart - ds
    var gi1 = gi0 + 1;

    var c0 = 0;
    while (c0 < NUM_U - 2 && LAT_U[c0 + 1] < u) c0++;
    var u0 = LAT_U[c0];
    var u1 = LAT_U[c0 + 1];
    var tc = M.clamp((u - u0) / (u1 - u0 || 1), 0, 1);

    var i00 = gi0 * NUM_U + c0;
    var i01 = i00 + 1;
    var i10 = gi1 * NUM_U + c0;
    var i11 = i10 + 1;

    // Match exact triangle split: (v00, v01, v11) for tc >= tr, else (v00, v11, v10)
    var w00, w01, w10, w11;
    if (tc >= tr) {
      w00 = 1.0 - tc;
      w01 = tc - tr;
      w11 = tr;
      w10 = 0.0;
    } else {
      w00 = 1.0 - tr;
      w01 = 0.0;
      w10 = tr - tc;
      w11 = tc;
    }

    var y = gridY[i00] * w00 + gridY[i01] * w01 + gridY[i10] * w10 + gridY[i11] * w11;
    if (outInfo) {
      outInfo.x = gridX[i00] * w00 + gridX[i01] * w01 + gridX[i10] * w10 + gridX[i11] * w11;
      outInfo.y = y;
      outInfo.z = gridZ[i00] * w00 + gridZ[i01] * w01 + gridZ[i10] * w10 + gridZ[i11] * w11;
      outInfo.dPerp = gridDPerp[i00] * w00 + gridDPerp[i01] * w01 + gridDPerp[i10] * w10 + gridDPerp[i11] * w11;
      outInfo.bridgeFactor = gridBridge[i00] * w00 + gridBridge[i01] * w01 + gridBridge[i10] * w10 + gridBridge[i11] * w11;
      var dom = 0, bestW = -1;
      for (var k = 0; k < 5; k++) {
        var wk =
          gridWeights[i00 * 5 + k] * w00 +
          gridWeights[i01 * 5 + k] * w01 +
          gridWeights[i10 * 5 + k] * w10 +
          gridWeights[i11 * 5 + k] * w11;
        outInfo.weights[k] = wk;
        if (wk > bestW) { bestW = wk; dom = k; }
      }
      outInfo.dominantBiome = dom;
    }
    return y;
  }

  var _propWeights = [0, 0, 0, 0, 0];
  function populateChunkProps(chunkIdx, sStart, sEnd, ox, oz, propBuckets) {
    var ds = W.CHUNK_LEN / (CHUNK_ROWS - 1);
    for (var b = 0; b < propBuckets.length; b++) {
      propBuckets[b].length = 0;
    }

    var rng = M.createRng(((chunkIdx * 73856093) ^ 0x5a17eb21) >>> 0);
    // Prototype indices:
    // 0:pine, 1:snowPine, 2:deciduous, 3:cactus, 4:boulder, 5:shrub,
    // 6:pole, 7:signal, 8:cottage, 9:lighthouse, 10:windmillBase, 11:windmillBlades,
    // 12:sailboat, 13:waterTower, 14:bird

    function pushInst(protoId, wx, wy, wz, yaw, scale, tr, tg, tb) {
      propBuckets[protoId].push(
        wx - ox, wy, wz - oz, yaw, scale, tr, tg, tb
      );
    }

    // 1. Rhythmic Trackside Telegraph Poles (every 24m on non-bridge stretches)
    for (var sp = sStart + 12.0; sp < sEnd; sp += 24.0) {
      var bf = W.evalBridgeState(sp, _bInfoA);
      if (bf < 0.35) {
        W.sampleTrack(sp, _trA);
        var uPole = -5.6;
        var py = sampleChunkMeshSurface(sStart, ds, sp, uPole, _tSamp);
        if (py > W.WATER_Y + 0.8 && _tSamp.dPerp > 4.4) {
          pushInst(6, _tSamp.x, py - 0.15, _tSamp.z, -_trA.heading, 1.0, 1.0, 1.0, 1.0);
        }
      }
    }

    // 2. Railway Block Signals every ~96m (every 2nd chunk)
    if (((chunkIdx % 2) + 2) % 2 === 0) {
      var sSig = sStart + 6.0;
      var bfSig = W.evalBridgeState(sSig, _bInfoA);
      if (bfSig < 0.45) {
        W.sampleTrack(sSig, _trA);
        var uSig = 3.9;
        var sy = sampleChunkMeshSurface(sStart, ds, sSig, uSig, _tSamp);
        if (sy > W.WATER_Y + 0.6 && _tSamp.dPerp > 3.1) {
          pushInst(7, _tSamp.x, sy - 0.1, _tSamp.z, -_trA.heading, 1.0, 1.0, 1.0, 1.0);
        }
      }
    }

    // 3. Landmark Architectural Placement (1-3 hero landmarks per chunk based on dominant biome!)
    var sMidChunk = 0.5 * (sStart + sEnd);
    var domB = W.getBiomeBlend(sMidChunk, _propWeights);

    // Coastal Lighthouses & Sailboats in Biome 2 (Lighthouse Fjord)
    if (_propWeights[2] > 0.25) {
      // Check sea islands / headlands on right side (u > 18) for a lighthouse!
      if (((chunkIdx % 2) + 2) % 2 === 0) {
        var bestLH = null;
        for (var lt = 0; lt < 14; lt++) {
          var ls = sStart + 4.0 + rng() * 40.0;
          var lu = (lt < 9) ? (22.0 + rng() * 88.0) : (-16.0 - rng() * 35.0);
          var ly = sampleChunkMeshSurface(sStart, ds, ls, lu, _tSamp);
          if (ly > W.WATER_Y + 2.0 && ly < 28.0 && _tSamp.dPerp > 15.0) {
            if (!bestLH || (lu > 0 && ly > bestLH.y)) {
              bestLH = { x: _tSamp.x, y: ly, z: _tSamp.z };
            }
          }
        }
        if (bestLH) {
          pushInst(9, bestLH.x, bestLH.y - 0.35, bestLH.z, rng() * 6.28, 1.05, 1.0, 1.0, 1.0);
        }
      }

      // Scatter graceful Sailboats on open fjord water!
      for (var sb = 0; sb < 5; sb++) {
        var bs = sStart + rng() * (sEnd - sStart);
        var bu = 24.0 + rng() * 145.0;
        var by = sampleChunkMeshSurface(sStart, ds, bs, bu, _tSamp);
        if (by < W.WATER_Y - 1.8 && _tSamp.dPerp > 18.0) {
          pushInst(12, _tSamp.x, W.WATER_Y, _tSamp.z, rng() * 6.28, 0.9 + rng() * 0.35, 1.0, 1.0, 1.0);
        }
      }
    }

    // Dutch Windmills on Autumn hills (Biome 3)
    if (_propWeights[3] > 0.32 && rng() < 0.72) {
      for (var wt = 0; wt < 8; wt++) {
        var ws = sStart + 6.0 + rng() * 36.0;
        var wu = (rng() < 0.5 ? -1 : 1) * (24.0 + rng() * 68.0);
        var wy = sampleChunkMeshSurface(sStart, ds, ws, wu, _tSamp);
        if (wy > W.WATER_Y + 3.5 && wy < 32.0 && _tSamp.dPerp > 20.0) {
          var wYaw = (rng() - 0.5) * 1.1;
          var wScale = 1.0 + rng() * 0.18;
          pushInst(10, _tSamp.x, wy - 0.35, _tSamp.z, wYaw, wScale, 1.0, 1.0, 1.0);
          pushInst(11, _tSamp.x, wy - 0.35, _tSamp.z, wYaw, wScale, 1.0, 1.0, 1.0);
          break;
        }
      }
    }

    // Railway Water Towers in Red-Rock Badlands (Biome 1) & Autumn Valley (Biome 3)
    if ((_propWeights[1] > 0.4 || _propWeights[3] > 0.4) && ((chunkIdx % 3) + 3) % 3 === 1) {
      var wts = sStart + 20.0;
      var wtu = (chunkIdx % 2 === 0 ? -1 : 1) * (11.5 + rng() * 6.0);
      var wty = sampleChunkMeshSurface(sStart, ds, wts, wtu, _tSamp);
      if (wty > W.WATER_Y + 1.5 && _tSamp.bridgeFactor < 0.3 && _tSamp.dPerp > 9.0) {
        pushInst(13, _tSamp.x, wty - 0.25, _tSamp.z, rng() * 6.28, 0.95, 1.0, 1.0, 1.0);
      }
    }

    // Cozy Cottages / Alpine Chalets / Farmhouses (in Biomes 0, 2, 3, 4)
    if (_propWeights[1] < 0.65 && rng() < 0.78) {
      var nHomes = (domB === 3 || domB === 2) ? 2 : 1;
      for (var hi = 0; hi < nHomes; hi++) {
        for (var ht = 0; ht < 8; ht++) {
          var hs = sStart + 5.0 + rng() * 38.0;
          var hu = (rng() < 0.5 ? -1 : 1) * (18.0 + rng() * 58.0);
          var hy2 = sampleChunkMeshSurface(sStart, ds, hs + 3.0, hu + 3.0, null);
          var hy = sampleChunkMeshSurface(sStart, ds, hs, hu, _tSamp);
          if (hy > W.WATER_Y + 1.8 && hy < 26.0 && Math.abs(hy - hy2) < 1.8 && _tSamp.dPerp > 15.0) {
            var wallTint = [0.95, 0.91, 0.83];
            if (domB === 0 || domB === 4) wallTint = [0.72, 0.54, 0.38];
            else if (domB === 3 && rng() < 0.45) wallTint = [0.76, 0.28, 0.22];
            else if (domB === 2) wallTint = [0.96, 0.97, 0.98];
            pushInst(8, _tSamp.x, hy - 0.35, _tSamp.z, rng() * 6.28, 0.85 + rng() * 0.25, wallTint[0], wallTint[1], wallTint[2]);
            break;
          }
        }
      }
    }

    // Soaring Birds high over distant gorges, coastlines & valleys (kept away from central camera path!)
    if (domB === 0 || domB === 2 || domB === 3) {
      var nBirds = domB === 2 ? 4 : 2;
      for (var bi2 = 0; bi2 < nBirds; bi2++) {
        var brS = sStart + rng() * 48.0;
        W.sampleTrack(brS, _trA);
        var bSide = rng() < 0.5 ? -1 : 1;
        var brX = _trA.x + bSide * (38.0 + rng() * 65.0);
        var brZ = _trA.z;
        var brY = 36.0 + rng() * 14.0;
        pushInst(14, brX, brY, brZ, rng() * 6.28, 0.58 + rng() * 0.25, 1.0, 1.0, 1.0);
      }
    }

    // 4. Dense Biome Flora & Boulders (~118 candidates per 48m chunk, grounded strictly onto rendered mesh triangles!)
    var numCandidates = 118;
    for (var c = 0; c < numCandidates; c++) {
      var cs = sStart + rng() * (sEnd - sStart);
      var sideSgn = rng() < 0.5 ? -1 : 1;
      var tDist = rng();
      var cu = sideSgn * (9.5 + tDist * tDist * 150.0);
      var cy = sampleChunkMeshSurface(sStart, ds, cs, cu, _tSamp);

      if (_tSamp.dPerp < 8.5) continue;
      if (cy < W.WATER_Y + 0.55) {
        if (cy > W.WATER_Y - 0.8 && rng() < 0.22 && _tSamp.dPerp > 10.0) {
          pushInst(4, _tSamp.x, cy - 0.35, _tSamp.z, rng() * 6.28, 0.9 + rng() * 1.4, 0.45, 0.46, 0.48);
        }
        continue;
      }

      // Check local rendered mesh slope so trees don't grow out of sheer cliffs
      var cyNear = sampleChunkMeshSurface(sStart, ds, cs, cu + 2.2, null);
      var localSlope = Math.abs(cyNear - cy) / 2.2;
      var wx = _tSamp.x;
      var wz = _tSamp.z;

      // Choose biome weighted by _tSamp.weights
      var pick = rng();
      var acc = 0;
      var bChosen = _tSamp.dominantBiome;
      for (var bk = 0; bk < 5; bk++) {
        acc += _tSamp.weights[bk];
        if (pick <= acc) {
          bChosen = bk;
          break;
        }
      }

      if (localSlope > 0.85) {
        // Steep cliff talus boulder
        if (rng() < 0.35) {
          var rCol = W.BIOMES[bChosen].rockColor;
          pushInst(4, wx, cy - 0.3, wz, rng() * 6.28, 0.8 + rng() * 1.5, rCol[0] * 1.15, rCol[1] * 1.15, rCol[2] * 1.15);
        }
        continue;
      }

      var yaw = rng() * Math.PI * 2;

      if (bChosen === 0) {
        // Emerald Gorge: lush layered pines + occasional summer deciduous + granite boulders
        var r0 = rng();
        if (r0 < 0.72) {
          var sc0 = 0.82 + rng() * 0.68;
          var gShade = 0.85 + rng() * 0.30;
          pushInst(0, wx, cy - 0.15, wz, yaw, sc0, 0.18 * gShade, 0.44 * gShade, 0.24 * gShade);
        } else if (r0 < 0.86) {
          pushInst(2, wx, cy - 0.15, wz, yaw, 0.8 + rng() * 0.5, 0.28, 0.56, 0.24);
        } else if (r0 < 0.94) {
          pushInst(5, wx, cy - 0.1, wz, yaw, 0.7 + rng() * 0.6, 0.30, 0.55, 0.25);
        } else {
          pushInst(4, wx, cy - 0.25, wz, yaw, 0.7 + rng() * 1.1, 0.52, 0.54, 0.56);
        }
      } else if (bChosen === 1) {
        // Red-Rock Badlands: Saguaro cacti, red sandstone boulders, desert sage scrub
        var r1 = rng();
        if (r1 < 0.34 && cy < 26.0) {
          pushInst(3, wx, cy - 0.15, wz, yaw, 0.78 + rng() * 0.55, 0.28, 0.52, 0.30);
        } else if (r1 < 0.68) {
          var bShade = 0.85 + rng() * 0.35;
          pushInst(4, wx, cy - 0.25, wz, yaw, 0.75 + rng() * 1.45, 0.74 * bShade, 0.35 * bShade, 0.21 * bShade);
        } else if (r1 < 0.92) {
          pushInst(5, wx, cy - 0.1, wz, yaw, 0.65 + rng() * 0.65, 0.52, 0.54, 0.30);
        }
      } else if (bChosen === 2) {
        // Lighthouse Fjord: windswept coastal pines, sea boulders, coastal shrubs
        var r2 = rng();
        if (r2 < 0.62) {
          var sc2 = 0.75 + rng() * 0.60;
          pushInst(0, wx, cy - 0.15, wz, yaw, sc2, 0.16, 0.42, 0.30);
        } else if (r2 < 0.82) {
          pushInst(4, wx, cy - 0.25, wz, yaw, 0.8 + rng() * 1.3, 0.44, 0.48, 0.53);
        } else {
          pushInst(5, wx, cy - 0.1, wz, yaw, 0.7 + rng() * 0.55, 0.34, 0.56, 0.30);
        }
      } else if (bChosen === 3) {
        // Golden Autumn Valley: saffron birch, burnt-orange oak, crimson maple, dark cypress pines
        var r3 = rng();
        if (r3 < 0.74) {
          var palPick = rng();
          var ar = 0.95, ag = 0.65, ab = 0.16; // golden saffron
          if (palPick < 0.32) { ar = 0.86; ag = 0.36; ab = 0.14; }      // burnt russet orange
          else if (palPick < 0.55) { ar = 0.78; ag = 0.20; ab = 0.18; } // crimson maple
          else if (palPick < 0.72) { ar = 0.68; ag = 0.64; ab = 0.20; } // olive gold
          pushInst(2, wx, cy - 0.15, wz, yaw, 0.82 + rng() * 0.58, ar, ag, ab);
        } else if (r3 < 0.88) {
          pushInst(0, wx, cy - 0.15, wz, yaw, 0.78 + rng() * 0.5, 0.22, 0.38, 0.20);
        } else {
          pushInst(5, wx, cy - 0.1, wz, yaw, 0.7 + rng() * 0.5, 0.82, 0.52, 0.18);
        }
      } else {
        // Starlit Alpine Pass: snow-mantled spruces & glaciated slate boulders
        var r4 = rng();
        if (r4 < 0.68 && cy < 42.0) {
          pushInst(1, wx, cy - 0.15, wz, yaw, 0.82 + rng() * 0.65, 1.0, 1.0, 1.0);
        } else if (r4 < 0.92) {
          pushInst(4, wx, cy - 0.25, wz, yaw, 0.85 + rng() * 1.4, 0.36, 0.41, 0.50);
        } else {
          pushInst(5, wx, cy - 0.1, wz, yaw, 0.65 + rng() * 0.5, 0.82, 0.88, 0.95);
        }
      }
    }
  }

  // Build complete data for chunk `chunkIdx` into a reusable chunk slot object
  var _colOut = [0, 0, 0];
  var _roughOut = [0.8];
  var _aoOut = [1.0];
  var _wTmp = [0, 0, 0, 0, 0];

  function createChunkSlot(numProtos) {
    var numTerrVerts = CHUNK_ROWS * NUM_U;
    var numTerrTris = (CHUNK_ROWS - 1) * (NUM_U - 1) * 2;
    var terrIndices = new Uint16Array(numTerrTris * 3);
    var ptr = 0;
    for (var i = 0; i < CHUNK_ROWS - 1; i++) {
      for (var j = 0; j < NUM_U - 1; j++) {
        var v00 = i * NUM_U + j;
        var v01 = v00 + 1;
        var v10 = (i + 1) * NUM_U + j;
        var v11 = v10 + 1;
        terrIndices[ptr++] = v00;
        terrIndices[ptr++] = v01;
        terrIndices[ptr++] = v11;
        terrIndices[ptr++] = v00;
        terrIndices[ptr++] = v11;
        terrIndices[ptr++] = v10;
      }
    }

    var buckets = [];
    for (var p = 0; p < numProtos; p++) buckets.push([]);

    return {
      chunkIdx: -999999,
      originX: 0,
      originZ: 0,
      terrainVerts: new Float32Array(numTerrVerts * VERT_FLOATS),
      terrainIndices: terrIndices,
      terrainIndexCount: terrIndices.length,
      // Water vertices: [relX, y, relZ, waterDepth] (4 floats per vertex)
      waterVerts: new Float32Array(numTerrVerts * 4),
      waterIndices: terrIndices,
      hasWater: false,
      trackVerts: null,
      trackIndices: null,
      trackVertCount: 0,
      trackIndexCount: 0,
      propBuckets: buckets
    };
  }

  function populateChunkSlot(slot, chunkIdx) {
    slot.chunkIdx = chunkIdx;
    var sStart = chunkIdx * W.CHUNK_LEN;
    var sEnd = sStart + W.CHUNK_LEN;
    var ds = W.CHUNK_LEN / (CHUNK_ROWS - 1); // 2.0m

    // Anchor chunk local origin in Float64 at chunk center on track
    W.sampleTrack(0.5 * (sStart + sEnd), _trA);
    var ox = _trA.x;
    var oz = _trA.z;
    slot.originX = ox;
    slot.originZ = oz;

    // 1. Evaluate terrain grid including 1 ghost row before & after for seamless normals
    var hasAnyWater = false;
    for (var gi = 0; gi < TOTAL_GRID_ROWS; gi++) {
      var sRow = sStart + (gi - 1) * ds;
      for (var j = 0; j < NUM_U; j++) {
        var idx = gi * NUM_U + j;
        var u = LAT_U[j];
        var y = W.evalGradedTerrain(sRow, u, _tSamp);
        gridX[idx] = _tSamp.x;
        gridY[idx] = y;
        gridZ[idx] = _tSamp.z;
        gridDPerp[idx] = _tSamp.dPerp;
        gridBridge[idx] = _tSamp.bridgeFactor;
        gridTrackY[idx] = _tSamp.trackY;
        var wo = idx * 5;
        for (var k = 0; k < 5; k++) gridWeights[wo + k] = _tSamp.weights[k];
        if (gi >= 1 && gi <= CHUNK_ROWS && y < W.WATER_Y + 0.35) {
          hasAnyWater = true;
        }
      }
    }

    // 2. Compute smooth central-difference normals, colors, and water depth buffer
    var tv = slot.terrainVerts;
    var wv = slot.waterVerts;
    slot.hasWater = hasAnyWater;

    for (var r = 0; r < CHUNK_ROWS; r++) {
      var giCur = r + 1;
      for (var c = 0; c < NUM_U; c++) {
        var gIdx = giCur * NUM_U + c;
        var gPrevS = (giCur - 1) * NUM_U + c;
        var gNextS = (giCur + 1) * NUM_U + c;
        var gPrevU = giCur * NUM_U + Math.max(0, c - 1);
        var gNextU = giCur * NUM_U + Math.min(NUM_U - 1, c + 1);

        // Tangent along s and tangent along u
        var sx = gridX[gNextS] - gridX[gPrevS];
        var sy = gridY[gNextS] - gridY[gPrevS];
        var sz = gridZ[gNextS] - gridZ[gPrevS];

        var ux = gridX[gNextU] - gridX[gPrevU];
        var uy = gridY[gNextU] - gridY[gPrevU];
        var uz = gridZ[gNextU] - gridZ[gPrevU];

        // Since s advances in -Z and u advances in +X, (u x s) points +Y!
        var nx = uy * sz - uz * sy;
        var ny = uz * sx - ux * sz;
        var nz = ux * sy - uy * sx;
        if (ny < 0) { nx = -nx; ny = -ny; nz = -nz; }
        var nl = Math.hypot(nx, ny, nz) || 1;
        nx /= nl; ny /= nl; nz /= nl;

        var wx = gridX[gIdx];
        var wy = gridY[gIdx];
        var wz = gridZ[gIdx];
        var wo2 = gIdx * 5;
        for (var k2 = 0; k2 < 5; k2++) _wTmp[k2] = gridWeights[wo2 + k2];

        computeTerrainVertexColor(
          wy, ny, gridDPerp[gIdx], gridBridge[gIdx], gridTrackY[gIdx],
          _wTmp, wx, wz, _colOut, _roughOut, _aoOut
        );

        var vIdx = r * NUM_U + c;
        var vo = vIdx * VERT_FLOATS;
        tv[vo] = wx - ox;
        tv[vo + 1] = wy;
        tv[vo + 2] = wz - oz;
        tv[vo + 3] = nx;
        tv[vo + 4] = ny;
        tv[vo + 5] = nz;
        tv[vo + 6] = _colOut[0];
        tv[vo + 7] = _colOut[1];
        tv[vo + 8] = _colOut[2];
        tv[vo + 9] = _aoOut[0];
        tv[vo + 10] = _roughOut[0];
        tv[vo + 11] = 0.0;

        if (hasAnyWater) {
          var wvo = vIdx * 4;
          wv[wvo] = wx - ox;
          wv[wvo + 1] = W.WATER_Y;
          wv[wvo + 2] = wz - oz;
          wv[wvo + 3] = W.WATER_Y - wy; // positive where submerged!
        }
      }
    }

    // 3. Build Track, Sleepers, Rails & Stone-Arch Viaduct
    var tmb = buildTrackAndViaductForChunk(sStart, sEnd, ox, oz);
    var neededVF = tmb.vCount * VERT_FLOATS;
    if (!slot.trackVerts || slot.trackVerts.length < neededVF) {
      slot.trackVerts = new Float32Array(Math.max(neededVF, 72000));
    }
    slot.trackVerts.set(tmb.verts.subarray(0, neededVF));
    slot.trackVertCount = tmb.vCount;

    if (!slot.trackIndices || slot.trackIndices.length < tmb.iCount) {
      slot.trackIndices = new Uint32Array(Math.max(tmb.iCount, 18000));
    }
    slot.trackIndices.set(tmb.indices.subarray(0, tmb.iCount));
    slot.trackIndexCount = tmb.iCount;

    // 4. Populate Instanced Scenery Props
    populateChunkProps(chunkIdx, sStart, sEnd, ox, oz, slot.propBuckets);

    return slot;
  }

  HL.meshes = {
    VERT_FLOATS: VERT_FLOATS,
    MeshBuilder: MeshBuilder,
    buildTrainMeshes: buildTrainMeshes,
    buildPropPrototypes: buildPropPrototypes,
    createChunkSlot: createChunkSlot,
    populateChunkSlot: populateChunkSlot
  };
})();
