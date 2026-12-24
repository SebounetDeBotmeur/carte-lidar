// src/math.ts
var e = {
	add: (e, t) => [
		e[0] + t[0],
		e[1] + t[1],
		e[2] + t[2]
	],
	sub: (e, t) => [
		e[0] - t[0],
		e[1] - t[1],
		e[2] - t[2]
	],
	scale: (e, t) => [
		e[0] * t,
		e[1] * t,
		e[2] * t
	],
	dot: (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2],
	cross: (e, t) => [
		e[1] * t[2] - e[2] * t[1],
		e[2] * t[0] - e[0] * t[2],
		e[0] * t[1] - e[1] * t[0]
	],
	len: (e) => Math.hypot(e[0], e[1], e[2]),
	norm: (e) => {
		let t = Math.hypot(e[0], e[1], e[2]) || 1;
		return [
			e[0] / t,
			e[1] / t,
			e[2] / t
		];
	},
	lerp: (e, t, n) => [
		e[0] + (t[0] - e[0]) * n,
		e[1] + (t[1] - e[1]) * n,
		e[2] + (t[2] - e[2]) * n
	],
	dist: (e, t) => Math.hypot(e[0] - t[0], e[1] - t[1], e[2] - t[2])
}, t = (e, t, n) => Math.min(n, Math.max(t, e)), n = Math.PI / 180;
function r(e, t, n = /* @__PURE__ */ new Float64Array(16)) {
	for (let r = 0; r < 4; r++) for (let i = 0; i < 4; i++) {
		let a = 0;
		for (let n = 0; n < 4; n++) a += e[n * 4 + i] * t[r * 4 + n];
		n[r * 4 + i] = a;
	}
	return n;
}
function i(e) {
	return e = (e + Math.PI) % (2 * Math.PI), (e < 0 ? e + 2 * Math.PI : e) - Math.PI;
}
function a(e) {
	let t = (t) => [
		e[t],
		e[4 + t],
		e[8 + t],
		e[12 + t]
	], n = t(0), r = t(1), i = t(2), a = t(3);
	return [
		a.map((e, t) => e + n[t]),
		a.map((e, t) => e - n[t]),
		a.map((e, t) => e + r[t]),
		a.map((e, t) => e - r[t]),
		a.map((e, t) => e - i[t])
	];
}
function o(e, t, n) {
	for (let r of e) {
		let e = r[0] >= 0 ? n[0] : t[0], i = r[1] >= 0 ? n[1] : t[1], a = r[2] >= 0 ? n[2] : t[2];
		if (r[0] * e + r[1] * i + r[2] * a + r[3] < 0) return !1;
	}
	return !0;
}
// src/camera.ts
var s = .05, c = class {
	pos = [
		0,
		0,
		0
	];
	heading = 0;
	pitch = -.6;
	fovY = 50 * n;
	aspect = 1;
	set(e) {
		this.pos = [...e.pos], this.heading = e.heading, this.pitch = e.pitch;
	}
	get state() {
		return {
			pos: [...this.pos],
			heading: this.heading,
			pitch: this.pitch
		};
	}
	basis() {
		return l(this.heading, this.pitch);
	}
	view() {
		let { fwd: e, right: t, up: n } = this.basis();
		return new Float64Array([
			t[0],
			n[0],
			-e[0],
			0,
			t[1],
			n[1],
			-e[1],
			0,
			t[2],
			n[2],
			-e[2],
			0,
			0,
			0,
			0,
			1
		]);
	}
	proj() {
		let e = 1 / Math.tan(this.fovY / 2);
		return new Float64Array([
			e / this.aspect,
			0,
			0,
			0,
			0,
			e,
			0,
			0,
			0,
			0,
			0,
			-1,
			0,
			0,
			s,
			0
		]);
	}
	viewProj() {
		return r(this.proj(), this.view());
	}
	glViewProj(e) {
		let t = 1 / Math.tan(this.fovY / 2), n = [
			t / this.aspect,
			0,
			0,
			0,
			0,
			t,
			0,
			0,
			0,
			0,
			10000001 / -9999999,
			-1,
			0,
			0,
			2e7 / -9999999,
			0
		], i = this.view(), a = [
			this.pos[0] - e[0],
			this.pos[1] - e[1],
			this.pos[2] - e[2]
		];
		for (let e = 0; e < 3; e++) i[12 + e] = -(i[e] * a[0] + i[4 + e] * a[1] + i[8 + e] * a[2]);
		return Array.from(r(n, i));
	}
	ray(e, t, n = this) {
		let { fwd: r, right: i, up: a } = l(n.heading, n.pitch), o = Math.tan(this.fovY / 2), s = o * this.aspect, c = [
			r[0] + i[0] * e * s + a[0] * t * o,
			r[1] + i[1] * e * s + a[1] * t * o,
			r[2] + i[2] * e * s + a[2] * t * o
		], u = Math.hypot(c[0], c[1], c[2]);
		return [
			c[0] / u,
			c[1] / u,
			c[2] / u
		];
	}
	projScale(e) {
		return e / (2 * Math.tan(this.fovY / 2));
	}
};
function l(e, t) {
	let n = Math.cos(e), r = Math.sin(e), i = Math.cos(t), a = Math.sin(t);
	return {
		fwd: [
			r * i,
			n * i,
			a
		],
		right: [
			n,
			-r,
			0
		],
		up: [
			-r * a,
			-n * a,
			i
		]
	};
}
// src/camera-path.ts
var u = {
	linear: (e) => e,
	in: (e) => e * e * e,
	out: (e) => 1 - (1 - e) ** 3,
	inOut: (e) => e < .5 ? 4 * e * e * e : 1 - (-2 * e + 2) ** 3 / 2
}, d = (e) => e <= 0 ? 0 : e >= 1 ? 1 : e;
function f(e, t) {
	return ((t - e) % 360 + 540) % 360 - 180;
}
function p(e, t, n, r = {}) {
	let i = r.easing ?? "inOut", a = typeof i == "function" ? i : u[i] ?? u.inOut, o = r.curve !== void 0 && r.curve >= 0 ? Math.max(r.curve, .001) : Math.SQRT2, s = o * o, c = s * s, l = 2 * Math.tan(n * Math.PI / 180 / 2), p = Math.max(1, e.distance) * l, m = Math.max(1, t.distance) * l, [h, g] = e.target, _ = t.target[0] - h, v = t.target[1] - g, y = _ * _ + v * v, b, x;
	if (y < 1e-6) b = Math.abs(Math.log(m / p)) / o, x = (e) => [b ? e / b : 1, b ? p * Math.exp(Math.sign(Math.log(m / p)) * o * e) : m];
	else {
		let e = Math.sqrt(y), t = (m * m - p * p + c * y) / (2 * p * s * e), n = (m * m - p * p - c * y) / (2 * m * s * e), r = Math.log(Math.sqrt(t * t + 1) - t);
		b = (Math.log(Math.sqrt(n * n + 1) - n) - r) / o;
		let i = Math.cosh(r), a = Math.sinh(r);
		x = (t) => [p / (s * e) * (i * Math.tanh(o * t + r) - a), p * i / Math.cosh(o * t + r)];
	}
	let S = t.target[2] - e.target[2], C = f(e.bearing, t.bearing), w = t.pitch - e.pitch;
	return {
		duration: Math.max(0, b * 1e3 * o / Math.SQRT2),
		at(n) {
			let r = a(d(n));
			if (r <= 0) return {
				target: [...e.target],
				distance: e.distance,
				bearing: e.bearing,
				pitch: e.pitch
			};
			if (r >= 1) return {
				target: [...t.target],
				distance: t.distance,
				bearing: t.bearing,
				pitch: t.pitch
			};
			let [i, o] = x(r * b);
			return {
				target: [
					h + i * _,
					g + i * v,
					e.target[2] + i * S
				],
				distance: o / l,
				bearing: e.bearing + r * C,
				pitch: e.pitch + r * w
			};
		}
	};
}
// src/client.ts
var m = "https://douar-api.parcelx.fr", h = {
	401: {
		code: "invalid_key",
		message: "clé d’API absente, inconnue ou révoquée"
	},
	402: {
		code: "payment_required",
		message: "solde épuisé : ajoutez des fonds"
	},
	403: {
		code: "forbidden",
		message: "clé limitée à d’autres domaines"
	}
}, g = (e) => e in h;
async function _(e) {
	let t = h[e.status] ?? h[402], n = await e.json().catch(() => null);
	return {
		code: t.code,
		message: typeof n?.error == "string" ? n.error : t.message,
		url: typeof n?.url == "string" ? n.url : void 0
	};
}
function v(e, t = "") {
	let n = new URL((e ?? "https://douar-api.parcelx.fr") || "/", document.baseURI).href.replace(/\/+$/, "");
	return (e) => t ? `${n}${e}${e.includes("?") ? "&" : "?"}key=${encodeURIComponent(t)}` : n + e;
}
// src/controls.ts
var y = -89.5 * n, b = 25 * n, x = class {
	cam;
	el;
	pick;
	goal;
	enabled = !0;
	wheelZoom = !0;
	groundZ = 0;
	focusDist = 500;
	bounds = null;
	onChange;
	onClick;
	onTap;
	onDblClick;
	onDrawStart;
	onDrawMove;
	onDrawEnd;
	keys = /* @__PURE__ */ new Set();
	drag = null;
	drawing = null;
	touches = /* @__PURE__ */ new Map();
	pinch = null;
	anim = null;
	abort = new AbortController();
	constructor(e, t, n, r = !0) {
		this.cam = e, this.el = t, this.pick = n, this.goal = e.state;
		let i = this.abort.signal;
		t.addEventListener("pointerdown", (e) => this.down(e), { signal: i }), t.addEventListener("pointermove", (e) => this.move(e), { signal: i }), t.addEventListener("pointerup", (e) => this.up(e), { signal: i }), t.addEventListener("pointercancel", (e) => this.up(e), { signal: i }), t.addEventListener("wheel", (e) => this.wheel(e), {
			passive: !1,
			signal: i
		}), t.addEventListener("dblclick", (e) => this.dbl(e), { signal: i }), t.addEventListener("contextmenu", (e) => e.preventDefault(), { signal: i }), r && (window.addEventListener("keydown", (e) => {
			e.target?.closest("input, textarea, select") || e.metaKey || e.ctrlKey || !this.enabled || this.keys.add(e.code);
		}, { signal: i }), window.addEventListener("keyup", (e) => this.keys.delete(e.code), { signal: i }), window.addEventListener("blur", () => this.keys.clear(), { signal: i }));
	}
	destroy() {
		this.abort.abort(), this.anim = null, this.keys.clear();
	}
	setEnabled(e) {
		this.enabled = e, e || (this.keys.clear(), this.touches.clear(), this.pinch = null, this.drag = null);
	}
	stop() {
		this.anim = null;
	}
	ndc(e, t) {
		let n = this.el.getBoundingClientRect();
		return [(e - n.left) / n.width * 2 - 1, 1 - (t - n.top) / n.height * 2];
	}
	local(e) {
		let t = this.el.getBoundingClientRect();
		return [e.clientX - t.left, e.clientY - t.top];
	}
	ray(e, t, n = this.goal) {
		let [r, i] = this.ndc(e, t);
		return this.cam.ray(r, i, n);
	}
	anchorAt(t, n) {
		let [r, i] = this.local({
			clientX: t,
			clientY: n
		}), a = this.pick(r, i);
		if (a) return a;
		let o = this.ray(t, n), s = this.goal.pos, c = Math.min(this.groundZ, s[2] - 1);
		if (o[2] < -.001) {
			let t = (c - s[2]) / o[2];
			if (t < this.focusDist * 20 + 5e4) return e.add(s, e.scale(o, t));
		}
		return e.add(s, e.scale(o, Math.max(this.focusDist, 50)));
	}
	down(e) {
		if (!this.enabled || (this.anim = null, this.drawing !== null)) return;
		if (this.el.setPointerCapture(e.pointerId), e.button === 0 && !e.ctrlKey && !e.shiftKey && !e.altKey && !this.touches.size && this.onDrawStart?.(...this.local(e))) {
			this.drawing = e.pointerId;
			return;
		}
		if (e.pointerType === "touch" && (this.touches.set(e.pointerId, {
			x: e.clientX,
			y: e.clientY
		}), this.touches.size === 2)) {
			this.drag = null, this.startPinch();
			return;
		}
		let t = e.button === 2 || e.button === 1 || e.ctrlKey || e.shiftKey ? e.altKey ? "look" : "orbit" : "pan";
		this.drag = {
			mode: t,
			id: e.pointerId,
			x: e.clientX,
			y: e.clientY,
			sx: e.clientX,
			sy: e.clientY,
			anchor: this.anchorAt(e.clientX, e.clientY),
			moved: !1
		}, this.el.classList.add(t === "pan" ? "grabbing" : "rotating");
	}
	move(e) {
		if (this.drawing !== null) {
			e.pointerId === this.drawing && this.onDrawMove?.(...this.local(e));
			return;
		}
		if (e.pointerType === "touch" && this.touches.has(e.pointerId) && (this.touches.set(e.pointerId, {
			x: e.clientX,
			y: e.clientY
		}), this.touches.size === 2 && this.pinch)) return this.movePinch();
		let t = this.drag;
		if (!t || t.id !== e.pointerId) return;
		let n = e.clientX - t.x, r = e.clientY - t.y;
		t.x = e.clientX, t.y = e.clientY, Math.hypot(e.clientX - t.sx, e.clientY - t.sy) > 3 && (t.moved = !0), t.mode === "pan" ? this.panTo(t.anchor, e.clientX, e.clientY) : t.mode === "orbit" ? this.orbit(t.anchor, n, r) : this.look(n, r);
	}
	up(e) {
		if (this.drawing !== null) {
			e.pointerId === this.drawing && (this.drawing = null, this.onDrawEnd?.(...this.local(e)));
			return;
		}
		this.touches.delete(e.pointerId), this.touches.size < 2 && (this.pinch = null);
		let t = this.drag;
		t && t.id === e.pointerId && (this.drag = null, this.el.classList.remove("grabbing", "rotating"), !t.moved && e.button !== 2 && (this.onClick?.(...this.local(e), e), this.onTap?.(...this.local(e), e)));
	}
	panTo(t, n, r) {
		let i = this.goal, a = this.ray(n, r), o = t[2] - i.pos[2];
		if (Math.abs(a[2]) < 1e-4 || o / a[2] < 0) return;
		let s = o / a[2], c = Math.max(e.dist(t, i.pos) * 6, 200);
		s = Math.min(s, c);
		let l = e.add(i.pos, e.scale(a, s));
		i.pos = [
			i.pos[0] + t[0] - l[0],
			i.pos[1] + t[1] - l[1],
			i.pos[2]
		], this.changed();
	}
	orbit(n, r, a) {
		let o = this.goal, s = l(o.heading, o.pitch), c = e.sub(o.pos, n), u = e.dot(c, s.right), d = e.dot(c, s.up), f = e.dot(c, s.fwd), p = i(o.heading + r * .0055), m = t(o.pitch - a * .0045, y, Math.min(b, 0)), h = l(p, m), g = e.add(e.add(e.scale(h.right, u), e.scale(h.up, d)), e.scale(h.fwd, f)), _ = e.add(n, g);
		_[2] < n[2] + .5 && m > o.pitch || (o.heading = p, o.pitch = m, o.pos = _, this.changed());
	}
	look(e, n) {
		let r = this.goal;
		r.heading = i(r.heading + e * .003), r.pitch = t(r.pitch - n * .003, y, b), this.changed();
	}
	zoomAt(n, r) {
		let i = this.goal, a = e.sub(i.pos, n), o = e.len(a), s = t(o * r, 1.2, 3e6);
		i.pos = e.add(n, e.scale(a, s / Math.max(o, 1e-6))), this.changed();
	}
	wheel(e) {
		if (!this.wheelZoom || !this.enabled) return;
		e.preventDefault(), this.anim = null;
		let n = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 400 : 1, r = e.ctrlKey ? .01 : .0018, i = Math.exp(t(e.deltaY * n * r, -.8, .8));
		this.zoomAt(this.anchorAt(e.clientX, e.clientY), i);
	}
	dbl(t) {
		if (!this.enabled || this.onDblClick?.(...this.local(t))) return;
		let n = this.anchorAt(t.clientX, t.clientY), r = this.goal, i = {
			...r,
			pos: e.lerp(n, r.pos, t.shiftKey || t.altKey ? 2 : .4)
		};
		this.animate(i, 700, 0);
	}
	startPinch() {
		let [e, t] = [...this.touches.values()], n = (e.x + t.x) / 2, r = (e.y + t.y) / 2;
		this.pinch = {
			dist: Math.hypot(e.x - t.x, e.y - t.y),
			angle: Math.atan2(t.y - e.y, t.x - e.x),
			my: r,
			anchor: this.anchorAt(n, r)
		};
	}
	movePinch() {
		let e = this.pinch, [t, n] = [...this.touches.values()], r = Math.hypot(t.x - n.x, t.y - n.y), a = Math.atan2(n.y - t.y, n.x - t.x), o = (t.y + n.y) / 2;
		this.zoomAt(e.anchor, e.dist / Math.max(r, 1));
		let s = a - e.angle;
		s = i(s), this.orbit(e.anchor, -s / .0055, (o - e.my) * .8), e.dist = r, e.angle = a, e.my = o;
	}
	changed() {
		this.anim || this.constrain(this.goal), this.onChange?.();
	}
	constrain(n) {
		let r = this.bounds;
		if (!r) return;
		let { fwd: i } = l(n.heading, n.pitch), a = n.pos[2] - this.groundZ;
		a > r.height && (n.pos = i[2] < -.2 ? e.add(n.pos, e.scale(i, (a - r.height) / -i[2])) : [
			n.pos[0],
			n.pos[1],
			this.groundZ + r.height
		]);
		let o = Math.max(1, n.pos[2] - this.groundZ), s = i[2] < -.05 ? Math.min(o / -i[2], o * 4) : o * 4, c = Math.hypot(i[0], i[1]) || 1, u = n.pos[0] + i[0] / c * s * Math.cos(n.pitch), d = n.pos[1] + i[1] / c * s * Math.cos(n.pitch), [f, p, m, h] = r.box, g = t(u, f, m) - u, _ = t(d, p, h) - d;
		(g || _) && (n.pos = [
			n.pos[0] + g,
			n.pos[1] + _,
			n.pos[2]
		]);
	}
	animate(e, t = 1500, n) {
		e = {
			pos: [...e.pos],
			heading: e.heading,
			pitch: e.pitch
		}, this.constrain(e);
		let r = this.cam.state, i = Math.hypot(e.pos[0] - r.pos[0], e.pos[1] - r.pos[1]);
		this.anim = {
			from: r,
			to: e,
			t0: performance.now(),
			dur: t,
			hop: n ?? Math.min(i * .35, 6e4)
		}, this.goal = {
			pos: [...e.pos],
			heading: e.heading,
			pitch: e.pitch
		}, this.changed();
	}
	flyTo(r, i, a = this.goal.heading, o = -35 * n, s) {
		let c = l(a, o), u = e.sub(r, e.scale(c.fwd, i)), d = Math.hypot(u[0] - this.cam.pos[0], u[1] - this.cam.pos[1]);
		this.animate({
			pos: u,
			heading: a,
			pitch: o
		}, s ?? t(900 + Math.log2(1 + d / 100) * 220, 900, 3200));
	}
	get flying() {
		return this.anim !== null;
	}
	update(n) {
		let r = this.goal, a = this.cam;
		if (this.anim) {
			let n = this.anim, r = t((performance.now() - n.t0) / n.dur, 0, 1), o = r < .5 ? 4 * r * r * r : 1 - (-2 * r + 2) ** 3 / 2, s = e.lerp(n.from.pos, n.to.pos, o);
			return s[2] += Math.sin(Math.PI * o) * n.hop, a.pos = s, a.heading = n.from.heading + i(n.to.heading - n.from.heading) * o, a.pitch = n.from.pitch + (n.to.pitch - n.from.pitch) * o, r >= 1 && (this.anim = null, a.set(n.to), this.goal = a.state), this.onChange?.(), !0;
		}
		let o = this.keys;
		if (o.size) {
			let e = Math.max(4, this.focusDist * .9, (r.pos[2] - this.groundZ) * 1.2) * (o.has("ShiftLeft") || o.has("ShiftRight") ? 3.5 : 1), a = [
				Math.sin(r.heading),
				Math.cos(r.heading),
				0
			], s = [
				Math.cos(r.heading),
				-Math.sin(r.heading),
				0
			], c = 0, l = 0, u = 0, d = 0, f = 0;
			if ((o.has("KeyW") || o.has("ArrowUp")) && (l += 1), (o.has("KeyS") || o.has("ArrowDown")) && --l, (o.has("KeyD") || o.has("ArrowRight")) && (c += 1), (o.has("KeyA") || o.has("ArrowLeft")) && --c, (o.has("KeyE") || o.has("PageUp")) && (u += 1), (o.has("KeyQ") || o.has("PageDown")) && --u, o.has("KeyJ") && --d, o.has("KeyL") && (d += 1), o.has("KeyI") && (f += 1), o.has("KeyK") && --f, c || l || u || d || f) {
				let o = e * n;
				r.pos = [
					r.pos[0] + (a[0] * l + s[0] * c) * o,
					r.pos[1] + (a[1] * l + s[1] * c) * o,
					Math.max(this.groundZ + 1, r.pos[2] + u * o)
				], r.heading = i(r.heading + d * n * 1.2), r.pitch = t(r.pitch + f * n * .9, y, b), this.anim = null, this.constrain(r), this.onChange?.();
			}
		}
		let s = 1 - Math.exp(-n * 18), c = e.dist(a.pos, r.pos), l = Math.abs(i(r.heading - a.heading)), u = Math.abs(r.pitch - a.pitch);
		return c < Math.max(.001, Math.min(this.focusDist, Math.max(1, a.pos[2] - this.groundZ)) * 1e-4) && l < 1e-5 && u < 1e-5 ? c || l || u ? (a.set(r), !0) : !1 : (a.pos = e.lerp(a.pos, r.pos, s), a.heading += i(r.heading - a.heading) * s, a.pitch += (r.pitch - a.pitch) * s, !0);
	}
	setNorth() {
		this.rotateTo(0, this.goal.pitch);
	}
	rotateTo(t, n) {
		let r = this.el.getBoundingClientRect(), i = this.anchorAt(r.left + r.width / 2, r.top + r.height / 2), a = e.dist(i, this.goal.pos), o = l(t, n);
		this.animate({
			pos: e.sub(i, e.scale(o.fwd, a)),
			heading: t,
			pitch: n
		}, 650, 0);
	}
	zoomCenter(t) {
		let n = this.el.getBoundingClientRect(), r = this.anchorAt(n.left + n.width / 2, n.top + n.height / 2), i = this.goal, a = e.sub(i.pos, r), o = e.add(r, e.scale(a, t));
		this.animate({
			...i,
			pos: o
		}, 450, 0);
	}
}, S = "\nstruct Frame {\n  view: mat4x4f,\n  proj: mat4x4f,\n  viewport: vec2f,      // pixels actually rendered (dynamic resolution)\n  projScale: f32,       // pixels per metre at distance 1\n  pointPx: f32,         // minimum splat size in pixels\n  zRange: vec2f,\n  mode: u32,\n  sizeScale: f32,\n  intensityGamma: f32,\n  intensityGain: f32,\n  orthoCount: u32,\n  time: f32,\n  ortho: array<vec4f, 9>, // centre relative to camera (xy), extent, ready\n  fx: vec4f,            // largest appearance block (render px, 0 = plain dissolve)\n  focus: vec4f,         // selection mask: min (camera-relative xy), size (m); size 0 = none\n  focusFx: vec4f,       // highlight, hide the selection in streamed tiles, dim others (1 = isolate), target (0 building, 1 high vegetation)\n  grade: vec4f,         // orthophoto: black point, white point, saturation, contrast\n  edges: vec4f,         // orthophoto outlines: threshold (0 = off), opacity, shadow tolerance, -\n  carte: vec4f,         // cover map: outline strength; camera altitude (m), camera x and y modulo 1024 m (see douarWorld)\n  palette: array<vec4f, 19>, // cover map: theme colour of each class (0 = unknown)\n  // LOD1 look (see LOD1_DEFAULTS in renderer.ts)\n  ground: vec4f,        // terrain mesh: own colour (rgb), 1 = own colour (0 = the colour mode's)\n  groundFx: vec4f,      // terrain mesh: shading strength, -, -, -\n  blocks: vec4f,        // buildings: height scale, least height (m), shading strength, opacity\n  trees: vec4f,         // trees: size scale, least height (m), share drawn, shading strength\n  treeFx: vec4f,        // trees: opacity, own crown colour by kind (1), -, -\n  conifer: vec4f,       // own crown colour of the conifers (rgb)\n  shrub: vec4f,         // own crown colour of the shrubs (rgb)\n  hl: vec4f,            // colour of the highlighted roads and trees (rgb), strength\n};\nstruct Tile {\n  offset: vec3f,        // tile.min - camera\n  pointSizeM: f32,\n  step: vec3f,\n  minZ: f32,\n  color: vec3f,\n  fade: f32,            // appearance progress 0 → 1\n  alpha: f32,           // dissolve-out visibility 1 → 0\n  flags: f32,           // 1 = the focused object itself (exempt from the mask), 2 = same, coloured by the tree label in attr\n};\n", C = "\nfn appearEase(f: f32) -> f32 {\n  let u = 1.0 - clamp(f, 0.0, 1.0);\n  return 1.0 - u * u;\n}\n// Mosaic block size (render px) at appearance progress f; 1 = resolved.\nfn appearBlock(f: f32, maxPx: f32) -> f32 {\n  return max(1.0, round((1.0 - appearEase(f)) * maxPx));\n}\nfn hash12(p: vec2f) -> f32 {\n  var p3 = fract(vec3f(p.xyx) * 0.1031);\n  p3 += dot(p3, p3.yzx + 33.33);\n  return fract((p3.x + p3.y) * p3.z);\n}\n", w = "\nfn radiusFade(d: f32, f: vec3f) -> f32 {\n  return f.z * (1.0 - smoothstep(f.x, f.y, d));\n}\n", T = "\n@group(0) @binding(0) var<uniform> F: Frame;\n@group(0) @binding(1) var rampTex: texture_2d<f32>;\n@group(0) @binding(2) var classTex: texture_2d<f32>;\n@group(0) @binding(3) var orthoTex: texture_2d_array<f32>;\n@group(0) @binding(4) var linearSampler: sampler;\n@group(0) @binding(5) var maskTex: texture_2d<f32>;\n", E = "\n// The BD ORTHO is hazy: levels, saturation and contrast lifted (sRGB-encoded values, as served).\nfn orthoGrade(c0: vec3f) -> vec3f {\n  let g = F.grade;\n  var c = clamp((c0 - g.x) / max(g.y - g.x, 0.05), vec3f(0.0), vec3f(1.0));\n  let l = dot(c, vec3f(0.2126, 0.7152, 0.0722));\n  c = mix(vec3f(l), c, g.z);\n  c = (c - 0.5) * g.w + 0.5;\n  return clamp(c, vec3f(0.0), vec3f(1.0));\n}\n// Oklab of an sRGB-encoded colour.\nfn oklab(s: vec3f) -> vec3f {\n  let c = pow(max(s, vec3f(0.0)), vec3f(2.2));\n  let lms = vec3f(\n    dot(c, vec3f(0.4122214708, 0.5363325363, 0.0514459929)),\n    dot(c, vec3f(0.2119034982, 0.6806995451, 0.1073969566)),\n    dot(c, vec3f(0.0883024619, 0.2817188376, 0.6299787005)));\n  let q = pow(lms + 1e-4, vec3f(1.0 / 3.0));\n  return vec3f(\n    dot(q, vec3f(0.2104542553, 0.7936177850, -0.0040720468)),\n    dot(q, vec3f(1.9779984951, -2.4285922050, 0.4505937099)),\n    dot(q, vec3f(0.0259040371, 0.7827717662, -0.8086757660)));\n}\n// Material difference between two Oklab colours. A cast shadow darkens a surface and tints\n// it slightly blue but keeps its hue: lightness counts little, chroma is compared relative to\n// lightness, so shadow borders fade while paint, tiles, grass and asphalt stand out.\nfn materialDelta(a: vec3f, b: vec3f) -> f32 {\n  let tol = F.edges.z;\n  let dl = abs(a.x - b.x);\n  let ca = a.yz / max(a.x, 0.08);\n  let cb = b.yz / max(b.x, 0.08);\n  var dab = cb - ca;\n  // Shadows push towards blue (b < 0): discount that direction.\n  let shadowSide = select(dab.y, -dab.y, b.x < a.x);\n  dab.y = select(dab.y, dab.y * (1.0 - tol * 0.7), shadowSide < 0.0);\n  return length(dab) * 0.55 + dl * (1.0 - tol) * 0.6;\n}\n// Outline strength (0..1) at uv of level l: colour gradient over two texels.\nfn orthoEdge(uv: vec2f, l: u32) -> f32 {\n  let t = 2.0 / 1024.0;\n  let c = oklab(textureSampleLevel(orthoTex, linearSampler, uv, l, 0.0).rgb);\n  let e = oklab(textureSampleLevel(orthoTex, linearSampler, uv + vec2f(t, 0.0), l, 0.0).rgb);\n  let w = oklab(textureSampleLevel(orthoTex, linearSampler, uv - vec2f(t, 0.0), l, 0.0).rgb);\n  let n = oklab(textureSampleLevel(orthoTex, linearSampler, uv - vec2f(0.0, t), l, 0.0).rgb);\n  let s = oklab(textureSampleLevel(orthoTex, linearSampler, uv + vec2f(0.0, t), l, 0.0).rgb);\n  let g = max(max(materialDelta(c, e), materialDelta(c, w)), max(materialDelta(c, n), materialDelta(c, s)));\n  return smoothstep(F.edges.x, F.edges.x * 1.5, g);\n}\n// Cover map: a level holding CoSIA legend colours (roads magenta, unknown transparent).\nvar<private> LEGEND: array<vec3f, 18> = array<vec3f, 18>(\n  vec3f(0.808, 0.439, 0.475), vec3f(0.596, 0.467, 0.322), vec3f(0.651, 0.667, 0.718),\n  vec3f(0.384, 0.816, 1.0), vec3f(0.733, 0.690, 0.588), vec3f(0.200, 0.459, 0.631),\n  vec3f(0.914, 0.937, 0.996), vec3f(0.071, 0.392, 0.129), vec3f(0.298, 0.569, 0.161),\n  vec3f(0.710, 0.765, 0.208), vec3f(0.690, 0.510, 0.565), vec3f(0.549, 0.843, 0.416),\n  vec3f(0.871, 0.812, 0.333), vec3f(0.816, 0.639, 0.286), vec3f(0.725, 0.886, 0.831),\n  vec3f(0.875, 0.545, 0.322), vec3f(0.133, 0.133, 0.133), vec3f(1.0, 0.0, 1.0));\nfn carteClass(t: vec2i, l: u32) -> u32 {\n  let c = textureLoad(orthoTex, clamp(t, vec2i(0), vec2i(1023)), l, 0);\n  if (c.a < 0.5) { return 0u; }\n  var best = 0u;\n  var bd = 1e9;\n  for (var k = 0u; k < 18u; k++) {\n    let d = c.rgb - LEGEND[k];\n    let dd = dot(d, d);\n    if (dd < bd) { bd = dd; best = k + 1u; }\n  }\n  return best;\n}\n// Cover class (1..18, 0 unknown) at a camera-relative point: the nearest texel of the finest level\n// that holds the cover map and is not finer than the footprint. 0 when the clipmap holds the photo.\nfn coverClass(rel: vec2f, footprint: f32) -> u32 {\n  for (var l = 0u; l < F.orthoCount; l++) {\n    let o = F.ortho[l];\n    if (o.w < 1.5) { continue; }\n    if (o.z / 1024.0 < footprint * 0.5 && l + 1u < F.orthoCount) { continue; }\n    let uv = vec2f((rel.x - o.x) / o.z + 0.5, 0.5 - (rel.y - o.y) / o.z);\n    if (max(abs(uv.x - 0.5), abs(uv.y - 0.5)) > 0.497) { continue; }\n    return carteClass(vec2i(uv * 1024.0), l);\n  }\n  return 0u;\n}\n// Theme colour at uv of level l: the four nearest texels decoded to classes, their colours\n// blended (smooth borders), a line where classes meet on the fine levels.\nfn carteColor(uv: vec2f, l: u32) -> vec3f {\n  let p = uv * 1024.0 - 0.5;\n  let i = vec2i(floor(p));\n  let f = fract(p);\n  let c00 = carteClass(i, l);\n  let c10 = carteClass(i + vec2i(1, 0), l);\n  let c01 = carteClass(i + vec2i(0, 1), l);\n  let c11 = carteClass(i + vec2i(1, 1), l);\n  let w = vec4f((1.0 - f.x) * (1.0 - f.y), f.x * (1.0 - f.y), (1.0 - f.x) * f.y, f.x * f.y);\n  var col = F.palette[c00].rgb * w.x + F.palette[c10].rgb * w.y + F.palette[c01].rgb * w.z + F.palette[c11].rgb * w.w;\n  if (F.carte.x > 0.0) {\n    // Share of the blend that is not the nearest texel's class: 0 inside, ~0.5 on a border.\n    let n = select(select(c00, c10, f.x >= 0.5), select(c01, c11, f.x >= 0.5), f.y >= 0.5);\n    let same = select(0.0, w.x, c00 == n) + select(0.0, w.y, c10 == n) + select(0.0, w.z, c01 == n) + select(0.0, w.w, c11 == n);\n    let texel = F.ortho[l].z / 1024.0;\n    let line = clamp((1.0 - same) * 2.2, 0.0, 1.0) * (1.0 - smoothstep(0.3, 1.0, texel));\n    col *= 1.0 - 0.4 * F.carte.x * line;\n  }\n  return col;\n}\nfn levelColor(uv: vec2f, l: u32) -> vec3f {\n  if (F.ortho[l].w > 1.5) { return carteColor(uv, l); }\n  return orthoGrade(textureSampleLevel(orthoTex, linearSampler, uv, l, 0.0).rgb);\n}\nfn orthoColor(rel: vec2f, footprint: f32) -> vec4f {\n  // Finest clipmap level that holds the point and is not finer than its footprint.\n  for (var l = 0u; l < F.orthoCount; l++) {\n    let o = F.ortho[l];\n    if (o.w < 0.5) { continue; }\n    let texel = o.z / 1024.0;\n    if (texel < footprint * 0.5 && l + 1u < F.orthoCount) { continue; }\n    let uv = vec2f((rel.x - o.x) / o.z + 0.5, 0.5 - (rel.y - o.y) / o.z);\n    let edge = max(abs(uv.x - 0.5), abs(uv.y - 0.5));\n    if (edge > 0.497) { continue; }\n    var c = levelColor(uv, l);\n    // Cross-fade into the next level near the border of this one; over a wider band from the\n    // detailed cover map (3) into the CoSIA of the IGN (2), whose classes differ.\n    var fadeFrom = 0.42;\n    if (o.w > 2.5 && l + 1u < F.orthoCount && F.ortho[l + 1u].w < 2.5) { fadeFrom = 0.25; }\n    let w = smoothstep(fadeFrom, 0.497, edge);\n    if (w > 0.0 && l + 1u < F.orthoCount) {\n      let n = F.ortho[l + 1u];\n      let uv2 = vec2f((rel.x - n.x) / n.z + 0.5, 0.5 - (rel.y - n.y) / n.z);\n      if (n.w > 0.5 && max(abs(uv2.x - 0.5), abs(uv2.y - 0.5)) < 0.5) {\n        c = mix(c, levelColor(uv2, l + 1u), w);\n      }\n    }\n    if (F.edges.x > 0.0 && o.w < 1.5) {\n      let k = orthoEdge(uv, l) * F.edges.y * (1.0 - w);\n      c = mix(c, vec3f(1.0, 0.82, 0.22), k);\n    }\n    return vec4f(c, 1.0);\n  }\n  return vec4f(0.0);\n}\n", D = `
${S}
${C}
${T}
${E}

fn inFocusMask(rel: vec2f) -> bool {
  if (F.focus.z <= 0.0) { return false; }
  let m = (rel - F.focus.xy) / F.focus.zw;
  if (m.x < 0.0 || m.y < 0.0 || m.x >= 1.0 || m.y >= 1.0) { return false; }
  let d = vec2f(textureDimensions(maskTex));
  let t = vec2i(i32(m.x * d.x), min(i32((1.0 - m.y) * d.y), i32(d.y) - 1));
  return textureLoad(maskTex, t, 0).r > 0.5;
}

@group(1) @binding(0) var<storage, read> pts: array<u32>;
@group(1) @binding(1) var<uniform> T: Tile;

struct VOut {
  @builtin(position) pos: vec4f,
  @location(0) color: vec3f,
  @location(1) uv: vec2f,
  @location(2) @interpolate(flat) info: vec2u,   // linear depth bits, class|attr|level
};

fn ramp(t: f32) -> vec3f {
  return textureSampleLevel(rampTex, linearSampler, vec2f(clamp(t, 0.0, 1.0) * (255.0 / 256.0) + 0.5 / 256.0, 0.5), 0.0).rgb;
}

fn labelColor(l: u32) -> vec3f {
  let hue = fract(f32(l) * 0.6180339887);
  let k = fract(vec3f(hue) + vec3f(1.0, 2.0 / 3.0, 1.0 / 3.0)) * 6.0 - 3.0;
  let rgb = clamp(abs(k) - 1.0, vec3f(0.0), vec3f(1.0));
  return mix(vec3f(1.0), rgb, 0.62) * 0.92;
}

// One triangle per point, circumscribing the unit disc: half the triangles of a
// quad and 3 vertex invocations instead of 4. Measured on Apple M4 / Dawn:
// 1.7× faster than instanced quads (instancing tiny meshes is costly there).
var<private> tri3: array<vec2f, 3> = array<vec2f, 3>(vec2f(-1.7320508, -1.0), vec2f(1.7320508, -1.0), vec2f(0.0, 2.0));

@vertex
fn vs(@builtin(vertex_index) vi: u32) -> VOut {
  return splat(vi / 3u, tri3[vi % 3u]);
}

fn splat(ii: u32, c: vec2f) -> VOut {
  var o: VOut;
  let w0 = pts[2u * ii];
  let w1 = pts[2u * ii + 1u];
  let cls = w1 >> 24u;
  let attr = (w1 >> 16u) & 255u;
  let ci = textureLoad(classTex, vec2u(cls, 0u), 0);
  if (ci.a < 0.5) {
    o.pos = vec4f(0.0, 0.0, -1.0, 1.0);   // hidden class: clipped
    return o;
  }
  let q = vec3f(f32(w0 & 0xffffu), f32(w0 >> 16u), f32(w1 & 0xffffu));
  let rel = T.offset + q * T.step;
  // Focused object: its points in the streamed tiles are highlighted, or
  // hidden where the full-density object (flags = 1) or its model replaces them.
  var sel = T.flags > 0.5;
  var dimK = 0.0;
  if (F.focus.z > 0.0 && !sel) {
    // Building: anything standing on the footprint (building, unclassified
    // chimneys and balconies, overhanging trees) belongs to the object, the
    // ground does not. Vegetation zone: only the high vegetation (class 5).
    let veg = F.focusFx.w > 0.5;
    let standing = select(cls != 2u && cls != 9u && cls != 66u && cls != 250u, cls == 5u, veg);
    if (standing && inFocusMask(rel.xy)) {
      if (F.focusFx.y > 0.5) {
        o.pos = vec4f(0.0, 0.0, -1.0, 1.0);
        return o;
      }
      sel = cls == 6u || veg;
    } else {
      if (F.focusFx.z > 0.99) {
        o.pos = vec4f(0.0, 0.0, -1.0, 1.0);
        return o;
      }
      dimK = F.focusFx.z;
    }
  }
  let vp = F.view * vec4f(rel, 1.0);
  let depth = -vp.z;
  var clip = F.proj * vp;
  let px = clamp(max(F.pointPx, T.pointSizeM * F.projScale / max(depth, 1e-3)), 1.0, 48.0 * F.sizeScale);
  clip = vec4f(clip.xy + c * px / F.viewport * clip.w, clip.zw);
  o.pos = clip;
  o.uv = c;

  let zAbs = T.minZ + q.z * T.step.z;
  let tz = (zAbs - F.zRange.x) / max(F.zRange.y - F.zRange.x, 1e-3);
  let inten = pow(f32(attr & 63u) / 63.0, F.intensityGamma) * F.intensityGain;
  let raster = cls == 250u;
  var col = ramp(tz);
  switch F.mode {
    case 1u: { col = select(ci.rgb, ramp(tz) * 0.55, raster); }
    case 2u: { col = select(vec3f(clamp(inten, 0.0, 1.0)), ramp(tz) * 0.5, raster); }
    case 3u: { col = select(col * (0.25 + 0.95 * inten), col * 0.7, raster); }
    case 4u: { col = T.color; }
    case 5u: {
      let footprint = px / F.projScale * depth;
      let oc = orthoColor(rel.xy, footprint);
      col = select(col * 0.6, oc.rgb, oc.a > 0.5);
    }
    case 6u: {
      let k = attr >> 6u;
      var kinds = array<vec3f, 4>(vec3f(0.55, 0.58, 0.62), vec3f(0.18, 0.75, 0.42), vec3f(0.98, 0.78, 0.25), vec3f(0.92, 0.3, 0.32));
      col = select(kinds[k], ramp(tz) * 0.5, raster);
    }
    default: {}
  }
  if (T.flags > 1.5) {
    // Segmented trees: one hue per label (golden-ratio spacing), grey when unassigned.
    col = select(vec3f(0.42, 0.44, 0.46), labelColor(attr), attr > 0u);
  }
  if (sel && F.focusFx.x > 0.0) {
    col = mix(col, vec3f(0.25, 0.72, 1.0), 0.45 * F.focusFx.x) + vec3f(0.04, 0.08, 0.12) * F.focusFx.x;
  }
  if (dimK > 0.0) {
    let g = dot(col, vec3f(0.299, 0.587, 0.114));
    col = mix(col, vec3f(g), 0.75 * dimK) * (1.0 - 0.55 * dimK);
  }
  o.color = col;
  o.info = vec2u(bitcast<u32>(depth), cls | (attr << 8u) | (u32(T.fade * 255.0) << 16u));
  return o;
}

struct FOut {
  @location(0) color: vec4f,
  @location(1) data: vec2u,
};

fn bayer4(p: vec2u) -> f32 {
  var m = array<f32, 16>(0.0, 8.0, 2.0, 10.0, 12.0, 4.0, 14.0, 6.0, 3.0, 11.0, 1.0, 9.0, 15.0, 7.0, 13.0, 5.0);
  return (m[(p.y & 3u) * 4u + (p.x & 3u)] + 0.5) / 16.0;
}

@fragment
fn fs(i: VOut) -> FOut {
  let r2 = dot(i.uv, i.uv);
  if (r2 > 1.0) { discard; }
  // Screen-door fade-in for freshly streamed tiles: no sorting, no blending.
  let fade = T.fade;
  if (fade < 1.0) {
    if (F.fx.x > 0.0) {
      // Whole blocks of the coarsest mosaic grid switch on at random during
      // the first third of the appearance (a fixed grid: no flicker).
      if (hash12(floor(i.pos.xy / F.fx.x)) > smoothstep(0.0, 0.35, fade)) { discard; }
    } else if (fade < bayer4(vec2u(i.pos.xy))) { discard; }
  }
  // Tiles leaving the view dissolve out, uncovering what replaces them.
  if (T.alpha < 1.0 && T.alpha < bayer4(vec2u(i.pos.xy) + vec2u(2u, 1u))) { discard; }
  var o: FOut;
  o.color = vec4f(i.color * (1.0 - 0.12 * r2), 1.0);
  // Keep the appearance progress (bits 16-23) for the compose pass.
  o.data = vec2u(i.info.x, i.info.y & 0xffffffu);
  return o;
}
`, O = (e = "") => `
struct Mesh {
  offset: vec4f,   // origin - camera, colour mode (0 semantic, 1 ortho, 2 clay)
  roof: vec4f,     // roof or crown colour, -
  wall: vec4f,     // wall or trunk colour, share of the orthophoto on roofs and crowns (mode 1)
  opts: vec4f,     // x: show ground faces, y: LiDAR class written to the G-buffer, z: tree detail (0 full, 1 coarse),
                   // w: buildings: read their states and the styles (1)
  fade: vec4f,     // towards the radius (see radiusFade): start, end (m, horizontal), share left by the height, -
};
@group(1) @binding(1) var<uniform> M: Mesh;

struct VOut {
  @builtin(position) pos: vec4f,
  @location(0) rel: vec3f,
  @location(1) @interpolate(flat) kind: u32,
  @location(2) depth: f32,
  @location(3) @interpolate(flat) variant: u32,
  // Where the orthophoto is read (camera-relative xy): the surface itself, or near a tree's axis.
  @location(4) orthoAt: vec2f,
  // Buildings: own colour from a state or the colour rule (a = share, 0 none), highlight colour
  // (a = strength), G-buffer bits naming the building (see meshSource). Zero for the trees.
  @location(5) @interpolate(flat) tint: vec4f,
  @location(6) @interpolate(flat) hl: vec4f,
  @location(7) @interpolate(flat) pick: u32,
  // Trees: smooth normal of the crown or trunk (xyz). Buildings: zero, and the height above the
  // foot of the building (w, m) for the occlusion at the foot of the walls.
  @location(8) shape: vec4f,
};

struct FOut {
  @location(0) color: vec4f,
  @location(1) data: vec2u,
};

${e ? "\nfn bayer4(p: vec2u) -> f32 {\n  var m = array<f32, 16>(0.0, 8.0, 2.0, 10.0, 12.0, 4.0, 14.0, 6.0, 3.0, 11.0, 1.0, 9.0, 15.0, 7.0, 13.0, 5.0);\n  return (m[(p.y & 3u) * 4u + (p.x & 3u)] + 0.5) / 16.0;\n}\n" : ""}
@fragment
fn fs(i: VOut) -> FOut {
  var n = normalize(cross(dpdx(i.rel), dpdy(i.rel)));
  if (dot(n, i.rel) > 0.0) { n = -n; }   // two-sided: face the camera
  ${e ? `if (${e} < bayer4(vec2u(i.pos.xy))) { discard; }   // screen-door opacity` : ""}
  // Buildings fade out towards the radius one by one (variant: their index; the trees in their vertex stage).
  ${e ? "if (i.kind < 4u && radiusFade(length(i.rel.xy), M.fade.xyz) < hash12(vec2f(f32(i.variant), 29.0))) { discard; }" : ""}
  let mode = u32(M.offset.w);
  let crown = i.kind >= 5u;
  let top = i.kind == 2u || crown;
  var own = select(M.wall.rgb, M.roof.rgb, top);
  // Own crown colours by kind of tree: conifers (6) and shrubs (7); broadleaf crowns take M.roof.
  if (i.kind > 5u && F.treeFx.y > 0.5) { own = select(F.shrub.rgb, F.conifer.rgb, i.kind == 6u); }
  var base = own;
  if (i.kind == 0u) { base = vec3f(0.32, 0.33, 0.35); }
  // Each tree, and each wall, a little different: lightness, and a warm or cool cast.
  let v = hash12(vec2f(f32(i.variant), 7.0));
  let hue = hash12(vec2f(f32(i.variant), 19.0)) - 0.5;
  var vary = vec3f(1.0);
  if (crown) { vary = vec3f(0.8 + 0.36 * v) + vec3f(0.12, 0.02, -0.08) * hue; }
  else if (i.kind == 1u) { vary = vec3f(0.92 + 0.16 * v) + vec3f(0.04, 0.0, -0.04) * hue; }
  base *= vary;
  if (mode == 1u && top) {
    let oc = orthoColor(i.orthoAt, max(i.depth, 1.0) / F.projScale);
    // Crowns keep some of their own green (the photo is blurred where it is coarse, and dark
    // under the canopy), then their variation.
    if (oc.a > 0.5) {
      let photo = select(oc.rgb * 1.08, mix(oc.rgb * 1.3, own, 0.3) * vary, crown);
      base = select(mix(base, photo, M.wall.w), photo, M.wall.w >= 1.0);
    }
  }
  if (mode == 2u) { base = vec3f(0.86, 0.85, 0.82); }
  base = mix(base, i.tint.rgb, i.tint.a);
  let sun = normalize(vec3f(-0.45, -0.55, 0.7));
  // Trees: the smooth normal of their shape, not the facet.
  if (i.kind >= 4u) { n = normalize(i.shape.xyz); }
  let diff = max(dot(n, sun), 0.0);
  let sky = 0.5 + 0.5 * n.z;
  var lit = 0.34 + 0.22 * sky + 0.62 * diff;
  if (crown) {
    // Foliage lets light through: wrapped diffuse, more sky light.
    lit = 0.4 + 0.2 * sky + 0.5 * max((dot(n, sun) + 0.4) / 1.4, 0.0);
  } else if (i.kind == 1u) {
    // Walls by their bearing to the sun (every bearing its own shade, not half of them alike),
    // warm in the sun and cool in the shade, darker at their foot.
    let face = dot(normalize(n.xy + vec2f(1e-5, 0.0)), normalize(sun.xy));
    let hf = max(i.shape.w, 0.0);
    let foot = (1.0 - 0.3 * exp(-hf / 2.0)) * (0.94 + 0.06 * smoothstep(0.0, 15.0, hf));
    lit = (0.64 + 0.27 * face) * foot;
    base *= mix(vec3f(0.95, 0.98, 1.04), vec3f(1.03, 1.0, 0.95), 0.5 + 0.5 * face);
  }
  // Shading strength: 0 leaves the colour as it is (a flat roof under the sun is lit about 1).
  let shading = select(F.blocks.z, F.trees.w, i.kind >= 4u);
  var col = base * select(mix(1.0, lit, shading), lit, shading >= 1.0);
  col = mix(col, i.hl.rgb * (0.75 + 0.35 * sky), i.hl.a);
  var o: FOut;
  o.color = vec4f(col, 1.0);
  /*HOOK{ o.color = douarShade(Surface(col, n, i.rel, douarWorld(i.rel), i.depth, i.pos.xy, F.time, i.kind, i.variant,
    select(i.shape.w, 0.0, i.kind >= 4u), 0u)); }HOOK*/
  // The object's class (6 building, 5 high vegetation), fully appeared (no mosaic), the building;
  // bit 25 on the trees and on the buildings without a pick: an object model for the eye-dome
  // lighting (see composeWGSL).
  o.data = vec2u(bitcast<u32>(i.depth), u32(M.opts.y) | (255u << 16u) | select(i.pick, 0x2000000u, i.kind >= 4u || i.pick == 0u));
  return o;
}
`, k = (e = "") => `
${S}
${C}
${w}
${T}
${E}
${O(e)}
@group(1) @binding(0) var<storage, read> verts: array<u32>;
@group(1) @binding(2) var<storage, read> objs: array<vec4u>;
@group(1) @binding(3) var<storage, read> S: array<u32>;

// Index in the colour table of the rule.
fn ruleIndex(a: vec4u, b: vec4u) -> u32 {
  let attr = S[0];
  if (attr <= 5u) {
    var code = (a.y >> 8u) & 255u;
    if (attr == 2u) { code = a.z & 255u; }
    if (attr == 3u) { code = (a.z >> 8u) & 255u; }
    if (attr == 4u) { code = (a.z >> 16u) & 255u; }
    if (attr == 5u) { code = a.z >> 24u; }
    return code;
  }
  var v = bitcast<f32>(b.x);
  if (attr == 7u) {
    if (((a.w >> 16u) & 255u) == 255u) { return 0u; }
    v = f32((a.w >> 16u) & 255u);
  } else if (attr == 8u) {
    if ((a.w & 0xffffu) == 0u) { return 0u; }
    v = f32(a.w & 0xffffu);
  } else if (attr == 9u) {
    if ((a.w >> 24u) == 255u) { return 0u; }
    v = f32(a.w >> 24u);
  }
  let lo = bitcast<f32>(S[1]);
  let hi = bitcast<f32>(S[2]);
  return 1u + u32(round(clamp((v - lo) / max(hi - lo, 1e-6), 0.0, 1.0) * 254.0));
}

@vertex
fn vs(@builtin(vertex_index) vi: u32) -> VOut {
  var o: VOut;
  var p = vec3f(bitcast<f32>(verts[4u * vi]), bitcast<f32>(verts[4u * vi + 1u]), bitcast<f32>(verts[4u * vi + 2u]));
  let packed = verts[4u * vi + 3u];
  o.kind = packed & 3u;
  let height = f32((packed >> 3u) & 0x1fffu) * 0.05;
  let bi = packed >> 16u;
  if ((o.kind == 0u && M.opts.x < 0.5) || height < F.blocks.y) {
    o.pos = vec4f(0.0, 0.0, -1.0, 1.0);
    return o;
  }
  if (M.opts.w > 0.5) {
    let a = objs[2u * bi];
    let usage = (a.y >> 8u) & 255u;
    let f = S[3];
    if ((a.y & 1u) != 0u || ((f & 1u) != 0u && (a.y & 4u) != 0u)
        || ((f & 2u) != 0u && ((S[264u + (usage >> 5u)] >> (usage & 31u)) & 1u) != 0u)) {
      o.pos = vec4f(0.0, 0.0, -1.0, 1.0);
      return o;
    }
    o.tint = unpack4x8unorm(a.x);
    if (o.tint.a == 0.0 && S[0] != 0u) { o.tint = unpack4x8unorm(S[8u + ruleIndex(a, objs[2u * bi + 1u])]); }
    if ((a.y & 2u) != 0u) { o.hl = unpack4x8unorm(S[4]); }
  }
  if (bi < 16384u) { o.pick = 0x80000000u | ((bi & 255u) << 8u) | ((bi >> 8u) << 25u); }
  let up = f32((packed >> 2u) & 1u);
  p.z += up * height * (F.blocks.x - 1.0);
  o.shape = vec4f(0.0, 0.0, 0.0, up * height * F.blocks.x);
  o.variant = bi;   // also the radius fade, building by building
  o.rel = M.offset.xyz + p;
  o.orthoAt = o.rel.xy;
  /*VHOOK{ o.rel = vertex(Vertex(o.rel, douarWorld(o.rel), F.time, o.kind, bi, o.shape.w)); }VHOOK*/
  let vp = F.view * vec4f(o.rel, 1.0);
  o.depth = -vp.z;
  o.pos = F.proj * vp;
  return o;
}
`, A = [114, 30], j = (e = "") => `
${S}
${C}
${w}
${T}
${E}
${O(e)}
@group(1) @binding(0) var<storage, read> trees: array<vec4u>;

const PI2 = 6.2831853;

// Ring k of the crown: height fraction above the crown base and radius factor. Ring 0 is the
// bottom apex, ring rings + 1 the top.
fn ring(k: u32, rings: u32, kind: u32) -> vec2f {
  if (k == 0u) { return vec2f(0.0, select(0.0, 0.35, kind == 1u)); }
  if (k > rings) { return vec2f(1.0, 0.0); }
  if (rings == 1u) { return select(vec2f(0.45, 1.0), vec2f(0.15, 1.0), kind == 1u); }
  if (kind == 1u) { return select(vec2f(0.45, 0.58), vec2f(0.1, 1.0), k == 1u); }
  return select(vec2f(0.74, 0.8), vec2f(0.36, 1.0), k == 1u);
}

// Sine of the elevation of the smooth normal at ring k: a rounded crown for the broadleaf trees
// and shrubs, a cone for the conifers (shared by the triangles that meet there: no facets).
fn ringRise(k: u32, rings: u32, kind: u32) -> f32 {
  if (kind == 1u) {
    if (k == 0u) { return -0.6; }
    if (k > rings) { return 0.75; }
    return select(0.35, 0.15, k == 1u);
  }
  if (k == 0u) { return -1.0; }
  if (k > rings) { return 1.0; }
  if (rings == 1u) { return 0.0; }
  return select(0.55, -0.2, k == 1u);
}

// Radius factor towards angle a, from the four quadrant factors (N, E, S, W).
fn lobe(a: f32, q: u32) -> f32 {
  let f = vec4f(f32(q & 255u), f32((q >> 8u) & 255u), f32((q >> 16u) & 255u), f32(q >> 24u)) / 64.0;
  let d = vec2f(sin(a), cos(a));   // east, north
  let w = vec4f(max(d.y, 0.0), max(d.x, 0.0), max(-d.y, 0.0), max(-d.x, 0.0));
  let s = w * w;
  return dot(f, s) / max(s.x + s.y + s.z + s.w, 1e-4);
}

@vertex
fn vs(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> VOut {
  var o: VOut;
  let a = trees[2u * ii];
  let b = trees[2u * ii + 1u];
  let foot = vec3f(bitcast<f32>(a.x), bitcast<f32>(a.y), bitcast<f32>(a.z));
  let kind = b.z & 3u;
  o.variant = (b.z >> 2u) & 0xfffffu;
  // State bits of the tree (see setFeatureState): 30 hidden, 31 highlighted.
  if ((b.z & 0x40000000u) != 0u) {
    o.pos = vec4f(0.0, 0.0, -1.0, 1.0);
    return o;
  }
  if ((b.z & 0x80000000u) != 0u) { o.hl = F.hl; }
  // Whole trees fade out towards the radius (see radiusFade).
  if (radiusFade(length(M.offset.xy + foot.xy), M.fade.xyz) < hash12(vec2f(f32(o.variant), 37.0))) {
    o.pos = vec4f(0.0, 0.0, -1.0, 1.0);
    return o;
  }
  // Least height (as measured), then the share drawn: the same trees whatever the view.
  let measured = bitcast<f32>(a.w);
  if (measured < F.trees.y || (F.trees.z < 1.0 && hash12(vec2f(f32(o.variant), 11.0)) >= F.trees.z)) {
    o.pos = vec4f(0.0, 0.0, -1.0, 1.0);
    return o;
  }
  // A little variety in size around what the LiDAR measured: crown ±12 %, height ±6 %.
  let h = measured * F.trees.x * (0.94 + 0.12 * hash12(vec2f(f32(o.variant), 29.0)));
  let r = bitcast<f32>(b.x) * F.trees.x * (0.88 + 0.24 * hash12(vec2f(f32(o.variant), 23.0)));
  let coarse = M.opts.z > 0.5;
  let sides = select(8u, 5u, coarse);
  let rings = select(2u, 1u, coarse);
  let base = clamp(bitcast<f32>(b.y), 0.0, 0.9) * h;
  let crownTris = 2u * sides * rings;
  let t = vi / 3u;
  let c = vi % 3u;
  let spin = hash12(vec2f(f32(o.variant), 3.0)) * PI2;
  var p = vec3f(0.0);
  if (t < crownTris) {
    o.kind = 5u + min(kind, 2u);
    // Triangle t: bottom fan, then bands of quads, then top fan; (level, side) of each corner.
    var lv = vec3u(0u);
    var sd = vec3u(0u);
    var fan = 0.0;   // middle side of a fan triangle, for the normal at its apex
    if (t < sides) {
      lv = vec3u(0u, 1u, 1u); sd = vec3u(0u, t + 1u, t);
      fan = f32(t) + 0.5;
    } else if (t < sides + 2u * sides * (rings - 1u)) {
      let q = t - sides;
      let band = q / (2u * sides) + 1u;
      let j = (q % (2u * sides)) / 2u;
      if (q % 2u == 0u) { lv = vec3u(band, band, band + 1u); sd = vec3u(j, j + 1u, j + 1u); }
      else { lv = vec3u(band, band + 1u, band + 1u); sd = vec3u(j, j + 1u, j); }
    } else {
      let j = t - sides - 2u * sides * (rings - 1u);
      lv = vec3u(rings, rings, rings + 1u); sd = vec3u(j, j + 1u, 0u);
      fan = f32(j) + 0.5;
    }
    let k = lv[c];
    let s = sd[c] % sides;
    let rk = ring(k, rings, kind);
    let ang = spin + f32(s) * PI2 / f32(sides);
    let jitter = 0.9 + 0.2 * hash12(vec2f(f32(o.variant) + f32(k) * 13.0, f32(s)));
    let rad = r * rk.y * jitter * lobe(ang, b.w);
    p = vec3f(sin(ang) * rad, cos(ang) * rad, base + rk.x * (h - base));
    let rise = ringRise(k, rings, kind);
    let na = select(ang, spin + fan * PI2 / f32(sides), k == 0u || k > rings);
    o.shape = vec4f(vec2f(sin(na), cos(na)) * sqrt(max(1.0 - rise * rise, 0.0)), rise, 0.0);
  } else {
    // Trunk: three sides from the ground into the crown.
    o.kind = 4u;
    let q = t - crownTris;
    let j = q / 2u;
    let up = select(vec3u(0u, 0u, 1u), vec3u(0u, 1u, 1u), q % 2u == 1u)[c];
    let s = select(vec3u(0u, 1u, 1u), vec3u(0u, 1u, 0u), q % 2u == 1u)[c] + j;
    let tr = clamp(0.05 * r + 0.06, 0.1, 0.45);
    let ang = spin + f32(s % 3u) * PI2 / 3.0;
    let top = base + 0.35 * (h - base);
    p = vec3f(sin(ang) * tr, cos(ang) * tr, select(-0.3, top, up == 1u));
    o.shape = vec4f(sin(ang), cos(ang), 0.0, 0.0);
    if (kind == 2u) { p = vec3f(0.0); }
  }
  o.rel = M.offset.xyz + foot + p;
  o.orthoAt = M.offset.xy + foot.xy + 0.4 * p.xy;
  /*VHOOK{ o.rel = vertex(Vertex(o.rel, douarWorld(o.rel), F.time, o.kind, o.variant, max(p.z, 0.0))); }VHOOK*/
  let vp = F.view * vec4f(o.rel, 1.0);
  o.depth = -vp.z;
  o.pos = F.proj * vp;
  return o;
}
`, M = k(), N = k("F.blocks.w"), P = j(), F = j("F.treeFx.x"), I = "\nfn ramp(t: f32) -> vec3f {\n  return textureSampleLevel(rampTex, linearSampler, vec2f(clamp(t, 0.0, 1.0) * (255.0 / 256.0) + 0.5 / 256.0, 0.5), 0.0).rgb;\n}\n\n// The ground at a point (camera-relative xy, absolute z, normal, view depth): what the terrain mesh\n// draws there when lit, else what the ground points would show (unlit).\nfn groundColor(rel: vec2f, zAbs: f32, n: vec3f, depth: f32, lit: bool) -> vec3f {\n  let sun = normalize(vec3f(-0.45, -0.55, 0.7));\n  let diff = max(dot(n, sun), 0.0);\n  // Own colour of the terrain mesh (set only while the terrain is a mesh): flat ground keeps it.\n  if (F.ground.w > 0.5) { return select(F.ground.rgb, F.ground.rgb * (0.45 + 0.75 * diff), lit); }\n  let tz = (zAbs - F.zRange.x) / max(F.zRange.y - F.zRange.x, 1e-3);\n  let base = ramp(tz);\n  if (!lit) {\n    switch F.mode {\n      case 1u: { return textureLoad(classTex, vec2u(2u, 0u), 0).rgb; }\n      case 2u: { return vec3f(0.45); }\n      case 3u: { return base * 0.7; }\n      case 5u: {\n        let oc = orthoColor(rel, max(depth, 1.0) / F.projScale);\n        return select(base * 0.6, oc.rgb, oc.a > 0.5);\n      }\n      case 6u: { return vec3f(0.55, 0.58, 0.62); }\n      default: { return base; }\n    }\n  }\n  var col = base * (0.38 + 0.72 * diff);\n  switch F.mode {\n    case 1u: { col = textureLoad(classTex, vec2u(2u, 0u), 0).rgb * (0.42 + 0.72 * diff); }\n    case 2u, 3u: { col = vec3f(0.22 + 0.7 * diff) * select(vec3f(1.0), base * 1.25, F.mode == 3u); }\n    case 5u: {\n      let oc = orthoColor(rel, max(depth, 1.0) / F.projScale);\n      col = select(base * (0.3 + 0.45 * diff), oc.rgb * (0.86 + 0.34 * (diff - 0.6)), oc.a > 0.5);\n    }\n    default: {}\n  }\n  return col;\n}\n\n// What the terrain mesh shows at a point: lit, then towards the unlit colour by the shading strength.\nfn terrainColor(rel: vec2f, zAbs: f32, n: vec3f, depth: f32) -> vec3f {\n  let lit = groundColor(rel, zAbs, n, depth, true);\n  if (F.groundFx.x >= 1.0) { return lit; }\n  return mix(groundColor(rel, zAbs, n, depth, false), lit, F.groundFx.x);\n}\n", ee = [
	36,
	12,
	54
], L = `
${S}
${C}
${w}
${T}
${E}
${I}
struct Road {
  offset: vec4f,   // tile origin - camera, detail (0 full, 1 coarse)
  extra: vec4f,    // origin z (absolute), least important road drawn, noise origin x, y (m)
  lag: vec4f,      // how much coarser than wanted the terrain under the tile is (≥ 1, a parent shown while its children load),
                   // then the fade towards the radius (see radiusFade): start, end (m, horizontal), share left by the height
};
struct RoadStyle {
  asphalt: vec4f,  // rgb, share of the orthophoto
  stone: vec4f,    // rgb (raised islands), wear
  marking: vec4f,  // rgb, opacity
  opts: vec4u,     // natures (bit code - 1), flags (2 bridges, 4 tunnels, 8 terrain mesh, 16 cover map), least important road, markings (0 none, 1 basic, 2 full)
  fade: vec4f,     // markings fade start, end (m of depth), soft edge (m), deck thickness (m)
  pull: vec4f,     // pull towards the camera: base (m), per metre of depth, junction extra (m), least splat radius (m, 0 = no splats)
  bound: vec4f,    // pull: per-depth part left out (m), largest vertical pull (m), least sine of incidence, largest pull along the ray (m)
  cycle: vec4f,    // rgb of the cycleways, -
};
// State bits of a piece, in its fourth word (see setFeatureState): hidden, highlighted.
const PIECE_HIDDEN = 0x10000u;
const PIECE_HIGHLIGHT = 0x20000u;
@group(1) @binding(0) var<storage, read> verts: array<vec4u>;
@group(1) @binding(1) var<uniform> R: Road;
@group(1) @binding(2) var<storage, read> pieces: array<vec4u>;
@group(1) @binding(3) var<uniform> S: RoadStyle;

struct VOut {
  @builtin(position) pos: vec4f,
  @location(0) rel: vec3f,
  @location(1) world: vec2f,      // texture coordinates on the ground (m, continuous across tiles)
  @location(2) normal: vec3f,
  @location(3) uv: vec2f,         // across (m, + left of the axis), along (m, abscissa in the chain)
  @location(4) widths: vec2f,     // half widths of the carriageway, left and right (m)
  @location(5) m: vec4f,          // distance to the soft edge (m) or skirt progress, G-buffer depth, z (absolute), confidence
  @location(6) @interpolate(flat) info: vec4u,   // piece x, piece w, part | 16 hard edge (bridge) | 32 junction | polygon type << 8, -
  @location(7) @interpolate(flat) vr: vec2f,     // abscissa at the start and end of the piece
};

struct FOut {
  @location(0) color: vec4f,
  @location(1) data: vec2u,
};

var<private> corner: array<vec2u, 6> = array<vec2u, 6>(
  vec2u(0u, 0u), vec2u(1u, 0u), vec2u(1u, 1u), vec2u(0u, 0u), vec2u(1u, 1u), vec2u(0u, 1u));

fn bayer4(p: vec2u) -> f32 {
  var b = array<f32, 16>(0.0, 8.0, 2.0, 10.0, 12.0, 4.0, 14.0, 6.0, 3.0, 11.0, 1.0, 9.0, 15.0, 7.0, 13.0, 5.0);
  return (b[(p.y & 3u) * 4u + (p.x & 3u)] + 0.5) / 16.0;
}

fn vnoise(p: vec2f) -> f32 {
  let i = floor(p);
  let f = fract(p);
  let s = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash12(i), hash12(i + vec2f(1.0, 0.0)), s.x), mix(hash12(i + vec2f(0.0, 1.0)), hash12(i + vec2f(1.0, 1.0)), s.x), s.y);
}

// Signed byte k of x.
fn sbyte(x: u32, k: u32) -> f32 {
  return f32(bitcast<i32>(x << (24u - 8u * k)) >> 24u);
}

struct Axis {
  pos: vec3f,
  v: f32,
  n: vec2f,     // miter normal, left
  w: vec2f,     // half widths left, right (m)
  s: vec2f,     // crossfalls left, right (rise per metre away from the axis)
  miter: f32,
  conf: f32,
  piece: u32,
};

fn axis(i: u32) -> Axis {
  let a = verts[2u * i];
  let b = verts[2u * i + 1u];
  var o: Axis;
  o.pos = bitcast<vec3f>(a.xyz);
  o.v = bitcast<f32>(a.w);
  o.n = unpack2x16snorm(b.x);
  o.w = vec2f(f32(b.y & 255u), f32((b.y >> 8u) & 255u)) * 0.05;
  o.s = vec2f(sbyte(b.y, 2u), sbyte(b.y, 3u)) * 0.005;
  o.miter = max(f32(b.w & 255u) * 0.01, 1.0);
  o.conf = f32((b.w >> 8u) & 255u) / 255.0;
  o.piece = b.w >> 16u;
  return o;
}

fn importance(i: u32) -> u32 {
  return select(i, 6u, i == 0u || i > 6u);
}

// Natures, importance and tunnels chosen by the settings; coarse tiles drop the footpaths.
fn pieceVisible(x: u32, coarse: bool) -> bool {
  let nat = x & 15u;
  let lv = i32((x >> 16u) & 255u) - 8;
  if (nat >= 1u && nat <= 10u && (S.opts.x & (1u << (nat - 1u))) == 0u) { return false; }
  if (importance((x >> 4u) & 15u) > min(S.opts.z, u32(R.extra.y))) { return false; }
  if (lv < 0 && (S.opts.y & 4u) == 0u) { return false; }
  if (coarse && (nat == 7u || nat == 8u || nat == 10u)) { return false; }
  return true;
}

// Clip position of a camera-relative point pulled towards the camera along the view ray, so that
// it wins against a terrain mesh that rises above it by up to v: v / sin θ, θ the incidence of the
// ray on the road plane n (its grade, not its faces: every face of a segment moves alike and keeps
// its order, no deck pushed through its parapet). v is the terrain's vertical error where it is
// drawn: a base, then a share of its cell size (S.pull.y · d, times the tile's lag while a parent
// stands in for its children), less the part the finest level does not need. Bounds: v ≤ bound.y
// (half a 6 m building), and along the ray ≤ bound.w (no road through a building whose face
// stands 6 m or more in front of it), sin θ ≥ bound.z. A little more for important roads, so that the
// winner is fixed where ribbons overlap. Measured and bounded by scripts/audit-lod1/roadz.py.
fn pulled(rel: vec3f, n: vec3f, imp: u32, extra: f32) -> vec4f {
  let vp = F.view * vec4f(rel, 1.0);
  let d = -vp.z;
  var k = 1.0;
  if (d > 1e-3) {
    let s = abs(dot(rel, n)) / max(length(rel), 1e-3);
    let v = min(S.pull.x + max(S.pull.y * R.lag.x * d - S.bound.x, 0.0), S.bound.y);
    var delta = min(v / max(s, S.bound.z), S.bound.w) + 0.01 * f32(6u - importance(imp)) + extra;
    if (S.pull.w > 0.0) {
      // Ground splats are flat discs at the depth of their centre: they reach r·cot θ behind it.
      let cot = min(sqrt(max(1.0 - s * s, 0.0)) / max(s, 0.05), 4.0);
      delta += max(S.pull.w, 0.5 * F.pointPx * d / F.projScale) * cot;
    }
    k = max(d - delta, 0.5 * d) / d;
  }
  return F.proj * vec4f(vp.xyz * k, 1.0);
}

fn viewDepth(rel: vec3f) -> f32 {
  return -(F.view * vec4f(rel, 1.0)).z;
}

// Point k of the cross-section beyond the carriageway edge, on one side: offset from the axis (m),
// height above the axis (m), height of the surface it extends (for the G-buffer), skirt progress.
fn sidePoint(k: u32, w: f32, ze: f32, bridge: bool) -> vec4f {
  var p: array<vec4f, 4>;
  if (bridge) {
    let t = ze + 0.9;
    let x = w + 0.25;
    let deck = ze - S.fade.w;
    p = array<vec4f, 4>(vec4f(w, ze, ze, 0.0), vec4f(w, t, t, 0.0), vec4f(x, t, t, 0.0), vec4f(x, deck, deck, 0.0));
  } else {
    let d = vec4f(w + 0.9, ze - 0.25, ze, 1.0);
    p = array<vec4f, 4>(vec4f(w, ze, ze, 0.0), vec4f(w + 0.3, ze - 0.02, ze, 0.33), d, d);
  }
  return p[min(k, 3u)];
}

// Part and normal of side quad j. Parts: 3 skirt, 5 bridge concrete.
// Normals: 0 carriageway, 1 towards the axis, 2 outwards, 3 up.
fn sideQuad(j: u32, bridge: bool) -> vec2u {
  var t: array<vec2u, 3>;
  if (bridge) {
    t = array<vec2u, 3>(vec2u(5u, 1u), vec2u(5u, 3u), vec2u(5u, 2u));
  } else {
    t = array<vec2u, 3>(vec2u(3u, 0u), vec2u(3u, 0u), vec2u(3u, 0u));
  }
  return t[min(j, 2u)];
}

@vertex
fn vs(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> VOut {
  var o: VOut;
  o.pos = vec4f(0.0, 0.0, -1.0, 1.0);   // clipped
  if (2u * ii + 3u >= arrayLength(&verts)) { return o; }
  let A = axis(ii);
  let B = axis(ii + 1u);
  if (A.piece != B.piece) { return o; }   // across two pieces: no segment
  let pc = pieces[A.piece];
  let coarse = R.offset.w > 0.5;
  if (!pieceVisible(pc.x, coarse) || (pc.w & PIECE_HIDDEN) != 0u) { return o; }
  let flags = S.opts.y;
  let bridge = i32((pc.x >> 16u) & 255u) - 8 > 0 && (flags & 2u) != 0u && !coarse;
  let q = vi / 6u;
  let c = corner[vi % 6u];
  var V = A;
  if (c.y == 1u) { V = B; }
  let nq = select(2u, 3u, bridge);
  var side = 0u;   // 0 left, 1 right
  var pt = vec4f(0.0);
  var part = 0u;
  var nk = 0u;
  var edge = 0.0;
  if (q < 2u) {
    side = q;
    let w = V.w[side];
    let u = select(0.0, w, c.x == 1u);
    pt = vec4f(u, V.s[side] * u, V.s[side] * u, 0.0);
    edge = w - u;
  } else if (q < 2u + 2u * nq) {
    let j = (q - 2u) % nq;
    side = (q - 2u) / nq;
    let w = V.w[side];
    pt = sidePoint(j + c.x, w, V.s[side] * w, bridge);
    let pn = sideQuad(j, bridge);
    part = pn.x;
    nk = pn.y;
    edge = pt.w;
  } else if (bridge && q == 2u + 2u * nq) {
    // Underside of the deck, from the foot of one parapet to the other.
    side = c.x;
    let w = V.w[side];
    pt = sidePoint(3u, w, V.s[side] * w, true);
    part = 5u;
    nk = 5u;
  } else {
    return o;
  }
  let sgn = select(1.0, -1.0, side == 1u);
  let rel0 = R.offset.xyz + V.pos;
  var u = pt.x;
  if (coarse) {
    // Far away, at least 1.5 px wide.
    u *= max(1.0, 1.5 * max(viewDepth(rel0), 1.0) / (F.projScale * max(V.w.x + V.w.y, 0.1)));
  }
  let lat = rel0 + vec3f(V.n * (sgn * u * V.miter), 0.0);
  o.rel = lat + vec3f(0.0, 0.0, pt.y);

  let d = B.pos - A.pos;
  let len = length(d.xy);
  let tg = select(vec2f(1.0, 0.0), d.xy / max(len, 1e-4), len > 1e-4);
  let g = select(0.0, d.z / max(len, 1e-4), len > 1e-4);
  let ov = vec2f(-tg.y, tg.x) * sgn;   // outwards
  switch nk {
    case 0u: { o.normal = normalize(vec3f(-(g * tg + V.s[side] * ov), 1.0)); }
    case 1u: { o.normal = vec3f(-ov, 0.0); }
    case 2u: { o.normal = vec3f(ov, 0.0); }
    case 3u: { o.normal = vec3f(0.0, 0.0, 1.0); }
    default: { o.normal = vec3f(0.0, 0.0, -1.0); }
  }
  o.uv = vec2f(sgn * pt.x, V.v);
  o.widths = V.w;
  o.world = R.extra.zw + (o.rel.xy - R.offset.xy);
  o.m = vec4f(edge, viewDepth(lat + vec3f(0.0, 0.0, pt.z)), R.extra.x + V.pos.z + pt.y, V.conf);
  o.info = vec4u(pc.x, pc.w, part | select(0u, 16u, bridge), 0u);
  o.vr = vec2f(bitcast<f32>(pc.y), bitcast<f32>(pc.z));
  // Skirts lose against every road surface. Incidence on the plane of the segment (its grade).
  /*VHOOK{ o.rel = vertex(Vertex(o.rel, douarWorld(o.rel), F.time, part, 0u, 0.0)); }VHOOK*/
  o.pos = pulled(o.rel, normalize(vec3f(-g * tg, 1.0)), (pc.x >> 4u) & 15u, select(0.0, -0.02, part == 3u));
  return o;
}

@vertex
fn vsJunction(@builtin(vertex_index) vi: u32) -> VOut {
  var o: VOut;
  o.pos = vec4f(0.0, 0.0, -1.0, 1.0);
  let a = verts[2u * vi];
  let b = verts[2u * vi + 1u];
  let at = a.w;
  let part = (at >> 8u) & 15u;
  let kind = (at >> 12u) & 15u;
  let imp = (at >> 16u) & 15u;
  if (importance(imp) > min(S.opts.z, u32(R.extra.y))) { return o; }
  if (i32((at >> 20u) & 15u) - 8 < 0 && (S.opts.y & 4u) == 0u) { return o; }
  let p = bitcast<vec3f>(a.xyz);
  let n2 = unpack2x16snorm(b.x);
  o.normal = vec3f(n2, sqrt(max(1.0 - dot(n2, n2), 0.0)));
  o.rel = R.offset.xyz + p;
  let e = f32(at & 255u);
  var top = o.rel;
  if (part == 3u) {
    o.m.x = e / 255.0;
    top.z += 0.25 * o.m.x;
  } else {
    o.m.x = e * 0.02;
  }
  o.m.y = viewDepth(top);
  o.m.z = R.extra.x + p.z;
  o.m.w = 1.0;
  o.world = R.extra.zw + p.xy;
  o.info = vec4u(0u, 0u, part | 32u | (kind << 8u), 0u);
  /*VHOOK{ o.rel = vertex(Vertex(o.rel, douarWorld(o.rel), F.time, part, 0u, 0.0)); }VHOOK*/
  o.pos = pulled(o.rel, o.normal, imp, select(S.pull.z, -0.02, part == 3u));
  return o;
}

// Coverage of a pixel fw wide by a stroke of half width hw centred at d = 0 (box filter).
fn cover(d: f32, hw: f32, fw: f32) -> f32 {
  let f = max(fw, 1e-4);
  return clamp((min(d + hw, 0.5 * f) - max(d - hw, -0.5 * f)) / f, 0.0, 1.0);
}

// Dashes 'on' metres long every 'period' metres along v, averaged once they blur.
fn dash(v: f32, on: f32, period: f32, fv: f32) -> f32 {
  let p = v - floor(v / period) * period;
  let c = max(cover(p - 0.5 * on, 0.5 * on, fv), cover(p - period - 0.5 * on, 0.5 * on, fv));
  return mix(c, on / period, smoothstep(0.25 * period, period, fv));
}

fn laneCount(pc: u32, W: f32) -> u32 {
  let dir = (pc >> 12u) & 15u;
  let oneWay = dir == 2u || dir == 3u;
  var lanes = (pc >> 8u) & 15u;
  if (lanes == 0u) { lanes = select(select(1u, 2u, W >= 5.2), u32(round(W / 3.5)), oneWay); }
  return clamp(lanes, 1u, 8u);
}

// Painted lines (coverage), after the French rules (IISR), simplified. x: offset from the middle
// of the carriageway (m, + left), v: abscissa (m), W: width (m).
fn markings(x: f32, v: f32, W: f32, pc: u32, vr: vec2f, fu: f32, fv: f32) -> f32 {
  let nat = pc & 15u;
  let lvl = S.opts.w;
  if (lvl == 0u || nat > 5u || W < 3.0) { return 0.0; }
  let full = lvl >= 2u;
  let fl = pc >> 24u;
  let urban = (fl & 64u) != 0u;
  let dir = (pc >> 12u) & 15u;
  let oneWay = dir == 2u || dir == 3u;
  let fast = nat == 1u || nat == 2u;
  let lanes = laneCount(pc, W);
  // Stroke unit: 7.5 cm on motorways and dual carriageways, 6 cm on roads, 5 cm in towns.
  let u = select(select(0.06, 0.05, urban), 0.075, fast);
  let lw = W / f32(lanes);
  var m = 0.0;
  if (lw >= 2.4) {
    // Lane lines, and the axis between the two directions (T1: 3 m every 13 m; solid from 4 lanes).
    let right = select(lanes - lanes / 2u, lanes, oneWay);
    for (var k = 1u; k < lanes; k++) {
      let centre = !oneWay && k == right;
      if ((!full && !centre) || (centre && W < 5.2)) { continue; }
      let d = select(dash(v, 3.0, 13.0, fv), 1.0, centre && lanes >= 4u);
      m = max(m, cover(x + 0.5 * W - f32(k) * lw, u, fu) * d);
    }
  }
  // Edge lines: solid on motorways, dual carriageways and slip roads (3u wide on the first two),
  // T2 (3 m every 6.5 m) on wide country roads, none in towns.
  if (fast || nat == 4u || (nat == 3u && !urban && W >= 6.0)) {
    let hw = select(u, 1.5 * u, fast);
    let e = 0.5 * W - 0.2 - hw;
    let d = select(dash(v, 3.0, 6.5, fv), 1.0, fast || nat == 4u);
    m = max(m, max(cover(x - e, hw, fu), cover(x + e, hw, fu)) * d);
  }
  if (full && (fl & 48u) != 0u) {
    // Give way (T'3: 0.5 m dashes, 0.5 m deep) across the lanes entering the junction: the right
    // half at the end of a two-way piece, the left half at its start (left and right of the stored
    // order of the vertices); a one-way piece only where its traffic arrives (2 along, 3 against).
    var dv = 1e4;
    var s = 0.0;
    if ((fl & 32u) != 0u && dir != 3u) { dv = vr.y - v; s = -1.0; }
    if ((fl & 16u) != 0u && dir != 2u && v - vr.x < dv) { dv = v - vr.x; s = 1.0; }
    if ((oneWay || x * s > -0.05) && abs(x) < 0.5 * W - 0.15) {
      m = max(m, cover(dv - 0.75, 0.25, fv) * dash(x + 0.25, 0.5, 1.0, fu));
    }
  }
  if (full) { m *= 1.0 - 0.6 * S.stone.w * smoothstep(0.35, 0.8, vnoise(vec2f(v * 1.7, x * 9.0))); }
  return m;
}

// Wheel paths and the oil line between them, in each lane.
fn tyreTracks(x: f32, W: f32, lanes: u32) -> vec2f {
  let lw = W / f32(lanes);
  let c = (fract((x + 0.5 * W) / lw) - 0.5) * lw;
  return vec2f(smoothstep(0.4, 0.1, abs(abs(c) - 0.85)), smoothstep(0.35, 0.0, abs(c)));
}

@fragment
fn fs(i: VOut) -> FOut {
  // Derivatives first, while the control flow is uniform.
  let fu = fwidth(i.uv.x);
  let fv = fwidth(i.uv.y);
  let fe = fwidth(i.m.x);
  let fw = length(fwidth(i.world));
  let pix = vec2u(i.pos.xy);
  // Screen-door opacity, then the outer half of the skirts.
  if (S.marking.w < 1.0 && S.marking.w < bayer4(pix)) { discard; }
  if (radiusFade(length(i.rel.xy), R.lag.yzw) < bayer4(pix + vec2u(3u, 1u))) { discard; }   // towards the radius
  let part = i.info.z & 15u;
  // The skirt records the depth of the surface it extends: where the terrain beneath is a coarse
  // parent standing in for its children (lag), it lies well above or below that, and every pixel
  // the dither lets through is a depth step that the eye-dome lighting turns black (a dark
  // checkerboard along the edges until the fine terrain arrives). Solid skirts then.
  if (part == 3u && R.lag.x < 1.5 && i.m.x > 0.5 && (i.m.x - 0.5) * 2.0 > bayer4(pix + vec2u(1u, 2u))) { discard; }

  let n = normalize(i.normal);
  let depth = i.m.y;
  // The ground beside the road: what the terrain mesh shows there (its shading strength
  // included), else what the ground points show.
  var ground: vec3f;
  if ((S.opts.y & 8u) != 0u) { ground = terrainColor(i.rel.xy, i.m.z, n, depth); }
  else { ground = groundColor(i.rel.xy, i.m.z, n, depth, false); }
  let sun = normalize(vec3f(-0.45, -0.55, 0.7));
  let light = 0.86 + 0.34 * (max(dot(n, sun), 0.0) - 0.6);
  let realistic = F.mode == 3u || F.mode == 5u;
  let tz = (i.m.z - F.zRange.x) / max(F.zRange.y - F.zRange.x, 1e-3);
  let junction = (i.info.z & 32u) != 0u;
  let nat = select(i.info.x & 15u, 0u, junction);
  let wear = S.stone.w;
  // Fine detail fades once a pixel covers it.
  let fine = 1.0 - smoothstep(0.04, 0.15, fw);
  // Mode ortho with the photo: the surfaces take some of it. With the cover map (same mode, flag
  // 16) they keep their own colours: its classes say nothing of the surface (water under a
  // bridge, the raw BD TOPO axis beside the fitted one).
  let carte = F.mode == 5u && (S.opts.y & 16u) != 0u;
  let ortho = F.mode == 5u && !carte;
  var oc = vec4f(0.0);
  if (ortho) { oc = orthoColor(i.rel.xy, max(depth, 1.0) / F.projScale); }
  // Bare earth for the dirt tracks: the ground beneath, or the bare soil of the cover map.
  let soil = select(ground, F.palette[5u].rgb, carte);

  var col = ground;
  var cls = 11u;
  switch part {
    case 0u, 4u, 7u: {
      // Carriageway: the surface of its kind, mottled, then the photo, the paint, the soft edge.
      let unpaved = (nat >= 6u && nat != 9u) || (i.info.y & 16u) != 0u;
      var a = S.asphalt.rgb;
      if (nat == 6u || (i.info.y & 16u) != 0u) { a = vec3f(0.6, 0.57, 0.5); }
      else if (nat == 7u) { a = mix(soil, vec3f(0.47, 0.42, 0.35), 0.5); }
      else if (nat == 8u) { a = mix(soil, vec3f(0.5, 0.45, 0.38), 0.35); }
      else if (nat == 10u) { a = vec3f(0.6, 0.59, 0.56); }
      else if (nat == 9u) { a = S.cycle.rgb; }
      a *= 0.93 + 0.14 * vnoise(i.world * 0.35) + fine * select(0.1, 0.2, unpaved) * (vnoise(i.world * 4.0) - 0.5);
      let W = i.widths.x + i.widths.y;
      let x = i.uv.x - 0.5 * (i.widths.x - i.widths.y);
      if (!unpaved) {
        // Patches of newer asphalt, polished wheel paths, oil between them.
        a *= 1.0 - 0.12 * wear * smoothstep(0.62, 0.66, vnoise(i.world * 0.09 + vec2f(17.0, 3.0)));
        if (part == 0u) {
          let tt = tyreTracks(x, W, laneCount(i.info.x, W)) * (1.0 - smoothstep(0.1, 0.4, fu));
          a *= (1.0 - 0.08 * wear * tt.x) * (1.0 - 0.06 * wear * tt.y);
        }
      }
      if (ortho && oc.a > 0.5) {
        let photo = select(S.asphalt.w, max(S.asphalt.w, 0.75), unpaved);
        a = mix(a, oc.rgb, photo);
        if (!unpaved) {
          // The photo under the road is the photo around it: a little darker, and a thin dark
          // line inside each edge, so that the carriageway still reads (both with its share).
          let line = cover(i.m.x - min(S.fade.z * (2.0 - i.m.w), 0.5) - 0.2, max(0.1, 0.6 * fe), fe);
          let near = 1.0 - smoothstep(S.fade.x, S.fade.y, depth);
          a *= (1.0 - 0.12 * photo) * (1.0 - 0.45 * smoothstep(0.2, 1.0, photo) * line * near * select(1.0, 0.0, junction));
        }
      }
      // Schematic modes: one grey for the roads, a lighter, warmer one for the dirt tracks.
      if (F.mode == 0u) { a = mix(a, ramp(tz), 0.35); }
      else if (F.mode == 1u) { a = select(vec3f(0.36, 0.37, 0.41), vec3f(0.55, 0.51, 0.44), unpaved); }
      else if (!realistic) { a = select(vec3f(0.4), vec3f(0.56, 0.54, 0.5), unpaved); }
      var mk = 0.0;
      if (part == 0u) { mk = markings(x, i.uv.y, W, i.info.x, i.vr, fu, fv); }
      else if (part == 7u && S.opts.w > 0u) {
        // Painted island: hatching and an outline.
        let h = (i.world.x + i.world.y) * 0.70710678;
        mk = max(cover(h - round(h / 1.5) * 1.5, 0.2, fw), cover(i.m.x - 0.3, 0.075, fe));
      }
      mk *= 1.0 - smoothstep(S.fade.x, S.fade.y, depth);
      a = mix(a, S.marking.rgb, mk) * light;
      let kerb = (i.info.z & 16u) != 0u;
      let soft = select(min(S.fade.z * (2.0 - i.m.w), 0.5), min(S.fade.z, 0.5), junction);
      col = select(mix(ground, a, smoothstep(0.0, soft, i.m.x)), a, kerb && part == 0u);
    }
    case 1u, 6u: {
      // Kerb faces of the raised islands (lighter stone), their top (planted: half the ground).
      var s = S.stone.rgb * (0.95 + 0.1 * vnoise(i.world * 2.0));
      if (part == 1u) { s *= 1.15; }
      if (part == 6u) { s = mix(s, select(ground, F.palette[12u].rgb, carte), 0.5); }   // cover map: its lawn
      if (ortho && oc.a > 0.5 && part != 1u) { s = mix(s, oc.rgb, select(S.asphalt.w, 0.7, part == 6u)); }
      if (F.mode == 0u) { s = mix(s, ramp(tz), 0.35); }
      else if (F.mode == 1u) { s = vec3f(0.6, 0.61, 0.65); }
      else if (!realistic) { s = vec3f(0.62); }
      col = s * light;
    }
    case 3u: {
      // Skirt: exactly what the terrain shows beside it.
      col = ground;
      cls = 2u;
    }
    default: {
      var s = vec3f(0.62, 0.6, 0.57) * (0.96 + 0.08 * vnoise(i.world * 1.5));
      if (F.mode == 1u) { s = textureLoad(classTex, vec2u(17u, 0u), 0).rgb; }
      else if (F.mode == 0u) { s = mix(s, ramp(tz), 0.35); }
      col = s * light;
      cls = 17u;
    }
  }
  // A highlighted piece (setFeatureState): its carriageway, not its skirts nor the concrete of a bridge.
  if ((i.info.y & PIECE_HIGHLIGHT) != 0u && !junction && part == 0u) {
    col = mix(col, F.hl.rgb * (0.8 + 0.2 * light), F.hl.a * smoothstep(0.0, 0.3, i.m.x));
  }
  var o: FOut;
  o.color = vec4f(col, 1.0);
  // Not the skirts: they show the terrain beside them.
  /*HOOK{ if (part != 3u) { o.color = douarShade(Surface(col, normalize(i.normal), i.rel, douarWorld(i.rel), depth, i.pos.xy, F.time, part, 0u, 0.0, 0u)); } }HOOK*/
  // True depth (not the pulled one), road class (11) with its nature, fully appeared.
  o.data = vec2u(bitcast<u32>(depth), cls | (nat << 8u) | (255u << 16u));
  return o;
}
`, te = `
${S}
${C}
${T}
${E}
${I}
struct Terrain {
  offset: vec4f,   // tile min x, y - camera, z min - camera z, cell size (m)
  params: vec4f,   // z step (m), cells per side, skirt depth (m), appearance progress
  extra: vec4f,    // z min (absolute), dissolve-out visibility, 0, 0
};
@group(1) @binding(0) var<storage, read> hts: array<u32>;
@group(1) @binding(1) var<uniform> T: Terrain;

fn hq(i: u32, j: u32) -> u32 {
  let k = j * (u32(T.params.y) + 1u) + i;
  return (hts[k >> 1u] >> ((k & 1u) * 16u)) & 0xffffu;
}

fn bayer4(p: vec2u) -> f32 {
  var m = array<f32, 16>(0.0, 8.0, 2.0, 10.0, 12.0, 4.0, 14.0, 6.0, 3.0, 11.0, 1.0, 9.0, 15.0, 7.0, 13.0, 5.0);
  return (m[(p.y & 3u) * 4u + (p.x & 3u)] + 0.5) / 16.0;
}

struct VOut {
  @builtin(position) pos: vec4f,
  @location(0) rel: vec3f,
  @location(1) normal: vec3f,
  @location(2) depth: f32,
  @location(3) valid: f32,
  @location(4) zAbs: f32,
};

var<private> corner: array<vec2u, 6> = array<vec2u, 6>(
  vec2u(0u, 0u), vec2u(1u, 0u), vec2u(1u, 1u), vec2u(0u, 0u), vec2u(1u, 1u), vec2u(0u, 1u));

@vertex
fn vs(@builtin(vertex_index) vi: u32) -> VOut {
  let g = u32(T.params.y);
  let q = vi / 6u;
  let c = corner[vi % 6u];
  var i = 0u;
  var j = 0u;
  var drop = 0.0;
  if (q < g * g) {
    i = q % g + c.x;
    j = q / g + c.y;
  } else {
    // Skirts: side 0 south, 1 north, 2 west, 3 east; c.y = 1 is the lower edge.
    let s = q - g * g;
    let a = s % g + c.x;
    drop = f32(c.y);
    switch s / g {
      case 0u: { i = a; j = 0u; }
      case 1u: { i = a; j = g; }
      case 2u: { i = 0u; j = a; }
      default: { i = g; j = a; }
    }
  }
  let h = hq(i, j);
  let step = T.params.x;
  let cell = T.offset.w;
  var o: VOut;
  o.valid = select(1.0, 0.0, h == 65535u);
  let hf = select(f32(h), 0.0, h == 65535u);
  // Slope from the neighbours (a neighbour without data counts as this vertex).
  let il = select(i - 1u, i, i == 0u);
  let ir = min(i + 1u, g);
  let jd = select(j - 1u, j, j == 0u);
  let ju = min(j + 1u, g);
  var hl = hq(il, j); var hr = hq(ir, j); var hd = hq(i, jd); var hu = hq(i, ju);
  if (hl == 65535u) { hl = u32(hf); }
  if (hr == 65535u) { hr = u32(hf); }
  if (hd == 65535u) { hd = u32(hf); }
  if (hu == 65535u) { hu = u32(hf); }
  let dzdx = (f32(hr) - f32(hl)) * step / (max(f32(ir - il), 1.0) * cell);
  let dzdy = (f32(hu) - f32(hd)) * step / (max(f32(ju - jd), 1.0) * cell);
  o.normal = normalize(vec3f(-dzdx, -dzdy, 1.0));
  let z = hf * step - drop * T.params.z;
  o.zAbs = T.extra.x + z;
  o.rel = vec3f(T.offset.x + f32(i) * cell, T.offset.y + f32(j) * cell, T.offset.z + z);
  /*VHOOK{ o.rel = vertex(Vertex(o.rel, douarWorld(o.rel), F.time, 0u, 0u, 0.0)); }VHOOK*/
  let vp = F.view * vec4f(o.rel, 1.0);
  o.depth = -vp.z;
  o.pos = F.proj * vp;
  return o;
}

struct FOut {
  @location(0) color: vec4f,
  @location(1) data: vec2u,
};

@fragment
fn fs(i: VOut) -> FOut {
  if (i.valid < 0.999) { discard; }
  let fade = T.params.w;
  if (fade < 1.0 && fade < bayer4(vec2u(i.pos.xy))) { discard; }
  if (T.extra.y < 1.0 && T.extra.y < bayer4(vec2u(i.pos.xy) + vec2u(2u, 1u))) { discard; }
  let n = normalize(i.normal);
  // Shading strength: towards the unlit colour, the one the ground points would show.
  let col = terrainColor(i.rel.xy, i.zAbs, n, i.depth);
  var o: FOut;
  o.color = vec4f(col, 1.0);
  /*HOOK{ o.color = douarShade(Surface(col, n, i.rel, douarWorld(i.rel), i.depth, i.pos.xy, F.time, 0u, 0u, 0.0,
    douarCover(i.rel.xy, max(i.depth, 1.0) / F.projScale))); }HOOK*/
  // Ground class (2), appearance progress for the compose pass.
  o.data = vec2u(bitcast<u32>(i.depth), 2u | (u32(fade * 255.0) << 16u));
  return o;
}
`, ne = `
${S}
struct Box { min: vec4f, size: vec4f, color: vec4f };
@group(0) @binding(0) var<uniform> F: Frame;
@group(1) @binding(0) var<storage, read> boxes: array<Box>;

struct VOut {
  @builtin(position) pos: vec4f,
  @location(0) color: vec4f,
  @location(1) depth: f32,
};

@vertex
fn vs(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> VOut {
  // 12 edges = 24 vertices; corner bits are (x, y, z).
  var e = array<u32, 24>(0u,1u, 2u,3u, 4u,5u, 6u,7u, 0u,2u, 1u,3u, 4u,6u, 5u,7u, 0u,4u, 1u,5u, 2u,6u, 3u,7u);
  let k = e[vi];
  let b = boxes[ii];
  let p = b.min.xyz + vec3f(f32(k & 1u), f32((k >> 1u) & 1u), f32((k >> 2u) & 1u)) * b.size.xyz;
  let vp = F.view * vec4f(p, 1.0);
  var o: VOut;
  o.pos = F.proj * vp;
  o.color = b.color;
  o.depth = -vp.z;
  return o;
}

struct FOut {
  @location(0) color: vec4f,
  @location(1) data: vec2u,
};

@fragment
fn fs(i: VOut) -> FOut {
  var o: FOut;
  o.color = i.color;
  o.data = vec2u(bitcast<u32>(i.depth), 0x1000000u);   // overlay flag: no EDL
  return o;
}
`, re = `
struct Compose {
  right: vec4f,    // xyz, tan(fov_x / 2)
  up: vec4f,       // xyz, tan(fov_y / 2)
  fwd: vec4f,      // xyz, camera z
  zenith: vec4f,
  horizon: vec4f,
  haze: vec4f,     // rgb, fog density (1/m)
  edl: vec4f,      // strength, radius (px), contour interval (m), contour opacity
  size: vec4f,     // output w, h, render scale, sky on
  fx: vec4f,       // largest appearance block (render px, 0 = off), exposure, time (s), -
  mist: vec4f,     // distance fog: start (share of the distance), distance (m, horizontal from the camera, 0 = off), growth with the height of the camera above the point, unused
  eye: vec4f,      // camera x, y (m, modulo 1024), -, -
  retro: vec4f,    // retro effect: pixel size (output px, 1 = off), levels per channel (0 = off), dither, scanlines
  retro2: vec4f,   // curvature, vignette, palette (0 none, 1 gameboy, 2 amber, 3 phosphor), -
};
${C}
@group(0) @binding(0) var<uniform> C: Compose;
@group(0) @binding(1) var colorTex: texture_2d<f32>;
@group(0) @binding(2) var dataTex: texture_2d<u32>;
@group(0) @binding(3) var colorSampler: sampler;

@vertex
fn vs(@builtin(vertex_index) vi: u32) -> @builtin(position) vec4f {
  let p = vec2f(f32((vi << 1u) & 2u), f32(vi & 2u));
  return vec4f(p * 2.0 - 1.0, 0.0, 1.0);
}

fn depthAt(p: vec2i) -> f32 {
  let d = textureLoad(dataTex, p, 0);
  return select(bitcast<f32>(d.x), 0.0, d.x == 0u);
}

// Elevation (m) of the surface seen at the centre of texel q of the G-buffer, at depth n.
fn zAt(q: vec2i, n: f32) -> f32 {
  let uv = (vec2f(q) + 0.5) / C.size.z / C.size.xy;
  let ndc = vec2f(uv.x * 2.0 - 1.0, 1.0 - uv.y * 2.0);
  let dq = normalize(C.fwd.xyz + C.right.xyz * ndc.x * C.right.w + C.up.xyz * ndc.y * C.up.w);
  return C.fwd.w + dq.z * n / dot(dq, C.fwd.xyz);
}

fn hash(p: vec2f) -> f32 {
  return fract(sin(dot(p, vec2f(12.9898, 78.233))) * 43758.5453);
}

// The image as drawn at one output pixel (the retro effect, in fs, may move and repeat it).
fn shade(frag: vec4f) -> vec3f {
  let outSize = C.size.xy;
  let s = C.size.z;
  let uvOut = frag.xy / outSize;
  let ndc = vec2f(uvOut.x * 2.0 - 1.0, 1.0 - uvOut.y * 2.0);
  let dir = normalize(C.fwd.xyz + C.right.xyz * ndc.x * C.right.w + C.up.xyz * ndc.y * C.up.w);

  // Sky: zenith to horizon glow, then the ground beyond the data (zenith.a and horizon.a are the
  // factors applied to the horizon colour below it and when the sky is off; they follow the theme).
  let el = dir.z;
  var sky = mix(C.horizon.rgb, C.zenith.rgb, smoothstep(-0.02, 0.55, el));
  // Under the distance fog the ground beyond the data is the fog itself: the horizon colour, not darker.
  let below = select(C.horizon.rgb * C.zenith.a, C.horizon.rgb, C.mist.y > 0.0);
  sky = mix(sky, below, smoothstep(0.0, -0.25, el));
  sky += (hash(frag.xy) - 0.5) / 255.0;   // dither: no banding in the gradient
  if (C.size.w < 0.5) { sky = C.horizon.rgb * C.horizon.a; }

  let srcSize = vec2f(textureDimensions(dataTex));
  var pxf = frag.xy * s;
  var px = vec2i(pxf);
  let maxp = vec2i(outSize * s) - 1;
  var raw = textureLoad(dataTex, px, 0);
  if (raw.x == 0u) {
    // A transparent layer in front of the sky (premultiplied, see HOOKS): nothing opaque was drawn there.
    /*ALPHA{ let tr = textureLoad(colorTex, px, 0); sky = tr.rgb + sky * (1.0 - tr.a); }ALPHA*/
    /*HOOK{ sky = post(Pixel(sky, 0.0, 0u, frag.xy, uvOut, dir, C.fx.z, vec3f(0.0))); }HOOK*/
    return sky;
  }

  // Appearing tile: take the colour and data of the centre of its mosaic block,
  // when that centre belongs to the same appearing tile (same progress).
  var block = 1.0;
  var mosaic = 0.0;
  let appear = f32((raw.y >> 16u) & 255u) / 255.0;
  if (C.fx.x > 0.0 && appear < 1.0 && (raw.y & 0x1000000u) == 0u) {
    mosaic = 1.0 - appearEase(appear);
    let b = appearBlock(appear, C.fx.x);
    if (b > 1.0) {
      let q = clamp(vec2i((floor(pxf / b) + 0.5) * b), vec2i(0), maxp);
      let rq = textureLoad(dataTex, q, 0);
      let aq = f32((rq.y >> 16u) & 255u) / 255.0;
      if (rq.x != 0u && abs(aq - appear) < 0.02) {
        px = q;
        raw = rq;
        pxf = vec2f(q) + 0.5;
        block = b;
      }
    }
  }

  let d = bitcast<f32>(raw.x);
  var col = textureSampleLevel(colorTex, colorSampler, pxf / srcSize, 0.0).rgb;
  let overlay = (raw.y & 0x1000000u) != 0u;

  if (block > 1.0) {
    // Pixel-art outline of the blocks (RenderPixelatedPass style): darken the
    // nearer side of depth discontinuities, quantised to {0, ½, 1}; the other
    // blocks get a faint glow. Both fade out as the mosaic resolves.
    // On a plane 1/depth is affine in screen space, so a receding ground has a
    // zero second difference: only real steps (roofs, trees, sky) count.
    let bi = i32(block);
    let inv0 = 1.0 / d;
    var diff = 0.0;
    for (var k = 0; k < 2; k++) {
      let o = select(vec2i(0, bi), vec2i(bi, 0), k == 0);
      let a = depthAt(clamp(px + o, vec2i(0), maxp));
      let b = depthAt(clamp(px - o, vec2i(0), maxp));
      let ia = select(0.0, 1.0 / a, a > 0.0);
      let ib = select(0.0, 1.0 / b, b > 0.0);
      diff += max(0.0, inv0 - 0.5 * (ia + ib)) / inv0;
    }
    let dei = floor(smoothstep(0.02, 0.05, diff) * 2.0) / 2.0;
    col *= select(1.0 + 0.22 * mosaic, 1.0 - 0.5 * dei * mosaic, dei > 0.0);
  }

  if (!overlay && C.edl.x > 0.0) {
    // Eye-dome lighting on log depth: darken pixels whose neighbours are closer. On the LOD1
    // buildings and trees (bit 31: a building, bit 25: another object model) only steps of more
    // than 2 % count: their outlines stay, their faces are lit by the sun, not shaded by their
    // slope to the view (a wall seen edge-on went black).
    let ld = log2(d);
    let edlStep = select(0.0, 0.03, (raw.y & 0x82000000u) != 0u);
    var sum = 0.0;
    let r = C.edl.y * s;
    for (var k = 0; k < 8; k++) {
      let a = f32(k) * 0.78539816;
      let q = clamp(px + vec2i(round(vec2f(cos(a), sin(a)) * r)), vec2i(0), maxp);
      let n = depthAt(q);
      if (n > 0.0) { sum += max(0.0, ld - log2(n) - edlStep); }
    }
    var dark = 1.0 - exp(-sum / 8.0 * 300.0 * C.edl.x);
    // Antialiased silhouettes (not with big retro pixels or mosaic blocks: those stay crisp). The
    // line on the far side of a step is ~1 texel wide: its coverage of this output pixel comes
    // from the distance to the step, estimated on the 3x3 masks of the neighbours a step closer
    // (near) or farther (far): tent average m and Sobel gradient g give (0.5 - m) / |g|, bounded
    // by the nearest masked texel along g (taken as a disc of radius ½: corners). A step is a
    // jump of 1/depth past both this texel and its prediction by the opposite neighbour (affine
    // on a plane: a receding ground is no step, as for the blocks below).
    if (C.retro.x <= 1.0 && block <= 1.0) {
      let k = 300.0 / 8.0 * C.edl.x;
      let off = pxf - (vec2f(px) + 0.5);   // output pixel centre inside its texel (upscaling)
      let h = 0.5 * s;                      // half an output pixel, in texels
      let w = max(1.0, round(r));           // line width, in texels
      let inv0 = 1.0 / d;
      var iv: array<f32, 9>;                // 1/depth of the 3x3 (0: sky)
      var st: array<f32, 9>;                // their own EDL step (buildings, objects)
      for (var j = 0; j < 9; j++) {
        let q = textureLoad(dataTex, clamp(px + vec2i(j % 3 - 1, j / 3 - 1), vec2i(0), maxp), 0);
        iv[j] = select(0.0, 1.0 / bitcast<f32>(q.x), q.x != 0u);
        st[j] = select(0.0, 0.03, (q.y & 0x82000000u) != 0u);
      }
      var mk: array<vec2f, 9>;              // per neighbour: near, far
      var mN = 0.0; var mF = 0.0; var gN = vec2f(0.0); var gF = vec2f(0.0);
      var mxN = 0.0; var mxF = 0.0; var stepF = 0.0; var rest = 0.0;
      for (var j = 0; j < 9; j++) {
        mk[j] = vec2f(0.0);
        if (j == 4 || iv[j] == 0.0) { continue; }
        let o = vec2i(j % 3 - 1, j / 3 - 1);
        let io = iv[8 - j];
        let pred = select(inv0, 2.0 * inv0 - io, io > 0.0);
        let t = log2(iv[j] / inv0);         // > 0: closer (log depth, as above)
        let e = vec2f(smoothstep(0.004, 0.012, (iv[j] - max(inv0, pred)) / inv0) * step(edlStep, t),
                      smoothstep(0.004, 0.012, (min(inv0, pred) - iv[j]) / inv0) * step(st[j], -t));
        mk[j] = e;
        let wt = select(1.0, 2.0, o.x == 0 || o.y == 0);   // tent: 1 corner, 2 side (4 centre, mask 0)
        mN += wt * e.x; mF += wt * e.y;
        gN += vec2f(o) * wt * e.x; gF += vec2f(o) * wt * e.y;
        mxN = max(mxN, e.x); mxF = max(mxF, e.y);
        if (e.y > 0.0) { stepF = max(stepF, -t - st[j]); }   // what the far texel's EDL sees
        rest += max(0.0, t - edlStep) * (1.0 - e.x);          // the EDL without the steps
      }
      let lN = length(gN);
      let lF = length(gF);
      let nN = gN / max(lN, 1e-6);
      let nF = gF / max(lF, 1e-6);
      var dN = (0.5 - mN / 16.0) / max(lN / 8.0, 1e-6);
      var dF = (0.5 - mF / 16.0) / max(lF / 8.0, 1e-6);
      for (var j = 0; j < 9; j++) {
        let o = vec2f(f32(j % 3 - 1), f32(j / 3 - 1));
        if (mk[j].x > 0.5) { dN = min(dN, dot(o, nN) - 0.5); }
        if (mk[j].y > 0.5) { dF = min(dF, dot(o, nF) - 0.5); }
      }
      if (mxN > 0.0 && lN > 0.8) {
        // Far side: the band [0, w] from the step, over the pixel [δ - h, δ + h].
        let dl = max(dN, 0.0) - dot(nN, off);
        let cov = clamp(min(dl + h, w) - max(dl - h, 0.0), 0.0, 2.0 * h) / min(2.0 * h, w);
        let base = min(dark, 1.0 - exp(-k * rest));          // the shading by the slope stays
        dark = base + (dark - base) * (1.0 - mxN + mxN * cov);
      }
      if (mxF > 0.0 && lF > 0.8) {
        // Near side: the far neighbour's line reaching into this pixel.
        let dl = max(dF, 0.0) - dot(nF, off);
        let cov = clamp(min(h, dl + w) - max(-h, dl), 0.0, 2.0 * h) / min(2.0 * h, w);
        dark = 1.0 - (1.0 - dark) * (1.0 - mxF * cov * (1.0 - exp(-k * stepF)));
      }
    }
    col *= 1.0 - dark;
  }

  // Contours on ground-like classes only (ground, water, virtual, terrain model, road meshes).
  let cls = raw.y & 255u;
  let groundLike = cls == 2u || cls == 9u || cls == 66u || cls == 250u || cls == 11u;
  if (!overlay && groundLike && C.edl.w > 0.0) {
    // Contour lines from the reconstructed elevation of neighbouring pixels.
    let dd = dir;
    let z0 = C.fwd.w + dd.z * d / dot(dd, C.fwd.xyz);
    let iv = C.edl.z;
    if (C.retro.x > 1.0 || block > 1.0) {
      // Big retro pixels and mosaic blocks: crisp 1 px lines, where the level changes.
      let b0 = floor(z0 / iv);
      var edge = false;
      var major = false;
      for (var k = 0; k < 2; k++) {
        let o = select(vec2i(0, 1), vec2i(1, 0), k == 0);
        let q = min(px + o, maxp);
        let n = depthAt(q);
        if (n == 0.0) { continue; }
        let z1 = zAt(q, n);
        let b1 = floor(z1 / iv);
        if (b1 != b0 && abs(n - d) < d * 0.02) {
          edge = true;
          let m = max(b0, b1);
          if (abs(m - 5.0 * round(m / 5.0)) < 0.5) { major = true; }
        }
      }
      if (edge) {
        let lc = select(vec3f(0.95, 0.92, 0.8), vec3f(1.0, 0.85, 0.45), major);
        col = mix(col, lc, C.edl.w * select(0.55, 0.9, major));
      }
    } else {
      // Antialiased: ~1 output px wide from the screen gradient of the elevation (central
      // differences on the same surface, one-sided at its edges), faded out where the lines
      // come closer than a few pixels (no moiré far away).
      let zc = zAt(px, d);
      var gz = vec2f(0.0);
      var ok = true;
      for (var k = 0; k < 2; k++) {
        let o = select(vec2i(0, 1), vec2i(1, 0), k == 0);
        let qa = clamp(px + o, vec2i(0), maxp);
        let qb = clamp(px - o, vec2i(0), maxp);
        let na = depthAt(qa);
        let nb = depthAt(qb);
        let va = na > 0.0 && abs(na - d) < d * 0.02 && any(qa != px);
        let vb = nb > 0.0 && abs(nb - d) < d * 0.02 && any(qb != px);
        var g = 0.0;
        if (va && vb) { g = 0.5 * (zAt(qa, na) - zAt(qb, nb)); }
        else if (va) { g = zAt(qa, na) - zc; }
        else if (vb) { g = zc - zAt(qb, nb); }
        else { ok = false; }
        if (k == 0) { gz.x = g; } else { gz.y = g; }
      }
      if (ok) {
        let z = zc + dot(gz, pxf - (vec2f(px) + 0.5));   // at this output pixel (upscaling)
        let gpx = max(length(gz) * s, 1e-6);              // metres per output pixel
        let f = z / iv;
        let m = round(f);
        let major = abs(m - 5.0 * round(m / 5.0)) < 0.5;
        let dist = abs(f - m) * iv / gpx;                 // output px to the nearest level
        let gap = select(1.0, 5.0, major) * iv / gpx;     // output px between lines of its kind
        let ink = clamp(1.0 - dist, 0.0, 1.0) * smoothstep(2.0, 4.0, gap);
        let lc = select(vec3f(0.95, 0.92, 0.8), vec3f(1.0, 0.85, 0.45), major);
        col = mix(col, lc, C.edl.w * select(0.55, 0.9, major) * ink);
      }
    }
  }

  // Exposure: a soft curve on the luminance that lifts the shadows and mid-tones, never goes past
  // white and keeps the hue and saturation.
  let ex = C.fx.y;
  if (ex > 0.0 && ex != 1.0) {
    let lum = max(dot(col, vec3f(0.2126, 0.7152, 0.0722)), 1e-4);
    col = min(col * (ex / (1.0 + (ex - 1.0) * lum)), vec3f(1.0));
  }

  /*HOOK{ if (!overlay) { col = post(Pixel(col, d, cls, frag.xy, uvOut, dir, C.fx.z, douarPixelWorld(dir, d))); } }HOOK*/

  // Aerial perspective: fade towards the horizon colour with distance.
  let fog = 1.0 - exp(-d * C.haze.w);
  col = mix(col, C.horizon.rgb * 0.9, clamp(fog, 0.0, 0.85));

  // Distance fog (settings distanceFog, viewDistance): towards the background of this pixel (the sky
  // above the horizon, the horizon colour below), on the horizontal distance, so that what is wholly
  // in it and not drawn shows the same colour. The distance grows with the height of the camera above
  // the point (mist.z times it), so that looking down the ground stays clear at any height: the same
  // rule as the culling of the tiles (MeshLayers.inFog). Overlays (measures, outlines) stay clear.
  if (C.mist.y > 0.0 && !overlay) {
    let along = d / max(dot(dir, C.fwd.xyz), 1e-4);
    let flat = length(dir.xy) * along;
    let reach = max(C.mist.y, max(-dir.z, 0.0) * along * C.mist.z);
    col = mix(col, sky, smoothstep(C.mist.x, 1.0, flat / reach));
  }
  return col;
}

fn retroBayer(p: vec2u) -> f32 {
  var m = array<f32, 16>(0.0, 8.0, 2.0, 10.0, 12.0, 4.0, 14.0, 6.0, 3.0, 11.0, 1.0, 9.0, 15.0, 7.0, 13.0, 5.0);
  return (m[(p.y & 3u) * 4u + (p.x & 3u)] + 0.5) / 16.0;
}

// Four tones of a retro screen, from dark to light, at t in 0..1.
fn retroTone(t: f32, pal: u32) -> vec3f {
  if (pal == 1u) {
    // Pocket console: four greens.
    let k = clamp(t, 0.0, 1.0) * 3.0;
    let a = array<vec3f, 4>(vec3f(0.06, 0.22, 0.06), vec3f(0.19, 0.38, 0.19), vec3f(0.55, 0.67, 0.06), vec3f(0.61, 0.74, 0.06));
    let i = u32(min(floor(k), 2.0));
    return mix(a[i], a[i + 1u], k - f32(i));
  }
  let ink = select(vec3f(0.2, 1.0, 0.35), vec3f(1.0, 0.62, 0.08), pal == 2u);   // amber, phosphor green
  return ink * (0.04 + 0.96 * t) + vec3f(0.12) * t * t;
}

// Retro effect (setting retro…): CRT curvature, big pixels, ordered dither with fewer levels or a
// palette, scanlines and vignette, after the scene is composed (custom post shader included).
@fragment
fn fs(@builtin(position) frag: vec4f) -> @location(0) vec4f {
  let R = C.retro;
  let R2 = C.retro2;
  if (R.x <= 1.0 && R.y == 0.0 && R.w == 0.0 && R2.x == 0.0 && R2.y == 0.0) { return vec4f(shade(frag), 1.0); }
  let outSize = C.size.xy;
  var uv = frag.xy / outSize;
  if (R2.x > 0.0) {
    // Barrel: the corners stay, the middle comes closer.
    let c = (uv - 0.5) * 2.0;
    uv = c / (1.0 - dot(c, c) * R2.x) * (1.0 - 2.0 * R2.x) * 0.5 + 0.5;
  }
  let px = max(R.x, 1.0);
  let cell = floor(uv * outSize / px);
  let p = min((cell + 0.5) * px, outSize - 0.5);
  var col = shade(vec4f(p, frag.zw));
  let pal = u32(R2.z);
  if (R.y > 0.0) {
    let steps = max(R.y - 1.0, 1.0);
    let dith = (retroBayer(vec2u(cell)) - 0.5) * R.z / steps;
    if (pal > 0u) {
      // Luminance lifted (a map is mostly dark mid-tones): the tones are all used.
      let lum = clamp(dot(col, vec3f(0.2126, 0.7152, 0.0722)) * 1.8, 0.0, 1.0);
      let t = floor(clamp(lum + dith, 0.0, 1.0) * steps + 0.5) / steps;
      col = retroTone(t, pal);
    } else {
      col = floor(clamp(col + dith, vec3f(0.0), vec3f(1.0)) * steps + 0.5) / steps;
    }
  }
  if (R.w > 0.0) {
    // One line per big pixel (at least 3 px), following the curvature.
    let ph = uv.y * outSize.y / max(px, 3.0);
    col *= 1.0 - R.w * (0.5 + 0.5 * cos(6.2831853 * ph));
  }
  if (R2.y > 0.0) {
    let dist = length(uv - 0.5) * 2.0;
    col *= mix(1.0 - R2.y, 1.0, smoothstep(1.42, 0.57, dist));
  }
  return vec4f(col, 1.0);
}
`, ie = `
${S}
${C}
${w}
${T}
struct WaterTile {
  offset: vec4f,   // tile origin - camera, -
  extra: vec4f,    // origin z (absolute), sea sheet (1), fade of the streams towards the radius: start, end (m, see radiusFade)
};
struct WaterStyle {
  color: vec4f,    // colour of the water (rgb), opacity (screen door below 1)
  pull: vec4f,     // pull towards the camera: base (m), per metre of depth, least splat radius (m, 0 = no splats), lift (m)
  filt: vec4u,     // shown: 1 intermittent water, 2 ribbons (streams), 4 sea and estuaries
};
@group(1) @binding(0) var<storage, read> verts: array<vec4u>;
@group(1) @binding(1) var<uniform> W: WaterTile;
@group(1) @binding(2) var<uniform> S: WaterStyle;

struct VOut {
  @builtin(position) pos: vec4f,
  @location(0) rel: vec3f,
  @location(2) shore: f32,        // signed distance to the outline (m)
  @location(3) depth: f32,        // true view depth, for the G-buffer
  @location(4) zAbs: f32,
  @location(5) @interpolate(flat) info: u32,
};

struct FOut {
  @location(0) color: vec4f,
  @location(1) data: vec2u,
};

fn bayer4(p: vec2u) -> f32 {
  var m = array<f32, 16>(0.0, 8.0, 2.0, 10.0, 12.0, 4.0, 14.0, 6.0, 3.0, 11.0, 1.0, 9.0, 15.0, 7.0, 13.0, 5.0);
  return (m[(p.y & 3u) * 4u + (p.x & 3u)] + 0.5) / 16.0;
}

// Objects the filters keep (the three vertices of a triangle belong to one object: all or none).
fn shown(w: u32) -> bool {
  let kind = (w >> 18u) & 15u;
  if ((w & (1u << 22u)) != 0u && (S.filt.x & 1u) == 0u) { return false; }
  if ((w & (1u << 23u)) != 0u && (S.filt.x & 2u) == 0u) { return false; }
  if (kind <= 1u && (S.filt.x & 4u) == 0u) { return false; }
  return true;
}

@vertex
fn vs(@builtin(vertex_index) vi: u32) -> VOut {
  var o: VOut;
  o.pos = vec4f(0.0, 0.0, -1.0, 1.0);   // clipped
  let v = verts[vi];
  if (!shown(v.w)) { return o; }
  let ribbon = (v.w & (1u << 23u)) != 0u;
  let shore = (f32(v.w & 255u) - 8.0) * 0.25;
  let bias = f32(v.w >> 24u) * 0.01;
  // A ribbon's level is the bed of the stream, its water a little above; a sea sheet is at its level.
  let sheet = W.extra.y > 0.5;
  let lift = select(select(S.pull.w, 0.25, ribbon), 0.0, sheet);
  let p = bitcast<vec3f>(v.xyz);
  o.rel = W.offset.xyz + p + vec3f(0.0, 0.0, lift);
  /*VHOOK{ o.rel = vertex(Vertex(o.rel, douarWorld(o.rel), F.time, select(select(0u, 1u, ribbon), 2u, sheet), (v.w >> 8u) & 1023u, 0.0)); }VHOOK*/
  o.zAbs = W.extra.x + p.z + lift;
  o.shore = shore;
  o.info = v.w;
  let vp = F.view * vec4f(o.rel, 1.0);
  let d = -vp.z;
  o.depth = d;
  var k = 1.0;
  if (d > 1e-3 && !sheet) {
    // Nothing at the outline, in full 3 m inside (a ribbon: on its axis). The server cuts the polygons
    // 3 m inside their shore, so this per-vertex ramp, interpolated, follows the true distance.
    let ramp = select(clamp(shore / 3.0, 0.0, 1.0), select(0.0, 1.0, shore > 0.1), ribbon);
    let s = abs(o.rel.z) / max(length(o.rel), 1e-3);
    var delta = (bias + S.pull.x + S.pull.y * d) / max(s, 0.2);
    if (S.pull.z > 0.0) {
      // Ground splats are flat discs at the depth of their centre: they reach r·cot θ behind it.
      let cot = min(sqrt(max(1.0 - s * s, 0.0)) / max(s, 0.05), 4.0);
      delta += max(S.pull.z, 0.5 * F.pointPx * d / F.projScale) * cot;
    }
    k = max(d - delta * ramp, 0.5 * d) / d;
  }
  o.pos = F.proj * vec4f(vp.xyz * k, 1.0);
  return o;
}

@fragment
fn fs(i: VOut) -> FOut {
  let pix = vec2u(i.pos.xy);
  if (S.pull.z > 0.0 && i.shore < 0.0) { discard; }   // over the points: the outline itself
  if (S.color.w < 1.0 && S.color.w < bayer4(pix)) { discard; }   // screen-door opacity
  // Streams and marshes (what is not drawn beyond the radius, see surfacesFirst) fade out towards it.
  if (((i.info & (1u << 23u)) != 0u || ((i.info >> 18u) & 15u) > 6u) && radiusFade(length(i.rel), vec3f(W.extra.zw, 1.0)) < bayer4(pix + vec2u(1u, 3u))) { discard; }
  return shade(i);
}

// A sea sheet: opaque (nothing under it but holes).
@fragment
fn fsSea(i: VOut) -> FOut {
  return shade(i);
}

fn shade(i: VOut) -> FOut {
  let col = S.color.rgb;
  let obj = (i.info >> 8u) & 1023u;
  var o: FOut;
  o.color = vec4f(col, 1.0);
  /*HOOK{ o.color = douarShade(Surface(col, vec3f(0.0, 0.0, 1.0), i.rel, douarWorld(i.rel), i.depth, i.pos.xy, F.time,
    select(select(0u, 1u, (i.info & (1u << 23u)) != 0u), 2u, W.extra.y > 0.5), obj, 0.0, 0u)); }HOOK*/
  // True depth (not the pulled one), water class (9), object number + 1 (0 beyond 254), appeared.
  o.data = vec2u(bitcast<u32>(i.depth), 9u | (select(0u, obj + 1u, obj < 255u) << 8u) | (255u << 16u));
  return o;
}
`, ae = "\nstruct Labels {\n  view: mat4x4f,\n  proj: mat4x4f,\n  offset: vec4f,   // origin of the vertices minus the camera\n  screen: vec4f,   // canvas (px), then the part of the G-buffer drawn (px)\n  misc: vec4f,     // atlas width and height (px), depth tolerance (m), -\n};\n@group(0) @binding(0) var<uniform> U: Labels;\n@group(0) @binding(1) var atlas: texture_2d<f32>;\n@group(0) @binding(2) var samp: sampler;\n@group(0) @binding(3) var dataTex: texture_2d<u32>;\n\nstruct VOut {\n  @builtin(position) pos: vec4f,\n  @location(0) uv: vec2f,\n  @location(1) fill: vec4f,\n  @location(2) halo: vec4f,\n  @location(3) alpha: f32,\n};\n\nfn seen(px: vec2f, depth: f32) -> f32 {\n  let q = clamp(vec2i(px), vec2i(0), vec2i(U.screen.zw) - vec2i(1));\n  let t = textureLoad(dataTex, q, 0);\n  let d = bitcast<f32>(t.x);\n  let cls = t.y & 0xffu;\n  let solid = cls == 2u || cls == 6u;\n  return select(1.0, 0.0, solid && d > 0.0 && d < depth - (U.misc.z + 0.03 * depth));\n}\n\n@vertex\nfn vs(@location(0) pos: vec3f, @location(1) off: vec2f, @location(2) uv: vec2f,\n      @location(3) fill: vec4f, @location(4) halo: vec4f, @location(5) opts: vec2f) -> VOut {\n  var o: VOut;\n  let vp = U.view * vec4f(pos + U.offset.xyz, 1.0);\n  let clip = U.proj * vp;\n  let depth = -vp.z;\n  o.uv = uv / U.misc.xy;\n  o.fill = fill;\n  o.halo = halo;\n  if (clip.w < 0.5) {\n    o.pos = vec4f(2.0, 2.0, 0.5, 1.0);\n    o.alpha = 0.0;\n    return o;\n  }\n  var ndc = clip.xy / clip.w;\n  var a = 1.0;\n  if (opts.x > 0.5) {\n    let px = (ndc * vec2f(0.5, -0.5) + 0.5) * U.screen.zw;\n    let r = 0.004 * U.screen.w + 2.0;\n    a = (2.0 * seen(px, depth) + seen(px + vec2f(r, 0.0), depth) + seen(px - vec2f(r, 0.0), depth)\n       + seen(px + vec2f(0.0, r), depth) + seen(px - vec2f(0.0, r), depth)) / 6.0;\n    a = smoothstep(0.3, 0.7, a);\n  }\n  var k = 1.0;\n  if (opts.y > 0.0) { k = clamp(opts.y / max(depth, 1.0), 0.6, 1.6); }\n  ndc += off * k * vec2f(2.0, -2.0) / U.screen.xy;\n  o.pos = vec4f(ndc * clip.w, 0.5 * clip.w, clip.w);\n  o.alpha = a;\n  return o;\n}\n\n@fragment\nfn fs(i: VOut) -> @location(0) vec4f {\n  let t = textureSampleLevel(atlas, samp, i.uv, 0.0);\n  let f = t.r * i.fill.a;\n  let h = t.g * i.halo.a;\n  return vec4f(i.fill.rgb * f + i.halo.rgb * h, f + h) * i.alpha;\n}\n", oe = "\nstruct Route {\n  view: mat4x4f,\n  proj: mat4x4f,\n  offset: vec4f,   // origin of the instances minus the camera\n  screen: vec4f,   // canvas (px), then the part of the G-buffer drawn (px)\n  misc: vec4f,     // canvas px per metre at depth 1, edge (canvas px), canvas px per CSS px, opacity\n};\n@group(0) @binding(0) var<uniform> U: Route;\n@group(0) @binding(1) var dataTex: texture_2d<u32>;\n\nstruct VOut {\n  @builtin(position) pos: vec4f,\n  @location(0) rel: vec3f,\n  @location(1) @interpolate(flat) ab: vec4f,\n  @location(2) @interpolate(flat) zw: vec4f,\n  @location(3) @interpolate(flat) color: vec4f,\n  @location(4) @interpolate(flat) ends: vec4f,  // altitudes of the two ends, then 1 when known\n};\n\n// Corners (along, across, up) of the faces of a box, counter-clockwise seen from outside.\nconst CORNERS = array<vec3f, 36>(\n  vec3f(0, 0, 0), vec3f(0, 1, 0), vec3f(1, 1, 0), vec3f(0, 0, 0), vec3f(1, 1, 0), vec3f(1, 0, 0),\n  vec3f(0, 0, 1), vec3f(1, 0, 1), vec3f(1, 1, 1), vec3f(0, 0, 1), vec3f(1, 1, 1), vec3f(0, 1, 1),\n  vec3f(0, 0, 0), vec3f(1, 0, 0), vec3f(1, 0, 1), vec3f(0, 0, 0), vec3f(1, 0, 1), vec3f(0, 0, 1),\n  vec3f(0, 1, 0), vec3f(0, 1, 1), vec3f(1, 1, 1), vec3f(0, 1, 0), vec3f(1, 1, 1), vec3f(1, 1, 0),\n  vec3f(0, 0, 0), vec3f(0, 0, 1), vec3f(0, 1, 1), vec3f(0, 0, 0), vec3f(0, 1, 1), vec3f(0, 1, 0),\n  vec3f(1, 0, 0), vec3f(1, 1, 0), vec3f(1, 1, 1), vec3f(1, 0, 0), vec3f(1, 1, 1), vec3f(1, 0, 1),\n);\n\n// Half width of the line (m) where a canvas pixel is px metres: the width on the ground\n// (ground: 1), or its floor on screen, and the edge.\nfn halfWidth(zw: vec4f, px: f32, ground: f32) -> f32 {\n  return max(zw.z * ground, zw.w * U.misc.z * px) + U.misc.y * px;\n}\n\n@vertex\nfn vs(@builtin(vertex_index) vi: u32, @location(0) seg: vec4f, @location(1) zw: vec4f,\n      @location(2) fill: vec4f, @location(3) edge: vec4f, @location(4) za: vec2f) -> VOut {\n  var o: VOut;\n  let c = CORNERS[vi];\n  let a = seg.xy + U.offset.xy;\n  let b = seg.zw + U.offset.xy;\n  let zlo = zw.x + U.offset.z;\n  let zhi = zw.y + U.offset.z;\n  var dir = b - a;\n  let len = length(dir);\n  if (len > 1e-4) { dir = dir / len; } else { dir = vec2f(1.0, 0.0); }\n  let nrm = vec2f(-dir.y, dir.x);\n  let e = mix(a, b, c.x);\n  // Wide enough for the nearest pixel of this end: the distance to the camera over-estimates\n  // its depth, and the widths of the two ends bound those in between.\n  let zmid = clamp(0.0, zlo, zhi);\n  let dist = length(vec3f(e, zmid));\n  let h = halfWidth(zw, dist / U.misc.x, 1.0) * 1.3 + 2.0 * dist / U.misc.x;\n  let p = vec3f(e + dir * (c.x * 2.0 - 1.0) * h + nrm * (c.y * 2.0 - 1.0) * h, mix(zlo, zhi, c.z));\n  let clip = U.proj * U.view * vec4f(p, 1.0);\n  // No depth in this pass: a fixed one keeps every face inside the clip volume.\n  o.pos = vec4f(clip.xy, 0.5 * clip.w, clip.w);\n  o.rel = p;\n  o.ab = vec4f(a, b);\n  o.zw = vec4f(zlo, zhi, zw.z, zw.w);\n  o.color = select(edge, fill, U.misc.y == 0.0);\n  o.ends = vec4f(za + U.offset.z, 0.0, select(0.0, 1.0, za.x > -1e8));\n  return o;\n}\n\n@fragment\nfn fs(i: VOut) -> @location(0) vec4f {\n  let g = clamp(vec2i(i.pos.xy * U.screen.zw / U.screen.xy), vec2i(0), vec2i(U.screen.zw) - vec2i(1));\n  let texel = textureLoad(dataTex, g, 0);\n  let d = bitcast<f32>(texel.x);\n  let vd = -(U.view * vec4f(i.rel, 1.0)).z;\n  if (d <= 0.0 || vd <= 0.0) { discard; }\n  // The point of the scene in this pixel, on the ray of the box fragment.\n  let p = i.rel * (d / vd);\n  if (p.z < i.zw.x || p.z > i.zw.y) { discard; }\n  let ab = i.ab.zw - i.ab.xy;\n  let l2 = dot(ab, ab);\n  var t = 0.0;\n  if (l2 > 1e-8) { t = clamp(dot(p.xy - i.ab.xy, ab) / l2, 0.0, 1.0); }\n  let px = d / U.misc.x;\n  // A building or a tree hides the line: where one is seen higher than the line under it, nothing\n  // is drawn. Once the floor on screen is wider than the line on the ground (a wide view, the line\n  // a symbol more than a road), the margin grows until every roof is passed over: the view of a\n  // whole route keeps its line whole. Lower, at the foot of a wall or under a crown, the line\n  // keeps its floor on screen only: a road does not run over the roofs beside it.\n  let cls = texel.y & 0xffu;\n  let over = cls == 6u || cls == 5u;\n  let symbol = clamp(i.zw.w * U.misc.z * px / max(i.zw.z, 0.1) - 1.0, 0.0, 1.0);\n  if (over && i.ends.w > 0.5 && p.z > mix(i.ends.x, i.ends.y, t) + 2.0 + 4.0 * px + 300.0 * symbol) { discard; }\n  let ground = select(1.0, 0.0, over);\n  let cover = clamp((halfWidth(i.zw, px, ground) - distance(p.xy, i.ab.xy + ab * t)) / px + 0.5, 0.0, 1.0);\n  if (cover <= 0.0) { discard; }\n  return vec4f(i.color.rgb, 1.0) * (cover * U.misc.w);\n}\n", se = `
${S}
${C}
${w}
@group(0) @binding(0) var<uniform> F: Frame;
struct Mesh {
  offset: vec4f,
  roof: vec4f,
  wall: vec4f,
  opts: vec4f,
  fade: vec4f,
};
@group(1) @binding(0) var<storage, read> verts: array<u32>;
@group(1) @binding(1) var<uniform> M: Mesh;
@group(1) @binding(2) var<storage, read> objs: array<vec4u>;
@group(1) @binding(3) var<storage, read> S: array<u32>;
struct Edges {
  screen: vec4f,   // canvas (px), then the part of the G-buffer drawn (px)
  color: vec4f,    // rgb, opacity
  misc: vec4f,     // canvas px per metre at depth 1, half width (canvas px), fade start, end (m of depth)
  opts: vec4f,     // parts drawn (1 roof, 2 corners, 4 foot), opacity of the buildings
};
@group(2) @binding(0) var<uniform> E: Edges;
@group(2) @binding(1) var dataTex: texture_2d<u32>;

struct VOut {
  @builtin(position) pos: vec4f,
  @location(0) @interpolate(flat) ab: vec4f,   // the segment on the canvas (px)
  @location(1) @interpolate(flat) w: vec2f,    // view depth of its two ends
};

// A vertex of the tile as the buildings draw it, camera-relative; w = 0: not drawn.
fn corner(vi: u32) -> vec4f {
  var p = vec3f(bitcast<f32>(verts[4u * vi]), bitcast<f32>(verts[4u * vi + 1u]), bitcast<f32>(verts[4u * vi + 2u]));
  let packed = verts[4u * vi + 3u];
  let height = f32((packed >> 3u) & 0x1fffu) * 0.05;
  let bi = packed >> 16u;
  if (height < F.blocks.y) { return vec4f(0.0); }
  if (M.opts.w > 0.5) {
    let a = objs[2u * bi];
    let usage = (a.y >> 8u) & 255u;
    let f = S[3];
    if ((a.y & 1u) != 0u || ((f & 1u) != 0u && (a.y & 4u) != 0u)
        || ((f & 2u) != 0u && ((S[264u + (usage >> 5u)] >> (usage & 31u)) & 1u) != 0u)) {
      return vec4f(0.0);
    }
  }
  p.z += f32((packed >> 2u) & 1u) * height * (F.blocks.x - 1.0);
  let rel = M.offset.xyz + p;
  if (radiusFade(length(rel.xy), M.fade.xyz) < hash12(vec2f(f32(bi), 29.0))) { return vec4f(0.0); }
  return vec4f(rel, 1.0);
}

const QUAD = array<vec2f, 6>(vec2f(0, -1), vec2f(1, -1), vec2f(1, 1), vec2f(0, -1), vec2f(1, 1), vec2f(0, 1));

@vertex
fn vs(@builtin(vertex_index) vi: u32, @location(0) e: vec2u) -> VOut {
  var o: VOut;
  o.pos = vec4f(0.0, 0.0, -1.0, 1.0);
  let part = e.y >> 30u;
  if (((u32(E.opts.x) >> part) & 1u) == 0u) { return o; }
  let a = corner(e.x);
  let b = corner(e.y & 0x3fffffffu);
  if (a.w == 0.0 || b.w == 0.0) { return o; }
  var ca = F.proj * F.view * vec4f(a.xyz, 1.0);
  var cb = F.proj * F.view * vec4f(b.xyz, 1.0);
  // Cut at the near plane (w: the view depth).
  let near = 0.05;
  if (ca.w < near && cb.w < near) { return o; }
  if (ca.w < near) { ca = mix(ca, cb, (near - ca.w) / (cb.w - ca.w)); }
  if (cb.w < near) { cb = mix(cb, ca, (near - cb.w) / (ca.w - cb.w)); }
  let sa = (ca.xy / ca.w * vec2f(0.5, -0.5) + 0.5) * E.screen.xy;
  let sb = (cb.xy / cb.w * vec2f(0.5, -0.5) + 0.5) * E.screen.xy;
  var dir = sb - sa;
  let len = length(dir);
  if (len > 1e-3) { dir = dir / len; } else { dir = vec2f(1.0, 0.0); }
  let nrm = vec2f(-dir.y, dir.x);
  let h = E.misc.y + 1.0;
  let q = QUAD[vi];
  let s = mix(sa, sb, q.x) + dir * (q.x * 2.0 - 1.0) * h + nrm * q.y * h;
  o.pos = vec4f(s / E.screen.xy * vec2f(2.0, -2.0) + vec2f(-1.0, 1.0), 0.5, 1.0);
  o.ab = vec4f(sa, sb);
  o.w = vec2f(ca.w, cb.w);
  return o;
}

// View depth of the scene in the G-buffer under a canvas pixel (0: sky, taken as infinitely far).
fn sceneDepth(c: vec2f) -> f32 {
  let g = clamp(vec2i(c * E.screen.zw / E.screen.xy), vec2i(0), vec2i(E.screen.zw) - vec2i(1));
  let d = bitcast<f32>(textureLoad(dataTex, g, 0).x);
  return select(d, 1e9, d <= 0.0);
}

@fragment
fn fs(i: VOut) -> @location(0) vec4f {
  let p = i.pos.xy;
  let ab = i.ab.zw - i.ab.xy;
  let l2 = dot(ab, ab);
  var t = 0.0;
  if (l2 > 1e-6) { t = clamp(dot(p - i.ab.xy, ab) / l2, 0.0, 1.0); }
  let dist = distance(p, i.ab.xy + ab * t);
  var cover = clamp(E.misc.y + 0.5 - dist, 0.0, 1.0);
  // A stroke thinner than a pixel: as wide as one, lighter.
  if (E.misc.y < 0.5) { cover = clamp(1.0 - dist, 0.0, 1.0) * E.misc.y * 2.0; }
  if (cover <= 0.0) { discard; }
  // Depth of the edge here (1/w is linear on the screen).
  let z = 1.0 / mix(1.0 / i.w.x, 1.0 / i.w.y, t);
  let n = vec2f(-ab.y, ab.x) / max(sqrt(l2), 1e-3);
  // Just past the stroke on each side: far enough to leave its own face, near enough that a small
  // block in the distance does not show its hidden edges through itself.
  let r = E.misc.y + 0.75;
  let scene = max(sceneDepth(p), max(sceneDepth(p + n * r), sceneDepth(p - n * r)));
  let px = z / E.misc.x;   // metres per canvas pixel at the edge
  if (z > scene * 1.004 + 2.0 * px + 0.05) { discard; }
  let fade = 1.0 - smoothstep(E.misc.z, max(E.misc.w, E.misc.z + 1.0), z);
  let a = cover * fade * E.color.a * E.opts.y;
  if (a <= 0.0) { discard; }
  return vec4f(E.color.rgb, 1.0) * a;
}
`, ce = "\nstruct Surface {\n  color: vec3f,     // what Douar would draw there (lit, 0..1)\n  normal: vec3f,    // of the surface, z up\n  position: vec3f,  // from the camera (m): x east, y north, z up\n  world: vec3f,     // on the ground (m): z is the altitude, x and y repeat every 1024 m\n  depth: f32,       // along the view (m)\n  pixel: vec2f,     // on the render target\n  time: f32,        // seconds\n  kind: u32,        // part of the layer (walls, roofs, trunks…)\n  id: u32,          // object in its tile (buildings, trees, water), 0 elsewhere\n  height: f32,      // buildings: above the foot of the building (m); 0 elsewhere\n  cover: u32,       // terrain, colour mode carte: ground cover class (index in GROUND_CLASSES); 0 elsewhere\n};\nstruct Vertex {\n  position: vec3f,  // from the camera (m): x east, y north, z up\n  world: vec3f,     // on the ground (m), as in Surface\n  time: f32,        // seconds\n  kind: u32,        // as in Surface\n  id: u32,\n  height: f32,      // buildings and trees: above their foot (m); 0 elsewhere\n};\nfn douarWorld(rel: vec3f) -> vec3f { return rel + vec3f(F.carte.zw, F.carte.y); }\n", le = "\nstruct Pixel {\n  color: vec3f,     // the image there, before the haze\n  depth: f32,       // along the view (m), 0 = sky\n  kind: u32,        // LiDAR class (2 ground, 5 vegetation, 6 building, 9 water, 11 road), 0 = sky\n  pixel: vec2f,     // on the canvas\n  uv: vec2f,        // 0..1, y down\n  ray: vec3f,       // direction of the view through the pixel (z up)\n  time: f32,        // seconds\n  world: vec3f,     // on the ground (m), as in Surface: z is the altitude, x and y repeat every 1024 m; 0 = sky\n};\nfn douarPixelWorld(ray: vec3f, depth: f32) -> vec3f { let rel = ray * depth / dot(ray, C.fwd.xyz); return vec3f(C.eye.xy + rel.xy, C.fwd.w + rel.z); }\nfn douarAt(p: vec2f) -> vec2i { return clamp(vec2i(p * C.size.z), vec2i(0), vec2i(C.size.xy * C.size.z) - 1); }\n// The scene at another pixel of the canvas: depth (m, 0 = sky), colour, class.\nfn sceneDepth(p: vec2f) -> f32 { return depthAt(douarAt(p)); }\nfn sceneColor(p: vec2f) -> vec3f { return textureLoad(colorTex, douarAt(p), 0).rgb; }\nfn sceneKind(p: vec2f) -> u32 { return textureLoad(dataTex, douarAt(p), 0).y & 255u; }\n";
function ue(e) {
	let t = (e ?? "").replace(/\/\/[^\n]*|\/\*[\s\S]*?\*\//g, ""), n = (e) => RegExp(`\\bfn\\s+${e}\\s*\\(`).test(t);
	return {
		surface: n("surface"),
		vertex: n("vertex"),
		post: n("post"),
		alpha: /\bfn\s+surface\s*\([^)]*\)\s*->\s*vec4(f|<\s*f32\s*>)/.test(t),
		cover: /\.cover\b/.test(t)
	};
}
var de = (e, t) => e.replace(RegExp(`/\\*${t}\\{([\\s\\S]*?)\\}${t}\\*/`, "g"), "$1");
function fe(e, t, n, r = !1) {
	if (r && (e = de(e, "ALPHA")), !n) return {
		code: e,
		line: 0
	};
	let i = ue(n), a = e, o = le;
	t === "post" ? a = de(a, "HOOK") : (i.surface && (a = de(a, "HOOK")), i.vertex && (a = de(a, "VHOOK")), o = ce + (i.surface ? `fn douarShade(s: Surface) -> vec4f { return ${i.alpha ? "surface(s)" : "vec4f(surface(s), 1.0)"}; }\n` : ""), t === "terrain" && i.surface && (o += `fn douarCover(rel: vec2f, footprint: f32) -> u32 { return ${i.cover ? "coverClass(rel, footprint)" : "0u"}; }\n`));
	let s = "diagnostic(off, derivative_uniformity);\n" + a + o;
	return {
		code: s + n,
		line: s.split("\n").length
	};
}
// src/gpu/overlay.ts
var pe = 1 << 20, me = new Uint16Array([
	0,
	2,
	3,
	0,
	3,
	1,
	4,
	5,
	7,
	4,
	7,
	6,
	0,
	1,
	5,
	0,
	5,
	4,
	2,
	7,
	3,
	2,
	6,
	7,
	0,
	4,
	6,
	0,
	6,
	2,
	1,
	3,
	7,
	1,
	7,
	5
]), he = new Uint16Array([
	0,
	2,
	1,
	4,
	5,
	6,
	0,
	1,
	5,
	0,
	5,
	4,
	1,
	2,
	6,
	1,
	6,
	5,
	2,
	0,
	4,
	2,
	4,
	6
]), ge = 4, _e = `
${S}
struct Layer {
  offset: vec4f,   // origin of the source - camera (xy), - camera altitude, -
  z: vec4f,        // scene altitudes - camera altitude: lowest, highest; rank of the first feature; 1 = altitudes of the coordinates
  opts: vec4f,     // 1 = sizes in metres; 1 = ground only (decals), hidden by the scene (markers); render scale; device px per CSS px
};
struct Style {
  color: vec4f,    // fill (straight alpha, opacity included)
  stroke: vec4f,   // outline of a circle
  p: vec4f,        // width or radius, outline width (CSS px), height above the reference (m), 1 = drawn
  q: vec4f,
};
@group(0) @binding(0) var<uniform> F: Frame;
@group(1) @binding(0) var dataTex: texture_2d<u32>;
@group(1) @binding(1) var pyramid: texture_2d<f32>;   // altitudes drawn, minus the camera's: lowest, highest (see pyramidWGSL)
@group(2) @binding(0) var<uniform> L: Layer;
@group(2) @binding(1) var<storage, read> styles: array<Style>;
@group(2) @binding(2) var<storage, read> geom: array<vec4f>;

var<private> QUAD: array<vec2f, 6> = array<vec2f, 6>(
  vec2f(-1.0, -1.0), vec2f(1.0, -1.0), vec2f(1.0, 1.0), vec2f(-1.0, -1.0), vec2f(1.0, 1.0), vec2f(-1.0, 1.0));

struct VOut {
  @builtin(position) pos: vec4f,
  @location(0) @interpolate(flat) a: vec4f,       // the piece, relative to the camera (m): see each shader
  @location(1) @interpolate(flat) b: vec4f,
  @location(2) @interpolate(flat) color: vec4f,
  @location(3) @interpolate(flat) stroke: vec4f,
  @location(4) @interpolate(flat) p: vec4f,
  @location(5) @interpolate(flat) fi: u32,
};
struct FOut {
  @location(0) color: vec4f,
  @builtin(frag_depth) depth: f32,
};

// Depth along the view axis of a point relative to the camera (m).
fn vdepth(p: vec3f) -> f32 {
  return -(F.view * vec4f(p, 1.0)).z;
}

// The altitudes a volume over the four points \`c\` (relative to the camera) can meet the scene
// between: the layer's, shrunk to those drawn where the volume shows. x > y: nowhere.
fn tighten(c: array<vec2f, 4>) -> vec2f {
  var lo = L.z.x;
  var hi = L.z.y;
  let dims = vec2f(textureDimensions(pyramid, 0));
  let levels = i32(textureNumLevels(pyramid));
  for (var step = 0; step < 3; step++) {
    var mn = vec2f(1e9);
    var mx = vec2f(-1e9);
    for (var k = 0u; k < 8u; k++) {
      let clip = F.proj * F.view * vec4f(c[k & 3u], select(lo, hi, k >= 4u), 1.0);
      if (clip.w < 0.05) { return vec2f(lo, hi); }   // it reaches the plane of the camera: left as it is
      let ndc = clip.xy / clip.w;
      mn = min(mn, ndc);
      mx = max(mx, ndc);
    }
    if (mn.x > 1.0 || mx.x < -1.0 || mn.y > 1.0 || mx.y < -1.0) { return vec2f(1.0, -1.0); }
    // Its rectangle on screen in texels of the base (y down), a texel wider; then the level where it spans two.
    let cell = F.viewport / ${ge}.0;
    let a = clamp((vec2f(mn.x, -mx.y) * 0.5 + 0.5) * cell - 1.0, vec2f(0.0), dims - 1.0);
    let b = clamp((vec2f(mx.x, -mn.y) * 0.5 + 0.5) * cell + 1.0, vec2f(0.0), dims - 1.0);
    let lv = clamp(i32(ceil(log2(max(max(b.x - a.x, b.y - a.y), 1.0)))), 0, levels - 1);
    let ia = vec2i(a) >> vec2u(u32(lv));
    let ib = vec2i(b) >> vec2u(u32(lv));
    let t0 = textureLoad(pyramid, ia, lv).xy;
    let t1 = textureLoad(pyramid, vec2i(ib.x, ia.y), lv).xy;
    let t2 = textureLoad(pyramid, vec2i(ia.x, ib.y), lv).xy;
    let t3 = textureLoad(pyramid, ib, lv).xy;
    let zmin = min(min(t0.x, t1.x), min(t2.x, t3.x));
    let zmax = max(max(t0.y, t1.y), max(t2.y, t3.y));
    if (zmin > zmax) { return vec2f(1.0, -1.0); }    // nothing drawn there
    let pad = 0.1 + 0.002 * (hi - lo);
    lo = max(lo, zmin - pad);
    hi = min(hi, zmax + pad);
    if (lo > hi) { return vec2f(1.0, -1.0); }
  }
  return vec2f(lo, hi);
}

struct Scene { p: vec3f, d: f32, ok: bool };
// The point of the scene at a pixel, relative to the camera; ok: there is one, and the layer lies on it.
fn scene(frag: vec2f) -> Scene {
  let raw = textureLoad(dataTex, vec2i(frag), 0);
  let d = bitcast<f32>(raw.x);
  let cls = raw.y & 255u;
  var ok = raw.x != 0u && (raw.y & 0x1000000u) == 0u;
  if (L.opts.y > 0.5 && (cls == 6u || (cls >= 3u && cls <= 5u))) { ok = false; }
  let ndc = vec2f(frag.x / F.viewport.x * 2.0 - 1.0, 1.0 - frag.y / F.viewport.y * 2.0);
  let pv = vec3f(ndc.x / F.proj[0][0], ndc.y / F.proj[1][1], -1.0) * d;
  // The view matrix only rotates: its transpose brings a view vector back to the world.
  let p = transpose(mat3x3f(F.view[0].xyz, F.view[1].xyz, F.view[2].xyz)) * pv;
  return Scene(p, d, ok);
}

fn sdSegment(p: vec2f, a: vec2f, b: vec2f) -> f32 {
  let ba = b - a;
  let h = clamp(dot(p - a, ba) / max(dot(ba, ba), 1e-12), 0.0, 1.0);
  return length(p - a - ba * h);
}

fn cross2(a: vec2f, b: vec2f) -> f32 {
  return a.x * b.y - a.y * b.x;
}

// Rank of a feature and its coverage as a depth: a later feature wins, then a fuller coverage.
fn rank(fi: u32, cov: f32) -> f32 {
  let r = min(u32(L.z.z) + fi, 1048574u);
  return f32(r * 16u + u32(clamp(cov, 0.0, 1.0) * 15.0) + 1u) / 16777216.0;
}

fn paint(c: vec4f, cov: f32, fi: u32) -> FOut {
  var o: FOut;
  let a = c.a * cov;
  o.color = vec4f(c.rgb * a, a);
  o.depth = rank(fi, cov);
  return o;
}

// ---------------------------------------------------------------- lines
// a: p1, p2; b: the point before p1, the point after p2 (the neighbours make the joints whole).
@vertex
fn vsLine(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> VOut {
  var o: VOut;
  o.pos = vec4f(0.0, 0.0, -1.0, 1.0);   // clipped
  let g0 = geom[3u * ii];
  let g1 = geom[3u * ii + 1u];
  let fi = bitcast<u32>(geom[3u * ii + 2u].x);
  let st = styles[fi];
  if (st.p.w < 0.5) { return o; }
  let off = L.offset.xy;
  let p1 = g0.xy + off;
  let p2 = g0.zw + off;
  let far = max(max(vdepth(vec3f(p1, L.z.x)), vdepth(vec3f(p1, L.z.y))), max(vdepth(vec3f(p2, L.z.x)), vdepth(vec3f(p2, L.z.y))));
  if (far <= 0.0) { return o; }
  // Metres per pixel at the far end: the volume is as wide as the line can be anywhere in it.
  let pxm = far * 1.1 / F.projScale;
  let half = max(select(st.p.x * 0.5 * F.sizeScale * pxm, st.p.x * 0.5, L.opts.x > 0.5), 0.5 * pxm) + 3.0 * pxm;
  let d = p2 - p1;
  let u = d / max(length(d), 1e-6);
  let n = vec2f(-u.y, u.x);
  let e1 = p1 - u * half;
  let e2 = p2 + u * half;
  let box = array<vec2f, 4>(e1 - n * half, e2 - n * half, e1 + n * half, e2 + n * half);
  let z = tighten(box);
  if (z.x > z.y) { return o; }
  o.pos = F.proj * F.view * vec4f(box[vi & 3u], select(z.x, z.y, (vi & 4u) != 0u), 1.0);
  o.a = vec4f(p1, p2);
  o.b = vec4f(g1.xy + off, g1.zw + off);
  o.color = st.color;
  o.stroke = st.stroke;
  o.p = st.p;
  o.fi = fi;
  return o;
}

@fragment
fn fsLine(i: VOut) -> FOut {
  let s = scene(i.pos.xy);
  let dist = min(sdSegment(s.p.xy, i.a.xy, i.a.zw), min(sdSegment(s.p.xy, i.b.xy, i.a.xy), sdSegment(s.p.xy, i.a.zw, i.b.zw)));
  let pxm = max(s.d / F.projScale, 1e-6);
  // Soft over the size of a pixel on the ground (more at a grazing angle, within reason).
  let aa = clamp(fwidth(dist), pxm, 2.5 * pxm);
  let half = max(select(i.p.x * 0.5 * F.sizeScale * pxm, i.p.x * 0.5, L.opts.x > 0.5), 0.5 * pxm);
  let cov = clamp((half - dist) / aa + 0.5, 0.0, 1.0);
  if (!s.ok || cov * i.color.a <= 0.003) { discard; }
  return paint(i.color, cov, i.fi);
}

// ---------------------------------------------------------------- polygons
// a: vertices A and B; b: vertex C.
@vertex
fn vsFill(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> VOut {
  var o: VOut;
  o.pos = vec4f(0.0, 0.0, -1.0, 1.0);
  let g0 = geom[2u * ii];
  let g1 = geom[2u * ii + 1u];
  let fi = bitcast<u32>(g1.z);
  let st = styles[fi];
  if (st.p.w < 0.5) { return o; }
  let off = L.offset.xy;
  let A = g0.xy + off;
  var B = g0.zw + off;
  var C = g1.xy + off;
  if (cross2(B - A, C - A) < 0.0) {   // counter-clockwise, as the faces of the volume expect
    let t = B;
    B = C;
    C = t;
  }
  // A hair wider than the triangle: no pixel is lost between two of them.
  let cen = (A + B + C) / 3.0;
  var tri = array<vec2f, 4>(A, B, C, C);
  for (var k = 0; k < 4; k++) {
    let away = tri[k] - cen;
    tri[k] = cen + away * 1.002 + away / max(length(away), 1e-6) * 0.01;
  }
  let z = tighten(tri);
  if (z.x > z.y) { return o; }
  o.pos = F.proj * F.view * vec4f(tri[vi & 3u], select(z.x, z.y, (vi & 4u) != 0u), 1.0);
  o.a = vec4f(A, B);
  o.b = vec4f(C, 0.0, 0.0);
  o.color = st.color;
  o.stroke = st.stroke;
  o.p = st.p;
  o.fi = fi;
  return o;
}

@fragment
fn fsFill(i: VOut) -> FOut {
  let s = scene(i.pos.xy);
  let A = i.a.xy;
  let B = i.a.zw;
  let C = i.b.xy;
  let area = cross2(B - A, C - A);
  let w = vec3f(cross2(B - A, s.p.xy - A), cross2(C - B, s.p.xy - B), cross2(A - C, s.p.xy - C)) / area;
  if (!s.ok || min(w.x, min(w.y, w.z)) < -1e-4 || i.color.a <= 0.003) { discard; }
  return paint(i.color, 1.0, i.fi);
}

// ---------------------------------------------------------------- circles laid on the relief
// a: centre.
@vertex
fn vsCircle(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> VOut {
  var o: VOut;
  o.pos = vec4f(0.0, 0.0, -1.0, 1.0);
  let g0 = geom[2u * ii];
  let fi = bitcast<u32>(geom[2u * ii + 1u].x);
  let st = styles[fi];
  if (st.p.w < 0.5) { return o; }
  let c = g0.xy + L.offset.xy;
  let metres = L.opts.x > 0.5;
  let far = max(vdepth(vec3f(c, L.z.x)), vdepth(vec3f(c, L.z.y))) + select(0.0, st.p.x, metres);
  if (far <= 0.0) { return o; }
  let pxm = far * 1.1 / F.projScale;
  let r = select(st.p.x * F.sizeScale * pxm, st.p.x, metres) + (st.p.y * F.sizeScale + 3.0) * pxm;
  let box = array<vec2f, 4>(c + vec2f(-r, -r), c + vec2f(r, -r), c + vec2f(-r, r), c + vec2f(r, r));
  let z = tighten(box);
  if (z.x > z.y) { return o; }
  o.pos = F.proj * F.view * vec4f(box[vi & 3u], select(z.x, z.y, (vi & 4u) != 0u), 1.0);
  o.a = vec4f(c, 0.0, 0.0);
  o.b = vec4f(0.0);
  o.color = st.color;
  o.stroke = st.stroke;
  o.p = st.p;
  o.fi = fi;
  return o;
}

@fragment
fn fsCircle(i: VOut) -> FOut {
  let s = scene(i.pos.xy);
  let dist = length(s.p.xy - i.a.xy);
  let pxm = max(s.d / F.projScale, 1e-6);
  let aa = clamp(fwidth(dist), pxm, 2.5 * pxm);
  let r = max(select(i.p.x * F.sizeScale * pxm, i.p.x, L.opts.x > 0.5), 0.5 * pxm);
  let inner = clamp((r - dist) / aa + 0.5, 0.0, 1.0);
  let outer = clamp((r + i.p.y * F.sizeScale * pxm - dist) / aa + 0.5, 0.0, 1.0);
  let ring = max(outer - inner, 0.0);
  let a = i.color.a * inner + i.stroke.a * ring;
  if (!s.ok || a <= 0.003) { discard; }
  var o: FOut;
  o.color = vec4f(i.color.rgb * i.color.a * inner + i.stroke.rgb * i.stroke.a * ring, a);
  o.depth = rank(i.fi, max(inner, outer));
  return o;
}

// ---------------------------------------------------------------- circles facing the screen
struct MOut {
  @builtin(position) pos: vec4f,
  @location(0) uv: vec2f,                          // from the centre (CSS px)
  @location(1) @interpolate(flat) color: vec4f,
  @location(2) @interpolate(flat) stroke: vec4f,
  @location(3) @interpolate(flat) m: vec4f,        // radius, outline (CSS px), depth of the point (m), radius (m)
};

@vertex
fn vsMarker(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> MOut {
  var o: MOut;
  o.pos = vec4f(0.0, 0.0, -1.0, 1.0);
  let g0 = geom[2u * ii];
  let fi = bitcast<u32>(geom[2u * ii + 1u].x);
  let st = styles[fi];
  if (st.p.w < 0.5) { return o; }
  let z = select(g0.z, g0.w, L.z.w > 0.5) + st.p.z;
  let vp = F.view * vec4f(g0.xy + L.offset.xy, z + L.offset.z, 1.0);
  let depth = -vp.z;
  if (depth < 0.1) { return o; }
  let clip = F.proj * vp;
  let radius = select(st.p.x, st.p.x * F.projScale / depth / F.sizeScale, L.opts.x > 0.5);
  let total = radius + st.p.y + 1.0;
  let q = QUAD[vi];
  o.pos = vec4f(clip.xy + q * total * F.sizeScale / F.viewport * 2.0 * clip.w, clip.z, clip.w);
  o.uv = q * total;
  o.color = st.color;
  o.stroke = st.stroke;
  o.m = vec4f(radius, st.p.y, depth, radius * F.sizeScale * depth / F.projScale);
  return o;
}

@fragment
fn fsMarker(i: MOut) -> @location(0) vec4f {
  let dist = length(i.uv);
  let aa = 1.0 / max(L.opts.w, 0.25);
  let inner = clamp((i.m.x - dist) / aa + 0.5, 0.0, 1.0);
  let ring = max(clamp((i.m.x + i.m.y - dist) / aa + 0.5, 0.0, 1.0) - inner, 0.0);
  let a = i.color.a * inner + i.stroke.a * ring;
  if (L.opts.y > 0.5) {
    // Hidden by what the scene drew in front of the point (with some room: the disc stands in the ground).
    let raw = textureLoad(dataTex, vec2i(i.pos.xy * L.opts.z), 0);
    if (raw.x != 0u && bitcast<f32>(raw.x) < i.m.z - (0.5 + 3.0 * i.m.w)) { discard; }
  }
  if (a <= 0.003) { discard; }
  return vec4f(i.color.rgb * i.color.a * inner + i.stroke.rgb * i.stroke.a * ring, a);
}
`, ve = `
${S}
@group(0) @binding(0) var<uniform> F: Frame;
@group(1) @binding(0) var src: texture_2d<u32>;
@group(1) @binding(1) var under: texture_2d<f32>;

@vertex
fn vs(@builtin(vertex_index) vi: u32) -> @builtin(position) vec4f {
  return vec4f(f32(vi & 1u) * 4.0 - 1.0, f32(vi >> 1u) * 4.0 - 1.0, 0.0, 1.0);
}

@fragment
fn fsBase(@builtin(position) pos: vec4f) -> @location(0) vec4f {
  let base = vec2i(pos.xy) * ${ge};
  let size = vec2i(F.viewport);
  let up = F.view[2].xyz;   // the view matrix only rotates: this takes a view vector to its altitude
  var lo = 1e9;
  var hi = -1e9;
  for (var j = 0; j < ${ge}; j++) {
    for (var i = 0; i < ${ge}; i++) {
      let px = base + vec2i(i, j);
      if (px.x >= size.x || px.y >= size.y) { continue; }
      let raw = textureLoad(src, px, 0).x;
      if (raw == 0u) { continue; }
      let frag = vec2f(px) + 0.5;
      let ndc = vec2f(frag.x / F.viewport.x * 2.0 - 1.0, 1.0 - frag.y / F.viewport.y * 2.0);
      let z = dot(up, vec3f(ndc.x / F.proj[0][0], ndc.y / F.proj[1][1], -1.0) * bitcast<f32>(raw));
      lo = min(lo, z);
      hi = max(hi, z);
    }
  }
  return vec4f(lo, hi, 0.0, 0.0);
}

@fragment
fn fsReduce(@builtin(position) pos: vec4f) -> @location(0) vec4f {
  let base = vec2i(pos.xy) * 2;
  let last = vec2i(textureDimensions(under, 0)) - 1;
  let a = textureLoad(under, min(base, last), 0).xy;
  let b = textureLoad(under, min(base + vec2i(1, 0), last), 0).xy;
  let c = textureLoad(under, min(base + vec2i(0, 1), last), 0).xy;
  let d = textureLoad(under, min(base + vec2i(1, 1), last), 0).xy;
  return vec4f(min(min(a.x, b.x), min(c.x, d.x)), max(max(a.y, b.y), max(c.y, d.y)), 0.0, 0.0);
}
`, ye = `
${S}
struct Mask {
  origin: vec4f,   // corner of the grid - camera (xy), side of a cell (m), opacity
  color: vec4f,    // straight rgb, alpha
  size: vec4f,     // columns, rows, render scale (G-buffer px per output px), -
};
@group(0) @binding(0) var<uniform> F: Frame;
@group(1) @binding(0) var dataTex: texture_2d<u32>;
@group(2) @binding(0) var<uniform> M: Mask;
@group(2) @binding(1) var<storage, read> cells: array<vec2u>;
@group(2) @binding(2) var<storage, read> refs: array<u32>;
@group(2) @binding(3) var<storage, read> segs: array<vec4f>;

@vertex
fn vsMask(@builtin(vertex_index) vi: u32) -> @builtin(position) vec4f {
  return vec4f(f32(vi & 1u) * 4.0 - 1.0, f32(vi >> 1u) * 4.0 - 1.0, 0.0, 1.0);
}

fn cross2(a: vec2f, b: vec2f) -> f32 {
  return a.x * b.y - a.y * b.x;
}

// p -> q crosses a -> b, half-open on both (as \`crosses\` in geojson/mask.ts).
fn crosses(p: vec2f, q: vec2f, a: vec2f, b: vec2f) -> bool {
  let d = q - p;
  if ((cross2(d, a - p) > 0.0) == (cross2(d, b - p) > 0.0)) { return false; }
  let e = b - a;
  return (cross2(e, p - a) > 0.0) != (cross2(e, q - a) > 0.0);
}

fn sdSegment(p: vec2f, a: vec2f, b: vec2f) -> f32 {
  let ba = b - a;
  let h = clamp(dot(p - a, ba) / max(dot(ba, ba), 1e-12), 0.0, 1.0);
  return length(p - a - ba * h);
}

@fragment
fn fsMask(@builtin(position) pos: vec4f) -> @location(0) vec4f {
  let gp = pos.xy * M.size.z;
  let raw = textureLoad(dataTex, vec2i(gp), 0);
  if (raw.x == 0u || (raw.y & 0x1000000u) != 0u) { discard; }
  let d = bitcast<f32>(raw.x);
  let ndc = vec2f(gp.x / F.viewport.x * 2.0 - 1.0, 1.0 - gp.y / F.viewport.y * 2.0);
  let pv = vec3f(ndc.x / F.proj[0][0], ndc.y / F.proj[1][1], -1.0) * d;
  let p = transpose(mat3x3f(F.view[0].xyz, F.view[1].xyz, F.view[2].xyz)) * pv;
  let q = p.xy - M.origin.xy;
  let cell = M.origin.z;
  let g = vec2i(floor(q / cell));
  var outside = 1.0;
  if (g.x >= 0 && g.y >= 0 && g.x < i32(M.size.x) && g.y < i32(M.size.y)) {
    let c = cells[u32(g.y) * u32(M.size.x) + u32(g.x)];
    var inside = (c.y & 0x80000000u) != 0u;
    let n = c.y & 0x7fffffffu;
    let centre = (vec2f(g) + 0.5) * cell;
    var dmin = 1e9;
    for (var k = 0u; k < n; k++) {
      let s = segs[refs[c.x + k]];
      if (crosses(centre, q, s.xy, s.zw)) { inside = !inside; }
      dmin = min(dmin, sdSegment(q, s.xy, s.zw));
    }
    let pxm = max(d * M.size.z / F.projScale, 1e-6);   // metres per output pixel
    outside = clamp(select(dmin, -dmin, inside) / pxm + 0.5, 0.0, 1.0);
  }
  let a = M.color.a * M.origin.w * outside;
  if (a <= 0.003) { discard; }
  return vec4f(M.color.rgb * a, a);
}
`, be = class {
	layerLayout;
	sceneLayout;
	pipes;
	multiplyPipe;
	maskLayout;
	maskPipe;
	basePipe;
	reducePipe;
	cube;
	prism;
	read;
	device;
	constructor(e, t, n, r) {
		let i = this.device = e, a = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT;
		this.sceneLayout = i.createBindGroupLayout({ entries: [{
			binding: 0,
			visibility: GPUShaderStage.FRAGMENT,
			texture: { sampleType: "uint" }
		}, {
			binding: 1,
			visibility: a,
			texture: { sampleType: "unfilterable-float" }
		}] }), this.layerLayout = i.createBindGroupLayout({ entries: [
			{
				binding: 0,
				visibility: a,
				buffer: { type: "uniform" }
			},
			{
				binding: 1,
				visibility: GPUShaderStage.VERTEX,
				buffer: { type: "read-only-storage" }
			},
			{
				binding: 2,
				visibility: GPUShaderStage.VERTEX,
				buffer: { type: "read-only-storage" }
			}
		] });
		let o = (e, t) => {
			let n;
			return () => n ??= i.createShaderModule({
				code: t,
				label: e
			});
		}, s = o("data layers", _e), c = i.createPipelineLayout({ bindGroupLayouts: [
			n,
			this.sceneLayout,
			this.layerLayout
		] }), l = {
			srcFactor: "one",
			dstFactor: "one-minus-src-alpha"
		}, u = {
			srcFactor: "dst",
			dstFactor: "one-minus-src-alpha"
		}, d = (e, n, r, i = l) => () => t.get(e, () => ({
			label: e,
			layout: c,
			vertex: {
				module: s(),
				entryPoint: n
			},
			fragment: {
				module: s(),
				entryPoint: r,
				targets: [{
					format: "rgba8unorm",
					blend: {
						color: i,
						alpha: {
							srcFactor: "zero",
							dstFactor: "one"
						}
					}
				}]
			},
			primitive: {
				topology: "triangle-list",
				cullMode: "none"
			},
			depthStencil: {
				format: "depth32float",
				depthWriteEnabled: !0,
				depthCompare: "greater"
			}
		}));
		this.pipes = {
			line: d("data lines", "vsLine", "fsLine"),
			fill: d("data polygons", "vsFill", "fsFill"),
			circle: d("data circles", "vsCircle", "fsCircle"),
			marker: () => t.get("data markers", () => ({
				label: "data markers",
				layout: c,
				vertex: {
					module: s(),
					entryPoint: "vsMarker"
				},
				fragment: {
					module: s(),
					entryPoint: "fsMarker",
					targets: [{
						format: r,
						blend: {
							color: l,
							alpha: l
						}
					}]
				},
				primitive: {
					topology: "triangle-list",
					cullMode: "none"
				}
			}))
		}, this.multiplyPipe = d("data polygons (multiply)", "vsFill", "fsFill", u), this.maskLayout = i.createBindGroupLayout({ entries: [
			{
				binding: 0,
				visibility: GPUShaderStage.FRAGMENT,
				buffer: { type: "uniform" }
			},
			{
				binding: 1,
				visibility: GPUShaderStage.FRAGMENT,
				buffer: { type: "read-only-storage" }
			},
			{
				binding: 2,
				visibility: GPUShaderStage.FRAGMENT,
				buffer: { type: "read-only-storage" }
			},
			{
				binding: 3,
				visibility: GPUShaderStage.FRAGMENT,
				buffer: { type: "read-only-storage" }
			}
		] });
		let f = o("data mask", ye);
		this.maskPipe = () => t.get("data mask", () => ({
			label: "data mask",
			layout: i.createPipelineLayout({ bindGroupLayouts: [
				n,
				this.sceneLayout,
				this.maskLayout
			] }),
			vertex: {
				module: f(),
				entryPoint: "vsMask"
			},
			fragment: {
				module: f(),
				entryPoint: "fsMask",
				targets: [{
					format: r,
					blend: {
						color: l,
						alpha: l
					}
				}]
			},
			primitive: { topology: "triangle-list" }
		}));
		let p = o("data layers: altitudes", ve), m = (e, r) => () => t.get(e, () => ({
			label: e,
			layout: i.createPipelineLayout({ bindGroupLayouts: [n, this.sceneLayout] }),
			vertex: {
				module: p(),
				entryPoint: "vs"
			},
			fragment: {
				module: p(),
				entryPoint: r,
				targets: [{ format: "rg32float" }]
			},
			primitive: { topology: "triangle-list" }
		}));
		this.basePipe = m("data altitudes", "fsBase"), this.reducePipe = m("data altitudes (reduce)", "fsReduce");
		let h = (e) => {
			let t = i.createBuffer({
				size: e.byteLength,
				usage: GPUBufferUsage.INDEX,
				mappedAtCreation: !0
			});
			return new Uint16Array(t.getMappedRange()).set(e), t.unmap(), t;
		};
		this.cube = h(me), this.prism = h(he);
	}
	layerGroup(e, t, n) {
		return this.device.createBindGroup({
			layout: this.layerLayout,
			entries: [
				{
					binding: 0,
					resource: { buffer: e }
				},
				{
					binding: 1,
					resource: { buffer: t }
				},
				{
					binding: 2,
					resource: { buffer: n }
				}
			]
		});
	}
	maskGroup(e, t, n, r) {
		return this.device.createBindGroup({
			layout: this.maskLayout,
			entries: [
				{
					binding: 0,
					resource: { buffer: e }
				},
				{
					binding: 1,
					resource: { buffer: t }
				},
				{
					binding: 2,
					resource: { buffer: n }
				},
				{
					binding: 3,
					resource: { buffer: r }
				}
			]
		});
	}
	scene(e) {
		if (this.read?.data === e) return this.read;
		this.read?.pyramid.destroy();
		let t = (e) => 2 ** Math.ceil(Math.log2(Math.max(Math.ceil(e / ge), 2))), n = [t(e.width), t(e.height)], r = Math.log2(Math.max(n[0], n[1])) + 1, i = this.device.createTexture({
			label: "data altitudes",
			size: n,
			format: "rg32float",
			mipLevelCount: r,
			usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
		}), a = e.createView(), o = Array.from({ length: r }, (e, t) => i.createView({
			baseMipLevel: t,
			mipLevelCount: 1
		})), s = (e) => this.device.createBindGroup({
			layout: this.sceneLayout,
			entries: [{
				binding: 0,
				resource: a
			}, {
				binding: 1,
				resource: e
			}]
		}), c = o.map((e, t) => ({
			view: e,
			from: s(o[t ? t - 1 : r - 1])
		}));
		return this.read = {
			data: e,
			pyramid: i,
			levels: c,
			group: s(i.createView())
		};
	}
	write(e) {
		let t = 0;
		for (let n of e.draped) n.params[6] = Math.min(t, pe), t += n.features, this.device.queue.writeBuffer(n.uniform, 0, n.params);
		for (let t of e.markers) this.device.queue.writeBuffer(t.uniform, 0, t.params);
		e.mask && this.device.queue.writeBuffer(e.mask.uniform, 0, e.mask.params);
	}
	drawDraped(e, t, n, r, i, a, o, s) {
		let c = this.basePipe(), l = this.reducePipe();
		if (!c || !l) {
			for (let e of s) this.pipeOf(e);
			return;
		}
		let u = this.scene(n);
		u.levels.forEach((t, n) => {
			let r = e.beginRenderPass({
				label: "data altitudes",
				colorAttachments: [{
					view: t.view,
					loadOp: "clear",
					storeOp: "store",
					clearValue: [
						1e9,
						-1e9,
						0,
						0
					]
				}]
			});
			r.setPipeline(n ? l : c), r.setBindGroup(0, i), r.setBindGroup(1, t.from), r.draw(3), r.end();
		});
		let d = e.beginRenderPass({
			label: "data layers",
			colorAttachments: [{
				view: t.createView(),
				loadOp: "load",
				storeOp: "store"
			}],
			depthStencilAttachment: {
				view: r.createView(),
				depthLoadOp: "clear",
				depthStoreOp: "discard",
				depthClearValue: 0
			}
		});
		d.setViewport(0, 0, a, o, 0, 1), d.setScissorRect(0, 0, a, o), d.setBindGroup(0, i), d.setBindGroup(1, u.group), this.draw(d, s), d.end();
	}
	drawMask(e, t, n, r) {
		let i = this.maskPipe();
		i && (e.setPipeline(i), e.setBindGroup(0, n), e.setBindGroup(1, this.scene(t).group), e.setBindGroup(2, r.bindGroup), e.draw(3));
	}
	drawMarkers(e, t, n, r) {
		e.setBindGroup(0, n), e.setBindGroup(1, this.scene(t).group), this.draw(e, r);
	}
	pipeOf(e) {
		return e.multiply ? this.multiplyPipe() : this.pipes[e.kind]();
	}
	draw(e, t) {
		let n = null, r = !1, i = null;
		for (let a of t) if (a.count) {
			if (a.kind !== n || !!a.multiply !== r) {
				if (r = !!a.multiply, n = a.kind, !(i = this.pipeOf(a))) continue;
				e.setPipeline(i), n !== "marker" && e.setIndexBuffer(n === "fill" ? this.prism : this.cube, "uint16");
			}
			i && (e.setBindGroup(2, a.bindGroup), n === "marker" ? e.draw(6, a.count) : e.drawIndexed(n === "fill" ? he.length : me.length, a.count));
		}
	}
}, xe = {
	SCALAR: 1,
	VEC2: 2,
	VEC3: 3,
	VEC4: 4,
	MAT4: 16
}, Se = ["KHR_draco_mesh_compression", "EXT_meshopt_compression"], Ce = (e) => {
	throw Error(`douar: modèle illisible : ${e}`);
}, we = (e) => e <= 0 ? 0 : e >= 1 ? 1 : e <= .0031308 ? e * 12.92 : 1.055 * e ** (1 / 2.4) - .055;
function Te(e) {
	let t = new DataView(e);
	(e.byteLength < 20 || t.getUint32(0, !0) !== 1179937895) && Ce("ce n’est pas un fichier .glb"), t.getUint32(4, !0) !== 2 && Ce("seul glTF 2.0 est pris en charge");
	let n = null, r = null;
	for (let i = 12; i + 8 <= e.byteLength;) {
		let a = t.getUint32(i, !0), o = t.getUint32(i + 4, !0);
		o === 1313821514 ? n = JSON.parse(new TextDecoder().decode(new Uint8Array(e, i + 8, a))) : o === 5130562 && !r && (r = new Uint8Array(e, i + 8, a)), i += 8 + a + (4 - a % 4) % 4;
	}
	n || Ce("pas de description JSON");
	for (let e of n.extensionsRequired ?? []) Se.includes(e) && Ce(`la compression ${e} n’est pas prise en charge (exportez sans compression)`);
	let i = n.bufferViews ?? [], a = n.accessors ?? [], o = (e) => (e.buffer === 0 && r || Ce("les données doivent être dans le fichier .glb lui-même"), r.subarray(e.byteOffset ?? 0, (e.byteOffset ?? 0) + e.byteLength)), s = (e, t = !0) => {
		let n = a[e];
		n || Ce(`accesseur ${e} absent`);
		let r = xe[n.type] ?? Ce(`type ${n.type} inconnu`), s = t ? new Float32Array(n.count * r) : new Uint32Array(n.count * r);
		if (n.bufferView === void 0) return {
			data: s,
			n: r,
			count: n.count
		};
		let c = i[n.bufferView], l = o(c), u = new DataView(l.buffer, l.byteOffset, l.byteLength), d = {
			5120: 1,
			5121: 1,
			5122: 2,
			5123: 2,
			5125: 4,
			5126: 4
		}[n.componentType] ?? Ce(`composante ${n.componentType} inconnue`), f = c.byteStride || d * r, p = n.byteOffset ?? 0, m = t && n.normalized;
		for (let e = 0; e < n.count; e++) for (let t = 0; t < r; t++) {
			let i = p + e * f + t * d, a;
			switch (n.componentType) {
				case 5120:
					a = u.getInt8(i), m && (a = Math.max(a / 127, -1));
					break;
				case 5121:
					a = u.getUint8(i), m && (a /= 255);
					break;
				case 5122:
					a = u.getInt16(i, !0), m && (a = Math.max(a / 32767, -1));
					break;
				case 5123:
					a = u.getUint16(i, !0), m && (a /= 65535);
					break;
				case 5125:
					a = u.getUint32(i, !0);
					break;
				default: a = u.getFloat32(i, !0);
			}
			s[e * r + t] = a;
		}
		return {
			data: s,
			n: r,
			count: n.count
		};
	}, c = (n.nodes ?? []).map((e) => {
		let t = e.translation ?? [
			0,
			0,
			0
		], n = e.rotation ?? [
			0,
			0,
			0,
			1
		], r = e.scale ?? [
			1,
			1,
			1
		];
		return e.matrix && ({t, r: n, s: r} = De(e.matrix)), {
			name: e.name ?? "",
			parent: -1,
			children: e.children ?? [],
			t: [...t],
			r: [...n],
			s: [...r],
			mesh: e.mesh ?? -1,
			skin: e.skin ?? -1
		};
	});
	c.forEach((e, t) => e.children.forEach((e) => c[e] && (c[e].parent = t)));
	let l = n.scenes?.[n.scene ?? 0]?.nodes ?? c.map((e, t) => t).filter((e) => c[e].parent < 0), u = [], d = (e) => {
		c[e] && !u.includes(e) && (u.push(e), c[e].children.forEach(d));
	};
	l.forEach(d);
	let f = (n.materials ?? []).map((e) => {
		let t = e.pbrMetallicRoughness ?? {}, r = t.baseColorFactor ?? [
			1,
			1,
			1,
			1
		], i = n.textures?.[t.baseColorTexture?.index];
		return {
			color: [
				we(r[0]),
				we(r[1]),
				we(r[2]),
				r[3]
			],
			image: i?.source ?? -1,
			cutoff: e.alphaMode === "MASK" ? e.alphaCutoff ?? .5 : e.alphaMode === "BLEND" ? .5 : 0
		};
	});
	f.push({
		color: [
			1,
			1,
			1,
			1
		],
		image: -1,
		cutoff: 0
	});
	let p = f.length - 1, m = (n.images ?? []).map((e) => (e.bufferView === void 0 && Ce("les images doivent être dans le fichier .glb lui-même"), new Blob([o(i[e.bufferView]).slice()], { type: e.mimeType ?? "image/png" }))), h = {
		nodes: c,
		order: u,
		meshes: (n.meshes ?? []).map((e) => {
			let t = [];
			for (let n of e.primitives ?? []) {
				if ((n.mode ?? 4) !== 4 || n.attributes?.POSITION === void 0) continue;
				n.extensions && Se.some((e) => e in n.extensions) && Ce("géométrie compressée (exportez sans Draco ni meshopt)");
				let e = s(n.attributes.POSITION).data, r = e.length / 3, i = n.indices === void 0 ? null : s(n.indices, !1).data, a = n.attributes.NORMAL === void 0 ? Oe(e, i) : s(n.attributes.NORMAL).data, o = n.attributes.TEXCOORD_0 === void 0 ? null : s(n.attributes.TEXCOORD_0).data, c = n.attributes.COLOR_0 === void 0 ? null : s(n.attributes.COLOR_0), l = n.attributes.JOINTS_0 === void 0 ? null : s(n.attributes.JOINTS_0, !1).data, u = n.attributes.WEIGHTS_0 === void 0 ? null : s(n.attributes.WEIGHTS_0).data, d = /* @__PURE__ */ new ArrayBuffer(r * 72), f = new Float32Array(d), m = new Uint16Array(d);
				for (let t = 0; t < r; t++) {
					let n = t * 72 / 4;
					if (f.set(e.subarray(t * 3, t * 3 + 3), n), f.set(a.subarray(t * 3, t * 3 + 3), n + 3), o && f.set(o.subarray(t * 2, t * 2 + 2), n + 6), c) {
						let e = c.data, r = t * c.n;
						f[n + 8] = we(e[r]), f[n + 9] = we(e[r + 1]), f[n + 10] = we(e[r + 2]), f[n + 11] = c.n > 3 ? e[r + 3] : 1;
					} else f.fill(1, n + 8, n + 12);
					if (l && u) {
						let e = u.subarray(t * 4, t * 4 + 4), r = e[0] + e[1] + e[2] + e[3] || 1;
						for (let t = 0; t < 4; t++) f[n + 12 + t] = e[t] / r;
						m.set(l.subarray(t * 4, t * 4 + 4), (t * 72 + 64) / 2);
					}
				}
				t.push({
					vertices: d,
					count: r,
					indices: i,
					material: n.material ?? p,
					skinned: !!(l && u)
				});
			}
			return t;
		}),
		materials: f,
		images: m,
		skins: (n.skins ?? []).map((e) => {
			let t = e.joints ?? [], n = new Float32Array(t.length * 16);
			if (e.inverseBindMatrices !== void 0) n.set(s(e.inverseBindMatrices).data);
			else for (let e = 0; e < t.length; e++) n.set(Ee, e * 16);
			return {
				joints: t,
				inverseBind: n
			};
		}),
		animations: (n.animations ?? []).map((e, t) => {
			let n = [], r = 0;
			for (let t of e.channels ?? []) {
				let i = e.samplers?.[t.sampler], a = t.target?.path;
				if (!i || !c[t.target?.node] || a !== "translation" && a !== "rotation" && a !== "scale") continue;
				let o = s(i.input).data;
				o.length && (r = Math.max(r, o[o.length - 1]), n.push({
					node: t.target.node,
					path: a,
					times: o,
					values: s(i.output).data,
					interpolation: i.interpolation ?? "LINEAR"
				}));
			}
			return {
				name: e.name ?? `animation ${t}`,
				duration: r,
				channels: n
			};
		}),
		min: [
			0,
			0,
			0
		],
		max: [
			0,
			0,
			0
		]
	};
	return je(h), h;
}
var Ee = [
	1,
	0,
	0,
	0,
	0,
	1,
	0,
	0,
	0,
	0,
	1,
	0,
	0,
	0,
	0,
	1
];
function De(e) {
	let t = Math.hypot(e[0], e[1], e[2]), n = Math.hypot(e[4], e[5], e[6]), r = Math.hypot(e[8], e[9], e[10]), i = [
		e[0] / t,
		e[1] / t,
		e[2] / t,
		e[4] / n,
		e[5] / n,
		e[6] / n,
		e[8] / r,
		e[9] / r,
		e[10] / r
	], a = i[0] + i[4] + i[8], o;
	if (a > 0) {
		let e = Math.sqrt(a + 1) * 2;
		o = [
			(i[5] - i[7]) / e,
			(i[6] - i[2]) / e,
			(i[1] - i[3]) / e,
			e / 4
		];
	} else if (i[0] > i[4] && i[0] > i[8]) {
		let e = Math.sqrt(1 + i[0] - i[4] - i[8]) * 2;
		o = [
			e / 4,
			(i[3] + i[1]) / e,
			(i[6] + i[2]) / e,
			(i[5] - i[7]) / e
		];
	} else if (i[4] > i[8]) {
		let e = Math.sqrt(1 + i[4] - i[0] - i[8]) * 2;
		o = [
			(i[3] + i[1]) / e,
			e / 4,
			(i[7] + i[5]) / e,
			(i[6] - i[2]) / e
		];
	} else {
		let e = Math.sqrt(1 + i[8] - i[0] - i[4]) * 2;
		o = [
			(i[6] + i[2]) / e,
			(i[7] + i[5]) / e,
			e / 4,
			(i[1] - i[3]) / e
		];
	}
	return {
		t: [
			e[12],
			e[13],
			e[14]
		],
		r: o,
		s: [
			t,
			n,
			r
		]
	};
}
function Oe(e, t) {
	let n = new Float32Array(e.length), r = t ? t.length : e.length / 3;
	for (let i = 0; i + 2 < r; i += 3) {
		let r = (t ? t[i] : i) * 3, a = (t ? t[i + 1] : i + 1) * 3, o = (t ? t[i + 2] : i + 2) * 3, s = e[a] - e[r], c = e[a + 1] - e[r + 1], l = e[a + 2] - e[r + 2], u = e[o] - e[r], d = e[o + 1] - e[r + 1], f = e[o + 2] - e[r + 2], p = c * f - l * d, m = l * u - s * f, h = s * d - c * u;
		for (let e of [
			r,
			a,
			o
		]) n[e] += p, n[e + 1] += m, n[e + 2] += h;
	}
	return n;
}
function ke(e, t, n, r, i = 0) {
	let a = t[0], o = t[1], s = t[2], c = t[3], l = a * a, u = o * o, d = s * s, f = a * o, p = a * s, m = o * s, h = c * a, g = c * o, _ = c * s;
	r[i] = (1 - 2 * (u + d)) * n[0], r[i + 1] = 2 * (f + _) * n[0], r[i + 2] = 2 * (p - g) * n[0], r[i + 3] = 0, r[i + 4] = 2 * (f - _) * n[1], r[i + 5] = (1 - 2 * (l + d)) * n[1], r[i + 6] = 2 * (m + h) * n[1], r[i + 7] = 0, r[i + 8] = 2 * (p + g) * n[2], r[i + 9] = 2 * (m - h) * n[2], r[i + 10] = (1 - 2 * (l + u)) * n[2], r[i + 11] = 0, r[i + 12] = e[0], r[i + 13] = e[1], r[i + 14] = e[2], r[i + 15] = 1;
}
function Ae(e, t, n, r, i, a) {
	for (let o = 0; o < 4; o++) for (let s = 0; s < 4; s++) i[a + o * 4 + s] = e[t + s] * n[r + o * 4] + e[t + 4 + s] * n[r + o * 4 + 1] + e[t + 8 + s] * n[r + o * 4 + 2] + e[t + 12 + s] * n[r + o * 4 + 3];
}
function je(e) {
	let t = new Float64Array(e.nodes.length * 16), n = /* @__PURE__ */ new Float64Array(16), r = [
		Infinity,
		Infinity,
		Infinity
	], i = [
		-Infinity,
		-Infinity,
		-Infinity
	];
	for (let r of e.order) {
		let i = e.nodes[r];
		ke(i.t, i.r, i.s, n), i.parent >= 0 ? Ae(t, i.parent * 16, n, 0, t, r * 16) : t.set(n, r * 16);
	}
	for (let n of e.order) {
		let a = e.nodes[n];
		if (a.mesh < 0) continue;
		let o = e.skins[a.skin];
		for (let s of e.meshes[a.mesh] ?? []) {
			let e = new Float32Array(s.vertices), a = new Uint16Array(s.vertices), c = null;
			s.skinned && o && (c = new Float64Array(o.joints.length * 16), o.joints.forEach((e, n) => Ae(t, e * 16, o.inverseBind, n * 16, c, n * 16)));
			let l = t.subarray(n * 16, n * 16 + 16);
			for (let t = 0; t < s.count; t++) {
				let n = t * 72 / 4, o = e[n], s = e[n + 1], u = e[n + 2];
				for (let d = 0; d < 3; d++) {
					let f = 0;
					if (c) for (let r = 0; r < 4; r++) {
						let i = a[(t * 72 + 64) / 2 + r] * 16;
						i + 16 <= c.length && (f += e[n + 12 + r] * (c[i + d] * o + c[i + 4 + d] * s + c[i + 8 + d] * u + c[i + 12 + d]));
					}
					else f = l[d] * o + l[4 + d] * s + l[8 + d] * u + l[12 + d];
					f < r[d] && (r[d] = f), f > i[d] && (i[d] = f);
				}
			}
		}
	}
	r[0] > i[0] || (e.min = r, e.max = i);
}
// src/gpu/models.ts
var Me = `
${S}
struct Model {
  m: mat4x4f,       // model to camera-relative world
  color: vec4f,     // base colour of the material (as drawn), opacity
  opts: vec4f,      // 1 = skinned, alpha cutoff, -, -
};
@group(0) @binding(0) var<uniform> F: Frame;
@group(1) @binding(0) var<uniform> U: Model;
@group(1) @binding(1) var tex: texture_2d<f32>;
@group(1) @binding(2) var smp: sampler;
@group(1) @binding(3) var<storage, read> joints: array<mat4x4f>;

struct VOut {
  @builtin(position) pos: vec4f,
  @location(0) normal: vec3f,
  @location(1) uv: vec2f,
  @location(2) color: vec4f,
  @location(3) depth: f32,
};

@vertex
fn vs(@location(0) pos: vec3f, @location(1) normal: vec3f, @location(2) uv: vec2f, @location(3) color: vec4f,
      @location(4) weights: vec4f, @location(5) bones: vec4u) -> VOut {
  var m = U.m;
  if (U.opts.x > 0.5) {
    m = m * (weights.x * joints[bones.x] + weights.y * joints[bones.y] + weights.z * joints[bones.z] + weights.w * joints[bones.w]);
  }
  let rel = (m * vec4f(pos, 1.0)).xyz;
  let vp = F.view * vec4f(rel, 1.0);
  var o: VOut;
  o.pos = F.proj * vp;
  o.normal = (m * vec4f(normal, 0.0)).xyz;
  o.uv = uv;
  o.color = color * U.color;
  o.depth = -vp.z;
  return o;
}

struct FOut {
  @location(0) color: vec4f,
  @location(1) data: vec2u,
};

@fragment
fn fs(i: VOut, @builtin(front_facing) front: bool) -> FOut {
  let base = textureSample(tex, smp, i.uv) * i.color;
  if (base.a < U.opts.y) { discard; }
  var n = normalize(i.normal);
  if (!front) { n = -n; }
  // The sun of the map (south-west), wrapped a little, and the light of the sky.
  let sun = normalize(vec3f(-0.45, -0.55, 0.7));
  let lit = 0.46 + 0.16 * (0.5 + 0.5 * n.z) + 0.5 * max((dot(n, sun) + 0.25) / 1.25, 0.0);
  var o: FOut;
  o.color = vec4f(base.rgb * lit, 1.0);
  o.data = vec2u(bitcast<u32>(i.depth), 0x1000000u);
  return o;
}
`, Ne = `
${S}
struct Shadow {
  at: vec4f,        // centre on the ground (camera-relative), radius (m)
  opts: vec4f,      // opacity, -, -, -
};
@group(0) @binding(0) var<uniform> F: Frame;
@group(1) @binding(0) var<uniform> S: Shadow;

struct VOut {
  @builtin(position) pos: vec4f,
  @location(0) uv: vec2f,
};

@vertex
fn vs(@builtin(vertex_index) vi: u32) -> VOut {
  var q = array<vec2f, 6>(vec2f(-1.0, -1.0), vec2f(1.0, -1.0), vec2f(1.0, 1.0), vec2f(-1.0, -1.0), vec2f(1.0, 1.0), vec2f(-1.0, 1.0));
  let c = q[vi];
  var rel = S.at.xyz + vec3f(c * S.at.w, 0.05);
  // Pulled towards the camera: a flat disc wins against the slope of the ground under it.
  rel *= 1.0 - min(0.5, (0.35 + 0.6 * S.at.w) / max(length(rel), 1e-3));
  var o: VOut;
  o.pos = F.proj * (F.view * vec4f(rel, 1.0));
  o.uv = c;
  return o;
}

struct FOut {
  @location(0) color: vec4f,
  @location(1) data: vec2u,
};

@fragment
fn fs(i: VOut) -> FOut {
  let a = S.opts.x * (1.0 - smoothstep(0.35, 1.0, length(i.uv)));
  var o: FOut;
  o.color = vec4f(0.0, 0.0, 0.0, a);   // premultiplied black
  o.data = vec2u(0u);
  return o;
}
`, Pe = class {
	device;
	layout;
	shadowLayout;
	pipe;
	shadowPipe;
	sampler;
	white;
	noJoints;
	constructor(e, t, n) {
		let r = this.device = e;
		this.layout = r.createBindGroupLayout({ entries: [
			{
				binding: 0,
				visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
				buffer: { type: "uniform" }
			},
			{
				binding: 1,
				visibility: GPUShaderStage.FRAGMENT,
				texture: { sampleType: "float" }
			},
			{
				binding: 2,
				visibility: GPUShaderStage.FRAGMENT,
				sampler: { type: "filtering" }
			},
			{
				binding: 3,
				visibility: GPUShaderStage.VERTEX,
				buffer: { type: "read-only-storage" }
			}
		] }), this.shadowLayout = r.createBindGroupLayout({ entries: [{
			binding: 0,
			visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
			buffer: { type: "uniform" }
		}] });
		let i = {
			format: "depth32float",
			depthWriteEnabled: !0,
			depthCompare: "greater"
		};
		this.pipe = () => t.get("models", () => {
			let e = r.createShaderModule({
				code: Me,
				label: "models"
			});
			return {
				label: "models",
				layout: r.createPipelineLayout({ bindGroupLayouts: [n, this.layout] }),
				vertex: {
					module: e,
					entryPoint: "vs",
					buffers: [{
						arrayStride: 72,
						attributes: [
							{
								shaderLocation: 0,
								offset: 0,
								format: "float32x3"
							},
							{
								shaderLocation: 1,
								offset: 12,
								format: "float32x3"
							},
							{
								shaderLocation: 2,
								offset: 24,
								format: "float32x2"
							},
							{
								shaderLocation: 3,
								offset: 32,
								format: "float32x4"
							},
							{
								shaderLocation: 4,
								offset: 48,
								format: "float32x4"
							},
							{
								shaderLocation: 5,
								offset: 64,
								format: "uint16x4"
							}
						]
					}]
				},
				fragment: {
					module: e,
					entryPoint: "fs",
					targets: [{ format: "rgba8unorm" }, { format: "rg32uint" }]
				},
				primitive: {
					topology: "triangle-list",
					cullMode: "none",
					frontFace: "ccw"
				},
				depthStencil: i
			};
		});
		let a = {
			srcFactor: "one",
			dstFactor: "one-minus-src-alpha"
		};
		this.shadowPipe = () => t.get("model shadows", () => {
			let e = r.createShaderModule({
				code: Ne,
				label: "model shadows"
			});
			return {
				label: "model shadows",
				layout: r.createPipelineLayout({ bindGroupLayouts: [n, this.shadowLayout] }),
				vertex: {
					module: e,
					entryPoint: "vs"
				},
				fragment: {
					module: e,
					entryPoint: "fs",
					targets: [{
						format: "rgba8unorm",
						blend: {
							color: a,
							alpha: a
						}
					}, {
						format: "rg32uint",
						writeMask: 0
					}]
				},
				primitive: {
					topology: "triangle-list",
					cullMode: "none"
				},
				depthStencil: {
					...i,
					depthWriteEnabled: !1
				}
			};
		}), this.sampler = r.createSampler({
			magFilter: "linear",
			minFilter: "linear",
			mipmapFilter: "linear",
			addressModeU: "repeat",
			addressModeV: "repeat"
		}), this.white = r.createTexture({
			size: [1, 1],
			format: "rgba8unorm",
			usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
		}), r.queue.writeTexture({ texture: this.white }, new Uint8Array([
			255,
			255,
			255,
			255
		]), {}, [1, 1]), this.noJoints = r.createBuffer({
			size: 64,
			usage: GPUBufferUsage.STORAGE
		});
	}
	createPart(e) {
		let t = this.device, n = t.createBuffer({
			size: e.vertices.byteLength,
			usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
		});
		t.queue.writeBuffer(n, 0, e.vertices);
		let r = null;
		return e.indices && (r = t.createBuffer({
			size: e.indices.byteLength,
			usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST
		}), t.queue.writeBuffer(r, 0, e.indices)), {
			vertex: n,
			index: r,
			count: e.indices ? e.indices.length : e.count,
			bytes: e.vertices.byteLength + (e.indices?.byteLength ?? 0)
		};
	}
	async createTexture(e) {
		let t = this.device, n = await createImageBitmap(e, { colorSpaceConversion: "none" }), r = Math.min(t.limits.maxTextureDimension2D, 2048), i = Math.min(1, r / Math.max(n.width, n.height)), a = Math.max(1, Math.round(n.width * i)), o = Math.max(1, Math.round(n.height * i)), s = Math.floor(Math.log2(Math.max(a, o))) + 1, c = t.createTexture({
			size: [a, o],
			format: "rgba8unorm",
			mipLevelCount: s,
			usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT
		});
		for (let e = 0; e < s; e++) {
			let r = Math.max(1, a >> e), s = Math.max(1, o >> e), l = e === 0 && i === 1 ? n : await createImageBitmap(n, {
				resizeWidth: r,
				resizeHeight: s,
				resizeQuality: "high"
			});
			t.queue.copyExternalImageToTexture({ source: l }, {
				texture: c,
				mipLevel: e
			}, [r, s]), l !== n && l.close();
		}
		return n.close(), c;
	}
	uniform(e) {
		return this.device.createBuffer({
			size: e,
			usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
		});
	}
	jointBuffer(e) {
		return this.device.createBuffer({
			size: Math.max(1, e) * 64,
			usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
		});
	}
	group(e, t, n) {
		return this.device.createBindGroup({
			layout: this.layout,
			entries: [
				{
					binding: 0,
					resource: { buffer: e }
				},
				{
					binding: 1,
					resource: (t ?? this.white).createView()
				},
				{
					binding: 2,
					resource: this.sampler
				},
				{
					binding: 3,
					resource: { buffer: n ?? this.noJoints }
				}
			]
		});
	}
	shadowGroup(e) {
		return this.device.createBindGroup({
			layout: this.shadowLayout,
			entries: [{
				binding: 0,
				resource: { buffer: e }
			}]
		});
	}
	write(e, t) {
		this.device.queue.writeBuffer(e, 0, t);
	}
	draw(e, t, n) {
		let r = n.shadows.length ? this.shadowPipe() : null;
		if (r) {
			e.setPipeline(r), e.setBindGroup(0, t);
			for (let t of n.shadows) e.setBindGroup(1, t), e.draw(6);
		}
		let i = n.draws.length ? this.pipe() : null;
		if (i) {
			e.setPipeline(i), e.setBindGroup(0, t);
			for (let t of n.draws) e.setBindGroup(1, t.group), e.setVertexBuffer(0, t.part.vertex), t.part.index ? (e.setIndexBuffer(t.part.index, "uint32"), e.drawIndexed(t.part.count)) : e.draw(t.part.count);
		}
	}
}, Fe = [
	1,
	1.5,
	2,
	2,
	2,
	2,
	4,
	12
], Ie = `
@group(0) @binding(0) var src: texture_2d<f32>;
@group(0) @binding(1) var srcSampler: sampler;

// Share of the sub-pixel aliasing removed, contrast an edge needs (relative to the local maximum),
// and below which dark areas are left alone.
const SUBPIX = 0.75;
const EDGE_THRESHOLD = 0.166;
const EDGE_THRESHOLD_MIN = 0.0833;
var<private> STEPS: array<f32, ${Fe.length}> = array<f32, ${Fe.length}>(${Fe.map((e) => e.toFixed(1)).join(", ")});

@vertex
fn vs(@builtin(vertex_index) vi: u32) -> @builtin(position) vec4f {
  let p = vec2f(f32((vi << 1u) & 2u), f32(vi & 2u));
  return vec4f(p * 2.0 - 1.0, 0.0, 1.0);
}

// The compose output is display-referred (gamma) colour: its luma as such.
fn luma(c: vec3f) -> f32 { return dot(c, vec3f(0.299, 0.587, 0.114)); }
fn lumaAt(uv: vec2f) -> f32 { return luma(textureSampleLevel(src, srcSampler, uv, 0.0).rgb); }

@fragment
fn fs(@builtin(position) frag: vec4f) -> @location(0) vec4f {
  let rcp = 1.0 / vec2f(textureDimensions(src));
  var posM = frag.xy * rcp;
  let rgbM = textureSampleLevel(src, srcSampler, posM, 0.0);
  let lumaM = luma(rgbM.rgb);
  var lumaS = luma(textureSampleLevel(src, srcSampler, posM, 0.0, vec2i(0, 1)).rgb);
  var lumaE = luma(textureSampleLevel(src, srcSampler, posM, 0.0, vec2i(1, 0)).rgb);
  var lumaN = luma(textureSampleLevel(src, srcSampler, posM, 0.0, vec2i(0, -1)).rgb);
  let lumaW = luma(textureSampleLevel(src, srcSampler, posM, 0.0, vec2i(-1, 0)).rgb);

  // Early exit: no edge contrast here (most of the image).
  let rangeMax = max(max(lumaN, lumaW), max(lumaE, max(lumaS, lumaM)));
  let rangeMin = min(min(lumaN, lumaW), min(lumaE, min(lumaS, lumaM)));
  let contrast = rangeMax - rangeMin;
  if (contrast < max(EDGE_THRESHOLD_MIN, rangeMax * EDGE_THRESHOLD)) { return vec4f(rgbM.rgb, 1.0); }

  let lumaNW = luma(textureSampleLevel(src, srcSampler, posM, 0.0, vec2i(-1, -1)).rgb);
  let lumaSE = luma(textureSampleLevel(src, srcSampler, posM, 0.0, vec2i(1, 1)).rgb);
  let lumaNE = luma(textureSampleLevel(src, srcSampler, posM, 0.0, vec2i(1, -1)).rgb);
  let lumaSW = luma(textureSampleLevel(src, srcSampler, posM, 0.0, vec2i(-1, 1)).rgb);

  // Edge direction: horizontal or vertical span.
  let lumaNS = lumaN + lumaS;
  let lumaWE = lumaW + lumaE;
  let lumaNESE = lumaNE + lumaSE;
  let lumaNWNE = lumaNW + lumaNE;
  let lumaNWSW = lumaNW + lumaSW;
  let lumaSWSE = lumaSW + lumaSE;
  let edgeHorz = abs(-2.0 * lumaW + lumaNWSW) + abs(-2.0 * lumaM + lumaNS) * 2.0 + abs(-2.0 * lumaE + lumaNESE);
  let edgeVert = abs(-2.0 * lumaS + lumaSWSE) + abs(-2.0 * lumaM + lumaWE) * 2.0 + abs(-2.0 * lumaN + lumaNWNE);
  let horzSpan = edgeHorz >= edgeVert;
  var lengthSign = select(rcp.x, rcp.y, horzSpan);
  if (!horzSpan) { lumaN = lumaW; lumaS = lumaE; }

  // Sub-pixel aliasing: how much the centre stands out of its 3x3 neighbourhood.
  let subpixB = ((lumaNS + lumaWE) * 2.0 + lumaNWSW + lumaNESE) / 12.0 - lumaM;
  let subpixC = clamp(abs(subpixB) / contrast, 0.0, 1.0);
  let subpixF = (-2.0 * subpixC + 3.0) * subpixC * subpixC;

  // The side of the edge with the steeper gradient.
  let gradientN = lumaN - lumaM;
  let gradientS = lumaS - lumaM;
  let pairN = abs(gradientN) >= abs(gradientS);
  let gradientScaled = max(abs(gradientN), abs(gradientS)) * 0.25;
  if (pairN) { lengthSign = -lengthSign; }
  let lumaNN = select(lumaS + lumaM, lumaN + lumaM, pairN) * 0.5;
  let lumaMLTZero = lumaM - lumaNN < 0.0;

  // Walk along the edge both ways until its end (the luma leaves the pair's average).
  var posB = posM;
  let offNP = select(vec2f(0.0, rcp.y), vec2f(rcp.x, 0.0), horzSpan);
  if (horzSpan) { posB.y += lengthSign * 0.5; } else { posB.x += lengthSign * 0.5; }
  var posN = posB - offNP * STEPS[0];
  var posP = posB + offNP * STEPS[0];
  var lumaEndN = lumaAt(posN) - lumaNN;
  var lumaEndP = lumaAt(posP) - lumaNN;
  var doneN = abs(lumaEndN) >= gradientScaled;
  var doneP = abs(lumaEndP) >= gradientScaled;
  for (var i = 1u; i < ${Fe.length}u; i++) {
    if (doneN && doneP) { break; }
    if (!doneN) { posN -= offNP * STEPS[i]; lumaEndN = lumaAt(posN) - lumaNN; doneN = abs(lumaEndN) >= gradientScaled; }
    if (!doneP) { posP += offNP * STEPS[i]; lumaEndP = lumaAt(posP) - lumaNN; doneP = abs(lumaEndP) >= gradientScaled; }
  }

  // Shift across the edge by the distance to its nearer end (or the sub-pixel amount).
  let dstN = select(posM.y - posN.y, posM.x - posN.x, horzSpan);
  let dstP = select(posP.y - posM.y, posP.x - posM.x, horzSpan);
  let directionN = dstN < dstP;
  let goodSpan = select((lumaEndP < 0.0) != lumaMLTZero, (lumaEndN < 0.0) != lumaMLTZero, directionN);
  let pixelOffset = select(0.0, 0.5 - min(dstN, dstP) / (dstN + dstP), goodSpan);
  let shift = max(pixelOffset, subpixF * subpixF * SUBPIX);
  if (horzSpan) { posM.y += shift * lengthSign; } else { posM.x += shift * lengthSign; }
  return vec4f(textureSampleLevel(src, srcSampler, posM, 0.0).rgb, 1.0);
}
`, Le = class {
	device;
	onReady;
	ready = /* @__PURE__ */ new Map();
	pending = /* @__PURE__ */ new Map();
	failed = /* @__PURE__ */ new Set();
	constructor(e) {
		this.device = e;
	}
	get compiling() {
		return this.pending.size > 0;
	}
	has(e) {
		return this.ready.has(e);
	}
	get(e, t) {
		let n = this.ready.get(e);
		if (n) return n;
		if (this.pending.has(e) || this.failed.has(e)) return null;
		let r = () => this.pending.get(e) === i && this.pending.delete(e), i = this.device.createRenderPipelineAsync(t()).then((t) => {
			r() && this.set(e, t);
		}, (t) => {
			r() && (this.failed.add(e), console.error(`douar: pipeline "${e}": ${t.message}`));
		});
		return this.pending.set(e, i), null;
	}
	set(e, t) {
		this.pending.delete(e), this.failed.delete(e), this.ready.set(e, t), this.onReady?.();
	}
	drop(e) {
		this.pending.delete(e), this.failed.delete(e), this.ready.delete(e);
	}
	clear() {
		this.pending.clear(), this.onReady = void 0;
	}
	async settled() {
		for (; this.pending.size;) await Promise.all(this.pending.values());
	}
}, R = 1024, Re = 848, ze = new Float32Array([
	0,
	0,
	0,
	0,
	1,
	0,
	0,
	0,
	1,
	0,
	1,
	1,
	1,
	0,
	1,
	1,
	1,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	1,
	.69,
	.125,
	.6
]), Be = 65536, Ve = 131072, He = 1073741824, Ue = 2147483648, We = 80, Ge = 256, Ke = 64, qe = 4096, Je = 2048, Ye = 48, Xe = 48, Ze = 128, Qe = 32, $e = 48, et = [
	"buildings",
	"vegetation",
	"terrain",
	"roads",
	"water"
], tt = {
	mesh: ["buildings", M],
	"mesh dither": ["buildings", N],
	trees: ["vegetation", P],
	"trees dither": ["vegetation", F],
	terrain: ["terrain", te],
	roads: ["roads", L],
	"road junctions": [
		"roads",
		L,
		"vsJunction"
	],
	water: ["water", ie],
	sea: [
		"water",
		ie,
		"vs",
		"fsSea"
	]
}, nt = {
	buildings: ["mesh"],
	vegetation: ["trees"],
	terrain: ["terrain"],
	roads: ["roads", "road junctions"],
	water: ["water", "sea"]
}, rt = 2, it = 5, at = it * 256, ot = 64, st = class {
	device;
	format;
	canvas;
	main;
	gpuMs = 0;
	gpuBytes = 0;
	adapterInfo = "";
	adapterMeta = {};
	onLost;
	frameTag = null;
	rampTex;
	maskTex;
	classTex;
	orthoTex;
	sampler;
	frameBuf;
	tileBuf;
	boxBuf;
	boxCap = 0;
	pipelines;
	meshLayout;
	buildingLayout;
	buildingPipeLayout;
	stylesBuf;
	noObjects;
	pointsLayout;
	meshPipeLayout;
	meshScratch = new Float32Array(We / 4);
	terrainPipeLayout;
	roadPipeLayout;
	waterPipeLayout;
	composeLayout;
	hooks = {};
	hookSeq = {};
	hookQueue = Promise.resolve();
	building = /* @__PURE__ */ new Set();
	blended = {};
	composeAlpha = !1;
	terrainLayout;
	terrainBuf;
	terrainData = /* @__PURE__ */ new ArrayBuffer(Je * Ge);
	roadLayout;
	roadStyleBuf;
	roadStyleData = /* @__PURE__ */ new ArrayBuffer(Ze);
	waterLayout;
	waterStyleBuf;
	waterStyleF = new Float32Array($e / 4);
	waterStyleU = new Uint32Array(this.waterStyleF.buffer);
	waterScratch = new Float32Array(Qe / 4);
	labelBuf;
	labelCap = 0;
	labelVersion = -1;
	labelUniform;
	labelData = /* @__PURE__ */ new Float32Array(44);
	labelAtlas;
	labelBG;
	labelBGFor = null;
	routeBuf;
	routeCap = 0;
	routeVersion = -1;
	routeUniforms = [];
	routeData = /* @__PURE__ */ new Float32Array(44);
	routeBGs = [];
	routeBGFor = null;
	frameBG;
	frameLayout;
	edgeLayout;
	edgeUniform;
	edgeBG;
	edgeBGFor = null;
	edgeData = new Float32Array(ot / 4);
	boxFrameBG;
	boxBG;
	tileLayout;
	frameData = /* @__PURE__ */ new ArrayBuffer(Re);
	tileData = /* @__PURE__ */ new ArrayBuffer(qe * Ge);
	composeData = /* @__PURE__ */ new Float32Array(52);
	picks = [];
	pickBuf = [];
	timing = !1;
	last = null;
	dataLayers;
	modelLayer;
	constructor(e) {
		this.canvas = e;
	}
	get width() {
		return this.main.width;
	}
	get height() {
		return this.main.height;
	}
	async init() {
		if (!("gpu" in navigator)) throw Error("WebGPU indisponible dans ce navigateur.");
		let e = await navigator.gpu.requestAdapter({ powerPreference: "high-performance" });
		if (!e) throw Error("Aucun adaptateur WebGPU trouvé.");
		this.device = await e.requestDevice({ requiredLimits: {
			maxStorageBufferBindingSize: e.limits.maxStorageBufferBindingSize,
			maxBufferSize: e.limits.maxBufferSize
		} });
		let t = e.info;
		this.adapterInfo = [
			t?.vendor,
			t?.architecture,
			t?.description
		].filter(Boolean).join(" · ");
		let n = t?.isFallbackAdapter ?? e.isFallbackAdapter;
		this.adapterMeta = {
			vendor: t?.vendor,
			architecture: t?.architecture,
			software: !!n
		}, this.device.lost.then((e) => this.onLost?.(e.message || String(e.reason))), this.device.onuncapturederror = (e) => console.error("WebGPU:", e.error.message), this.format = navigator.gpu.getPreferredCanvasFormat();
		let r = this.device;
		this.pipelines = new Le(r), this.sampler = r.createSampler({
			magFilter: "linear",
			minFilter: "linear",
			addressModeU: "clamp-to-edge",
			addressModeV: "clamp-to-edge"
		}), this.frameBuf = r.createBuffer({
			size: Re,
			usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
		}), this.tileBuf = r.createBuffer({
			size: qe * Ge,
			usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
		}), this.maskTex = r.createTexture({
			size: [256, 256],
			format: "r8unorm",
			usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
		}), this.rampTex = r.createTexture({
			size: [256, 1],
			format: "rgba8unorm",
			usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
		}), this.classTex = r.createTexture({
			size: [256, 1],
			format: "rgba8unorm",
			usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
		}), this.orthoTex = r.createTexture({
			size: [
				R,
				R,
				9
			],
			format: "rgba8unorm",
			usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT
		});
		for (let e = 0; e < 2; e++) this.pickBuf.push(r.createBuffer({
			size: 2 * at,
			usage: GPUBufferUsage.MAP_READ | GPUBufferUsage.COPY_DST
		}));
		let i = this.frameLayout = r.createBindGroupLayout({ entries: [
			{
				binding: 0,
				visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
				buffer: { type: "uniform" }
			},
			{
				binding: 1,
				visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
				texture: { sampleType: "float" }
			},
			{
				binding: 2,
				visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
				texture: { sampleType: "float" }
			},
			{
				binding: 3,
				visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
				texture: {
					sampleType: "float",
					viewDimension: "2d-array"
				}
			},
			{
				binding: 4,
				visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
				sampler: { type: "filtering" }
			},
			{
				binding: 5,
				visibility: GPUShaderStage.VERTEX,
				texture: { sampleType: "float" }
			}
		] });
		this.tileLayout = r.createBindGroupLayout({ entries: [{
			binding: 0,
			visibility: GPUShaderStage.VERTEX,
			buffer: { type: "read-only-storage" }
		}, {
			binding: 1,
			visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
			buffer: {
				type: "uniform",
				hasDynamicOffset: !0,
				minBindingSize: Ke
			}
		}] }), this.pointsLayout = r.createPipelineLayout({ bindGroupLayouts: [i, this.tileLayout] }), this.frameBG = r.createBindGroup({
			layout: i,
			entries: [
				{
					binding: 0,
					resource: { buffer: this.frameBuf }
				},
				{
					binding: 1,
					resource: this.rampTex.createView()
				},
				{
					binding: 2,
					resource: this.classTex.createView()
				},
				{
					binding: 3,
					resource: this.orthoTex.createView({ dimension: "2d-array" })
				},
				{
					binding: 4,
					resource: this.sampler
				},
				{
					binding: 5,
					resource: this.maskTex.createView()
				}
			]
		}), this.meshLayout = r.createBindGroupLayout({ entries: [{
			binding: 0,
			visibility: GPUShaderStage.VERTEX,
			buffer: { type: "read-only-storage" }
		}, {
			binding: 1,
			visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
			buffer: { type: "uniform" }
		}] }), this.meshPipeLayout = r.createPipelineLayout({ bindGroupLayouts: [i, this.meshLayout] }), this.buildingLayout = r.createBindGroupLayout({ entries: [
			{
				binding: 0,
				visibility: GPUShaderStage.VERTEX,
				buffer: { type: "read-only-storage" }
			},
			{
				binding: 1,
				visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
				buffer: { type: "uniform" }
			},
			{
				binding: 2,
				visibility: GPUShaderStage.VERTEX,
				buffer: { type: "read-only-storage" }
			},
			{
				binding: 3,
				visibility: GPUShaderStage.VERTEX,
				buffer: { type: "read-only-storage" }
			}
		] }), this.buildingPipeLayout = r.createPipelineLayout({ bindGroupLayouts: [i, this.buildingLayout] }), this.stylesBuf = r.createBuffer({
			size: 1088,
			usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
		}), this.noObjects = r.createBuffer({
			size: 32,
			usage: GPUBufferUsage.STORAGE
		}), this.terrainBuf = r.createBuffer({
			size: Je * Ge,
			usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
		}), this.terrainLayout = r.createBindGroupLayout({ entries: [{
			binding: 0,
			visibility: GPUShaderStage.VERTEX,
			buffer: { type: "read-only-storage" }
		}, {
			binding: 1,
			visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
			buffer: {
				type: "uniform",
				hasDynamicOffset: !0,
				minBindingSize: Ye
			}
		}] }), this.terrainPipeLayout = r.createPipelineLayout({ bindGroupLayouts: [i, this.terrainLayout] }), this.roadStyleBuf = r.createBuffer({
			size: Ze,
			usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
		}), this.roadLayout = r.createBindGroupLayout({ entries: [
			{
				binding: 0,
				visibility: GPUShaderStage.VERTEX,
				buffer: { type: "read-only-storage" }
			},
			{
				binding: 1,
				visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
				buffer: { type: "uniform" }
			},
			{
				binding: 2,
				visibility: GPUShaderStage.VERTEX,
				buffer: { type: "read-only-storage" }
			},
			{
				binding: 3,
				visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
				buffer: { type: "uniform" }
			}
		] }), this.roadPipeLayout = r.createPipelineLayout({ bindGroupLayouts: [i, this.roadLayout] }), this.composeLayout = r.createBindGroupLayout({ entries: [
			{
				binding: 0,
				visibility: GPUShaderStage.FRAGMENT,
				buffer: { type: "uniform" }
			},
			{
				binding: 1,
				visibility: GPUShaderStage.FRAGMENT,
				texture: { sampleType: "float" }
			},
			{
				binding: 2,
				visibility: GPUShaderStage.FRAGMENT,
				texture: { sampleType: "uint" }
			},
			{
				binding: 3,
				visibility: GPUShaderStage.FRAGMENT,
				sampler: { type: "filtering" }
			}
		] }), this.composePipe(), this.main = this.createTarget(this.canvas);
	}
	warm(e) {
		e.points && this.pointsPipe(), e.antialias && this.fxaaPipe(), e.water && this.waterSetup();
		for (let t of et) if (e[t]) for (let e of nt[t]) this.layerPipe(e);
	}
	get compiling() {
		return this.pipelines.compiling || this.building.size > 0;
	}
	async settled() {
		for (; this.compiling;) await this.hookQueue, await this.pipelines.settled();
	}
	pointsPipe() {
		return this.pipelines.get("points", () => {
			let e = this.device.createShaderModule({
				code: D,
				label: "points"
			});
			return {
				label: "points",
				layout: this.pointsLayout,
				vertex: {
					module: e,
					entryPoint: "vs"
				},
				fragment: {
					module: e,
					entryPoint: "fs",
					targets: [{ format: "rgba8unorm" }, { format: "rg32uint" }]
				},
				primitive: { topology: "triangle-list" },
				depthStencil: {
					format: "depth32float",
					depthWriteEnabled: !0,
					depthCompare: "greater"
				}
			};
		});
	}
	boxesPipe() {
		return this.pipelines.get("boxes", () => {
			let e = this.device.createShaderModule({
				code: ne,
				label: "boxes"
			});
			return {
				label: "boxes",
				layout: "auto",
				vertex: {
					module: e,
					entryPoint: "vs"
				},
				fragment: {
					module: e,
					entryPoint: "fs",
					targets: [{ format: "rgba8unorm" }, { format: "rg32uint" }]
				},
				primitive: { topology: "line-list" },
				depthStencil: {
					format: "depth32float",
					depthWriteEnabled: !1,
					depthCompare: "greater-equal"
				}
			};
		});
	}
	composePipe() {
		return this.pipelines.get("compose", () => this.composeDesc(this.device.createShaderModule({
			code: fe(re, "post", this.hooks.post, this.composeAlpha).code,
			label: "compose"
		})));
	}
	layerPipe(e) {
		return this.building.has(tt[e][0]) && !this.pipelines.has(e) ? null : this.pipelines.get(e, () => {
			let [t, n, r, i] = tt[e], { code: a } = fe(n, t, this.hooks[t]);
			return this.layerDesc(e, this.layoutOf(t), this.device.createShaderModule({
				code: a,
				label: e
			}), r, i, !!this.blended[t]);
		});
	}
	layoutOf(e) {
		return e === "buildings" ? this.buildingPipeLayout : e === "vegetation" ? this.meshPipeLayout : e === "terrain" ? this.terrainPipeLayout : e === "roads" ? this.roadPipeLayout : this.waterPipeLayout;
	}
	layerDesc(e, t, n, r = "vs", i = "fs", a = !1) {
		let o = {
			srcFactor: "one",
			dstFactor: "one-minus-src-alpha"
		};
		return {
			label: e,
			layout: t,
			vertex: {
				module: n,
				entryPoint: r
			},
			fragment: {
				module: n,
				entryPoint: i,
				targets: a ? [{
					format: "rgba8unorm",
					blend: {
						color: o,
						alpha: o
					}
				}, {
					format: "rg32uint",
					writeMask: 0
				}] : [{ format: "rgba8unorm" }, { format: "rg32uint" }]
			},
			primitive: {
				topology: "triangle-list",
				cullMode: "none"
			},
			depthStencil: {
				format: "depth32float",
				depthWriteEnabled: !a,
				depthCompare: "greater"
			}
		};
	}
	composeDesc(e) {
		return {
			label: "compose",
			layout: this.device.createPipelineLayout({ bindGroupLayouts: [this.composeLayout] }),
			vertex: {
				module: e,
				entryPoint: "vs"
			},
			fragment: {
				module: e,
				entryPoint: "fs",
				targets: [{ format: this.format }]
			},
			primitive: { topology: "triangle-list" }
		};
	}
	setShader(e, t) {
		t?.trim() && this.building.add(e);
		let n = this.hookQueue.then(() => this.buildShader(e, t)).finally(() => {
			this.building.delete(e), this.pipelines.onReady?.();
		});
		return this.hookQueue = n.catch(() => void 0), n;
	}
	async buildShader(e, t) {
		let n = this.device, r = t?.trim() ? t : null;
		if (!r && !this.hooks[e]) return [];
		let i = this.hookSeq[e] = (this.hookSeq[e] ?? 0) + 1, a = ue(r);
		if (r && !(e === "post" ? a.post : a.surface || a.vertex)) return [{
			line: 0,
			column: 0,
			message: `Le shader doit définir ${e === "post" ? "« fn post(p: Pixel) -> vec3f »" : "« fn surface(s: Surface) -> vec3f » (ou vec4f) ou « fn vertex(v: Vertex) -> vec3f »"}.`
		}];
		let o = e !== "post" && a.alpha, s = et.some((t) => t === e ? o : this.blended[t]), c = e === "post" ? r : this.hooks.post, l = {
			buildings: [["mesh", M], ["mesh dither", N]],
			vegetation: [["trees", P], ["trees dither", F]],
			terrain: [["terrain", te]],
			roads: [["roads", L]],
			water: [["water", ie]],
			post: [["compose", re]]
		}, u = [];
		for (let [t, i] of l[e]) {
			let { code: a, line: o } = fe(i, e, r, e === "post" && s);
			n.pushErrorScope("validation");
			let c = n.createShaderModule({
				code: a,
				label: t
			}), l = await c.getCompilationInfo();
			n.popErrorScope();
			let d = l.messages.filter((e) => e.type === "error");
			if (d.length) return d.map((e) => ({
				line: Math.max(0, e.lineNum - o + 1),
				column: e.lineNum >= o ? e.linePos : 0,
				message: e.message
			}));
			u.push(c);
		}
		let d = (e) => n.createRenderPipelineAsync(e), f = (e, t, n, r = "vs", i = "fs") => d(this.layerDesc(e, t, n, r, i, o)), p;
		try {
			let t = e !== "post" && s !== this.composeAlpha ? await d(this.composeDesc(n.createShaderModule({
				code: fe(re, "post", c, s).code,
				label: "compose"
			}))) : null;
			if (e === "buildings" || e === "vegetation") {
				let t = e === "buildings" ? "mesh" : "trees", n = e === "buildings" ? this.buildingPipeLayout : this.meshPipeLayout, [r, i] = await Promise.all([f(t, n, u[0]), f(t + " dither", n, u[1])]);
				p = () => {
					this.pipelines.set(t, r), this.pipelines.set(`${t} dither`, i);
				};
			} else if (e === "terrain") {
				let e = await f("terrain", this.terrainPipeLayout, u[0]);
				p = () => this.pipelines.set("terrain", e);
			} else if (e === "roads") {
				let [e, t] = await Promise.all([f("roads", this.roadPipeLayout, u[0]), f("road junctions", this.roadPipeLayout, u[0], "vsJunction")]);
				p = () => {
					this.pipelines.set("roads", e), this.pipelines.set("road junctions", t);
				};
			} else if (e === "water") {
				let e = this.waterPipeLayout, t = e ? await Promise.all([f("water", e, u[0]), f("sea", e, u[0], "vs", "fsSea")]) : null;
				p = () => {
					["water", "sea"].forEach((e, n) => t ? this.pipelines.set(e, t[n]) : this.pipelines.drop(e));
				};
			} else {
				let e = await d(this.composeDesc(u[0]));
				p = () => this.pipelines.set("compose", e);
			}
			if (i !== this.hookSeq[e]) return [];
			t && this.pipelines.set("compose", t);
		} catch (e) {
			return [{
				line: 0,
				column: 0,
				message: e.message
			}];
		}
		return r ? this.hooks[e] = r : delete this.hooks[e], e !== "post" && (this.blended[e] = o, this.composeAlpha = s), p(), [];
	}
	get models() {
		return this.modelLayer ??= new Pe(this.device, this.pipelines, this.frameLayout);
	}
	get overlays() {
		return this.dataLayers ??= new be(this.device, this.pipelines, this.frameLayout, this.format);
	}
	getShader(e) {
		return this.hooks[e] ?? null;
	}
	objectPipe(e, t) {
		return (t < 1 ? this.layerPipe(`${e} dither`) : null) ?? this.layerPipe(e);
	}
	destroy() {
		this.onLost = void 0, this.picks.splice(0).forEach((e) => e.resolve({
			depth: 0,
			cls: 0,
			attr: 0,
			overlay: !1,
			object: -1,
			x: e.x,
			y: e.y,
			tag: null
		})), this.pipelines?.clear(), this.main?.context.unconfigure(), this.device?.destroy();
	}
	createTarget(e) {
		let t = e.getContext("webgpu");
		return t.configure({
			device: this.device,
			format: this.format,
			alphaMode: "opaque"
		}), {
			canvas: e,
			context: t,
			width: 1,
			height: 1,
			composeBuf: this.device.createBuffer({
				size: 208,
				usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
			})
		};
	}
	destroyTarget(e) {
		e.colorTex?.destroy(), e.dataTex?.destroy(), e.depthTex?.destroy(), e.aaTex?.destroy(), e.composeBuf.destroy(), e.context.unconfigure();
	}
	ensureBoxCap(e, t) {
		e <= this.boxCap || (this.boxCap = Math.max(e, this.boxCap * 2, 256), this.boxFrameBG ??= this.device.createBindGroup({
			layout: t.getBindGroupLayout(0),
			entries: [{
				binding: 0,
				resource: { buffer: this.frameBuf }
			}]
		}), this.boxBuf?.destroy(), this.boxBuf = this.device.createBuffer({
			size: this.boxCap * 48,
			usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
		}), this.boxBG = this.device.createBindGroup({
			layout: t.getBindGroupLayout(1),
			entries: [{
				binding: 0,
				resource: { buffer: this.boxBuf }
			}]
		}));
	}
	resize(e, t) {
		this.resizeTarget(this.main, e, t) && (this.last = null);
	}
	resizeTarget(e, t, n) {
		if (t = Math.max(1, Math.floor(t)), n = Math.max(1, Math.floor(n)), t === e.width && n === e.height && e.colorTex) return !1;
		e.width = t, e.height = n, e.canvas.width = t, e.canvas.height = n, e.colorTex?.destroy(), e.dataTex?.destroy(), e.depthTex?.destroy(), e.aaTex?.destroy(), e.aaTex = e.aaBG = void 0;
		let r = this.device, i = GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING;
		return e.colorTex = r.createTexture({
			size: [t, n],
			format: "rgba8unorm",
			usage: i
		}), e.dataTex = r.createTexture({
			size: [t, n],
			format: "rg32uint",
			usage: i | GPUTextureUsage.COPY_SRC
		}), e.depthTex = r.createTexture({
			size: [t, n],
			format: "depth32float",
			usage: GPUTextureUsage.RENDER_ATTACHMENT
		}), e.composeBG = r.createBindGroup({
			layout: this.composeLayout,
			entries: [
				{
					binding: 0,
					resource: { buffer: e.composeBuf }
				},
				{
					binding: 1,
					resource: e.colorTex.createView()
				},
				{
					binding: 2,
					resource: e.dataTex.createView()
				},
				{
					binding: 3,
					resource: this.sampler
				}
			]
		}), !0;
	}
	setRamp(e) {
		this.device.queue.writeTexture({ texture: this.rampTex }, e, { bytesPerRow: 1024 }, [256, 1]);
	}
	setClasses(e) {
		this.device.queue.writeTexture({ texture: this.classTex }, e, { bytesPerRow: 1024 }, [256, 1]);
	}
	uploadOrtho(e, t) {
		this.device.queue.copyExternalImageToTexture({ source: t }, {
			texture: this.orthoTex,
			origin: [
				0,
				0,
				e
			]
		}, [R, R]);
	}
	createTile(e) {
		let t = Math.max(16, e.byteLength), n = this.device.createBuffer({
			size: t,
			usage: GPUBufferUsage.STORAGE,
			mappedAtCreation: !0
		});
		new Uint32Array(n.getMappedRange()).set(e), n.unmap();
		let r = this.device.createBindGroup({
			layout: this.tileLayout,
			entries: [{
				binding: 0,
				resource: { buffer: n }
			}, {
				binding: 1,
				resource: {
					buffer: this.tileBuf,
					size: Ke
				}
			}]
		});
		return this.gpuBytes += t, {
			buffer: n,
			bindGroup: r,
			bytes: t
		};
	}
	destroyTile(e) {
		e.buffer.destroy(), this.gpuBytes -= e.bytes;
	}
	setMask(e) {
		this.device.queue.writeTexture({ texture: this.maskTex }, e, { bytesPerRow: 256 }, [256, 256]);
	}
	createTerrain(e) {
		let t = Math.max(16, e.byteLength), n = this.device.createBuffer({
			size: t,
			usage: GPUBufferUsage.STORAGE,
			mappedAtCreation: !0
		});
		new Uint32Array(n.getMappedRange()).set(e), n.unmap();
		let r = this.device.createBindGroup({
			layout: this.terrainLayout,
			entries: [{
				binding: 0,
				resource: { buffer: n }
			}, {
				binding: 1,
				resource: {
					buffer: this.terrainBuf,
					size: Ye
				}
			}]
		});
		return this.gpuBytes += t, {
			buffer: n,
			bindGroup: r,
			bytes: t
		};
	}
	destroyTerrain(e) {
		e.buffer.destroy(), this.gpuBytes -= e.bytes;
	}
	createMesh(e, t, n, r) {
		let i = Math.max(16, e.byteLength), a = this.device.createBuffer({
			size: i,
			usage: GPUBufferUsage.STORAGE,
			mappedAtCreation: !0
		});
		new Uint32Array(a.getMappedRange()).set(new Uint32Array(e.buffer, e.byteOffset, e.length)), a.unmap();
		let o = this.device.createBuffer({
			size: We,
			usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
		}), s, c = 0;
		n?.length && (c = n.byteLength, s = this.device.createBuffer({
			size: c,
			usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST,
			mappedAtCreation: !0
		}), new Uint32Array(s.getMappedRange()).set(n), s.unmap());
		let l = this.device.createBindGroup({
			layout: this.buildingLayout,
			entries: [
				{
					binding: 0,
					resource: { buffer: a }
				},
				{
					binding: 1,
					resource: { buffer: o }
				},
				{
					binding: 2,
					resource: { buffer: s ?? this.noObjects }
				},
				{
					binding: 3,
					resource: { buffer: this.stylesBuf }
				}
			]
		}), u, d = 0;
		t && (d = Math.max(16, t.byteLength), u = this.device.createBuffer({
			size: d,
			usage: GPUBufferUsage.INDEX,
			mappedAtCreation: !0
		}), new Uint32Array(u.getMappedRange()).set(t), u.unmap());
		let f, p = 0;
		r?.length && (p = r.byteLength, f = this.device.createBuffer({
			size: p,
			usage: GPUBufferUsage.VERTEX,
			mappedAtCreation: !0
		}), new Uint32Array(f.getMappedRange()).set(r), f.unmap());
		let m = i + d + c + p;
		return this.gpuBytes += m, {
			buffer: a,
			uniform: o,
			objects: s,
			bindGroup: l,
			vertices: e.length / 4,
			bytes: m,
			index: u,
			indices: t?.length,
			edges: f,
			edgeCount: r ? r.length / 2 : 0
		};
	}
	writeObject(e, t, n) {
		e.objects && this.device.queue.writeBuffer(e.objects, t * 8 * 4, n, t * 8, 2);
	}
	setBuildingStyles(e) {
		this.device.queue.writeBuffer(this.stylesBuf, 0, e);
	}
	destroyMesh(e) {
		e.buffer.destroy(), e.uniform.destroy(), e.objects?.destroy(), e.index?.destroy(), e.edges?.destroy(), this.gpuBytes -= e.bytes;
	}
	createTrees(e) {
		let t = Math.max(32, e.byteLength), n = this.device.createBuffer({
			size: t,
			usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST,
			mappedAtCreation: !0
		});
		new Uint32Array(n.getMappedRange()).set(e), n.unmap();
		let r = this.device.createBuffer({
			size: We,
			usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
		}), i = this.device.createBindGroup({
			layout: this.meshLayout,
			entries: [{
				binding: 0,
				resource: { buffer: n }
			}, {
				binding: 1,
				resource: { buffer: r }
			}]
		});
		return this.gpuBytes += t, {
			buffer: n,
			uniform: r,
			bindGroup: i,
			count: e.length / 8,
			bytes: t
		};
	}
	writeTree(e, t, n) {
		this.device.queue.writeBuffer(e.buffer, (8 * t + 6) * 4, n, 8 * t + 6, 1);
	}
	writeRoadPiece(e, t, n) {
		this.device.queue.writeBuffer(e.pieces, (4 * t + 3) * 4, n, 4 * t + 3, 1);
	}
	destroyTrees(e) {
		e.buffer.destroy(), e.uniform.destroy(), this.gpuBytes -= e.bytes;
	}
	createRoads(e) {
		let t = this.device, n = (e) => {
			let n = t.createBuffer({
				size: Math.max(32, e.byteLength),
				usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST,
				mappedAtCreation: !0
			});
			return new Uint32Array(n.getMappedRange()).set(e), n.unmap(), n;
		}, r = n(e.verts), i = n(e.pieces), a = t.createBuffer({
			size: Xe,
			usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
		}), o = (e) => t.createBindGroup({
			layout: this.roadLayout,
			entries: [
				{
					binding: 0,
					resource: { buffer: e }
				},
				{
					binding: 1,
					resource: { buffer: a }
				},
				{
					binding: 2,
					resource: { buffer: i }
				},
				{
					binding: 3,
					resource: { buffer: this.roadStyleBuf }
				}
			]
		}), s = r.size + i.size, c = e.verts.length / 8, l = {
			verts: r,
			pieces: i,
			uniform: a,
			bindGroup: o(r),
			segs: Math.max(0, c - 1),
			bridgeFirst: e.bridgeFirst,
			coarseEnd: e.coarseEnd,
			bridgeCoarseEnd: e.bridgeCoarseEnd,
			jcount: 0,
			jcoarse: 0,
			jsurfaces: 0,
			bytes: 0
		};
		if (e.jidx.length) {
			l.junctions = n(e.jverts);
			let r = Math.max(16, e.jidx.byteLength);
			l.jindex = t.createBuffer({
				size: r,
				usage: GPUBufferUsage.INDEX,
				mappedAtCreation: !0
			}), new Uint32Array(l.jindex.getMappedRange()).set(e.jidx), l.jindex.unmap(), l.jBindGroup = o(l.junctions), l.jcount = e.jidx.length, l.jcoarse = Math.min(e.jcoarse, e.jidx.length), l.jsurfaces = Math.min(e.jsurfaces, e.jidx.length), s += l.junctions.size + r;
		}
		return l.bytes = s, this.gpuBytes += s, l;
	}
	destroyRoads(e) {
		e.verts.destroy(), e.pieces.destroy(), e.uniform.destroy(), e.junctions?.destroy(), e.jindex?.destroy(), this.gpuBytes -= e.bytes;
	}
	waterSetup() {
		if (this.waterLayout) return this.waterLayout;
		let e = this.device;
		this.waterStyleBuf = e.createBuffer({
			size: $e,
			usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
		});
		let t = e.createBindGroupLayout({ entries: [
			{
				binding: 0,
				visibility: GPUShaderStage.VERTEX,
				buffer: { type: "read-only-storage" }
			},
			{
				binding: 1,
				visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
				buffer: { type: "uniform" }
			},
			{
				binding: 2,
				visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
				buffer: { type: "uniform" }
			}
		] });
		return this.waterPipeLayout = e.createPipelineLayout({ bindGroupLayouts: [this.frameLayout, t] }), this.waterLayout = t;
	}
	createWater(e, t) {
		let n = this.device, r = this.waterSetup(), i = n.createBuffer({
			size: Math.max(16, e.byteLength),
			usage: GPUBufferUsage.STORAGE,
			mappedAtCreation: !0
		});
		new Uint32Array(i.getMappedRange()).set(e), i.unmap();
		let a = n.createBuffer({
			size: Math.max(16, t.byteLength),
			usage: GPUBufferUsage.INDEX,
			mappedAtCreation: !0
		});
		new Uint32Array(a.getMappedRange()).set(t), a.unmap();
		let o = n.createBuffer({
			size: Qe,
			usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
		}), s = n.createBindGroup({
			layout: r,
			entries: [
				{
					binding: 0,
					resource: { buffer: i }
				},
				{
					binding: 1,
					resource: { buffer: o }
				},
				{
					binding: 2,
					resource: { buffer: this.waterStyleBuf }
				}
			]
		}), c = i.size + a.size;
		return this.gpuBytes += c, {
			buffer: i,
			index: a,
			uniform: o,
			bindGroup: s,
			count: t.length,
			bytes: c
		};
	}
	destroyWater(e) {
		e.buffer.destroy(), e.index.destroy(), e.uniform.destroy(), this.gpuBytes -= e.bytes;
	}
	writeWater(e, t) {
		let n = this.device, r = this.waterStyleF, i = this.waterStyleU;
		r[0] = e.color[0], r[1] = e.color[1], r[2] = e.color[2], r[3] = e.opacity, r[4] = e.pull[0], r[5] = e.pull[1], r[6] = e.pull[2], r[7] = e.pull[3], i[8] = e.filter, i[9] = 0, i[10] = 0, i[11] = 0, n.queue.writeBuffer(this.waterStyleBuf, 0, r);
		let a = this.waterScratch;
		for (let e of t) a[0] = e.offset[0], a[1] = e.offset[1], a[2] = e.offset[2], a[3] = 0, a[4] = e.originZ, a[5] = +!!e.sheet, a[6] = e.radiusFade?.[0] ?? 1e9, a[7] = e.radiusFade?.[1] ?? 2e9, n.queue.writeBuffer(e.gpu.uniform, 0, a);
	}
	pick(e, t) {
		return new Promise((n) => this.picks.push({
			x: e,
			y: t,
			resolve: n
		}));
	}
	get pendingPicks() {
		return this.picks.length > 0;
	}
	render(e, t = this.main) {
		let n = this.device, r = e.scale, i = t === this.main, a = this.composePipe();
		if (!t.colorTex || !a) return !1;
		let o = Math.max(1, Math.round(t.width * r)), s = Math.max(1, Math.round(t.height * r)), c = new Float32Array(this.frameData), l = new Uint32Array(this.frameData);
		c.set(e.view, 0), c.set(e.proj, 16), c[32] = o, c[33] = s, c[34] = e.projScale, c[35] = e.pointPx, c[36] = e.zRange[0], c[37] = e.zRange[1], l[38] = e.mode, c[39] = e.sizeScale, c[40] = e.intensityGamma, c[41] = e.intensityGain, l[42] = 9, c[43] = e.time, c.set(e.ortho, 44), c[80] = e.appearPx;
		let u = e.focus;
		c.set(u ? [
			u.min[0],
			u.min[1],
			u.size[0],
			u.size[1]
		] : [
			0,
			0,
			0,
			0
		], 84), c.set(u ? [
			u.highlight,
			+!!u.hide,
			u.dim,
			+(u.target === "vegetation")
		] : [
			0,
			0,
			0,
			0
		], 88), c.set(e.orthoGrade ?? [
			0,
			1,
			1,
			1
		], 92), c.set([...e.orthoEdges ?? [
			0,
			0,
			0
		], 0], 96);
		let d = e.camera ?? [
			0,
			0,
			0
		];
		c.set([
			e.carte?.outline ?? 0,
			d[2],
			(d[0] % 1024 + 1024) % 1024,
			(d[1] % 1024 + 1024) % 1024
		], 100), e.carte && c.set(e.carte.palette.subarray(0, 76), 104);
		let f = e.lod1 ?? ze;
		c.set(f.length === ze.length ? f : ze, 180), n.queue.writeBuffer(this.frameBuf, 0, this.frameData);
		let p = Math.min(e.draws.length, qe), m = new Float32Array(this.tileData);
		for (let t = 0; t < p; t++) {
			let n = e.draws[t], r = t * Ge / 4;
			m[r] = n.offset[0], m[r + 1] = n.offset[1], m[r + 2] = n.offset[2], m[r + 3] = n.pointSizeM, m[r + 4] = n.step[0], m[r + 5] = n.step[1], m[r + 6] = n.step[2], m[r + 7] = n.minZ, m[r + 8] = n.color[0], m[r + 9] = n.color[1], m[r + 10] = n.color[2], m[r + 11] = n.fade, m[r + 12] = n.alpha, m[r + 13] = n.labels ? 2 : +!!n.object;
		}
		p && n.queue.writeBuffer(this.tileBuf, 0, this.tileData, 0, p * Ge);
		let h = e.terrain ?? [], g = Math.min(h.length, Je), _ = new Float32Array(this.terrainData);
		for (let e = 0; e < g; e++) {
			let t = h[e], n = e * Ge / 4;
			_[n] = t.offset[0], _[n + 1] = t.offset[1], _[n + 2] = t.offset[2], _[n + 3] = t.cell, _[n + 4] = t.zStep, _[n + 5] = t.grid, _[n + 6] = t.skirt, _[n + 7] = t.fade, _[n + 8] = t.zMin, _[n + 9] = t.alpha, _[n + 10] = 0, _[n + 11] = 0;
		}
		g && n.queue.writeBuffer(this.terrainBuf, 0, this.terrainData, 0, g * Ge);
		let v = e.boxes.length ? this.boxesPipe() : null;
		if (v) {
			this.ensureBoxCap(e.boxes.length, v);
			let t = new Float32Array(e.boxes.length * 12);
			e.boxes.forEach((e, n) => {
				t.set(e.min, n * 12), t.set(e.size, n * 12 + 4), t.set(e.color, n * 12 + 8);
			}), n.queue.writeBuffer(this.boxBuf, 0, t);
		}
		let y = e.meshes ?? [];
		for (let e of y) n.queue.writeBuffer(e.gpu.uniform, 0, this.meshUniform(e.offset, e.mode, e.roof, e.wall, e.photo ?? 1, +!!e.ground, e.cls ?? 6, 0, e.objects && e.gpu.objects ? 1 : 0, e.radiusFade));
		let b = e.trees ?? [];
		for (let e of b) n.queue.writeBuffer(e.gpu.uniform, 0, this.meshUniform(e.offset, e.mode, e.crown, e.trunk, e.photo ?? 1, 0, 5, +!!e.coarse, 0, e.radiusFade));
		let x = e.roads ?? [];
		if (x.length && e.roadStyle) {
			let t = e.roadStyle, r = new Float32Array(this.roadStyleData), i = new Uint32Array(this.roadStyleData);
			r.set([
				...t.asphalt,
				t.photo,
				...t.stone,
				t.wear,
				...t.marking,
				t.opacity
			], 0), i.set([
				t.natures,
				t.flags,
				t.maxImportance,
				t.markings
			], 12), r.set([
				...t.fade,
				...t.pull,
				...t.bound,
				...t.cycle,
				0
			], 16), n.queue.writeBuffer(this.roadStyleBuf, 0, this.roadStyleData);
			for (let e of x) {
				let t = /* @__PURE__ */ new Float32Array(12);
				t.set([
					...e.offset,
					+!!e.coarse,
					e.originZ,
					e.maxImportance,
					...e.noise,
					e.lag,
					...e.radiusFade
				]), n.queue.writeBuffer(e.gpu.uniform, 0, t);
			}
		}
		let S = e.water ?? [], C = S.length > 0 && !!e.waterStyle;
		C && this.writeWater(e.waterStyle, S);
		let w = e.compose, T = this.composeData;
		T.set([
			...w.right,
			w.tanX,
			...w.up,
			w.tanY,
			...w.fwd,
			w.camZ
		], 0), T.set([...w.zenith, w.ground], 12), T.set([...w.horizon, w.flat], 16), T.set([...w.horizon, w.fogDensity], 20), T.set([
			w.edl,
			w.edlRadius,
			w.contourInterval,
			w.contourOpacity
		], 24), T.set([
			t.width,
			t.height,
			r,
			+!!w.sky
		], 28), T.set([
			e.appearPx,
			w.exposure ?? 1,
			e.time % 3600,
			0
		], 32);
		let E = w.fogEnd ?? 0;
		T.set([
			w.fogStart ?? .5,
			E,
			w.fogHeight ?? 0,
			0
		], 36);
		let D = e.camera ?? [
			0,
			0,
			0
		];
		T.set([
			(D[0] % 1024 + 1024) % 1024,
			(D[1] % 1024 + 1024) % 1024,
			0,
			0
		], 40);
		let O = w.retro ?? [
			1,
			0,
			0,
			0,
			0,
			0,
			0,
			0
		];
		for (let e = 0; e < 8; e++) T[44 + e] = O[e] ?? 0;
		n.queue.writeBuffer(t.composeBuf, 0, T);
		let k = e.overlays;
		k && this.overlays.write(k);
		let j = n.createCommandEncoder(), M = j.beginRenderPass({
			colorAttachments: [{
				view: t.colorTex.createView(),
				loadOp: "clear",
				storeOp: "store",
				clearValue: [
					0,
					0,
					0,
					0
				]
			}, {
				view: t.dataTex.createView(),
				loadOp: "clear",
				storeOp: "store",
				clearValue: [
					0,
					0,
					0,
					0
				]
			}],
			depthStencilAttachment: {
				view: t.depthTex.createView(),
				depthLoadOp: "clear",
				depthStoreOp: "discard",
				depthClearValue: 0
			}
		});
		M.setViewport(0, 0, o, s, 0, 1), M.setScissorRect(0, 0, o, s);
		let N = [0], P = [
			["terrain", () => {
				let e = g ? this.layerPipe("terrain") : null;
				if (e) {
					M.setPipeline(e), M.setBindGroup(0, this.frameBG);
					for (let e = 0; e < g; e++) {
						let t = h[e];
						N[0] = e * Ge, M.setBindGroup(1, t.gpu.bindGroup, N), M.draw(6 * t.grid * t.grid + 24 * t.grid);
					}
				}
			}],
			["roads", () => {
				let t = x.length && e.roadStyle ? this.layerPipe("roads") : null, n = t && this.layerPipe("road junctions");
				if (t && n) {
					M.setPipeline(t), M.setBindGroup(0, this.frameBG);
					for (let e of x) {
						let t = e.gpu;
						if (t.segs) {
							if (M.setBindGroup(1, t.bindGroup), e.coarse) {
								let e = Math.min(t.coarseEnd, t.segs), n = Math.min(t.bridgeCoarseEnd, t.segs) - t.bridgeFirst;
								e && M.draw(ee[1], e), n > 0 && M.draw(ee[1], n, 0, t.bridgeFirst);
							} else {
								let n = Math.min(t.bridgeFirst, t.segs);
								n && M.draw(ee[+!e.skirts], n), t.segs > t.bridgeFirst && M.draw(ee[2], t.segs - t.bridgeFirst, 0, t.bridgeFirst);
							}
						}
					}
					M.setPipeline(n);
					for (let e of x) {
						let t = e.gpu, n = e.coarse ? t.jcoarse : e.skirts ? t.jcount : t.jsurfaces;
						n && (M.setBindGroup(1, t.jBindGroup), M.setIndexBuffer(t.jindex, "uint32"), M.drawIndexed(n));
					}
				}
			}],
			["buildings", () => {
				if (y.length) {
					M.setBindGroup(0, this.frameBG);
					let e = f[11];
					for (let t of [!1, !0]) {
						let n = !1, r;
						for (let i of y) if (!(e >= 1 && !!i.radiusFade !== t)) {
							if (e < 1 && t) break;
							if (!n) {
								if (!(r = this.objectPipe("mesh", t ? 0 : e))) break;
								M.setPipeline(r), n = !0;
							}
							M.setBindGroup(1, i.gpu.bindGroup), i.gpu.index ? (M.setIndexBuffer(i.gpu.index, "uint32"), M.drawIndexed(i.gpu.indices)) : M.draw(i.gpu.vertices);
						}
					}
				}
			}],
			["vegetation", () => {
				let e = b.length ? this.objectPipe("trees", f[16]) : null;
				if (e) {
					M.setPipeline(e), M.setBindGroup(0, this.frameBG);
					for (let e of b) M.setBindGroup(1, e.gpu.bindGroup), M.draw(A[+!!e.coarse], e.gpu.count);
				}
			}],
			["water", () => {
				if (C) {
					let e = null, t = null;
					M.setBindGroup(0, this.frameBG);
					for (let n of S) {
						let r = n.count ?? n.gpu.count;
						r && (!!n.sheet !== e && (e = !!n.sheet, (t = this.layerPipe(e ? "sea" : "water")) && M.setPipeline(t)), t && (M.setBindGroup(1, n.gpu.bindGroup), M.setIndexBuffer(n.gpu.index, "uint32"), M.drawIndexed(r)));
					}
				}
			}]
		];
		for (let [t, n] of P) {
			let r = t === "buildings" && p ? this.pointsPipe() : null;
			if (r) {
				M.setPipeline(r), M.setBindGroup(0, this.frameBG);
				for (let t = 0; t < p; t++) {
					let n = e.draws[t];
					N[0] = t * Ge, M.setBindGroup(1, n.gpu.bindGroup, N), M.draw(3 * n.n);
				}
			}
			this.blended[t] || n();
		}
		if (this.composeAlpha) for (let [e, t] of P) this.blended[e] && t();
		e.models && this.models.draw(M, this.frameBG, e.models), v && (M.setPipeline(v), M.setBindGroup(0, this.boxFrameBG), M.setBindGroup(1, this.boxBG), M.draw(24, e.boxes.length)), M.end(), k?.draped.length && this.overlays.drawDraped(j, t.colorTex, t.dataTex, t.depthTex, this.frameBG, o, s, k.draped);
		let F = e.antialias ? this.fxaaPipe() : null, I = F ? this.fxaaInput(t, F) : void 0;
		if (I) {
			let e = j.beginRenderPass({ colorAttachments: [{
				view: t.aaTex.createView(),
				loadOp: "clear",
				storeOp: "store",
				clearValue: [
					0,
					0,
					0,
					1
				]
			}] });
			e.setPipeline(a), e.setBindGroup(0, t.composeBG), e.draw(3), e.end();
		}
		let L = j.beginRenderPass({ colorAttachments: [{
			view: t.context.getCurrentTexture().createView(),
			loadOp: "clear",
			storeOp: "store",
			clearValue: [
				0,
				0,
				0,
				1
			]
		}] });
		L.setPipeline(I ? F : a), L.setBindGroup(0, I ?? t.composeBG), L.draw(3), e.edges && y.length && this.drawEdges(L, e, t, o, s, y), k?.mask && this.overlays.drawMask(L, t.dataTex, this.frameBG, k.mask), k?.markers.length && this.overlays.drawMarkers(L, t.dataTex, this.frameBG, k.markers), e.route?.count && this.drawRoute(L, e, t, o, s), e.labels?.count && this.drawLabels(L, e, t, o, s), L.end();
		let te;
		if (i && (this.last = {
			s: r,
			vw: o,
			vh: s
		}, te = this.encodePicks(j)), n.queue.submit([j.finish()]), !this.timing && i) {
			this.timing = !0;
			let e = performance.now();
			n.queue.onSubmittedWorkDone().then(() => {
				this.gpuMs = this.gpuMs ? this.gpuMs * .8 + (performance.now() - e) * .2 : performance.now() - e, this.timing = !1;
			});
		}
		return te?.(), !0;
	}
	fxaaPipe() {
		return this.pipelines.get("fxaa", () => {
			let e = this.device.createShaderModule({
				code: Ie,
				label: "fxaa"
			});
			return {
				label: "fxaa",
				layout: "auto",
				vertex: {
					module: e,
					entryPoint: "vs"
				},
				fragment: {
					module: e,
					entryPoint: "fs",
					targets: [{ format: this.format }]
				},
				primitive: { topology: "triangle-list" }
			};
		});
	}
	fxaaInput(e, t) {
		let n = this.device;
		return e.aaTex || (e.aaTex = n.createTexture({
			size: [e.width, e.height],
			format: this.format,
			usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
		}), e.aaBG = n.createBindGroup({
			layout: t.getBindGroupLayout(0),
			entries: [{
				binding: 0,
				resource: e.aaTex.createView()
			}, {
				binding: 1,
				resource: this.sampler
			}]
		})), e.aaBG;
	}
	drawEdges(e, t, n, r, i, a) {
		let o = this.device, s = t.edges;
		this.edgeLayout ||= (this.edgeUniform = o.createBuffer({
			size: ot,
			usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
		}), o.createBindGroupLayout({ entries: [{
			binding: 0,
			visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
			buffer: { type: "uniform" }
		}, {
			binding: 1,
			visibility: GPUShaderStage.FRAGMENT,
			texture: { sampleType: "uint" }
		}] }));
		let c = this.pipelines.get("edges", () => {
			let e = o.createShaderModule({
				code: se,
				label: "edges"
			}), t = {
				srcFactor: "one",
				dstFactor: "one-minus-src-alpha",
				operation: "add"
			};
			return {
				label: "edges",
				layout: o.createPipelineLayout({ bindGroupLayouts: [
					this.frameLayout,
					this.buildingLayout,
					this.edgeLayout
				] }),
				vertex: {
					module: e,
					entryPoint: "vs",
					buffers: [{
						arrayStride: 8,
						stepMode: "instance",
						attributes: [{
							shaderLocation: 0,
							offset: 0,
							format: "uint32x2"
						}]
					}]
				},
				fragment: {
					module: e,
					entryPoint: "fs",
					targets: [{
						format: this.format,
						blend: {
							color: t,
							alpha: t
						}
					}]
				},
				primitive: { topology: "triangle-list" }
			};
		});
		if (!c) return;
		this.edgeBGFor !== n.dataTex && (this.edgeBGFor = n.dataTex, this.edgeBG = o.createBindGroup({
			layout: this.edgeLayout,
			entries: [{
				binding: 0,
				resource: { buffer: this.edgeUniform }
			}, {
				binding: 1,
				resource: n.dataTex.createView()
			}]
		}));
		let l = this.edgeData;
		l.set([
			n.width,
			n.height,
			r,
			i
		], 0), l.set(s.color, 4), l.set([
			Math.abs(t.proj[5]) * n.height / 2,
			s.width / 2,
			s.fade[0],
			s.fade[1]
		], 8), l.set([
			s.parts,
			(t.lod1 ?? ze)[11],
			0,
			0
		], 12), o.queue.writeBuffer(this.edgeUniform, 0, l), e.setPipeline(c), e.setBindGroup(0, this.frameBG), e.setBindGroup(2, this.edgeBG);
		for (let t of a) t.gpu.edges && t.gpu.edgeCount && (e.setBindGroup(1, t.gpu.bindGroup), e.setVertexBuffer(0, t.gpu.edges), e.draw(6, t.gpu.edgeCount));
	}
	drawRoute(e, t, n, r, i) {
		let a = this.device, o = t.route, s = this.pipelines.get("route", () => {
			let e = a.createShaderModule({
				code: oe,
				label: "route"
			}), t = {
				srcFactor: "one",
				dstFactor: "one-minus-src-alpha",
				operation: "add"
			};
			return {
				label: "route",
				layout: "auto",
				vertex: {
					module: e,
					entryPoint: "vs",
					buffers: [{
						arrayStride: 48,
						stepMode: "instance",
						attributes: [
							{
								shaderLocation: 0,
								offset: 0,
								format: "float32x4"
							},
							{
								shaderLocation: 1,
								offset: 16,
								format: "float32x4"
							},
							{
								shaderLocation: 2,
								offset: 32,
								format: "unorm8x4"
							},
							{
								shaderLocation: 3,
								offset: 36,
								format: "unorm8x4"
							},
							{
								shaderLocation: 4,
								offset: 40,
								format: "float32x2"
							}
						]
					}]
				},
				fragment: {
					module: e,
					entryPoint: "fs",
					targets: [{
						format: this.format,
						blend: {
							color: t,
							alpha: t
						}
					}]
				},
				primitive: {
					topology: "triangle-list",
					cullMode: "front"
				}
			};
		});
		if (!s) return;
		for (; this.routeUniforms.length < 2;) this.routeUniforms.push(a.createBuffer({
			size: this.routeData.byteLength,
			usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
		}));
		this.routeBGFor !== n.dataTex && (this.routeBGFor = n.dataTex, this.routeBGs = this.routeUniforms.map((e) => a.createBindGroup({
			layout: s.getBindGroupLayout(0),
			entries: [{
				binding: 0,
				resource: { buffer: e }
			}, {
				binding: 1,
				resource: n.dataTex.createView()
			}]
		})));
		let c = o.count * 48;
		(!this.routeBuf || this.routeCap < c) && (this.routeBuf?.destroy(), this.routeCap = Math.max(c, this.routeCap * 2, 16384), this.routeBuf = a.createBuffer({
			size: this.routeCap,
			usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
		}), this.routeVersion = -1), this.routeVersion !== o.version && (this.routeVersion = o.version, a.queue.writeBuffer(this.routeBuf, 0, o.data, 0, c));
		let l = this.routeData;
		l.set(t.view, 0), l.set(t.proj, 16), l.set([
			o.offset[0],
			o.offset[1],
			o.offset[2],
			0
		], 32), l.set([
			n.width,
			n.height,
			r,
			i
		], 36);
		let u = Math.abs(t.proj[5]) * n.height / 2, d = o.casingPx > 0;
		l.set([
			u,
			o.casingPx,
			o.pxScale,
			o.opacity
		], 40), a.queue.writeBuffer(this.routeUniforms[0], 0, l), l[41] = 0, a.queue.writeBuffer(this.routeUniforms[1], 0, l), e.setPipeline(s), e.setVertexBuffer(0, this.routeBuf);
		for (let [t, n] of [[0, o.lines], [o.lines, o.count - o.lines]]) if (!(n <= 0)) for (let r = +!d; r < 2; r++) e.setBindGroup(0, this.routeBGs[r]), e.draw(36, n, 0, t);
	}
	drawLabels(e, t, n, r, i) {
		let a = this.device, o = t.labels, s = this.pipelines.get("labels", () => {
			let e = a.createShaderModule({
				code: ae,
				label: "labels"
			}), t = {
				srcFactor: "one",
				dstFactor: "one-minus-src-alpha",
				operation: "add"
			};
			return {
				label: "labels",
				layout: "auto",
				vertex: {
					module: e,
					entryPoint: "vs",
					buffers: [{
						arrayStride: 44,
						attributes: [
							{
								shaderLocation: 0,
								offset: 0,
								format: "float32x3"
							},
							{
								shaderLocation: 1,
								offset: 12,
								format: "float32x2"
							},
							{
								shaderLocation: 2,
								offset: 20,
								format: "float32x2"
							},
							{
								shaderLocation: 3,
								offset: 28,
								format: "unorm8x4"
							},
							{
								shaderLocation: 4,
								offset: 32,
								format: "unorm8x4"
							},
							{
								shaderLocation: 5,
								offset: 36,
								format: "float32x2"
							}
						]
					}]
				},
				fragment: {
					module: e,
					entryPoint: "fs",
					targets: [{
						format: this.format,
						blend: {
							color: t,
							alpha: t
						}
					}]
				},
				primitive: { topology: "triangle-list" }
			};
		});
		if (!s) return;
		this.labelUniform ??= a.createBuffer({
			size: this.labelData.byteLength,
			usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
		});
		let c = o.atlas.width, l = o.atlas.height, u = !1;
		this.labelAtlas && this.labelAtlas.width === c && this.labelAtlas.height === l || (this.labelAtlas?.destroy(), this.labelAtlas = a.createTexture({
			size: [c, l],
			format: "rgba8unorm",
			usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT
		}), this.labelBGFor = null, u = !0);
		let d = u ? [
			0,
			0,
			c,
			l
		] : o.dirty;
		d && d[2] > 0 && d[3] > 0 && a.queue.copyExternalImageToTexture({
			source: o.atlas,
			origin: [d[0], d[1]]
		}, {
			texture: this.labelAtlas,
			origin: [d[0], d[1]],
			premultipliedAlpha: !0
		}, [d[2], d[3]]), this.labelBGFor !== n.dataTex && (this.labelBGFor = n.dataTex, this.labelBG = a.createBindGroup({
			layout: s.getBindGroupLayout(0),
			entries: [
				{
					binding: 0,
					resource: { buffer: this.labelUniform }
				},
				{
					binding: 1,
					resource: this.labelAtlas.createView()
				},
				{
					binding: 2,
					resource: this.sampler
				},
				{
					binding: 3,
					resource: n.dataTex.createView()
				}
			]
		}));
		let f = o.count * 11 * 4;
		(!this.labelBuf || this.labelCap < f) && (this.labelBuf?.destroy(), this.labelCap = Math.max(f, this.labelCap * 2, 65536), this.labelBuf = a.createBuffer({
			size: this.labelCap,
			usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
		}), this.labelVersion = -1), this.labelVersion !== o.version && (this.labelVersion = o.version, a.queue.writeBuffer(this.labelBuf, 0, o.verts.buffer, o.verts.byteOffset, f));
		let p = this.labelData;
		p.set(t.view, 0), p.set(t.proj, 16), p.set([
			o.offset[0],
			o.offset[1],
			o.offset[2],
			0
		], 32), p.set([
			n.width,
			n.height,
			r,
			i
		], 36), p.set([
			c,
			l,
			2.5,
			0
		], 40), a.queue.writeBuffer(this.labelUniform, 0, p), e.setPipeline(s), e.setBindGroup(0, this.labelBG), e.setVertexBuffer(0, this.labelBuf), e.draw(o.count);
	}
	meshUniform(e, t, n, r, i, a, o, s, c, l) {
		let u = this.meshScratch;
		return u[0] = e[0], u[1] = e[1], u[2] = e[2], u[3] = t, u[4] = n[0], u[5] = n[1], u[6] = n[2], u[7] = 1, u[8] = r[0], u[9] = r[1], u[10] = r[2], u[11] = i, u[12] = a, u[13] = o, u[14] = s, u[15] = c, u[16] = l?.[0] ?? 1e9, u[17] = l?.[1] ?? 2e9, u[18] = l?.[2] ?? 1, u[19] = 0, u;
	}
	flushPicks() {
		if (!this.picks.length || !this.last) return;
		let e = this.device.createCommandEncoder(), t = this.encodePicks(e);
		this.device.queue.submit([e.finish()]), t?.();
	}
	encodePicks(e) {
		if (!this.picks.length || !this.last || !this.pickBuf.length) return;
		let { s: t, vw: n, vh: r } = this.last, i = this.frameTag, a = this.pickBuf.pop(), o = this.picks.splice(0, 2), s = o.map((i, o) => {
			let s = Math.min(n - it, Math.max(0, Math.floor(i.x * t) - rt)), c = Math.min(r - it, Math.max(0, Math.floor(i.y * t) - rt));
			return e.copyTextureToBuffer({
				texture: this.main.dataTex,
				origin: [Math.max(0, s), Math.max(0, c)]
			}, {
				buffer: a,
				offset: o * at,
				bytesPerRow: 256
			}, [Math.min(it, n), Math.min(it, r)]), [Math.max(0, s), Math.max(0, c)];
		});
		return () => {
			let e = (e) => e.resolve({
				depth: 0,
				cls: 0,
				attr: 0,
				overlay: !1,
				object: -1,
				x: e.x,
				y: e.y,
				tag: i
			});
			a.mapAsync(GPUMapMode.READ).then(() => {
				let n = new Uint32Array(a.getMappedRange().slice(0));
				a.unmap(), this.pickBuf.push(a);
				let r = new Float32Array(n.buffer);
				o.forEach((a, o) => {
					let c = a.x * t - s[o][0], l = a.y * t - s[o][1], u = -1, d = Infinity;
					for (let e = 0; e < it; e++) for (let t = 0; t < it; t++) {
						let r = (o * at + e * 256) / 4 + t * 2;
						if (!n[r]) continue;
						let i = (t + .5 - c) ** 2 + (e + .5 - l) ** 2;
						i < d && (d = i, u = r);
					}
					if (u < 0) return e(a);
					let f = u % 64 / 2, p = Math.floor((u - o * at / 4) / 64), m = n[u + 1], h = m & 2147483648 ? m >> 8 & 255 | (m >>> 25 & 63) << 8 : -1;
					a.resolve({
						depth: r[u],
						cls: m & 255,
						attr: h < 0 ? m >> 8 & 255 : 0,
						overlay: !!(m & 16777216),
						object: h,
						x: (s[o][0] + f + .5) / t,
						y: (s[o][1] + p + .5) / t,
						tag: i
					});
				});
			}, () => {
				this.pickBuf.push(a), o.forEach(e);
			});
		};
	}
}, ct = 6e6, lt = 2048e3, ut = [
	4e4,
	603e4,
	125e4,
	712e4
], dt = {
	1: 4,
	4: 24,
	8: 40,
	12: 48
}, ft = 400, pt = 6, mt = 3e4, ht = 130, gt = 180, _t = 40, vt = 2048, yt = [
	"city",
	"city",
	"district",
	"hamlet",
	"nature",
	"relief",
	"water",
	"poi"
], bt = .4, xt = 3, St = [3, .03], Ct = [
	"main",
	"street",
	"minor"
], wt = (e) => lt / 2 ** e;
function Tt(e, t, n) {
	let r = /^#[0-9a-f]{6}$/i.test(e) ? e : n, i = parseInt(r.slice(1), 16), a = Math.round(Math.min(1, Math.max(0, t)) * 255);
	return (i >> 16 & 255 | (i >> 8 & 255) << 8 | (i & 255) << 16 | a << 24) >>> 0;
}
function Et(e) {
	let t = new DataView(e), n = new Uint8Array(e);
	if (e.byteLength < 48 || t.getUint32(0, !0) !== 827149892) throw Error("not a DNM1 tile");
	let r = t.getFloat64(16, !0), i = t.getFloat64(24, !0), a = t.getUint32(32, !0), o = t.getUint32(36, !0), s = t.getUint32(40, !0), c = 48 + 20 * a, l = c + 8 * o, u = l + 12 * s, d = new TextDecoder(), f = (e) => {
		let t = d.decode(n.subarray(u, u + e));
		return u += e, t;
	}, p = [];
	for (let e = 0; e < a; e++) {
		let a = 48 + 20 * e;
		p.push({
			x: r + t.getFloat32(a, !0),
			y: i + t.getFloat32(a + 4, !0),
			z: t.getFloat32(a + 8, !0),
			kind: n[a + 12],
			rank: n[a + 13],
			population: t.getUint32(a + 16, !0),
			name: f(t.getUint16(a + 14, !0))
		});
	}
	let m = [], h = l;
	for (let e = 0; e < o; e++) {
		let a = c + 8 * e, o = t.getUint16(a, !0), s = new Float64Array(3 * o);
		for (let e = 0; e < o; e++, h += 12) s[3 * e] = r + t.getFloat32(h, !0), s[3 * e + 1] = i + t.getFloat32(h + 4, !0), s[3 * e + 2] = t.getFloat32(h + 8, !0);
		m.push({
			name: f(t.getUint16(a + 2, !0)),
			cls: n[a + 4],
			length: t.getUint16(a + 6, !0),
			pts: s
		});
	}
	return {
		places: p,
		streets: m
	};
}
function Dt(e) {
	let t = e.slice(), n = [], r = (e, t, n, r) => Math.abs(e[3 * t] - n[3 * r]) < 1 && Math.abs(e[3 * t + 1] - n[3 * r + 1]) < 1, i = (e) => {
		let t = new Float64Array(e.length), n = e.length / 3;
		for (let r = 0; r < n; r++) t.set(e.subarray(3 * (n - 1 - r), 3 * (n - r)), 3 * r);
		return t;
	}, a = (e, t) => {
		let n = new Float64Array(e.length + t.length - 3);
		return n.set(e), n.set(t.subarray(3), e.length), n;
	};
	for (; t.length;) {
		let e = t.pop();
		for (let n = !0; n;) {
			n = !1;
			for (let o = 0; o < t.length; o++) {
				let s = t[o], c = e.length / 3 - 1, l = s.length / 3 - 1, u = null;
				if (r(e, c, s, 0) ? u = a(e, s) : r(e, c, s, l) ? u = a(e, i(s)) : r(e, 0, s, l) ? u = a(s, e) : r(e, 0, s, 0) && (u = a(i(s), e)), u) {
					e = u, t.splice(o, 1), n = !0;
					break;
				}
			}
		}
		n.push(e);
	}
	return n;
}
function Ot(e, t) {
	return e === "city" ? t >= 2e5 ? 21 : t >= 5e4 ? 18.5 : t >= 1e4 ? 16 : t >= 2e3 ? 14 : 13 : e === "district" ? 12.5 : e === "poi" ? 11.5 : 12;
}
function kt(e, t) {
	switch (e) {
		case "city": return 10 ** ((62 - t) / 15);
		case "district": return 22;
		case "hamlet": return t <= 114 ? 9 : 5;
		case "relief": return t <= 104 ? 45 : 8;
		case "water": return t <= 108 ? 30 : 5;
		case "nature": return 6;
		default: return 1.3;
	}
}
var At = class {
	scale;
	family;
	weight;
	halo;
	canvas;
	ctx;
	entries = /* @__PURE__ */ new Map();
	px = 2;
	py = 2;
	shelf = 0;
	dirty = null;
	drawn = 0;
	full = !1;
	constructor(e, t, n, r) {
		this.scale = e, this.family = t, this.weight = n, this.halo = r, this.canvas = document.createElement("canvas"), this.canvas.width = this.canvas.height = vt, this.ctx = this.canvas.getContext("2d"), this.dirty = [
			0,
			0,
			vt,
			vt
		];
	}
	get(e, t, n, r, i) {
		let a = `${t}|${+!!n}${+!!r}${+!!i}|${e}`, o = this.entries.get(a);
		if (o) return o;
		if (this.drawn >= _t || this.full) return null;
		let s = this.ctx, c = this.scale, l = r ? Math.min(900, Math.max(600, this.weight + 200)) : this.weight;
		s.font = `${n ? "italic " : ""}${l} ${t * c}px ${this.family}`, s.letterSpacing = i ? `${(t * c * .08).toFixed(2)}px` : "0px";
		let u = Math.ceil(this.halo * c) + 2, d = Math.min(2044, Math.ceil(s.measureText(e).width) + 2 * u), f = Math.ceil(t * c * 1.32) + 2 * u;
		if (this.px + d + 2 > vt && (this.px = 2, this.py += this.shelf + 2, this.shelf = 0), this.py + f + 2 > vt) return this.full = !0, null;
		let p = this.px, m = this.py;
		s.textBaseline = "middle", s.textAlign = "left", s.lineJoin = "round", this.halo > 0 && (s.strokeStyle = "#00ff00", s.lineWidth = 2 * this.halo * c, s.strokeText(e, p + u, m + f / 2)), s.fillStyle = "#ff0000", s.fillText(e, p + u, m + f / 2), this.px += d + 2, this.shelf = Math.max(this.shelf, f), this.drawn++;
		let h = this.dirty;
		this.dirty = h ? [
			Math.min(h[0], p),
			Math.min(h[1], m),
			Math.max(h[0] + h[2], p + d) - Math.min(h[0], p),
			Math.max(h[1] + h[3], m + f) - Math.min(h[1], m)
		] : [
			p,
			m,
			d,
			f
		];
		let g = {
			x: p,
			y: m,
			w: d,
			h: f,
			cw: d / c,
			ch: f / c
		};
		return this.entries.set(a, g), g;
	}
}, jt = class {
	api;
	onUpdate;
	animating = !1;
	drawn = 0;
	pending = 0;
	mode = "hidden";
	kinds = /* @__PURE__ */ new Set();
	style = {
		font: "system-ui, sans-serif",
		weight: 500,
		size: 1,
		uppercase: !1,
		halo: 1.5,
		density: .5,
		opacity: 1,
		color: "#ffffff",
		street: "#ffffff",
		nature: "#d9f2c9",
		water: "#cfe6ff",
		haloColor: "#15181c"
	};
	atlas = null;
	atlasKey = "";
	tiles = /* @__PURE__ */ new Map();
	loading = 0;
	wantedKey = "";
	wanted = [];
	tilesVersion = 0;
	candsFor = "";
	cands = [];
	shown = /* @__PURE__ */ new Map();
	lastPlace = 0;
	lastTick = 0;
	placedFor = "";
	origin = [
		0,
		0,
		0
	];
	verts = /* @__PURE__ */ new Float32Array(16896);
	u32 = new Uint32Array(this.verts.buffer);
	count = 0;
	version = 0;
	dead = !1;
	view = null;
	page = [];
	pageStyle = {
		size: 13,
		color: "",
		haloColor: "",
		bold: !0
	};
	constructor(e) {
		this.api = e;
	}
	setStyle(e, t) {
		let n = this.style;
		this.mode = e.labels === "2d" || e.labels === "3d" ? e.labels : "hidden", this.kinds = new Set(Array.isArray(e.labelKinds) ? e.labelKinds : []), n.font = typeof e.labelFont == "string" && e.labelFont.trim() ? e.labelFont : "system-ui, sans-serif", n.weight = Math.round(Math.min(900, Math.max(100, Number(e.labelWeight) || 500)) / 100) * 100, n.size = Math.min(3, Math.max(.5, Number(e.labelSize) || 1)), n.uppercase = !!e.labelUppercase, n.halo = Math.min(4, Math.max(0, Number(e.labelHalo) || 0)), n.density = Math.min(1, Math.max(0, Number(e.labelDensity))), n.opacity = Math.min(1, Math.max(0, Number(e.labelOpacity))), n.color = e.labelColor, n.street = e.labelStreetColor, n.nature = e.labelNatureColor, n.water = e.labelWaterColor, n.haloColor = e.labelHaloColor;
		let r = Math.max(1, Math.min(3, t)) * (this.mode === "3d" ? 1.3 : 1), i = `${n.font}|${n.weight}|${n.halo}|${r.toFixed(3)}`;
		i !== this.atlasKey && (this.atlasKey = i, this.atlas = null, this.atlasScale = r, this.shown.clear(), document.fonts?.load(`${n.weight} 16px ${n.font}`).then(() => {
			this.dead || i !== this.atlasKey || (this.atlas = null, this.shown.clear(), this.placedFor = "", this.onUpdate?.());
		}, () => {})), this.candsFor = "", this.placedFor = "", this.mode === "hidden" && (this.shown.clear(), this.count = 0, this.animating = !1);
	}
	atlasScale = 1;
	get hasPage() {
		return this.page.length > 0;
	}
	setPage(e, t) {
		this.pageStyle = t, this.page = e.filter((e) => e.text && Number.isFinite(e.x) && Number.isFinite(e.y)).map((e, n) => ({
			id: `page|${n}|${e.text}`,
			text: e.text,
			kind: "poi",
			rank: e.rank,
			size: t.size,
			italic: !1,
			bold: t.bold,
			x: e.x,
			y: e.y,
			z: e.z,
			maxMpp: Infinity,
			name: e.text,
			page: !0,
			room: Math.max(0, e.room || 0)
		})).sort((e, t) => e.rank - t.rank);
		for (let e of [...this.shown.keys()]) e.startsWith("page|") && this.shown.delete(e);
		this.placedFor = "", !this.page.length && this.mode === "hidden" && (this.count = 0), this.onUpdate?.();
	}
	destroy() {
		this.dead = !0, this.tiles.clear(), this.shown.clear();
	}
	select(e, t) {
		let n = e.range, r = e.focus, i = [];
		n < 2600 && i.push([12, Math.min(1500, Math.max(350, n * 1.1))]), n < 45e3 && i.push([8, Math.max(3e3, n * 1.3)]), n < 7e5 && i.push([4, Math.max(4e4, n * 1.3)]), i.push([1, Math.max(3e5, n * 1.3)]);
		let a = [], o = "";
		for (let [e, n] of i) {
			let i = wt(e), s = Math.floor((r[0] - n) / i), c = Math.floor((r[0] + n) / i), l = Math.floor((r[1] - n - ct) / i), u = Math.floor((r[1] + n - ct) / i), d = [];
			for (let t = l; t <= u; t++) for (let a = s; a <= c; a++) {
				if (a < 0 || t < 0 || a >= 2 ** e || t >= 2 ** e) continue;
				let o = a * i, s = ct + t * i;
				if (o > ut[2] || o + i < ut[0] || s > ut[3] || s + i < ut[1]) continue;
				let c = Math.hypot(Math.max(o - r[0], 0, r[0] - o - i), Math.max(s - r[1], 0, r[1] - s - i));
				c <= n && d.push({
					x: a,
					y: t,
					d: c
				});
			}
			d.sort((e, t) => e.d - t.d);
			for (let n of d.slice(0, dt[e])) {
				let r = `${e}/${n.x}/${n.y}`, i = this.tiles.get(r);
				i || (i = {
					l: e,
					x: n.x,
					y: n.y,
					state: "failed",
					places: [],
					streets: [],
					used: t,
					retryAt: 0
				}, this.tiles.set(r, i)), i.used = t, a.push(i), o += r + " ";
			}
		}
		this.wanted = a, this.wantedKey = o, this.pending = 0;
		for (let e of a) e.state === "loading" ? this.pending++ : e.state === "failed" && (this.pending++, t >= e.retryAt && this.loading < pt && this.load(e));
		if (this.tiles.size > ft) {
			let e = [...this.tiles.entries()].filter(([, e]) => e.used < t && e.state !== "loading").sort((e, t) => e[1].used - t[1].used);
			for (let [t] of e.slice(0, this.tiles.size - ft)) this.tiles.delete(t);
		}
	}
	load(e) {
		e.state = "loading", this.loading++, fetch(this.api(`/api/v1/names/${e.l}/${e.x}/${e.y}`)).then(async (e) => {
			if (e.status === 404) return null;
			if (!e.ok) throw Error(`names ${e.status}`);
			return Et(await e.arrayBuffer());
		}).then((t) => {
			e.state = t ? "ready" : "none", t && (e.places = t.places, e.streets = t.streets);
		}, () => {
			e.state = "failed", e.retryAt = performance.now() + mt;
		}).finally(() => {
			this.loading--, this.tilesVersion++, this.dead || this.onUpdate?.();
		});
	}
	gather() {
		let e = [], t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set(), r = this.wanted.filter((e) => e.state === "ready");
		for (let e of r) for (let t of e.places) t.kind === 1 && n.add(t.name.toLowerCase());
		let i = /* @__PURE__ */ new Map();
		for (let a of r) {
			for (let r of a.places) {
				let i = yt[r.kind] ?? "poi";
				if ((i === "hamlet" || i === "district") && n.has(r.name.toLowerCase())) continue;
				let a = `${r.kind}|${r.name}|${Math.round(r.x / 40)}|${Math.round(r.y / 40)}`;
				if (t.has(a)) continue;
				t.add(a);
				let o = i === "city" && this.style.uppercase;
				e.push({
					id: a,
					kind: i,
					rank: r.rank,
					text: o ? r.name.toUpperCase() : r.name,
					size: Ot(i, r.population),
					italic: i === "nature" || i === "water" || i === "relief",
					bold: i === "city",
					x: r.x,
					y: r.y,
					z: r.z,
					maxMpp: kt(i, r.rank),
					name: r.name,
					population: r.kind === 1 ? r.population : void 0
				});
			}
			for (let e of a.streets) {
				let t = i.get(e.name);
				t || i.set(e.name, t = {
					cls: e.cls,
					length: e.length,
					pieces: []
				}), t.cls = Math.min(t.cls, e.cls), t.length = Math.max(t.length, e.length), t.pieces.push(e.pts);
			}
		}
		for (let [t, n] of i) Dt(n.pieces).forEach((r, i) => {
			let a = r.length / 3, o = new Float64Array(a);
			for (let e = 1; e < a; e++) o[e] = o[e - 1] + Math.hypot(r[3 * e] - r[3 * e - 3], r[3 * e + 1] - r[3 * e - 2]);
			if (o[a - 1] < 15) return;
			let s = 3 * (a >> 1);
			e.push({
				id: `s|${t}|${Math.round(r[s] / 5)}|${Math.round(r[s + 1] / 5)}|${i}`,
				kind: "street",
				text: t,
				rank: 96 + n.cls * 8 - Math.min(8, n.length / 250),
				size: n.cls === 0 ? 12.5 : 11.5,
				italic: !1,
				bold: !1,
				x: r[s],
				y: r[s + 1],
				z: r[s + 2],
				pts: r,
				cum: o,
				maxMpp: n.cls === 0 ? 3.2 : n.cls === 1 ? 1.9 : 1.15,
				name: t,
				street: {
					cls: n.cls,
					length: n.length
				}
			});
		});
		this.cands = e;
	}
	place(e) {
		let t = this.atlas ??= new At(this.atlasScale, this.style.font, this.style.weight, this.style.halo);
		t.drawn = 0;
		let n = this.style, r = this.mode === "3d", i = e.viewProj, a = e.pos[0], o = e.pos[1], s = e.pos[2], c = e.width, l = e.height, u = 0, d = 0, f = 0, p = (e, t, n) => {
			let r = e - a, p = t - o, m = n - s;
			return f = i[3] * r + i[7] * p + i[11] * m + i[15], f < 1 ? !1 : (u = ((i[0] * r + i[4] * p + i[8] * m + i[12]) / f * .5 + .5) * c, d = (.5 - (i[1] * r + i[5] * p + i[9] * m + i[13]) / f * .5) * l, !0);
		}, m = (t) => Number.isFinite(t) ? t : e.groundZ, h = .6 + .9 * n.density, g = 16 - 13 * n.density, _ = 520 - 280 * n.density, v = Math.round(24 + 190 * n.density), y = [], b = (e, t, n, r) => {
			for (let i = 0; i < y.length; i += 4) if (e < y[i + 2] && n > y[i] && t < y[i + 3] && r > y[i + 1]) return !0;
			return !1;
		}, x = /* @__PURE__ */ new Map(), S = (e, t, n) => {
			let r = x.get(e);
			if (!r) return !1;
			for (let e = 0; e < r.length; e += 2) if (Math.hypot(r[e] - t, r[e + 1] - n) < _) return !0;
			return !1;
		}, C = (e) => e === "street" ? n.street : e === "water" ? n.water : e === "nature" || e === "relief" ? n.nature : n.color, w = this.mode === "hidden" ? [] : this.cands.filter((e) => this.kinds.has(e.kind)), T = (e) => e.rank - (this.shown.get(e.id)?.target ? 8 : 0);
		w.sort((e, t) => T(e) - T(t));
		let E = this.pageStyle, D = Tt(E.color || n.color, 1, "#ffffff"), O = E.haloColor || n.haloColor, k = /* @__PURE__ */ new Map(), A = 0, j = !1;
		for (let i of [...this.page, ...w]) {
			if (k.size - A >= v) break;
			let a = m(i.z);
			if (!p(i.x, i.y, a) && !i.pts) continue;
			let o = f / e.projScale;
			if (i.page) {
				if (u < 0 || u > c || d < 0 || d > l) continue;
				let e = t.get(i.text, i.size, !1, i.bold, !1);
				if (!e) {
					j = !0;
					continue;
				}
				let n = e.cw / 2, r = e.ch / 2;
				if (i.room && i.room / o < Math.max(n * .9, r)) continue;
				let s = u - n - 2, f = d - r * .8 - 1, p = u + n + 2, m = d + r * .8 + 1;
				if (b(s, f, p, m)) continue;
				y.push(s, f, p, m), A++, k.set(i.id, {
					cand: i,
					entry: e,
					shape: "point",
					ax: i.x,
					ay: i.y,
					az: a,
					angle: 0,
					occluded: 0,
					ref: 0,
					color: D,
					halo: O,
					alpha: 0,
					target: 1
				});
				continue;
			}
			if (!i.pts) {
				if (o > i.maxMpp * h || u < -40 || u > c + 40 || d < -20 || d > l + 20) continue;
				let s = r ? 20 + .02 * f : 0;
				if (s && !p(i.x, i.y, a + s)) continue;
				let m = r ? Math.min(1.6, Math.max(.6, e.range / Math.max(f, 1))) : 1, _ = t.get(i.text, +(i.size * n.size).toFixed(1), i.italic, i.bold, i.kind === "city" && n.uppercase);
				if (!_) {
					j = !0;
					continue;
				}
				let v = _.cw * m / 2, w = _.ch * m / 2, T = u - v - g, E = d - w * .8 - g * .5, D = u + v + g, O = d + w * .8 + g * .5;
				if (b(T, E, D, O) || S(i.text, u, d)) continue;
				y.push(T, E, D, O), x.set(i.text, [
					...x.get(i.text) ?? [],
					u,
					d
				]), k.set(i.id, {
					cand: i,
					entry: _,
					shape: "point",
					ax: i.x,
					ay: i.y,
					az: a + s,
					angle: 0,
					occluded: +!!r,
					ref: r ? e.range : 0,
					color: Tt(C(i.kind), 1, "#ffffff"),
					alpha: 0,
					target: 1
				});
				continue;
			}
			let s = i.pts, _ = i.cum, w = _.length, T = _[w - 1], E = (e, t) => {
				let n = 1;
				for (; n < w - 1 && _[n] < e;) n++;
				let r = (e - _[n - 1]) / Math.max(1e-6, _[n] - _[n - 1]);
				for (let e = 0; e < 3; e++) t[e] = s[3 * n - 3 + e] + (s[3 * n + e] - s[3 * n - 3 + e]) * r;
				return t[2] = m(t[2]), t;
			}, M = t.get(i.text, +(i.size * n.size).toFixed(1), !1, !1, !1);
			if (!M) {
				j = !0;
				continue;
			}
			let N = [
				0,
				0,
				0
			], P = [
				0,
				0,
				0
			], F = [
				0,
				0,
				0
			];
			for (let t of [
				.5,
				.32,
				.68,
				.18,
				.82
			]) {
				if (E(T * t, F), !p(F[0], F[1], F[2]) || u < 20 || u > c - 20 || d < 10 || d > l - 10) continue;
				let n = u, a = d, o = f / e.projScale;
				if (o > i.maxMpp * h) continue;
				let s = M.cw * o, m = M.ch * o, _ = T * t - s / 2, v = T * t + s / 2;
				if (_ < 0 || v > T) continue;
				E(_, N), E(v, P);
				let w = Math.hypot(P[0] - N[0], P[1] - N[1]);
				if (w < s * (r ? .9 : .996) || !p(N[0], N[1], N[2])) continue;
				let D = u, O = d;
				if (!p(P[0], P[1], P[2])) continue;
				let A = u, j = d, I = Math.hypot(A - D, j - O);
				if (I < M.cw * .55) continue;
				let ee = A < D, L = (ee ? -1 : 1) * (A - D) / I, te = (ee ? -1 : 1) * (j - O) / I;
				if (r) {
					let e = (P[0] - N[0]) / w, t = (P[1] - N[1]) / w;
					if (!p(F[0] - t * m, F[1] + e * m, F[2]) || Math.hypot(u - n, d - a) < M.ch * .6) continue;
				}
				let ne = Math.max(1, Math.ceil(I / M.ch)), re = M.ch * .42 + g * .4, ie = !S(i.text, n, a);
				for (let e = 0; ie && e <= ne; e++) {
					let t = D + (A - D) * e / ne, n = O + (j - O) * e / ne;
					b(t - re, n - re, t + re, n + re) && (ie = !1);
				}
				if (!ie) continue;
				for (let e = 0; e <= ne; e++) {
					let t = D + (A - D) * e / ne, n = O + (j - O) * e / ne;
					y.push(t - re, n - re, t + re, n + re);
				}
				x.set(i.text, [
					...x.get(i.text) ?? [],
					n,
					a
				]);
				let ae = {
					cand: i,
					entry: M,
					shape: "point",
					ax: F[0],
					ay: F[1],
					az: F[2] + bt,
					angle: Math.atan2(te, L),
					occluded: 0,
					ref: 0,
					color: Tt(C("street"), 1, "#ffffff"),
					alpha: 0,
					target: 1
				};
				if (r) {
					let e = Math.max(4, Math.min(28, Math.ceil(s / (m * 1.2)))), t = new Float64Array(10 * (e + 1)), n = [
						0,
						0,
						0
					], r = [
						0,
						0,
						0
					], i = [
						0,
						0,
						0
					];
					for (let a = 0; a <= e; a++) {
						let o = a / e, c = ee ? v - s * o : _ + s * o;
						E(c, i), E(Math.max(0, c - s / e / 2), n), E(Math.min(T, c + s / e / 2), r);
						let l = r[0] - n[0], u = r[1] - n[1], d = Math.hypot(l, u) || 1;
						l = (ee ? -1 : 1) * l / d, u = (ee ? -1 : 1) * u / d;
						let f = -u * m * .5, p = l * m * .5, h = 10 * a, g = M.x + M.w * o;
						t.set([
							i[0] + f,
							i[1] + p,
							i[2] + bt,
							g,
							M.y,
							i[0] - f,
							i[1] - p,
							i[2] + bt,
							g,
							M.y + M.h
						], h);
					}
					ae.shape = "ribbon", ae.strip = t, ae.occluded = 1;
				}
				k.set(i.id, ae);
				break;
			}
		}
		for (let [e, t] of k) {
			let n = this.shown.get(e);
			t.alpha = n ? n.alpha : 0;
		}
		for (let [e, t] of this.shown) k.has(e) || t.alpha <= .01 || (t.target = 0, k.set(e, t));
		return this.shown = k, t.full && (this.atlas = null, this.shown.clear(), j = !0), j;
	}
	build(e) {
		this.origin = [
			Math.round(e.pos[0]),
			Math.round(e.pos[1]),
			Math.round(e.pos[2])
		];
		let [t, n, r] = this.origin, i = 0;
		for (let e of this.shown.values()) i += e.strip ? (e.strip.length / 10 - 1) * 6 : 6;
		i * 11 > this.verts.length && (this.verts = new Float32Array(Math.max(i * 11, this.verts.length * 2)), this.u32 = new Uint32Array(this.verts.buffer));
		let a = this.verts, o = this.u32, s = e.dpr, c = this.style, l = 0, u = 0, d = (e, i, s, c, d, f, p, m, h, g, _) => {
			a[l] = e - t, a[l + 1] = i - n, a[l + 2] = s - r, a[l + 3] = c, a[l + 4] = d, a[l + 5] = f, a[l + 6] = p, o[l + 7] = m, o[l + 8] = h, a[l + 9] = g, a[l + 10] = _, l += 11, u++;
		}, f = 0;
		for (let e of this.shown.values()) {
			let t = e.alpha * c.opacity;
			if (t <= .003) continue;
			f++;
			let n = (e.color & 16777215 | Math.round(t * 255) << 24) >>> 0, r = Tt(e.halo ?? c.haloColor, t, "#15181c"), i = e.entry;
			if (e.strip) {
				let t = e.strip, i = t.length / 10 - 1;
				for (let a = 0; a < i; a++) {
					let i = 10 * a;
					for (let a of [
						i,
						i + 5,
						i + 10,
						i + 10,
						i + 5,
						i + 15
					]) d(t[a], t[a + 1], t[a + 2], 0, 0, t[a + 3], t[a + 4], n, r, e.occluded, 0);
				}
				continue;
			}
			let a = i.cw / 2 * s, o = i.ch / 2 * s, l = Math.cos(e.angle), u = Math.sin(e.angle), p = (t, s) => {
				let c = t * a, f = s * o;
				d(e.ax, e.ay, e.az, c * l - f * u, c * u + f * l, i.x + (t > 0 ? i.w : 0), i.y + (s > 0 ? i.h : 0), n, r, e.occluded, e.ref);
			};
			p(-1, -1), p(-1, 1), p(1, -1), p(1, -1), p(-1, 1), p(1, 1);
		}
		this.count = u, this.drawn = f, this.version++;
	}
	feature(e) {
		let t = e.cand;
		return {
			layer: "labels",
			id: t.id,
			properties: {
				name: t.name,
				kind: t.kind,
				population: t.population ?? null,
				streetClass: t.street ? Ct[Math.min(t.street.cls, 2)] : null,
				length: t.street ? t.street.length : null,
				position: [
					t.x,
					t.y,
					Number.isFinite(t.z) ? t.z : this.view?.groundZ ?? 0
				]
			},
			state: {}
		};
	}
	hit(e, t, n) {
		let r = this.view;
		if (this.mode === "hidden" || !r) return null;
		let i = r.viewProj, a = null;
		for (let o of this.shown.values()) {
			if (o.cand.page || o.target === 0 || o.alpha < .5 || a && a.cand.rank <= o.cand.rank) continue;
			if (o.strip) {
				if (!n) continue;
				let e = o.strip, [t, r, i] = n.pos, s = (n, i) => (e[i] - e[n]) * (r - e[n + 1]) - (e[i + 1] - e[n + 1]) * (t - e[n]);
				for (let t = 0; t + 15 < e.length; t += 10) {
					let n = [
						s(t, t + 5),
						s(t + 5, t + 15),
						s(t + 15, t + 10),
						s(t + 10, t)
					];
					if (Math.abs(i - e[t + 2]) < 3 && (n.every((e) => e >= 0) || n.every((e) => e <= 0))) {
						a = o;
						break;
					}
				}
				continue;
			}
			let s = o.ax - r.pos[0], c = o.ay - r.pos[1], l = o.az - r.pos[2], u = i[3] * s + i[7] * c + i[11] * l + i[15];
			if (u < .5 || o.occluded && n?.solid && n.depth < u - (St[0] + St[1] * u)) continue;
			let d = e - ((i[0] * s + i[4] * c + i[8] * l + i[12]) / u * .5 + .5) * r.width, f = t - (.5 - (i[1] * s + i[5] * c + i[9] * l + i[13]) / u * .5) * r.height, p = o.ref > 0 ? Math.min(1.6, Math.max(.6, o.ref / Math.max(u, 1))) : 1, m = Math.cos(o.angle), h = Math.sin(o.angle);
			Math.abs(d * m + f * h) <= o.entry.cw / 2 * p + xt && Math.abs(f * m - d * h) <= o.entry.ch / 2 * p + xt && (a = o);
		}
		return a && this.feature(a);
	}
	get(e) {
		let t = this.mode === "hidden" || e.startsWith("page|") ? void 0 : this.shown.get(e);
		return t && t.target !== 0 ? this.feature(t) : null;
	}
	update(e, t) {
		if (this.mode === "hidden" && !this.page.length) return null;
		this.view = {
			...e,
			pos: [
				e.pos[0],
				e.pos[1],
				e.pos[2]
			]
		};
		let n = Math.min(250, t - this.lastTick);
		this.lastTick = t, this.mode !== "hidden" && this.select(e, t);
		let r = `${this.wantedKey}#${this.tilesVersion}`;
		this.mode !== "hidden" && r !== this.candsFor && (this.candsFor = r, this.gather(), this.placedFor = "");
		let i = Math.max(.05, e.range / 1500), a = `${Math.round(e.pos[0] / i)},${Math.round(e.pos[1] / i)},${Math.round(e.pos[2] / i)},${Math.round(e.focus[0] / i)},${Math.round(e.focus[1] / i)},${e.width},${e.height}`, o = !1, s = a !== this.placedFor;
		if (s && t - this.lastPlace >= ht) {
			this.lastPlace = t;
			let n = this.place(e);
			this.placedFor = n ? "" : a, s = n, o = !0;
		}
		let c = !1;
		for (let [e, t] of this.shown) {
			if (t.alpha === t.target) continue;
			let r = n / gt;
			t.alpha = t.target > t.alpha ? Math.min(t.target, t.alpha + r) : Math.max(t.target, t.alpha - r), t.alpha <= 0 && t.target === 0 ? this.shown.delete(e) : t.alpha !== t.target && (c = !0), o = !0;
		}
		if (o && this.build(e), this.animating = c || s, !this.count || !this.atlas) return null;
		let l = this.atlas.dirty;
		return this.atlas.dirty = null, {
			verts: this.verts,
			count: this.count,
			version: this.version,
			offset: [
				this.origin[0] - e.pos[0],
				this.origin[1] - e.pos[1],
				this.origin[2] - e.pos[2]
			],
			atlas: this.atlas.canvas,
			dirty: l
		};
	}
}, Mt = 16, Nt = 10;
function Pt(e, t, n, r, i, a) {
	let { fwd: o, right: s, up: c } = t, l = 0, u = 0;
	for (let t = 0; t < Nt; t++) for (let d = 0; d < Mt; d++) {
		let f = ((d + .5) / Mt * 2 - 1) * n, p = ((t + .5) / Nt * 2 - 1) * r, m = o[2] + s[2] * f + c[2] * p, h = (i - e[2]) / m;
		if (!(h > 0) || !Number.isFinite(h)) continue;
		let g = o[0] + s[0] * f + c[0] * p, _ = o[1] + s[1] * f + c[1] * p, v = a(e[0] + g * h, e[1] + _ * h, h * Math.hypot(g, _, m));
		v !== null && (l++, v && u++);
	}
	return l ? u / l : 0;
}
// src/fence.ts
var z = {
	rassemble: {
		from: .04,
		to: .24
	},
	maillage: {
		from: .29,
		to: .48
	},
	logo: {
		from: .48,
		to: .58
	},
	demaillage: {
		from: .58,
		to: .77
	},
	explosion: {
		from: .81,
		to: 1
	}
}, Ft = {
	dark: {
		hi: "#d8ff94",
		top: "#ccfc76",
		front: "#bcf053",
		side: "#8fbd2c",
		shade: "#5f8410",
		line: "#bcf053",
		spark: "#f4ffe0"
	},
	light: {
		hi: "#86ad1f",
		top: "#6c9208",
		front: "#516f00",
		side: "#3f5700",
		shade: "#2c3d00",
		line: "#516f00",
		spark: "#a8d43a"
	}
}, It = Math.cos(Math.PI / 6), Lt = Math.PI * 2, Rt = (e, t, n) => [(e - n) * It, (e + n) * .5 - t], zt = (e, t = 0, n = 1) => Math.min(n, Math.max(t, e)), Bt = (e) => e < .5 ? 4 * e * e * e : 1 - (-2 * e + 2) ** 3 / 2, Vt = (e, t) => zt((e - t.from) / (t.to - t.from));
function Ht(e) {
	let t = e >>> 0;
	return () => (t = t * 1664525 + 1013904223 >>> 0) / 2 ** 32;
}
var Ut = [
	[
		0,
		4,
		0,
		16,
		0,
		4
	],
	[
		4,
		16,
		5,
		8,
		1,
		3
	],
	[
		4,
		16,
		11,
		14,
		1,
		3
	],
	[
		16,
		20,
		0,
		16,
		0,
		4
	]
], Wt = ([e, t, n, r, i, a]) => [
	{
		k: "front",
		q: [
			[
				e,
				n,
				a
			],
			[
				t,
				n,
				a
			],
			[
				t,
				r,
				a
			],
			[
				e,
				r,
				a
			]
		]
	},
	{
		k: "side",
		q: [
			[
				t,
				n,
				i
			],
			[
				t,
				n,
				a
			],
			[
				t,
				r,
				a
			],
			[
				t,
				r,
				i
			]
		]
	},
	{
		k: "top",
		q: [
			[
				e,
				r,
				i
			],
			[
				t,
				r,
				i
			],
			[
				t,
				r,
				a
			],
			[
				e,
				r,
				a
			]
		]
	}
], Gt = (e, t, n) => [
	e[0] + t[0] * n,
	e[1] + t[1] * n,
	e[2] + t[2] * n
];
function Kt(e, t, n) {
	let r = Ht(t), i = [], a = [];
	for (let t of Ut) for (let { k: o, q: s } of Wt(t)) {
		let [t, c, , l] = s, u = [
			c[0] - t[0],
			c[1] - t[1],
			c[2] - t[2]
		], d = [
			l[0] - t[0],
			l[1] - t[1],
			l[2] - t[2]
		], f = Math.hypot(...u), p = Math.hypot(...d), m = Math.max(1, Math.round(f / 2)), h = Math.max(1, Math.round(p / 2)), g = (e, n) => [
			0,
			1,
			2
		].map((r) => t[r] + u[r] * e / m + d[r] * n / h);
		for (let e = 0; e < h; e++) for (let t = 0; t < m; t++) {
			let n = g(t, e), r = g(t + 1, e), a = g(t + 1, e + 1), s = g(t, e + 1), c = (t + e) % 2;
			i.push({
				k: o,
				v: c ? [
					n,
					r,
					s
				] : [
					n,
					r,
					a
				],
				s: [],
				n: 0
			}, {
				k: o,
				v: c ? [
					r,
					a,
					s
				] : [
					n,
					a,
					s
				],
				s: [],
				n: 0
			});
		}
		let _ = Math.round(f * p * e * (o === "top" ? 1.3 : 1));
		for (let e = 0; e < _; e++) {
			let e = Gt(Gt(t, u, r()), d, r()), i = r() * Lt, o = Math.acos(2 * r() - 1), s = (14 + r() * 26) * n, c = [
				10 + s * Math.sin(o) * Math.cos(i),
				8 + s * Math.cos(o) * .8,
				2 + s * Math.sin(o) * Math.sin(i)
			];
			a.push({
				t: e,
				s: c,
				delay: r() * .4,
				ph: r() * Lt,
				amp: .8 + r() * 1.6,
				size: .8 + r() * .5,
				level: Math.min(4, Math.floor(e[1] / 16.01 * 5)),
				st: [0, 0],
				n: 0
			});
		}
	}
	return a.sort((e, t) => e.t[0] + e.t[2] - (t.t[0] + t.t[2])), {
		tris: i,
		pts: a
	};
}
function qt(e, t = {}) {
	let n = t.fit ?? .5, r = t.period ?? 6e3, i = Ft[t.theme ?? "dark"], a = [
		i.shade,
		i.side,
		i.front,
		i.top,
		i.hi
	], o = e.getContext("2d"), { tris: s, pts: c } = Kt(2.6, 5, t.scatter ?? 1), l = 1, u = 1, d = 0, f = 0, p = 1, m = 0, h = 0, g = 0, _ = 1, v = 0, y = 1, b = 1, x = (e) => {
		let [t, n] = Rt(e[0], e[1], e[2]);
		return [m + t * p, h + n * p];
	};
	function S() {
		let t = e.getBoundingClientRect();
		b = Math.min(2, window.devicePixelRatio || 1), d = e.width = Math.max(1, Math.round(t.width * b)), f = e.height = Math.max(1, Math.round(t.height * b));
		let r = Ut.flatMap((e) => Wt(e).flatMap((e) => e.q)).map((e) => Rt(e[0], e[1], e[2])), i = r.map((e) => e[0]), a = r.map((e) => e[1]), o = Math.max(...i) - Math.min(...i), S = Math.max(...a) - Math.min(...a);
		p = Math.min(d, f) * n / Math.max(o, S), m = d / 2 - (Math.max(...i) + Math.min(...i)) / 2 * p, h = f / 2 - (Math.max(...a) + Math.min(...a)) / 2 * p, [g, v] = [m + Math.min(...i) * p, h + Math.min(...a) * p], [_, y] = [m + Math.max(...i) * p, h + Math.max(...a) * p];
		for (let e of s) e.s = e.v.map(x), e.n = ((e.s[0][0] + e.s[1][0] + e.s[2][0]) / 3 - g) / (_ - g);
		for (let e of c) e.st = x(e.t), e.n = (e.st[0] - g) / (_ - g);
		let C = 1, w = 1, T = 0;
		for (let e of c) {
			let [t, n] = x(e.s);
			C = Math.max(C, Math.abs(t - d / 2)), w = Math.max(w, Math.abs(n - f / 2)), T = Math.max(T, e.amp);
		}
		let E = Math.max(.9 * b, p * .34) * 1.3 * 1.9, D = Math.max(4 * b, Math.min(d, f) * .04) + E;
		l = zt((d / 2 - D - 2 * T * It * p) / C, 0, 1), u = zt((f / 2 - D - 2.2 * T * p) / w, 0, 1);
	}
	let C = .45, w = (e, t) => -.04 + Bt(Vt(e, t)) * 1.53;
	function T(e) {
		o.clearRect(0, 0, d, f);
		let t = e >= z.maillage.from && e < z.maillage.to, n = e >= z.demaillage.from && e < z.demaillage.to, r = e >= z.maillage.from && e < z.demaillage.to, m = w(e, z.maillage), h = 1 - w(e, z.demaillage);
		if (e >= z.maillage.to - .03 && e < z.demaillage.from + .03) {
			let t = Math.sin(zt((e - (z.maillage.to - .03)) / (z.logo.to - z.logo.from + .06)) * Math.PI), n = o.createRadialGradient(d / 2, f / 2, 0, d / 2, f / 2, (_ - g) * 1.1);
			n.addColorStop(0, Jt(i.line, .16 * t)), n.addColorStop(1, Jt(i.line, 0)), o.fillStyle = n, o.fillRect(0, 0, d, f);
		}
		if (r) {
			o.lineJoin = "round";
			for (let e of s) {
				let r = 2, a = 1;
				if (t) {
					let t = m - e.n;
					r = t < 0 ? 0 : t < C ? 1 : 2, a = t / C;
				} else if (n) {
					let t = e.n - h;
					r = t < 0 ? 2 : +(t < C), a = 1 - t / C;
				}
				if (!r) continue;
				let [s, c, l] = e.s;
				o.beginPath(), o.moveTo(s[0], s[1]), o.lineTo(c[0], c[1]), o.lineTo(l[0], l[1]), o.closePath(), r === 2 ? (o.fillStyle = o.strokeStyle = i[e.k], o.lineWidth = .8 * b, o.fill(), o.stroke()) : (o.globalCompositeOperation = "destination-out", o.fill(), o.globalCompositeOperation = "source-over", o.fillStyle = Jt(i[e.k], zt(a) ** 2 * .6), o.fill(), o.strokeStyle = Yt(i.spark, i.line, zt(a)), o.lineWidth = Math.max(1, p * .07), o.stroke());
			}
		}
		let S = Math.max(.9 * b, p * .34);
		for (let s of c) {
			let c = 1;
			e < z.rassemble.from ? c = 0 : e < z.rassemble.to ? c = Bt(zt((Vt(e, z.rassemble) - s.delay) / .6)) : e >= z.explosion.from && (c = 1 - Bt(zt((Vt(e, z.explosion) - (.4 - s.delay)) / .6)));
			let g = 1, _ = 0;
			if (t) {
				let e = m - s.n;
				g = zt(1 - e / .05), _ = zt(1 - Math.abs(e) / .05);
			} else if (n) {
				let e = s.n - h;
				g = zt((e - C + .05) / .05), _ = zt(1 - Math.abs(e - C) / .05);
			} else r && (g = 0);
			if (g <= 0 && _ <= 0) continue;
			let v, y;
			if (c >= 1) [v, y] = s.st;
			else {
				let t = Math.sin(Lt * e + s.ph) * s.amp, n = Math.cos(Lt * e + s.ph * 1.7) * s.amp * .7, r = Math.sin(Lt * e + s.ph * .6) * s.amp, [i, a] = x(s.s), [o, m] = Rt(t, n, r), h = d / 2 + (i - d / 2) * l + o * p, g = f / 2 + (a - f / 2) * u + m * p;
				v = h + (s.st[0] - h) * c, y = g + (s.st[1] - g) * c;
			}
			o.globalAlpha = Math.max(g, _) * (.45 + .55 * c), o.fillStyle = _ > .3 ? i.spark : a[s.level], o.beginPath(), o.arc(v, y, S * s.size * (1 + _ * .9) * (.7 + .3 * c), 0, Lt), o.fill();
		}
		o.globalAlpha = 1;
		let T = [[
			t,
			m,
			1
		], [
			n,
			h,
			-1
		]];
		for (let [e, t, n] of T) {
			if (!e || t < -.02 || t > 1.02) continue;
			let r = g + t * (_ - g), a = (y - v) * .18, s = Math.min(18 * b, (_ - g) * .22), c = o.createLinearGradient(r - n * s, 0, r + n * 2 * b, 0);
			c.addColorStop(0, Jt(i.line, 0)), c.addColorStop(1, Jt(i.line, .28)), o.fillStyle = c;
			let l = Math.max(v - a, 3 * b), u = Math.min(y + a, f - 3 * b);
			o.fillRect(n > 0 ? r - s : r - 2 * b, l, s + 2 * b, u - l), o.fillStyle = i.spark, o.fillRect(r - .75 * b, l, 1.5 * b, u - l);
		}
	}
	let E = typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches, D = 0, O = !1, k = E ? .53 : 0, A = 0, j = (e) => {
		k = (k + (e - A) / r) % 1, A = e, T(k), O && (D = requestAnimationFrame(j));
	}, M = new ResizeObserver(() => {
		S(), T(k);
	});
	return M.observe(e), S(), T(k), {
		setTheme(e) {
			i = Ft[e] ?? Ft.dark, a = [
				i.shade,
				i.side,
				i.front,
				i.top,
				i.hi
			], T(k);
		},
		play() {
			O || E || (O = !0, A = performance.now(), D = requestAnimationFrame(j));
		},
		pause() {
			O = !1, cancelAnimationFrame(D);
		},
		destroy() {
			this.pause(), M.disconnect();
		}
	};
}
function Jt(e, t) {
	let n = parseInt(e.slice(1), 16);
	return `rgba(${n >> 16},${n >> 8 & 255},${n & 255},${t})`;
}
function Yt(e, t, n) {
	let r = parseInt(e.slice(1), 16), i = parseInt(t.slice(1), 16), a = (e) => Math.round((r >> e & 255) * (1 - n) + (i >> e & 255) * n);
	return `rgb(${a(16)},${a(8)},${a(0)})`;
}
// src/loader.ts
var Xt = {
	title: "Première visite de cette zone",
	text: "Les données LiDAR arrivent de l’IGN et se mettent en cache : la prochaine visite sera immédiate.",
	refused: "Clé API refusée"
}, Zt = 1200, Qt = 400, $t = "\n.douar-loader{position:absolute;inset:0;z-index:var(--douar-loader-z,4);display:flex;align-items:flex-end;justify-content:center;padding:var(--douar-loader-padding,16px);box-sizing:border-box;pointer-events:none;opacity:0;transition:opacity .3s ease}\n.douar-loader.douar-loader-in{position:relative;inset:auto;padding:0}\n.douar-loader.douar-loader-on{opacity:1}\n.douar-loader.douar-loader-empty{align-items:center}\n.douar-loader-card{display:flex;align-items:center;gap:12px;box-sizing:border-box;max-width:min(420px,100%);padding:10px 16px 10px 8px;font:var(--douar-loader-font,13px/1.4 system-ui,sans-serif);color:var(--douar-loader-color,#ebeff2);background:var(--douar-loader-bg,rgba(4,9,12,.8));border:1px solid var(--douar-loader-border,rgba(235,239,242,.12));border-radius:var(--douar-loader-radius,0);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);transform:translateY(6px);transition:transform .3s ease}\n.douar-loader-on .douar-loader-card{transform:none}\n.douar-loader canvas[hidden]{display:none}\n.douar-loader canvas:not([hidden]){flex:none;display:block;width:64px;height:52px}\n.douar-loader-empty .douar-loader-card{flex-direction:column;gap:4px;max-width:min(300px,100%);padding:4px 20px 16px;text-align:center}\n.douar-loader-empty canvas{width:150px;height:110px}\n.douar-loader b{display:block;font-weight:600}\n.douar-loader span{display:block;margin-top:2px;color:var(--douar-loader-muted,rgba(235,239,242,.66))}\n.douar-loader.douar-loader-light .douar-loader-card{color:var(--douar-loader-color,#11171b);background:var(--douar-loader-bg,rgba(242,246,247,.88));border-color:var(--douar-loader-border,rgba(17,23,27,.12))}\n.douar-loader.douar-loader-light span{color:var(--douar-loader-muted,#555f65)}\n@media (prefers-reduced-motion:reduce){.douar-loader,.douar-loader-card{transition:none}}\n";
function en(e, t = {}) {
	let n = t, r = {
		...Xt,
		...n.labels
	}, i = e.canvas.ownerDocument;
	if (!i.getElementById("douar-loader-css")) {
		let e = i.createElement("style");
		e.id = "douar-loader-css", e.textContent = $t, i.head.append(e);
	}
	let a = i.createElement("div");
	a.className = "douar-loader", a.hidden = !0;
	let o = i.createElement("div");
	o.className = "douar-loader-card", o.setAttribute("role", "status");
	let s = i.createElement("canvas");
	s.setAttribute("aria-hidden", "true");
	let c = i.createElement("div"), l = i.createElement("b");
	l.textContent = r.title;
	let u = i.createElement("span");
	if (u.textContent = r.text, c.append(l, u), o.append(s, c), a.append(o), n.container) a.classList.add("douar-loader-in"), n.container.append(a);
	else {
		let t = e.canvas.parentElement ?? i.body;
		getComputedStyle(t).position === "static" && (t.style.position = "relative"), t.append(a);
	}
	let d = n.theme ?? "dark", f = null, p = !1, m = 0, h = 0, g = 0, _ = 0, v = () => a.classList.toggle("douar-loader-light", d === "light");
	v();
	let y = !1, b = !1, x = (e) => {
		l.textContent = e ? r.refused : r.title, u.textContent = e ?? r.text, s.hidden = !!e;
	}, S = () => {
		if (b && !e.accessError && (b = !1, x(), f?.play(), !e.caching)) return w();
		let t = e.meshes.drawn;
		(e.stats().points > 0 || t.terrain > 0 || t.buildings > 0) && (y = !0), a.classList.toggle("douar-loader-empty", !n.container && !y);
	}, C = () => {
		clearTimeout(h), clearTimeout(_), p || (p = !0, y = !1, m = performance.now(), a.hidden = !1, S(), f ??= qt(s, {
			theme: d,
			fit: .62,
			scatter: .75
		}), f.play(), g = window.setInterval(S, Qt), requestAnimationFrame(() => p && a.classList.add("douar-loader-on")));
	}, w = () => {
		p && !b && (clearTimeout(h), h = window.setTimeout(() => {
			p = !1, clearInterval(g), a.classList.remove("douar-loader-on"), _ = window.setTimeout(() => {
				p || (a.hidden = !0, f?.pause());
			}, 320);
		}, Math.max(0, m + Zt - performance.now())));
	}, T = (e) => e ? C() : w(), E = (e) => {
		e.code !== "payment_required" && (b = !0, x(e.message), C(), f?.pause());
	};
	return e.on("caching", T), e.on("error", E), e.caching && C(), {
		element: a,
		get visible() {
			return p;
		},
		setTheme(e) {
			n.theme || (d = e, v(), f?.setTheme(e));
		},
		remove() {
			e.off("caching", T), e.off("error", E), clearTimeout(h), clearTimeout(_), clearInterval(g), f?.destroy(), a.remove();
		}
	};
}
// src/route.ts
var tn = 8, nn = class extends Error {
	status;
	constructor(e, t) {
		super(e), this.status = t, this.name = "RouteError";
	}
};
async function rn(e, t) {
	if (!Array.isArray(t.points) || t.points.length < 2 || t.points.length > 8) throw new nn("points: 2 to 8 positions", 400);
	let n = new URLSearchParams({ points: t.points.map((e) => `${e[0]},${e[1]}`).join(";") });
	t.crs && n.set("crs", t.crs), t.profile && n.set("profile", t.profile), t.optimization && n.set("optimization", t.optimization), t.avoid?.length && n.set("avoid", t.avoid.join(",")), t.elevation === !1 && n.set("elevation", "0");
	let r = await fetch(e(`/api/v1/route?${n}`), { signal: t.signal }), i = await r.json().catch(() => null);
	if (!r.ok || !i || !Array.isArray(i.line)) throw new nn(i?.error ?? `route: HTTP ${r.status}`, r.status);
	let a = i.stride === 3 ? 3 : 2, o = Math.floor(i.line.length / a), s = new Float64Array(o * 3);
	for (let e = 0; e < o; e++) s[e * 3] = i.line[e * a], s[e * 3 + 1] = i.line[e * a + 1], s[e * 3 + 2] = a === 3 ? i.line[e * a + 2] : NaN;
	let c = (e) => {
		let t = Math.min(Math.max(e, 0), o - 1) * 3;
		return [
			s[t],
			s[t + 1],
			s[t + 2]
		];
	};
	return {
		profile: i.profile,
		optimization: i.optimization,
		distance: i.distance,
		duration: i.duration,
		bbox: i.bbox,
		line: s,
		waypoints: i.legs.map((e) => c(e.from)).concat([c(o - 1)]),
		legs: i.legs.map((e) => ({
			...e,
			steps: e.steps.map((e) => ({
				...e,
				position: c(e.index)
			}))
		})),
		elevation: a === 3 ? i.elevation ?? null : null,
		attribution: i.attribution ?? "",
		version: i.source?.version ?? ""
	};
}
var an = {
	color: "#2f7df6",
	casingColor: "#12439b",
	width: 5,
	minWidth: 5,
	casingWidth: 1.5,
	opacity: 1,
	markers: !0,
	markerColor: "#ffffff"
};
function on(e, t) {
	let n = /^#[0-9a-f]{6}$/i.test(e) ? e : t, r = parseInt(n.slice(1), 16);
	return (r >> 16 & 255 | (r >> 8 & 255) << 8 | (r & 255) << 16 | 255 << 24) >>> 0;
}
var sn = [-200, 5200], cn = class {
	route = null;
	style = { ...an };
	data = /* @__PURE__ */ new ArrayBuffer(0);
	count = 0;
	lines = 0;
	version = 0;
	origin = [
		0,
		0,
		0
	];
	set(e, t) {
		this.route = e, this.style = {
			...an,
			...t
		}, this.build();
	}
	build() {
		this.version++;
		let e = this.route, t = this.style;
		if (!e || e.line.length < 6) {
			this.count = this.lines = 0;
			return;
		}
		let n = e.line.length / 3, r = e.line, i = t.markers ? e.waypoints : [];
		this.data = /* @__PURE__ */ new ArrayBuffer((n - 1 + i.length) * 48);
		let a = new Float32Array(this.data), o = new Uint32Array(this.data), s = [
			(e.bbox[0] + e.bbox[2]) / 2,
			(e.bbox[1] + e.bbox[3]) / 2,
			0
		];
		this.origin = s;
		let c = 25 + .2 * (e.elevation?.step ?? 0), l = on(t.color, an.color), u = on(t.casingColor, an.casingColor), d = 0, f = (e, t, n, r, i, c, l, u, f, p, m, h) => {
			let g = d * 12;
			a[g] = e - s[0], a[g + 1] = t - s[1], a[g + 2] = n - s[0], a[g + 3] = r - s[1], a[g + 4] = i, a[g + 5] = c, a[g + 6] = l, a[g + 7] = u, o[g + 8] = f, o[g + 9] = p;
			let _ = Number.isFinite(m) && Number.isFinite(h);
			a[g + 10] = _ ? m : -1e9, a[g + 11] = _ ? h : -1e9, d++;
		};
		for (let e = 0; e + 1 < n; e++) {
			let n = e * 3, i = n + 3, a = r[n + 2], o = r[i + 2], [s, d] = Number.isFinite(a) && Number.isFinite(o) ? [Math.min(a, o) - c, Math.max(a, o) + c + 30] : sn;
			f(r[n], r[n + 1], r[i], r[i + 1], s, d, t.width / 2, t.minWidth / 2, l, u, a, o);
		}
		this.lines = d;
		let p = on(t.markerColor, an.markerColor);
		for (let e of i) {
			let [n, r] = Number.isFinite(e[2]) ? [e[2] - c, e[2] + c + 30] : sn;
			f(e[0], e[1], e[0], e[1], n, r, t.width * .85, t.minWidth * .95, p, u, e[2], e[2]);
		}
		this.count = d;
	}
	frame(e, t) {
		if (!this.count) return null;
		let n = this.origin, r = this.style;
		return {
			data: this.data,
			count: this.count,
			lines: this.lines,
			version: this.version,
			offset: [
				n[0] - e[0],
				n[1] - e[1],
				n[2] - e[2]
			],
			pxScale: t,
			casingPx: Math.max(0, r.casingWidth) * t,
			opacity: Math.min(1, Math.max(0, r.opacity))
		};
	}
}, ln = [
	"city",
	"district",
	"hamlet",
	"nature",
	"relief",
	"water",
	"poi",
	"street"
], un = {
	usage: {
		attribute: "usage",
		match: {
			Résidentiel: "#e8c37a",
			"Commercial et services": "#d9776a",
			Industriel: "#8f7fb8",
			Agricole: "#9cbf6a",
			Religieux: "#6aa8d9",
			Sportif: "#5cc2a8",
			Annexe: "#c9c3b8",
			Indifférencié: "#a8a49c"
		},
		fallback: "#a8a49c"
	},
	height: {
		attribute: "height",
		stops: [
			[0, "#2c7bb6"],
			[6, "#abd9e9"],
			[12, "#ffffbf"],
			[24, "#fdae61"],
			[48, "#d7191c"]
		]
	},
	floors: {
		attribute: "floors",
		stops: [
			[1, "#fef0d9"],
			[3, "#fdcc8a"],
			[6, "#fc8d59"],
			[12, "#d7301f"]
		],
		fallback: "#a8a49c"
	},
	year: {
		attribute: "year",
		stops: [
			[1800, "#5e3c99"],
			[1900, "#b2abd2"],
			[1950, "#f7f7f7"],
			[1980, "#fdb863"],
			[2020, "#e66101"]
		],
		fallback: "#a8a49c"
	}
}, dn = {
	motorway: 1,
	dual: 2,
	single: 3,
	ramp: 4,
	roundabout: 5,
	gravel: 6,
	track: 7,
	path: 8,
	cycleway: 9,
	stairs: 10
}, fn = {
	terrain: [
		2,
		9,
		66,
		250
	],
	buildings: [6],
	vegetation: [
		1,
		3,
		4,
		5,
		17,
		64,
		65,
		67
	]
}, pn = {
	elevation: 0,
	classification: 1,
	intensity: 2,
	shaded: 3,
	lod: 4,
	ortho: 5,
	returns: 6,
	carte: 5
}, mn = [
	"inconnu",
	"batiment",
	"permeable",
	"impermeable",
	"piscine",
	"sol_nu",
	"eau",
	"neige",
	"conifere",
	"feuillu",
	"broussaille",
	"vigne",
	"pelouse",
	"culture",
	"terre_labouree",
	"serre",
	"coupe",
	"autre",
	"route"
], hn = {
	plan: {
		inconnu: "#e0dbd0",
		batiment: "#d9d0c7",
		permeable: "#e6dccb",
		impermeable: "#e8e6e1",
		piscine: "#7fd3f0",
		sol_nu: "#ece3cf",
		eau: "#9fcbe8",
		neige: "#ffffff",
		conifere: "#7fbf86",
		feuillu: "#9fd18a",
		broussaille: "#b8dc9a",
		vigne: "#e2cbd3",
		pelouse: "#c9e8b4",
		culture: "#efe7b0",
		terre_labouree: "#e9d6a8",
		serre: "#dfe9e4",
		coupe: "#ead2b8",
		autre: "#e0e0e0",
		route: "#ffffff"
	},
	nature: {
		inconnu: "#bfb39a",
		batiment: "#c96a52",
		permeable: "#c9a06a",
		impermeable: "#8d929c",
		piscine: "#22c4f0",
		sol_nu: "#d8c08e",
		eau: "#1f7fc4",
		neige: "#ffffff",
		conifere: "#1d6b38",
		feuillu: "#2f9a3a",
		broussaille: "#a9c93a",
		vigne: "#a5687c",
		pelouse: "#6fd24a",
		culture: "#f0d548",
		terre_labouree: "#c98c3c",
		serre: "#cfe8de",
		coupe: "#e08048",
		autre: "#555555",
		route: "#4a4e57"
	}
}, gn = {
	low: 6,
	medium: 3,
	high: 2,
	ultra: 1
}, B = {
	terrain: "points",
	buildings: "points",
	vegetation: "points",
	buildingsRadius: 0,
	vegetationRadius: 1500,
	roads: "hidden",
	roadsRadius: 1200,
	roadFit: !0,
	roadMarkings: "full",
	roadBridges: !0,
	roadTunnels: !1,
	roadMaxImportance: 6,
	roadNatures: [
		"motorway",
		"dual",
		"single",
		"ramp",
		"roundabout",
		"gravel",
		"track",
		"cycleway"
	],
	roadColor: "#3c3f43",
	markingColor: "#ecebe4",
	cycleColor: "#9a5f52",
	roadWear: .5,
	roadPhoto: .3,
	roadOpacity: 1,
	quality: "auto",
	targetFps: 25,
	colorMode: "ortho",
	ramp: "terrain",
	autoRange: !0,
	zMin: 0,
	zMax: 100,
	pointSize: 1,
	intensityGamma: .8,
	intensityGain: 1.2,
	edl: !0,
	edlStrength: 1,
	edlRadius: 1.4,
	fog: .5,
	distanceFog: !0,
	viewDistance: 3e3,
	viewHeight: 10,
	fogDepth: .5,
	fogDistance: 0,
	exposure: 1,
	contours: !1,
	contourInterval: 5,
	hiddenClasses: [65],
	renderScale: 1,
	adaptive: !1,
	maxDpr: 2,
	antialias: "fxaa",
	buildingEdges: !1,
	buildingEdgeColor: "#3a3f44",
	buildingEdgeWidth: 1,
	buildingEdgeOpacity: .75,
	buildingEdgeParts: "outline",
	buildingEdgeFade: 800,
	budgetMB: 768,
	showBoxes: !1,
	freezeLod: !1,
	capture: !1,
	sky: !0,
	skyColor: "",
	fogColor: "",
	appearFx: "auto",
	appearMs: 750,
	retroPixel: 1,
	retroColors: 0,
	retroDither: 0,
	retroPalette: "none",
	retroScanlines: 0,
	retroCurvature: 0,
	retroVignette: 0,
	orthoVivid: 1,
	orthoEdges: !1,
	orthoEdgeSensitivity: .5,
	orthoHd: !1,
	orthoNoShadows: !1,
	carteTheme: hn.plan,
	carteOutline: .5,
	terrainColors: "auto",
	terrainColor: "#d8d2c4",
	terrainShading: 1,
	buildingColors: "auto",
	buildingRoofColor: "#bdb5ad",
	buildingWallColor: "#e6e0d9",
	buildingPhoto: 0,
	buildingOpacity: 1,
	buildingShading: 1,
	buildingHeightScale: 1,
	buildingMinHeight: 0,
	buildingColorBy: null,
	buildingHideLight: !1,
	buildingHiddenUsages: [],
	buildingHighlightColor: "#ffb020",
	highlightColor: "#ffb020",
	treeColors: "auto",
	treeBroadleafColor: "#5c8047",
	treeConiferColor: "#3a6440",
	treeShrubColor: "#7f9a52",
	treeTrunkColor: "#5c4a38",
	treePhoto: 0,
	treeOpacity: 1,
	treeShading: 1,
	treeScale: 1,
	treeMinHeight: 0,
	treeDensity: 1,
	water: "hidden",
	waterRadius: 2e3,
	waterColors: "auto",
	waterColor: "#1f4f6b",
	waterOpacity: 1,
	waterIntermittent: !0,
	waterStreams: !0,
	waterSea: !0,
	labels: "hidden",
	labelKinds: [
		"city",
		"district",
		"hamlet",
		"nature",
		"relief",
		"water",
		"street"
	],
	labelFont: "system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif",
	labelWeight: 500,
	labelSize: 1,
	labelUppercase: !1,
	labelColor: "#ffffff",
	labelStreetColor: "#ffffff",
	labelNatureColor: "#d9f2c9",
	labelWaterColor: "#cfe6ff",
	labelHaloColor: "#15181c",
	labelHalo: 1.5,
	labelDensity: .5,
	labelOpacity: 1
}, _n = {
	roadColor: B.roadColor,
	markingColor: B.markingColor,
	cycleColor: B.cycleColor,
	roadWear: B.roadWear,
	roadPhoto: B.roadPhoto,
	waterColor: B.waterColor,
	edl: B.edl,
	buildingEdges: B.buildingEdges
}, vn = {
	points: {
		..._n,
		terrain: "points",
		buildings: "points",
		vegetation: "points",
		roads: "hidden",
		buildingsRadius: B.buildingsRadius,
		vegetationRadius: B.vegetationRadius,
		roadsRadius: B.roadsRadius,
		water: "hidden",
		waterRadius: B.waterRadius,
		exposure: B.exposure
	},
	lod1: {
		..._n,
		terrain: "mesh",
		buildings: "mesh",
		vegetation: "mesh",
		roads: "mesh",
		buildingsRadius: 0,
		vegetationRadius: 1500,
		roadsRadius: 1200,
		terrainColors: "auto",
		buildingColors: "auto",
		treeColors: "auto",
		terrainShading: 1,
		buildingShading: 1,
		treeShading: 1,
		buildingOpacity: 1,
		treeOpacity: 1,
		water: "mesh",
		waterRadius: 2e3,
		waterColors: "auto",
		waterOpacity: 1,
		exposure: 1.3
	},
	maquette: {
		terrain: "mesh",
		buildings: "mesh",
		vegetation: "mesh",
		roads: "mesh",
		buildingsRadius: 0,
		vegetationRadius: 1500,
		roadsRadius: 1200,
		terrainColors: "custom",
		terrainColor: "#e4e0d6",
		terrainShading: .6,
		buildingColors: "custom",
		buildingRoofColor: "#fbfaf7",
		buildingWallColor: "#eeebe4",
		buildingPhoto: 0,
		buildingShading: .8,
		treeColors: "custom",
		treeBroadleafColor: "#b9cfa4",
		treeConiferColor: "#9fbc92",
		treeShrubColor: "#cad9b4",
		treeTrunkColor: "#c9bfae",
		treePhoto: 0,
		treeShading: .7,
		buildingOpacity: 1,
		treeOpacity: 1,
		roadColor: "#cfcbc2",
		markingColor: "#ffffff",
		cycleColor: "#d6ad9b",
		roadWear: 0,
		roadPhoto: 0,
		water: "mesh",
		waterRadius: 2e3,
		waterColors: "custom",
		waterColor: "#a9c3cc",
		waterOpacity: 1,
		exposure: 1,
		edl: !1,
		buildingEdges: !0
	}
}, yn = {
	off: {
		retroPixel: 1,
		retroColors: 0,
		retroDither: 0,
		retroPalette: "none",
		retroScanlines: 0,
		retroCurvature: 0,
		retroVignette: 0
	},
	pixel: {
		retroPixel: 4,
		retroColors: 0,
		retroDither: 0,
		retroPalette: "none",
		retroScanlines: 0,
		retroCurvature: 0,
		retroVignette: 0
	},
	console: {
		retroPixel: 3,
		retroColors: 32,
		retroDither: 1,
		retroPalette: "none",
		retroScanlines: .25,
		retroCurvature: .02,
		retroVignette: .3
	},
	crt: {
		retroPixel: 1,
		retroColors: 0,
		retroDither: 0,
		retroPalette: "none",
		retroScanlines: .45,
		retroCurvature: .08,
		retroVignette: .5
	},
	gameboy: {
		retroPixel: 4,
		retroColors: 4,
		retroDither: 1,
		retroPalette: "gameboy",
		retroScanlines: 0,
		retroCurvature: 0,
		retroVignette: 0
	},
	amber: {
		retroPixel: 2,
		retroColors: 8,
		retroDither: .6,
		retroPalette: "amber",
		retroScanlines: .5,
		retroCurvature: .05,
		retroVignette: .45
	}
};
function bn(e) {
	return e === !0 ? "mosaic" : e === !1 ? "dither" : e;
}
// src/layer-features.ts
var xn = [
	"sea",
	"estuary",
	"river",
	"canal",
	"lake",
	"pond",
	"basin",
	"stream",
	"ditch",
	"marsh"
], Sn = [
	"buildings",
	"roads",
	"vegetation"
];
function Cn(e, t) {
	let n = {
		...e,
		...t
	}, r = {};
	return n.hidden && (r.hidden = !0), n.highlight && (r.highlight = !0), r.hidden || r.highlight ? r : null;
}
var wn = class {
	states = /* @__PURE__ */ new Map();
	getState(e) {
		return { ...this.states.get(e) };
	}
	setState(e, t) {
		if (typeof e != "string" || !this.valid(e)) return !1;
		let n = Cn(this.states.get(e), t);
		return n ? this.states.set(e, n) : this.states.delete(e), this.apply(e, n ?? void 0), !0;
	}
	removeState(e, t) {
		if (e === void 0) {
			let e = [...this.states.keys()];
			this.states.clear();
			for (let t of e) this.apply(t, void 0);
		} else t ? this.setState(e, { [t]: void 0 }) : this.states.delete(e) && this.apply(e, void 0);
	}
}, Tn = Object.entries(dn).reduce((e, [t, n]) => (e[n] = t, e), [null]), En = [
	null,
	"both",
	"forward",
	"backward"
], Dn = /^TRONROUT(\d{1,19})$/, On = /^(\d+)\/(\d+)\/(\d+)$/, kn = 14, An = 4, jn = (e, t) => Math.round(e * t) / t, Mn = class extends wn {
	renderer;
	tiles = /* @__PURE__ */ new Map();
	constructor(e) {
		super(), this.renderer = e;
	}
	add(e, t) {
		this.tiles.set(e, t);
		for (let [e, n] of this.states) this.write(t, e, n);
	}
	remove(e) {
		this.tiles.delete(e);
	}
	valid(e) {
		return Dn.test(e) || On.test(e);
	}
	apply(e, t) {
		for (let n of this.tiles.values()) this.write(n, e, t);
	}
	idOf(e, t) {
		let n = e.table.ids[t];
		return n ? `TRONROUT${n.toString().padStart(16, "0")}` : `${e.h.x}/${e.h.y}/${e.table.index[t]}`;
	}
	match(e, t) {
		let n = [], { ids: r, index: i } = e.table, a = Dn.exec(t);
		if (a) {
			let e = BigInt(a[1]);
			if (e) for (let t = 0; t < r.length; t++) r[t] === e && n.push(t);
			return n;
		}
		let o = On.exec(t);
		if (o && +o[1] === e.h.x && +o[2] === e.h.y) for (let e = 0; e < r.length; e++) !r[e] && i[e] === +o[3] && n.push(e);
		return n;
	}
	write(e, t, n) {
		for (let r of this.match(e, t)) {
			let t = 4 * r + 3, i = (e.pieces[t] & ~(Be | Ve) | (n?.hidden ? Be : 0) | (n?.highlight ? Ve : 0)) >>> 0;
			i !== e.pieces[t] && (e.pieces[t] = i, e.gpu && this.renderer.writeRoadPiece(e.gpu, r, e.pieces));
		}
	}
	shown(e, t, n) {
		let r = e.pieces[4 * t], i = r & 15, a = r >> 4 & 15, o = (r >> 16 & 255) - 8;
		return e.pieces[4 * t + 3] & 65536 || i >= 1 && i <= 10 && !(n.natures & 1 << i - 1) || (a === 0 || a > 6 ? 6 : a) > n.maxImportance ? !1 : o >= 0 || n.tunnels;
	}
	at(e, t) {
		let n = null, r = -1, i = kn, a = 0;
		for (let o of this.tiles.values()) {
			let s = o.h.origin, c = o.verts.length / 8, l = e[0] - s[0], u = e[1] - s[1], d = e[2] - s[2];
			if (c < 2 || l < o.h.min[0] - kn || l > o.h.max[0] + kn || u < o.h.min[1] - kn || u > o.h.max[1] + kn) continue;
			let f = new Float32Array(o.verts.buffer, o.verts.byteOffset, o.verts.length), p = o.verts, m = -1, h = !1;
			for (let e = 0; e + 1 < c; e++) {
				let s = 8 * e, c = s + 8, g = p[s + 7] >>> 16;
				if (g !== p[c + 7] >>> 16 || (g !== m && (m = g, h = this.shown(o, g, t)), !h)) continue;
				let _ = f[c] - f[s], v = f[c + 1] - f[s + 1], y = _ * _ + v * v, b = y > 1e-9 ? Math.min(1, Math.max(0, ((l - f[s]) * _ + (u - f[s + 1]) * v) / y)) : 0, x = f[s] + _ * b, S = f[s + 1] + v * b, C = Math.abs(d - (f[s + 2] + (f[c + 2] - f[s + 2]) * b));
				if (C > An) continue;
				let w = _ * (u - f[s + 1]) - v * (l - f[s]) > 0, T = (e) => ((w ? p[e + 5] : p[e + 5] >> 8) & 255) * .05, E = Math.max(0, Math.hypot(l - x, u - S) - (T(s) + (T(c) - T(s)) * b)) + .5 * C;
				E < i && (i = E, n = o, r = g, a = ((p[s + 5] & 255) + (p[s + 5] >> 8 & 255)) * .05 * (1 - b) + ((p[c + 5] & 255) + (p[c + 5] >> 8 & 255)) * .05 * b);
			}
		}
		return n && this.feature(n, r, a);
	}
	get(e) {
		if (typeof e != "string") return null;
		for (let t of this.tiles.values()) {
			let n = this.match(t, e)[0];
			if (n !== void 0) return this.feature(t, n);
		}
		return null;
	}
	meanWidth(e, t) {
		let n = 0, r = 0;
		for (let i = 0; i < e.verts.length / 8; i++) e.verts[8 * i + 7] >>> 16 === t && (n += ((e.verts[8 * i + 5] & 255) + (e.verts[8 * i + 5] >> 8 & 255)) * .05, r++);
		return r ? n / r : 0;
	}
	feature(e, t, n = this.meanWidth(e, t)) {
		let r = e.pieces[4 * t], i = e.pieces[4 * t + 3], a = e.table, o = this.idOf(e, t), s = (r >> 16 & 255) - 8, c = r >> 4 & 15, l = r >> 8 & 15, u = i >> 8 & 255, d = (e) => e === 65535 ? null : a.strings[e] || null;
		return {
			layer: "roads",
			id: o,
			properties: {
				cleabs: a.ids[t] ? o : null,
				name: d(a.name[t]),
				number: d(a.number[t]),
				nature: Tn[r & 15] ?? null,
				importance: c >= 1 && c <= 6 ? c : null,
				lanes: l || null,
				direction: En[r >> 12 & 15] ?? null,
				level: s,
				bridge: s > 0,
				tunnel: s < 0,
				width: jn(n, 100),
				widthBdTopo: u ? u / 10 : null,
				urban: !!(r >>> 24 & 64),
				private: !!(r >>> 24 & 128),
				unpaved: !!(i & 16)
			},
			state: this.getState(o)
		};
	}
}, Nn = [
	"broadleaf",
	"conifer",
	"shrub"
], V = Math.fround, Pn = (e) => V(e - Math.floor(e));
function Fn(e, t) {
	let n = V(.1031), r = Pn(V(V(e) * n)), i = Pn(V(V(t) * n)), a = r, o = V(V(V(r * V(i + V(33.33))) + V(i * V(a + V(33.33)))) + V(a * V(r + V(33.33))));
	return r = V(r + o), i = V(i + o), a = V(a + o), Pn(V(V(r + i) * a));
}
var In = class extends wn {
	renderer;
	tiles = /* @__PURE__ */ new Map();
	constructor(e) {
		super(), this.renderer = e;
	}
	add(e, t) {
		this.tiles.set(e, t);
		for (let [e, n] of this.states) this.write(t, e, n);
	}
	remove(e) {
		this.tiles.delete(e);
	}
	valid(e) {
		return On.test(e);
	}
	apply(e, t) {
		for (let n of this.tiles.values()) this.write(n, e, t);
	}
	indexOf(e, t) {
		let n = On.exec(t);
		return n && +n[1] === e.h.x && +n[2] === e.h.y && +n[3] < e.trees.length / 8 ? +n[3] : -1;
	}
	write(e, t, n) {
		let r = this.indexOf(e, t);
		if (r < 0) return;
		let i = 8 * r + 6, a = (e.trees[i] & ~(He | Ue) | (n?.hidden ? He : 0) | (n?.highlight ? Ue : 0)) >>> 0;
		a !== e.trees[i] && (e.trees[i] = a, e.gpu && this.renderer.writeTree(e.gpu, r, e.trees));
	}
	at(e, t) {
		let n = t.scale > 0 ? t.scale : 1, r = 20 * Math.max(1, n), i = null, a = -1, o = 1;
		for (let s of this.tiles.values()) {
			let c = s.h.origin, l = e[0] - c[0], u = e[1] - c[1], d = e[2] - c[2];
			if (l < -r || u < -r || l > 500 + r || u > 500 + r) continue;
			let f = s.trees, p = new Float32Array(f.buffer, f.byteOffset, f.length);
			for (let e = 0; e < f.length / 8; e++) {
				let r = 8 * e, c = f[r + 6];
				if (c & 1073741824 || p[r + 3] < t.minHeight) continue;
				let m = l - p[r], h = u - p[r + 1], g = f[r + 7], _ = Math.max(g & 255, g >> 8 & 255, g >> 16 & 255, g >>> 24, 64) / 64, v = p[r + 4] * n * 1.12 * _ + .5;
				if (Math.abs(m) > v || Math.abs(h) > v) continue;
				let y = d - p[r + 2];
				if (y < -1 || y > p[r + 3] * n * 1.06 + 1) continue;
				let b = Math.hypot(m, h) / v;
				b >= o || t.density < 1 && Fn(c >>> 2 & 1048575, 11) >= t.density || (o = b, i = s, a = e);
			}
		}
		return i && this.feature(i, a);
	}
	get(e) {
		if (typeof e != "string") return null;
		for (let t of this.tiles.values()) {
			let n = this.indexOf(t, e);
			if (n >= 0) return this.feature(t, n);
		}
		return null;
	}
	feature(e, t) {
		let n = e.trees, r = new Float32Array(n.buffer, n.byteOffset, n.length), i = 8 * t, a = e.h.origin, o = `${e.h.x}/${e.h.y}/${t}`, s = r[i + 3];
		return {
			layer: "vegetation",
			id: o,
			properties: {
				height: jn(s, 100),
				crownRadius: jn(r[i + 4], 10),
				crownBase: jn(Math.min(.9, Math.max(0, r[i + 5])) * s, 10),
				kind: Nn[Math.min(n[i + 6] & 3, 2)],
				position: [
					jn(a[0] + r[i], 100),
					jn(a[1] + r[i + 1], 100),
					jn(a[2] + r[i + 2], 100)
				]
			},
			state: this.getState(o)
		};
	}
}, Ln = (e) => e.id ?? "sea";
function Rn(e, t = null) {
	return {
		layer: "water",
		id: Ln(e),
		properties: {
			cleabs: e.id,
			name: e.name,
			kind: xn[e.kind] ?? "river",
			level: t === null ? null : jn(t, 100),
			intermittent: !!(e.flags & 1),
			salt: !!(e.flags & 2),
			tidal: !!(e.flags & 4)
		},
		state: {}
	};
}
// src/geocode.ts
var zn = [
	"housenumber",
	"street",
	"locality",
	"municipality",
	"poi"
], Bn = 3;
function Vn(e) {
	return e === "only" ? "poi" : e ? "all" : "";
}
async function Hn(e, t) {
	let n = await fetch(e, { signal: t });
	if (!n.ok) {
		let e = await n.json().then((e) => String(e.error ?? ""), () => "");
		throw Error(`douar: geocode ${n.status}${e ? ` (${e})` : ""}`);
	}
	return ((await n.json()).results ?? []).map(({ lon: e, lat: t, x: n, y: r, ...i }) => ({
		...i,
		center: [e, t],
		position: [n, r]
	}));
}
async function Un(e, t, n = {}) {
	let r = t.trim();
	if (r.length < 3) return n.signal?.throwIfAborted(), [];
	let i = new URLSearchParams({ q: r });
	return n.limit !== void 0 && i.set("limit", String(Math.round(n.limit))), n.proximity && (i.set("lon", n.proximity[0].toFixed(5)), i.set("lat", n.proximity[1].toFixed(5))), n.type && i.set("type", n.type), Vn(n.places) && i.set("index", Vn(n.places)), n.citycode && i.set("citycode", n.citycode), Hn(e(`/api/v1/geocode?${i}`), n.signal);
}
async function Wn(e, t, n = {}) {
	let r = new URLSearchParams({
		lon: t[0].toFixed(6),
		lat: t[1].toFixed(6)
	});
	return n.limit !== void 0 && r.set("limit", String(Math.round(n.limit))), n.type && r.set("type", n.type), Vn(n.places) && r.set("index", Vn(n.places)), Hn(e(`/api/v1/geocode/reverse?${r}`), n.signal);
}
function Gn(e) {
	let t = e.type === "municipality" ? Math.min(6e3, Math.max(1500, 1200 + Math.sqrt(e.population ?? 3e3) * 6)) : e.type === "street" ? 700 : e.type === "housenumber" ? 350 : 600;
	return {
		center: [e.center[0], e.center[1]],
		distance: Math.round(t),
		pitch: -40
	};
}
// src/proj.ts
var Kn = 6378137, qn = .0818191910428158, Jn = 3 * Math.PI / 180, Yn = 7e5, Xn = 66e5, Zn = (e) => e * Math.PI / 180, Qn = (e) => Math.cos(e) / Math.sqrt(1 - qn * qn * Math.sin(e) ** 2), $n = (e) => Math.tan(Math.PI / 4 - e / 2) / ((1 - qn * Math.sin(e)) / (1 + qn * Math.sin(e))) ** (qn / 2), er = Zn(44), tr = Zn(49), nr = Zn(46.5), rr = Math.log(Qn(er) / Qn(tr)) / Math.log($n(er) / $n(tr)), ir = Qn(er) / (rr * $n(er) ** rr), ar = Kn * ir * $n(nr) ** rr;
function H(e, t) {
	let n = e - Yn, r = ar - (t - Xn), i = (Math.sign(rr) * Math.hypot(n, r) / (Kn * ir)) ** (1 / rr), a = Math.atan2(n, r) / rr + Jn, o = Math.PI / 2 - 2 * Math.atan(i);
	for (let e = 0; e < 8; e++) {
		let e = qn * Math.sin(o);
		o = Math.PI / 2 - 2 * Math.atan(i * ((1 - e) / (1 + e)) ** (qn / 2));
	}
	return [a * 180 / Math.PI, o * 180 / Math.PI];
}
function or(e, t) {
	let n = Kn * ir * $n(Zn(t)) ** rr, r = rr * (Zn(e) - Jn);
	return [Yn + n * Math.sin(r), Xn + ar - n * Math.cos(r)];
}
function sr(e, t, n) {
	let r = e < 0 ? n : t;
	e = Math.abs(e);
	let i = Math.floor(e), a = Math.floor((e - i) * 60), o = ((e - i) * 60 - a) * 60;
	return `${i}°${String(a).padStart(2, "0")}′${o.toFixed(1).padStart(4, "0")}″${r}`;
}
// src/geojson/color.ts
var cr = {
	black: "#000000",
	white: "#ffffff",
	red: "#ff0000",
	green: "#008000",
	blue: "#0000ff",
	yellow: "#ffff00",
	orange: "#ffa500",
	purple: "#800080",
	pink: "#ffc0cb",
	gray: "#808080",
	grey: "#808080",
	cyan: "#00ffff",
	magenta: "#ff00ff",
	brown: "#a52a2a",
	lime: "#00ff00",
	navy: "#000080",
	teal: "#008080",
	gold: "#ffd700",
	silver: "#c0c0c0",
	maroon: "#800000",
	olive: "#808000",
	aqua: "#00ffff",
	fuchsia: "#ff00ff",
	indigo: "#4b0082",
	violet: "#ee82ee",
	crimson: "#dc143c",
	coral: "#ff7f50",
	salmon: "#fa8072",
	tomato: "#ff6347",
	turquoise: "#40e0d0"
}, lr = (e) => Math.min(1, Math.max(0, e));
function ur(e, t) {
	return e.endsWith("%") ? parseFloat(e) / 100 * t : parseFloat(e);
}
function dr(e, t, n) {
	e = (e % 360 + 360) % 360 / 360;
	let r = n < .5 ? n * (1 + t) : n + t - n * t, i = 2 * n - r, a = (e) => (e = (e + 1) % 1, e < 1 / 6 ? i + (r - i) * 6 * e : e < .5 ? r : e < 2 / 3 ? i + (r - i) * (2 / 3 - e) * 6 : i);
	return [
		a(e + 1 / 3),
		a(e),
		a(e - 1 / 3)
	];
}
function fr(e) {
	if (Array.isArray(e)) return e.length < 3 || e.length > 4 || !e.every((e) => typeof e == "number" && Number.isFinite(e)) ? null : [
		lr(e[0]),
		lr(e[1]),
		lr(e[2]),
		lr(e[3] ?? 1)
	];
	if (typeof e != "string") return null;
	let t = e.trim().toLowerCase();
	if (t === "transparent") return [
		0,
		0,
		0,
		0
	];
	if (cr[t] && (t = cr[t]), t[0] === "#") {
		let e = t.slice(1);
		if (!/^[0-9a-f]+$/.test(e)) return null;
		if (e.length === 3 || e.length === 4) {
			let t = [...e].map((e) => parseInt(e + e, 16) / 255);
			return [
				t[0],
				t[1],
				t[2],
				t[3] ?? 1
			];
		}
		if (e.length === 6 || e.length === 8) {
			let t = [
				0,
				2,
				4,
				6
			].map((t) => parseInt(e.slice(t, t + 2), 16) / 255);
			return [
				t[0],
				t[1],
				t[2],
				e.length === 8 ? t[3] : 1
			];
		}
		return null;
	}
	let n = /^(rgba?|hsla?)\(([^)]*)\)$/.exec(t);
	if (!n) return null;
	let r = n[2].split(/[\s,/]+/).filter(Boolean);
	if (r.length < 3 || r.length > 4) return null;
	let i = r[3] === void 0 ? 1 : ur(r[3], 1), a;
	return a = n[1].startsWith("rgb") ? [
		ur(r[0], 255) / 255,
		ur(r[1], 255) / 255,
		ur(r[2], 255) / 255
	] : dr(parseFloat(r[0]), lr(parseFloat(r[1]) / 100), lr(parseFloat(r[2]) / 100)), [...a, i].every(Number.isFinite) ? [
		lr(a[0]),
		lr(a[1]),
		lr(a[2]),
		lr(i)
	] : null;
}
// src/geojson/expression.ts
var U = (e) => typeof e == "number" ? e : typeof e == "string" && e.trim() !== "" || typeof e == "boolean" ? Number(e) : NaN, W = (e, t) => br(e, t), pr = (e) => (t, n) => t.map((e) => U(W(e, n))).reduce(e), mr = (e) => (t, n) => e(U(W(t[0], n))), hr = (e) => (t, n) => {
	let r = W(t[0], n), i = W(t[1], n);
	return typeof r == typeof i && (typeof r == "number" || typeof r == "string") && e(r, i);
}, gr = (e) => (t, n) => {
	for (let r of t) {
		let t = W(r, n);
		if (typeof t === e) return t;
	}
	return null;
};
function _r(e, t, n) {
	if (typeof e == "number" && typeof t == "number") return e + (t - e) * n;
	let r = fr(e), i = fr(t);
	return r && i ? r.map((e, t) => e + (i[t] - e) * n) : n < 1 ? e : t;
}
var vr = {
	literal: (e) => e[0],
	get: (e, t) => {
		let n = e.length > 1 ? W(e[1], t) : t.properties, r = n && typeof n == "object" ? n[String(W(e[0], t))] : void 0;
		return r === void 0 ? null : r;
	},
	has: (e, t) => {
		let n = e.length > 1 ? W(e[1], t) : t.properties;
		return !!n && typeof n == "object" && String(W(e[0], t)) in n;
	},
	id: (e, t) => t.id ?? null,
	"geometry-type": (e, t) => t.geometryType,
	properties: (e, t) => t.properties,
	"feature-state": (e, t) => t.state[String(W(e[0], t))] ?? null,
	"==": (e, t) => W(e[0], t) === W(e[1], t),
	"!=": (e, t) => W(e[0], t) !== W(e[1], t),
	"<": hr((e, t) => e < t),
	"<=": hr((e, t) => e <= t),
	">": hr((e, t) => e > t),
	">=": hr((e, t) => e >= t),
	"!": (e, t) => !W(e[0], t),
	all: (e, t) => e.every((e) => !!W(e, t)),
	any: (e, t) => e.some((e) => !!W(e, t)),
	in: (e, t) => {
		let n = W(e[0], t), r = W(e[1], t);
		return Array.isArray(r) ? r.includes(n) : typeof r == "string" && r.includes(String(n));
	},
	match: (e, t) => {
		let n = W(e[0], t);
		for (let r = 1; r + 1 < e.length; r += 2) {
			let i = e[r];
			if (Array.isArray(i) ? i.includes(n) : i === n) return W(e[r + 1], t);
		}
		return W(e[e.length - 1], t);
	},
	case: (e, t) => {
		for (let n = 0; n + 1 < e.length; n += 2) if (W(e[n], t)) return W(e[n + 1], t);
		return W(e[e.length - 1], t);
	},
	coalesce: (e, t) => {
		for (let n of e) {
			let e = W(n, t);
			if (e != null) return e;
		}
		return null;
	},
	step: (e, t) => {
		let n = U(W(e[0], t)), r = e[1];
		for (let t = 2; t + 1 < e.length; t += 2) n >= U(e[t]) && (r = e[t + 1]);
		return W(r, t);
	},
	interpolate: (e, t) => {
		let n = e[0], r = Array.isArray(n) && n[0] === "exponential" ? U(n[1]) : 1, i = U(W(e[1], t)), a = e.length;
		if (!(i > U(e[2]))) return W(e[3], t);
		if (i >= U(e[a - 2])) return W(e[a - 1], t);
		for (let n = 2; n + 3 < a; n += 2) {
			let a = U(e[n]), o = U(e[n + 2]);
			if (i < o) {
				let s = o - a, c = i - a, l = s <= 0 ? 0 : r === 1 || !(r > 0) ? c / s : (r ** c - 1) / (r ** s - 1);
				return _r(W(e[n + 1], t), W(e[n + 3], t), l);
			}
		}
		return W(e[a - 1], t);
	},
	"to-number": (e, t) => {
		for (let n of e) {
			let e = U(W(n, t));
			if (Number.isFinite(e)) return e;
		}
		return 0;
	},
	"to-string": (e, t) => {
		let n = W(e[0], t);
		return n == null ? "" : typeof n == "object" ? JSON.stringify(n) : String(n);
	},
	"to-boolean": (e, t) => {
		let n = W(e[0], t);
		return !(n == null || n === !1 || n === 0 || n === "" || typeof n == "number" && Number.isNaN(n));
	},
	number: gr("number"),
	string: gr("string"),
	boolean: gr("boolean"),
	"+": pr((e, t) => e + t),
	"*": pr((e, t) => e * t),
	"-": (e, t) => e.length === 1 ? -U(W(e[0], t)) : U(W(e[0], t)) - U(W(e[1], t)),
	"/": (e, t) => U(W(e[0], t)) / U(W(e[1], t)),
	"%": (e, t) => U(W(e[0], t)) % U(W(e[1], t)),
	"^": (e, t) => U(W(e[0], t)) ** U(W(e[1], t)),
	min: pr(Math.min),
	max: pr(Math.max),
	abs: mr(Math.abs),
	round: mr(Math.round),
	floor: mr(Math.floor),
	ceil: mr(Math.ceil),
	sqrt: mr(Math.sqrt),
	ln: mr(Math.log),
	log10: mr(Math.log10),
	concat: (e, t) => e.map((e) => vr["to-string"]([e], t)).join(""),
	length: (e, t) => {
		let n = W(e[0], t);
		return typeof n == "string" || Array.isArray(n) ? n.length : 0;
	},
	at: (e, t) => {
		let n = W(e[1], t);
		return Array.isArray(n) ? n[U(W(e[0], t))] ?? null : null;
	},
	rgb: (e, t) => [...e.slice(0, 3).map((e) => U(W(e, t)) / 255), 1],
	rgba: (e, t) => [...e.slice(0, 3).map((e) => U(W(e, t)) / 255), U(W(e[3], t))]
};
function yr(e) {
	return Array.isArray(e) && typeof e[0] == "string";
}
function br(e, t) {
	if (!Array.isArray(e)) return e;
	let n = vr[e[0]];
	return n ? n(e.slice(1), t) : null;
}
function xr(e, t = []) {
	if (!Array.isArray(e) || typeof e[0] != "string") return t;
	let n = e[0];
	if (!vr[n]) return t.includes(n) || t.push(n), t;
	if (n === "literal") return t;
	let r = e.slice(1);
	return r.forEach((e, i) => {
		n === "match" && i % 2 == 1 && i < r.length - 1 || (n !== "interpolate" || i !== 0) && xr(e, t);
	}), t;
}
function Sr(e) {
	return Array.isArray(e) && (e[0] === "feature-state" || e[0] !== "literal" && e.some(Sr));
}
var Cr = /* @__PURE__ */ new Set([
	"==",
	"!=",
	"<",
	"<=",
	">",
	">="
]);
function wr(e) {
	return e === "$id" ? ["id"] : e === "$type" ? [
		"match",
		["geometry-type"],
		["Point", "MultiPoint"],
		"Point",
		["LineString", "MultiLineString"],
		"LineString",
		"Polygon"
	] : ["get", e];
}
function Tr(e) {
	if (!Array.isArray(e) || typeof e[0] != "string") return e;
	let t = e[0];
	if (Cr.has(t) && e.length === 3 && typeof e[1] == "string" && !Array.isArray(e[2])) return [
		t,
		wr(e[1]),
		e[2]
	];
	if ((t === "in" || t === "!in") && typeof e[1] == "string" && (e.length !== 3 || !Array.isArray(e[2]))) {
		let n = [
			"in",
			wr(e[1]),
			["literal", e.slice(2)]
		];
		return t === "in" ? n : ["!", n];
	}
	return t === "!has" && typeof e[1] == "string" ? ["!", ["has", e[1]]] : t === "none" ? ["!", ["any", ...e.slice(1).map(Tr)]] : t === "all" || t === "any" || t === "!" ? [t, ...e.slice(1).map(Tr)] : e;
}
// src/geojson/xml.ts
var Er = {
	amp: "&",
	lt: "<",
	gt: ">",
	quot: "\"",
	apos: "'",
	nbsp: "\xA0"
};
function Dr(e) {
	return e.includes("&") ? e.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (e, t) => {
		if (t[0] === "#") {
			let n = t[1] === "x" || t[1] === "X" ? parseInt(t.slice(2), 16) : parseInt(t.slice(1), 10);
			return Number.isFinite(n) && n >= 0 && n <= 1114111 ? String.fromCodePoint(n) : e;
		}
		return Er[t.toLowerCase()] ?? e;
	}) : e;
}
function Or(e) {
	let t = e.indexOf(":");
	return {
		name: t < 0 ? e : e.slice(t + 1),
		prefix: t < 0 ? "" : e.slice(0, t),
		attrs: {},
		children: [],
		text: ""
	};
}
var kr = /([^\s=/>]+)\s*(?:=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;
function Ar(e) {
	let t = Or("#document"), n = [t], r = 0, i = e.length;
	for (e.charCodeAt(0) === 65279 && (r = 1); r < i;) {
		let t = e.indexOf("<", r), a = n[n.length - 1];
		if (t < 0) {
			a.text += Dr(e.slice(r));
			break;
		}
		if (t > r && (a.text += Dr(e.slice(r, t))), e.startsWith("<!--", t)) {
			let n = e.indexOf("-->", t + 4);
			r = n < 0 ? i : n + 3;
		} else if (e.startsWith("<![CDATA[", t)) {
			let n = e.indexOf("]]>", t + 9);
			a.text += e.slice(t + 9, n < 0 ? i : n), r = n < 0 ? i : n + 3;
		} else if (e[t + 1] === "?" || e[t + 1] === "!") {
			let n = e.indexOf("[", t), a = e.indexOf(">", t);
			if (e[t + 1] === "!" && n >= 0 && a >= 0 && n < a) {
				let t = e.indexOf("]>", n);
				r = t < 0 ? i : t + 2;
			} else r = a < 0 ? i : a + 1;
		} else if (e[t + 1] === "/") {
			let a = e.indexOf(">", t), o = e.slice(t + 2, a < 0 ? i : a).trim();
			for (let e = n.length - 1; e > 0; e--) {
				let t = n[e];
				if ((t.prefix ? `${t.prefix}:${t.name}` : t.name) === o) {
					n.length = e;
					break;
				}
			}
			r = a < 0 ? i : a + 1;
		} else {
			let o = t + 1, s = "";
			for (; o < i; o++) {
				let t = e[o];
				if (s) t === s && (s = "");
				else if (t === "\"" || t === "'") s = t;
				else if (t === ">") break;
			}
			let c = e.slice(t + 1, o), l = c.endsWith("/");
			l && (c = c.slice(0, -1));
			let u = /^[^\s/>]+/.exec(c);
			if (r = o + 1, !u) {
				a.text += "<", r = t + 1;
				continue;
			}
			let d = Or(u[0]);
			kr.lastIndex = u[0].length;
			for (let e; e = kr.exec(c);) d.attrs[e[1]] = Dr(e[2] ?? e[3] ?? e[4] ?? "");
			a.children.push(d), l || n.push(d);
		}
	}
	return t;
}
function G(e, t) {
	return e?.children.find((e) => e.name === t);
}
function K(e, t) {
	return e ? e.children.filter((e) => e.name === t) : [];
}
function jr(e, t, n = []) {
	for (let r of e.children) r.name === t ? n.push(r) : jr(r, t, n);
	return n;
}
function q(e, t) {
	return G(e, t)?.text.trim() || void 0;
}
// src/geojson/formats.ts
var Mr = 6371008.8, Nr = Math.PI / 180;
function Pr(e, t) {
	let n = (t[1] - e[1]) * Nr, r = (t[0] - e[0]) * Nr, i = Math.sin(n / 2) ** 2 + Math.cos(e[1] * Nr) * Math.cos(t[1] * Nr) * Math.sin(r / 2) ** 2;
	return 2 * Mr * Math.asin(Math.min(1, Math.sqrt(i)));
}
function Fr(e) {
	let t = 0, n = 0, r = 0, i = !1;
	for (let a of e) for (let e = 1; e < a.length; e++) {
		t += Pr(a[e - 1], a[e]);
		let o = a[e][2] - a[e - 1][2];
		Number.isFinite(o) && (i = !0, o > 0 ? n += o : r -= o);
	}
	let a = { length_m: Math.round(t * 10) / 10 };
	return i && (a.ele_gain_m = Math.round(n * 10) / 10, a.ele_loss_m = Math.round(r * 10) / 10), a;
}
var Ir = (e) => e === void 0 || e.trim() === "" ? NaN : Number(e);
function Lr(e) {
	for (let t of Object.keys(e)) e[t] === void 0 && delete e[t];
	return e;
}
function Rr(e) {
	let t = Ir(e.attrs.lon), n = Ir(e.attrs.lat);
	if (!Number.isFinite(t) || !Number.isFinite(n) || Math.abs(n) > 90 || Math.abs(t) > 180) return null;
	let r = Ir(q(e, "ele"));
	return Number.isFinite(r) ? [
		t,
		n,
		r
	] : [t, n];
}
function zr(e, t) {
	let n = G(e, "link");
	return Lr({
		kind: t,
		name: q(e, "name"),
		desc: q(e, "desc"),
		cmt: q(e, "cmt"),
		src: q(e, "src"),
		type: q(e, "type"),
		sym: q(e, "sym"),
		number: Number.isFinite(Ir(q(e, "number"))) ? Ir(q(e, "number")) : void 0,
		link: n?.attrs.href || n?.text.trim() || void 0
	});
}
function Br(e) {
	let t = [], n = [], r = !0;
	for (let i of e) {
		let e = Rr(i);
		if (!e) continue;
		t.push(e);
		let a = q(i, "time");
		a ? n.push(a) : r = !1;
	}
	return {
		coords: t,
		times: r && n.length ? n : null
	};
}
function Vr(e) {
	let t = G(Ar(e), "gpx");
	if (!t) throw Error("douar: ce fichier n’est pas un GPX (pas d’élément <gpx>)");
	let n = [];
	for (let e of K(t, "wpt")) {
		let t = Rr(e);
		if (!t) continue;
		let r = zr(e, "waypoint");
		t.length > 2 && (r.ele = t[2]);
		let i = q(e, "time");
		i && (r.time = i), n.push({
			type: "Feature",
			geometry: {
				type: "Point",
				coordinates: t
			},
			properties: r
		});
	}
	for (let e of K(t, "rte")) {
		let { coords: t, times: r } = Br(K(e, "rtept"));
		if (t.length < 2) continue;
		let i = {
			...zr(e, "route"),
			...Fr([t])
		};
		r && Object.assign(i, {
			times: r,
			start_time: r[0],
			end_time: r[r.length - 1]
		}), n.push({
			type: "Feature",
			geometry: {
				type: "LineString",
				coordinates: t
			},
			properties: i
		});
	}
	for (let e of K(t, "trk")) {
		let t = K(e, "trkseg").map((e) => Br(K(e, "trkpt"))).filter((e) => e.coords.length >= 2);
		if (!t.length) continue;
		let r = t.map((e) => e.coords), i = {
			...zr(e, "track"),
			...Fr(r)
		};
		if (t.every((e) => e.times)) {
			let e = t.map((e) => e.times), n = e[0][0], r = e[e.length - 1].at(-1);
			Object.assign(i, {
				times: t.length === 1 ? e[0] : e,
				start_time: n,
				end_time: r
			});
			let a = Date.parse(r) - Date.parse(n);
			Number.isFinite(a) && a >= 0 && (i.duration_s = Math.round(a / 1e3));
		}
		let a = r.length === 1 ? {
			type: "LineString",
			coordinates: r[0]
		} : {
			type: "MultiLineString",
			coordinates: r
		};
		n.push({
			type: "Feature",
			geometry: a,
			properties: i
		});
	}
	return {
		type: "FeatureCollection",
		features: n
	};
}
function Hr(e) {
	let t = [];
	if (!e) return t;
	for (let n of e.trim().split(/\s+/)) {
		let e = n.split(",").map(Number);
		e.length < 2 || !Number.isFinite(e[0]) || !Number.isFinite(e[1]) || t.push(e.length > 2 && Number.isFinite(e[2]) ? [
			e[0],
			e[1],
			e[2]
		] : [e[0], e[1]]);
	}
	return t;
}
function Ur(e) {
	return q(e, "altitudeMode") === "absolute";
}
var Wr = (e, t) => t ? e : e.map((e) => [e[0], e[1]]);
function Gr(e, t) {
	let n = Wr(Hr(q(G(e, "LinearRing"), "coordinates")), t);
	if (n.length < 3) return null;
	let r = n[0], i = n[n.length - 1];
	return (r[0] !== i[0] || r[1] !== i[1]) && n.push(r.slice()), n;
}
function Kr(e, t = []) {
	let n = Ur(e);
	switch (e.name) {
		case "Point": {
			let r = Wr(Hr(q(e, "coordinates")), n);
			r.length && t.push({
				type: "Point",
				coordinates: r[0]
			});
			break;
		}
		case "LineString": {
			let r = Wr(Hr(q(e, "coordinates")), n);
			r.length >= 2 && t.push({
				type: "LineString",
				coordinates: r
			});
			break;
		}
		case "LinearRing": {
			let r = Wr(Hr(q(e, "coordinates")), n);
			if (r.length < 3) break;
			(r[0][0] !== r[r.length - 1][0] || r[0][1] !== r[r.length - 1][1]) && r.push(r[0].slice()), t.push({
				type: "Polygon",
				coordinates: [r]
			});
			break;
		}
		case "Polygon": {
			let r = Gr(G(e, "outerBoundaryIs"), n);
			if (!r) break;
			let i = K(e, "innerBoundaryIs").map((e) => Gr(e, n)).filter((e) => !!e);
			t.push({
				type: "Polygon",
				coordinates: [r, ...i]
			});
			break;
		}
		case "Track": {
			let r = K(e, "coord").map((e) => e.text.trim().split(/\s+/).map(Number)).filter((e) => e.length >= 2 && Number.isFinite(e[0]) && Number.isFinite(e[1])).map((e) => n && Number.isFinite(e[2]) ? [
				e[0],
				e[1],
				e[2]
			] : [e[0], e[1]]);
			r.length >= 2 ? t.push({
				type: "LineString",
				coordinates: r
			}) : r.length === 1 && t.push({
				type: "Point",
				coordinates: r[0]
			});
			break;
		}
		case "MultiTrack":
		case "MultiGeometry": for (let n of e.children) Kr(n, t);
	}
	return t;
}
function qr(e) {
	if (!e.length) return null;
	if (e.length === 1) return e[0];
	let t = new Set(e.map((e) => e.type));
	if (t.size === 1) {
		let n = e;
		if (t.has("Point")) return {
			type: "MultiPoint",
			coordinates: n.map((e) => e.coordinates)
		};
		if (t.has("LineString")) return {
			type: "MultiLineString",
			coordinates: n.map((e) => e.coordinates)
		};
		if (t.has("Polygon")) return {
			type: "MultiPolygon",
			coordinates: n.map((e) => e.coordinates)
		};
	}
	return {
		type: "GeometryCollection",
		geometries: e
	};
}
function Jr(e) {
	let t = e?.trim().replace(/^#/, "");
	if (!t || !/^[0-9a-f]{8}$/i.test(t)) return null;
	let n = parseInt(t.slice(0, 2), 16), r = t.slice(2, 4), i = t.slice(4, 6);
	return {
		color: `#${t.slice(6, 8)}${i}${r}`.toLowerCase(),
		opacity: Math.round(n / 255 * 1e3) / 1e3
	};
}
function Yr(e) {
	let t = {};
	if (!e) return t;
	let n = G(e, "LineStyle"), r = Jr(q(n, "color"));
	r && (t.stroke = r.color, t["stroke-opacity"] = r.opacity);
	let i = Ir(q(n, "width"));
	Number.isFinite(i) && (t["stroke-width"] = i);
	let a = G(e, "PolyStyle"), o = Jr(q(a, "color"));
	o && (t.fill = o.color, t["fill-opacity"] = o.opacity), q(a, "fill") === "0" && (t["fill-opacity"] = 0), q(a, "outline") === "0" && (t["stroke-opacity"] = 0);
	let s = G(e, "IconStyle"), c = Jr(q(s, "color"));
	c && (t["marker-color"] = c.color);
	let l = q(G(s, "Icon"), "href");
	l && (t.icon = l);
	let u = Ir(q(s, "scale"));
	return Number.isFinite(u) && (t["marker-scale"] = u), t;
}
function Xr(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of jr(e, "Style")) n.attrs.id && t.set(`#${n.attrs.id}`, Yr(n));
	for (let n of jr(e, "StyleMap")) {
		if (!n.attrs.id) continue;
		let e = K(n, "Pair").find((e) => q(e, "key") === "normal") ?? G(n, "Pair"), r = G(e, "Style"), i = q(e, "styleUrl"), a = r ? Yr(r) : i ? t.get(i.slice(i.indexOf("#"))) : void 0;
		a && t.set(`#${n.attrs.id}`, a);
	}
	return t;
}
function Zr(e) {
	let t = G(Ar(e), "kml");
	if (!t) throw Error("douar: ce fichier n’est pas un KML (pas d’élément <kml>)");
	let n = Xr(t), r = [], i = (e, t) => {
		for (let a of e.children) if (a.name === "Folder" || a.name === "Document") {
			let e = q(a, "name");
			i(a, a.name === "Folder" && e ? [...t, e] : t);
		} else if (a.name === "Placemark") {
			let e = [];
			for (let t of a.children) Kr(t, e);
			let i = qr(e);
			if (!i) continue;
			let o = Lr({
				name: q(a, "name"),
				description: q(a, "description"),
				folder: t.length ? t.join(" / ") : void 0,
				visibility: q(a, "visibility") !== "0" && void 0,
				styleUrl: q(a, "styleUrl")
			}), s = o.styleUrl;
			s && Object.assign(o, n.get(s.slice(s.indexOf("#"))) ?? {}), Object.assign(o, Yr(G(a, "Style")));
			let c = G(a, "ExtendedData");
			for (let e of K(c, "Data")) e.attrs.name && (o[e.attrs.name] = q(e, "value") ?? "");
			for (let e of K(c, "SchemaData")) for (let t of K(e, "SimpleData")) t.attrs.name && (o[t.attrs.name] = t.text.trim());
			let l = a.children.flatMap((e) => e.name === "Track" ? [e] : e.name === "MultiTrack" ? K(e, "Track") : []).flatMap((e) => K(e, "when").map((e) => e.text.trim()));
			l.length && Object.assign(o, {
				times: l,
				start_time: l[0],
				end_time: l[l.length - 1]
			});
			let u = {
				type: "Feature",
				geometry: i,
				properties: o
			};
			a.attrs.id && (u.id = a.attrs.id), r.push(u);
		}
	};
	return i(t, []), {
		type: "FeatureCollection",
		features: r
	};
}
function Qr(e, t) {
	let n = e.slice(0, 2e3).replace(/^﻿/, "").trimStart();
	if (n.startsWith("{") || n.startsWith("[")) return "geojson";
	if (n.startsWith("<")) {
		let e = /<(?![?!])([\w.-]+:)?([\w.-]+)/.exec(n.replace(/<!--[\s\S]*?-->/g, ""))?.[2]?.toLowerCase();
		if (e === "gpx") return "gpx";
		if (e === "kml") return "kml";
	}
	let r = t?.toLowerCase() ?? "";
	return /\.gpx($|[?#])|gpx\+xml/.test(r) ? "gpx" : /\.kml($|[?#])|kml\+xml/.test(r) ? "kml" : /\.(geo)?json($|[?#])|json/.test(r) ? "geojson" : null;
}
function $r(e, t, n) {
	let r = t ?? Qr(e, n);
	if (r === "gpx") return {
		data: Vr(e),
		format: r
	};
	if (r === "kml") return {
		data: Zr(e),
		format: r
	};
	if (r === "geojson") return {
		data: JSON.parse(e),
		format: r
	};
	throw /^\s*PK/.test(e) ? Error("douar: fichier compressé (KMZ ?) : décompressez-le et donnez le doc.kml qu’il contient") : Error("douar: format de fichier inconnu (attendu : GeoJSON, GPX ou KML)");
}
function ei(e, t, n) {
	return $r(e, t, n).data;
}
// src/geojson/earcut.ts
function ti(e, t = []) {
	let n = ni(e, 0, t.length ? t[0] * 2 : e.length, !0), r = [];
	return !n || n.next === n.prev || (t.length && (n = ci(e, t, n)), ii(n, r, 0)), r;
}
function ni(e, t, n, r) {
	let i = null;
	if (r === Ei(e, t, n) > 0) for (let r = t; r < n; r += 2) i = Ci(r / 2, e[r], e[r + 1], i);
	else for (let r = n - 2; r >= t; r -= 2) i = Ci(r / 2, e[r], e[r + 1], i);
	return i && gi(i, i.next) && (wi(i), i = i.next), i;
}
function ri(e, t) {
	if (!e) return e;
	t ||= e;
	let n = e, r;
	do
		if (r = !1, !n.steiner && (gi(n, n.next) || J(n.prev, n, n.next) === 0)) {
			if (wi(n), n = t = n.prev, n === n.next) break;
			r = !0;
		} else n = n.next;
	while (r || n !== t);
	return t;
}
function ii(e, t, n) {
	if (!e) return;
	let r = e;
	for (; e.prev !== e.next;) {
		let i = e.prev, a = e.next;
		if (ai(e)) t.push(i.i, e.i, a.i), wi(e), e = a.next, r = a.next;
		else if (e = a, e === r) {
			n ? n === 1 ? ii(oi(ri(e), t), t, 2) : n === 2 && si(e, t) : ii(ri(e), t, 1);
			break;
		}
	}
}
function ai(e) {
	let t = e.prev, n = e, r = e.next;
	if (J(t, n, r) >= 0) return !1;
	let i = Math.min(t.x, n.x, r.x), a = Math.min(t.y, n.y, r.y), o = Math.max(t.x, n.x, r.x), s = Math.max(t.y, n.y, r.y), c = r.next;
	for (; c !== t;) {
		if (c.x >= i && c.x <= o && c.y >= a && c.y <= s && mi(t.x, t.y, n.x, n.y, r.x, r.y, c.x, c.y) && J(c.prev, c, c.next) >= 0) return !1;
		c = c.next;
	}
	return !0;
}
function oi(e, t) {
	let n = e;
	do {
		let r = n.prev, i = n.next.next;
		!gi(r, i) && _i(r, n, n.next, i) && bi(r, i) && bi(i, r) && (t.push(r.i, n.i, i.i), wi(n), wi(n.next), n = e = i), n = n.next;
	} while (n !== e);
	return ri(n);
}
function si(e, t) {
	let n = e;
	do {
		let e = n.next.next;
		for (; e !== n.prev;) {
			if (n.i !== e.i && hi(n, e)) {
				let r = Si(n, e), i = ri(n, n.next);
				r = ri(r, r.next), ii(i, t, 0), ii(r, t, 0);
				return;
			}
			e = e.next;
		}
		n = n.next;
	} while (n !== e);
}
function ci(e, t, n) {
	let r = [];
	for (let n = 0; n < t.length; n++) {
		let i = ni(e, t[n] * 2, n < t.length - 1 ? t[n + 1] * 2 : e.length, !1);
		i && (i === i.next && (i.steiner = !0), r.push(fi(i)));
	}
	r.sort((e, t) => e.x - t.x || e.y - t.y);
	for (let e of r) n = li(e, n);
	return n;
}
function li(e, t) {
	let n = ui(e, t);
	if (!n) return t;
	let r = Si(n, e);
	return ri(r, r.next), ri(n, n.next);
}
function ui(e, t) {
	let n = t, r = e.x, i = e.y, a = -Infinity, o = null;
	if (gi(e, n)) return n;
	do {
		if (gi(e, n.next)) return n.next;
		if (i <= n.y && i >= n.next.y && n.next.y !== n.y) {
			let e = n.x + (i - n.y) * (n.next.x - n.x) / (n.next.y - n.y);
			if (e <= r && e > a && (a = e, o = n.x < n.next.x ? n : n.next, e === r)) return o;
		}
		n = n.next;
	} while (n !== t);
	if (!o) return null;
	let s = o, c = o.x, l = o.y, u = Infinity;
	n = o;
	do {
		if (r >= n.x && n.x >= c && r !== n.x && pi(i < l ? r : a, i, c, l, i < l ? a : r, i, n.x, n.y)) {
			let t = Math.abs(i - n.y) / (r - n.x);
			bi(n, e) && (t < u || t === u && (n.x > o.x || n.x === o.x && di(o, n))) && (o = n, u = t);
		}
		n = n.next;
	} while (n !== s);
	return o;
}
function di(e, t) {
	return J(e.prev, e, t.prev) < 0 && J(t.next, e, e.next) < 0;
}
function fi(e) {
	let t = e, n = e;
	do
		(t.x < n.x || t.x === n.x && t.y < n.y) && (n = t), t = t.next;
	while (t !== e);
	return n;
}
function pi(e, t, n, r, i, a, o, s) {
	return (i - o) * (t - s) >= (e - o) * (a - s) && (e - o) * (r - s) >= (n - o) * (t - s) && (n - o) * (a - s) >= (i - o) * (r - s);
}
function mi(e, t, n, r, i, a, o, s) {
	return (e !== o || t !== s) && pi(e, t, n, r, i, a, o, s);
}
function hi(e, t) {
	return e.next.i !== t.i && e.prev.i !== t.i && !yi(e, t) && (bi(e, t) && bi(t, e) && xi(e, t) && (J(e.prev, e, t.prev) !== 0 || J(e, t.prev, t) !== 0) || gi(e, t) && J(e.prev, e, e.next) > 0 && J(t.prev, t, t.next) > 0);
}
function J(e, t, n) {
	return (t.y - e.y) * (n.x - t.x) - (t.x - e.x) * (n.y - t.y);
}
function gi(e, t) {
	return e.x === t.x && e.y === t.y;
}
function _i(e, t, n, r) {
	let i = Math.sign(J(e, t, n)), a = Math.sign(J(e, t, r)), o = Math.sign(J(n, r, e)), s = Math.sign(J(n, r, t));
	return !!(i !== a && o !== s || i === 0 && vi(e, n, t) || a === 0 && vi(e, r, t) || o === 0 && vi(n, e, r) || s === 0 && vi(n, t, r));
}
function vi(e, t, n) {
	return t.x <= Math.max(e.x, n.x) && t.x >= Math.min(e.x, n.x) && t.y <= Math.max(e.y, n.y) && t.y >= Math.min(e.y, n.y);
}
function yi(e, t) {
	let n = e;
	do {
		if (n.i !== e.i && n.next.i !== e.i && n.i !== t.i && n.next.i !== t.i && _i(n, n.next, e, t)) return !0;
		n = n.next;
	} while (n !== e);
	return !1;
}
function bi(e, t) {
	return J(e.prev, e, e.next) < 0 ? J(e, t, e.next) >= 0 && J(e, e.prev, t) >= 0 : J(e, t, e.prev) < 0 || J(e, e.next, t) < 0;
}
function xi(e, t) {
	let n = e, r = !1, i = (e.x + t.x) / 2, a = (e.y + t.y) / 2;
	do
		n.y > a != n.next.y > a && n.next.y !== n.y && i < (n.next.x - n.x) * (a - n.y) / (n.next.y - n.y) + n.x && (r = !r), n = n.next;
	while (n !== e);
	return r;
}
function Si(e, t) {
	let n = Ti(e.i, e.x, e.y), r = Ti(t.i, t.x, t.y), i = e.next, a = t.prev;
	return e.next = t, t.prev = e, n.next = i, i.prev = n, r.next = n, n.prev = r, a.next = r, r.prev = a, r;
}
function Ci(e, t, n, r) {
	let i = Ti(e, t, n);
	return r ? (i.next = r.next, i.prev = r, r.next.prev = i, r.next = i) : (i.prev = i, i.next = i), i;
}
function wi(e) {
	e.next.prev = e.prev, e.prev.next = e.next;
}
function Ti(e, t, n) {
	let r = {
		i: e,
		x: t,
		y: n,
		steiner: !1
	};
	return r.prev = r, r.next = r, r;
}
function Ei(e, t, n) {
	let r = 0;
	for (let i = t, a = n - 2; i < n; i += 2) r += (e[a] - e[i]) * (e[i + 1] + e[a + 1]), a = i;
	return r;
}
function Di(e) {
	let t = e;
	return !t || typeof t != "object" ? [] : t.type === "FeatureCollection" ? Array.isArray(t.features) ? t.features.filter((e) => e && typeof e == "object" && e.type === "Feature") : [] : t.type === "Feature" ? [t] : typeof t.type == "string" ? [{
		type: "Feature",
		geometry: t,
		properties: {}
	}] : [];
}
var Oi = class {
	buf = /* @__PURE__ */ new ArrayBuffer(1024);
	f = new Float32Array(this.buf);
	u = new Uint32Array(this.buf);
	n = 0;
	take(e) {
		if (this.n + e > this.f.length) {
			let t = new ArrayBuffer(Math.max(this.buf.byteLength * 2, (this.n + e) * 4));
			new Uint32Array(t).set(this.u.subarray(0, this.n)), this.buf = t, this.f = new Float32Array(t), this.u = new Uint32Array(t);
		}
		let t = this.n;
		return this.n += e, t;
	}
	done() {
		return new Float32Array(this.buf.slice(0, this.n * 4));
	}
};
function ki(e, t = "EPSG:4326", n) {
	let r = Di(e), i = new Oi(), a = new Oi(), o = new Oi(), s = [], c = [], l = null, u = Infinity, d = Infinity, f = -Infinity, p = -Infinity, m = (e) => {
		if (!Array.isArray(e) || !Number.isFinite(e[0]) || !Number.isFinite(e[1])) return null;
		let [n, r] = t === "EPSG:2154" ? [e[0], e[1]] : or(e[0], e[1]);
		if (!Number.isFinite(n) || !Number.isFinite(r)) return null;
		l ||= [Math.round(n), Math.round(r)];
		let i = n - l[0], a = r - l[1];
		return i < u && (u = i), a < d && (d = a), i > f && (f = i), a > p && (p = a), [i, a];
	}, h = (e, t) => {
		let n = [];
		if (!Array.isArray(e)) return n;
		for (let t of e) {
			let e = m(t);
			if (!e) continue;
			let r = n.length;
			r && n[r - 2] === e[0] && n[r - 1] === e[1] || n.push(e[0], e[1]);
		}
		return t && n.length >= 4 && n[0] === n[n.length - 2] && n[1] === n[n.length - 1] && (n.length -= 2), n;
	}, g = (e, t, n) => {
		let r = e.length / 2;
		if (r < 2) return;
		let a = t && r > 2 ? r : r - 1, o = (e) => (t && r > 2 ? (e % r + r) % r : Math.min(r - 1, Math.max(0, e))) * 2;
		for (let r = 0; r < a; r++) {
			let a = i.take(12), s = o(r), c = o(r + 1), l = o(r - 1), u = o(r + 2);
			i.f.set([
				e[s],
				e[s + 1],
				e[c],
				e[c + 1],
				e[l],
				e[l + 1],
				e[u],
				e[u + 1]
			], a), i.u[a + 8] = n, i.u[a + 9] = +!!t, i.u[a + 10] = i.u[a + 11] = 0;
		}
	}, _ = (e, t) => {
		if (!Array.isArray(e)) return;
		let n = [], r = [];
		if (e.forEach((e, i) => {
			let a = h(e, !0);
			if (!(a.length < 6) && !(i > 0 && !n.length)) {
				n.length && r.push(n.length / 2);
				for (let e of a) n.push(e);
				g(a, !0, t);
			}
		}), !n.length) return;
		let i = ti(n, r);
		for (let e = 0; e + 2 < i.length; e += 3) {
			let r = i[e] * 2, o = i[e + 1] * 2, s = i[e + 2] * 2, c = (n[o] - n[r]) * (n[s + 1] - n[r + 1]) - (n[s] - n[r]) * (n[o + 1] - n[r + 1]);
			if (!(Math.abs(c) > 1e-9)) continue;
			let l = a.take(8);
			a.f.set([
				n[r],
				n[r + 1],
				n[o],
				n[o + 1],
				n[s],
				n[s + 1]
			], l), a.u[l + 6] = t, a.u[l + 7] = 0;
		}
	}, v = (e, t) => {
		let n = m(e);
		if (!n) return;
		let r = Number.isFinite(e[2]) ? e[2] : NaN, i = o.take(8);
		o.f.set([
			n[0],
			n[1],
			NaN,
			Number.isNaN(r) ? 0 : r
		], i), o.u[i + 4] = t, o.u[i + 5] = o.u[i + 6] = o.u[i + 7] = 0, s.push(+!Number.isNaN(r));
	}, y = (e, t) => {
		if (e && typeof e == "object") switch (e.type) {
			case "Point":
				v(e.coordinates, t);
				break;
			case "MultiPoint":
				if (Array.isArray(e.coordinates)) for (let n of e.coordinates) v(n, t);
				break;
			case "LineString":
				g(h(e.coordinates, !1), !1, t);
				break;
			case "MultiLineString":
				if (Array.isArray(e.coordinates)) for (let n of e.coordinates) g(h(n, !1), !1, t);
				break;
			case "Polygon":
				_(e.coordinates, t);
				break;
			case "MultiPolygon":
				if (Array.isArray(e.coordinates)) for (let n of e.coordinates) _(n, t);
				break;
			case "GeometryCollection": if (Array.isArray(e.geometries)) for (let n of e.geometries) y(n, t);
		}
	};
	for (let e of r) {
		let t = e.properties && typeof e.properties == "object" ? e.properties : {}, r = n ? t[n] : e.id, i = typeof r == "string" || typeof r == "number" ? r : void 0;
		c.push({
			feature: e,
			id: i,
			properties: t,
			geometryType: e.geometry?.type ?? ""
		}), y(e.geometry, c.length - 1);
	}
	return {
		origin: l ?? [0, 0],
		features: c,
		segs: i.done(),
		tris: a.done(),
		pts: o.done(),
		ptHasZ: Uint8Array.from(s),
		bbox: l && i.n + a.n + o.n > 0 ? [
			u,
			d,
			f,
			p
		] : null
	};
}
// src/geojson/mask.ts
var Ai = 262144, ji = 4, Mi = 2147483648;
function Ni(e, t, n, r, i, a, o, s) {
	let c = 0, l = 1, u = n - e, d = r - t, f = (e, t) => {
		if (e === 0) return t >= 0;
		let n = t / e;
		if (e < 0) {
			if (n > l) return !1;
			n > c && (c = n);
		} else {
			if (n < c) return !1;
			n < l && (l = n);
		}
		return !0;
	};
	return f(-u, e - i) && f(u, o - e) && f(-d, t - a) && f(d, s - t);
}
function Pi(e) {
	let t = e.segs.length / 12, n = new Uint32Array(e.segs.buffer, e.segs.byteOffset, e.segs.length), r = [], i = Infinity, a = Infinity, o = -Infinity, s = -Infinity;
	for (let c = 0; c < t; c++) {
		let t = c * 12;
		if (!(n[t + 9] & 1)) continue;
		let l = e.segs[t], u = e.segs[t + 1], d = e.segs[t + 2], f = e.segs[t + 3];
		r.push(l, u, d, f), i = Math.min(i, l, d), a = Math.min(a, u, f), o = Math.max(o, l, d), s = Math.max(s, u, f);
	}
	let c = r.length / 4;
	if (!c) return null;
	let l = Math.max(o - i, .001), u = Math.max(s - a, .001), d = Math.min(Ai, Math.max(256, c * ji)), f = Math.sqrt(l * u / d);
	f = Math.max(f, Math.max(l, u) / 1024, .001);
	let p = Math.ceil(l / f) + 2, m = Math.ceil(u / f) + 2, h = i - f, g = a - f, _ = new Float32Array(c * 4);
	for (let e = 0; e < c * 4; e += 2) _[e] = r[e] - h, _[e + 1] = r[e + 1] - g;
	let v = new Uint32Array(p * m), y = (e) => {
		let t = f * 1e-4;
		for (let n = 0; n < c; n++) {
			let r = _[n * 4], i = _[n * 4 + 1], a = _[n * 4 + 2], o = _[n * 4 + 3], s = Math.max(0, Math.floor((Math.min(r, a) - t) / f)), c = Math.min(p - 1, Math.floor((Math.max(r, a) + t) / f)), l = Math.max(0, Math.floor((Math.min(i, o) - t) / f)), u = Math.min(m - 1, Math.floor((Math.max(i, o) + t) / f));
			for (let d = l; d <= u; d++) for (let m = s; m <= c; m++) (s === c || l === u || Ni(r, i, a, o, m * f - t, d * f - t, (m + 1) * f + t, (d + 1) * f + t)) && e(d * p + m, n);
		}
	};
	y((e) => v[e]++);
	let b = new Uint32Array(p * m + 1);
	for (let e = 0; e < p * m; e++) b[e + 1] = b[e] + v[e];
	let x = new Uint32Array(Math.max(1, b[p * m])), S = b.slice(0, p * m);
	y((e, t) => x[S[e]++] = t);
	let C = new Uint32Array(p * m * 2), w = [];
	for (let e = 0; e < m; e++) {
		let t = (e + .5) * f;
		w.length = 0;
		for (let e = 0; e < c; e++) {
			let n = _[e * 4 + 1], r = _[e * 4 + 3];
			if (n > t == r > t) continue;
			let i = _[e * 4], a = _[e * 4 + 2];
			w.push(i + (t - n) * (a - i) / (r - n));
		}
		w.sort((e, t) => e - t);
		let n = 0;
		for (let t = 0; t < p; t++) {
			let r = (t + .5) * f;
			for (; n < w.length && w[n] < r;) n++;
			let i = e * p + t;
			C[i * 2] = b[i], C[i * 2 + 1] = (v[i] | (n & 1 ? Mi : 0)) >>> 0;
		}
	}
	return {
		origin: [e.origin[0] + h, e.origin[1] + g],
		cell: f,
		cols: p,
		rows: m,
		cells: C,
		refs: x,
		segs: _
	};
}
var Fi = 1024;
function Ii(e, t, n, r, i, a) {
	let o = i - n, s = a - r, c = o * o + s * s, l = c > 0 ? Math.min(1, Math.max(0, ((e - n) * o + (t - r) * s) / c)) : 0;
	return Math.hypot(e - n - o * l, t - r - s * l);
}
function Li(e, t, n, r, i, a, o, s) {
	let c = (e - i) * (r - a) - (n - i) * (t - a), l = (e - o) * (a - s) - (i - o) * (t - s), u = (e - n) * (s - r) - (o - n) * (t - r);
	return !((c < 0 || l < 0 || u < 0) && (c > 0 || l > 0 || u > 0));
}
var Ri = class {
	n = 1;
	x0 = 0;
	y0 = 0;
	cw = 1;
	ch = 1;
	start = /* @__PURE__ */ new Uint32Array(2);
	items = /* @__PURE__ */ new Uint32Array();
	wide = [];
	g;
	constructor(e) {
		this.g = e;
		let t = e.segs.length / 12, n = e.tris.length / 8, r = e.pts.length / 8, i = t + n + r;
		if (!e.bbox || !i) return;
		let [a, o, s, c] = e.bbox, l = this.n = Math.min(256, Math.max(1, Math.ceil(Math.sqrt(i / 2))));
		this.x0 = a, this.y0 = o, this.cw = Math.max(1e-6, (s - a) / l), this.ch = Math.max(1e-6, (c - o) / l);
		let u = new Uint32Array(l * l + 1), d = [
			0,
			0,
			0,
			0
		], f = (i) => {
			let a = e.segs, o = e.tris, s = e.pts;
			for (let e = 0; e < t; e++) {
				let t = e * 12;
				i(0 | e, this.cells(Math.min(a[t], a[t + 2]), Math.min(a[t + 1], a[t + 3]), Math.max(a[t], a[t + 2]), Math.max(a[t + 1], a[t + 3]), d));
			}
			for (let e = 0; e < n; e++) {
				let t = e * 8;
				i(1 << 28 | e, this.cells(Math.min(o[t], o[t + 2], o[t + 4]), Math.min(o[t + 1], o[t + 3], o[t + 5]), Math.max(o[t], o[t + 2], o[t + 4]), Math.max(o[t + 1], o[t + 3], o[t + 5]), d));
			}
			for (let e = 0; e < r; e++) {
				let t = e * 8;
				i(2 << 28 | e, this.cells(s[t], s[t + 1], s[t], s[t + 1], d));
			}
		}, p = (e) => (e[2] - e[0] + 1) * (e[3] - e[1] + 1) > Fi;
		f((e, t) => {
			if (p(t)) return void this.wide.push(e);
			for (let e = t[1]; e <= t[3]; e++) for (let n = t[0]; n <= t[2]; n++) u[e * l + n + 1]++;
		});
		for (let e = 1; e < u.length; e++) u[e] += u[e - 1];
		this.start = u, this.items = new Uint32Array(u[l * l]);
		let m = u.slice(0, l * l);
		f((e, t) => {
			if (!p(t)) for (let n = t[1]; n <= t[3]; n++) for (let r = t[0]; r <= t[2]; r++) this.items[m[n * l + r]++] = e;
		});
	}
	cells(e, t, n, r, i) {
		let a = this.n, o = (e, t, n) => Math.min(a - 1, Math.max(0, Math.floor((e - t) / n)));
		return i[0] = o(e, this.x0, this.cw), i[1] = o(t, this.y0, this.ch), i[2] = o(n, this.x0, this.cw), i[3] = o(r, this.y0, this.ch), i;
	}
	query(e, t, n, r) {
		let i = this.g.bbox;
		if (!i || e < i[0] - n || t < i[1] - n || e > i[2] + n || t > i[3] + n) return;
		for (let e of this.wide) r(e >>> 28, e & 268435455);
		let a = this.cells(e - n, t - n, e + n, t + n, [
			0,
			0,
			0,
			0
		]);
		for (let e = a[1]; e <= a[3]; e++) for (let t = a[0]; t <= a[2]; t++) {
			let n = e * this.n + t;
			for (let e = this.start[n]; e < this.start[n + 1]; e++) r(this.items[e] >>> 28, this.items[e] & 268435455);
		}
	}
}, zi = [
	0,
	0,
	0,
	1
], Bi = {
	fill: {
		"fill-color": !0,
		"fill-opacity": !0,
		"fill-blend": !1
	},
	line: {
		"line-color": !0,
		"line-opacity": !0,
		"line-width": !0,
		"line-width-unit": !1
	},
	circle: {
		"circle-radius": !0,
		"circle-radius-unit": !1,
		"circle-color": !0,
		"circle-opacity": !0,
		"circle-stroke-width": !0,
		"circle-stroke-color": !0,
		"circle-stroke-opacity": !0,
		"circle-pitch-alignment": !1,
		"circle-elevation-reference": !1,
		"circle-z-offset": !0,
		"circle-occlusion": !1
	}
}, Vi = {
	fill: 8,
	line: 12,
	circle: 8
}, Hi = {
	fill: "tris",
	line: "segs",
	circle: "pts"
}, Ui = "https://data.geopf.fr/altimetrie/1.0/calcul/alti/rest/elevation.json", Wi = 120, Gi = 2, Ki = 3, qi = "#ffffff", Ji = .75, Yi = class {
	type = "geojson";
	id;
	owner;
	constructor(e, t) {
		this.id = e, this.owner = t;
	}
	setData(e) {
		return this.owner.setData(this.id, e);
	}
	get size() {
		return this.owner.sizeOf(this.id);
	}
}, Xi = class {
	sources = /* @__PURE__ */ new Map();
	layers = [];
	frameOut = {
		draped: [],
		markers: []
	};
	mask = null;
	destroyed = !1;
	abort = new AbortController();
	renderer;
	env;
	constructor(e, t) {
		this.renderer = e, this.env = t;
	}
	get empty() {
		return !this.layers.length && !this.mask;
	}
	setMask(e, t, n = {}) {
		if (this.clearMask(), !e) return null;
		let r = Pi(ki(e, t));
		if (!r) return null;
		let i = this.renderer.overlays, a = this.renderer.device.createBuffer({
			size: 48,
			usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
		}), o = (e) => this.buffer(new Float32Array(e.buffer, e.byteOffset, e.length), GPUBufferUsage.STORAGE), s = o(r.cells), c = o(r.refs), l = o(r.segs), u = /* @__PURE__ */ new Float32Array(12);
		u[2] = r.cell, u[8] = r.cols, u[9] = r.rows, this.mask = {
			grid: r,
			buffers: [
				s,
				c,
				l,
				a
			],
			item: {
				bindGroup: i.maskGroup(a, s, c, l),
				uniform: a,
				params: u
			}
		}, this.setMaskStyle({
			color: qi,
			opacity: Ji,
			...n
		});
		let d = r;
		return [
			d.origin[0] + d.cell,
			d.origin[1] + d.cell,
			d.origin[0] + (d.cols - 1) * d.cell,
			d.origin[1] + (d.rows - 1) * d.cell
		];
	}
	setMaskStyle(e) {
		let t = this.mask;
		if (!t) return;
		let n = t.item.params;
		e.color !== void 0 && n.set(fr(e.color) ?? fr(qi), 4), e.opacity !== void 0 && Number.isFinite(e.opacity) && (n[3] = Math.min(1, Math.max(0, e.opacity))), this.env.invalidate();
	}
	getMaskStyle() {
		let e = this.mask?.item.params;
		if (!e) return null;
		let t = (e) => Math.round(Math.min(1, Math.max(0, e)) * 255).toString(16).padStart(2, "0");
		return {
			color: `#${t(e[4])}${t(e[5])}${t(e[6])}${e[7] < 1 ? t(e[7]) : ""}`,
			opacity: e[3]
		};
	}
	clearMask() {
		if (!this.mask) return;
		let [e, t, n, r] = this.mask.buffers;
		for (let r of [
			e,
			t,
			n
		]) this.free(r);
		r.destroy(), this.mask = null, this.env.invalidate();
	}
	addSource(e, t) {
		if (this.sources.has(e)) throw Error(`douar: la source « ${e} » existe déjà`);
		if (!t || t.type !== "geojson") throw Error(`douar: source « ${e} » : seul le type « geojson » est pris en charge`);
		let n = {
			id: e,
			crs: t.crs,
			format: t.format,
			promoteId: t.promoteId,
			geom: ki(null),
			index: null,
			buffers: {},
			states: /* @__PURE__ */ new Map(),
			byId: null,
			generation: 0,
			elevation: "none",
			handle: new Yi(e, this)
		};
		return this.sources.set(e, n), t.data && this.setData(e, t.data).catch((t) => console.warn(`douar: source « ${e} » : ${t.message}`)), n.handle;
	}
	getSource(e) {
		return this.sources.get(e)?.handle;
	}
	bboxOf(e) {
		let t = this.sources.get(e)?.geom;
		if (!t?.bbox) return null;
		let [n, r] = t.origin;
		return [
			t.bbox[0] + n,
			t.bbox[1] + r,
			t.bbox[2] + n,
			t.bbox[3] + r
		];
	}
	sizeOf(e) {
		return this.sources.get(e)?.geom.features.length ?? 0;
	}
	removeSource(e) {
		let t = this.sources.get(e);
		if (!t) return;
		let n = this.layers.find((e) => e.source === t);
		if (n) throw Error(`douar: la source « ${e} » sert encore à la couche « ${n.id} »`);
		t.generation++, this.freeGeometry(t), this.sources.delete(e);
	}
	async setData(e, t) {
		let n = this.sources.get(e);
		if (!n) throw Error(`douar: source « ${e} » inconnue`);
		let r = ++n.generation, i, a = n.crs, o = (e, t) => {
			let r = $r(e, n.format, t);
			return r.format !== "geojson" && (a = "EPSG:4326"), r.data;
		};
		if (typeof t == "string" && /^\s*</.test(t)) i = o(t);
		else if (typeof t == "string" || typeof Blob < "u" && t instanceof Blob) {
			let e, a;
			if (typeof t == "string") {
				let n = await fetch(t, { signal: this.abort.signal });
				if (!n.ok) throw Error(`${t} : HTTP ${n.status}`);
				e = await n.text(), a = `${t} ${n.headers.get("content-type") ?? ""}`;
			} else e = await t.text(), a = `${t.name ?? ""} ${t.type}`;
			if (r !== n.generation || this.destroyed) return;
			i = o(e, a);
		} else i = t;
		this.freeGeometry(n), n.geom = ki(i, a, n.promoteId), n.index = null, n.byId = null, n.elevation = "none";
		for (let e of this.layers) e.source === n && (e.dirty = e.stale = !0);
		this.env.invalidate();
	}
	freeGeometry(e) {
		for (let t of Object.values(e.buffers)) this.free(t);
		e.buffers = {};
	}
	free(e) {
		e && (this.renderer.gpuBytes -= e.size, e.destroy());
	}
	buffer(e, t) {
		let n = Math.max(64, e.byteLength), r = this.renderer.device.createBuffer({
			size: n,
			usage: t | GPUBufferUsage.COPY_DST,
			mappedAtCreation: !0
		});
		return new Uint32Array(r.getMappedRange()).set(new Uint32Array(e.buffer, e.byteOffset, e.length)), r.unmap(), this.renderer.gpuBytes += n, r;
	}
	addLayer(e, t) {
		if (!e || typeof e.id != "string" || !e.id) throw Error("douar: une couche de données doit avoir un « id »");
		if (this.layers.some((t) => t.id === e.id)) throw Error(`douar: la couche « ${e.id} » existe déjà`);
		if (!Bi[e.type]) throw Error(`douar: couche « ${e.id} » : type « ${String(e.type)} » inconnu (fill, line, circle)`);
		let n = !1, r;
		if (typeof e.source == "string" ? r = this.sources.get(e.source) : e.source && typeof e.source == "object" && (this.check(e), this.addSource(e.id, e.source), r = this.sources.get(e.id), n = !0), !r) throw Error(`douar: couche « ${e.id} » : source « ${String(e.source)} » inconnue (addSource d'abord)`);
		n || this.check(e);
		let i = this.renderer.device.createBuffer({
			size: 48,
			usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
		}), a = {
			id: e.id,
			type: e.type,
			source: r,
			ownsSource: n,
			paint: { ...e.paint },
			filter: Tr(e.filter ?? null),
			rawFilter: e.filter ?? null,
			visible: e.layout?.visibility !== "none",
			drape: e.drape === "ground" ? "ground" : "all",
			interactive: e.interactive !== !1,
			styles: /* @__PURE__ */ new Float32Array(),
			stylesBuf: null,
			uniform: i,
			bindGroup: null,
			item: {
				kind: "fill",
				bindGroup: null,
				uniform: i,
				params: /* @__PURE__ */ new Float32Array(12),
				count: 0,
				features: 0
			},
			dirty: !0,
			stale: !0,
			stateful: !1,
			reach: 0,
			outline: 0
		}, o = t === void 0 ? -1 : this.layers.findIndex((e) => e.id === t);
		o < 0 ? this.layers.push(a) : this.layers.splice(o, 0, a), this.env.invalidate();
	}
	check(e) {
		for (let [t, n] of Object.entries(e.paint ?? {})) this.checkPaint(e.id, e.type, t, n);
		this.checkExpression(e.id, "filter", Tr(e.filter ?? null));
	}
	checkPaint(e, t, n, r) {
		if (!(n in Bi[t])) throw Error(`douar: couche « ${e} » (${t}) : propriété « ${n} » inconnue (${Object.keys(Bi[t]).join(", ")})`);
		if (Bi[t][n]) this.checkExpression(e, n, r);
		else if (yr(r)) throw Error(`douar: couche « ${e} » : « ${n} » ne prend pas d'expression`);
	}
	checkExpression(e, t, n) {
		let r = xr(n);
		if (r.length) throw Error(`douar: couche « ${e} », ${t} : opérateur « ${r.join(" », « ")} » inconnu`);
	}
	layer(e) {
		let t = this.layers.find((t) => t.id === e);
		if (!t) throw Error(`douar: couche de données « ${e} » inconnue`);
		return t;
	}
	hasLayer(e) {
		return this.layers.some((t) => t.id === e);
	}
	getLayer(e) {
		let t = this.layers.find((t) => t.id === e);
		if (t) return {
			id: t.id,
			type: t.type,
			source: t.source.id,
			paint: { ...t.paint },
			filter: t.rawFilter,
			layout: { visibility: t.visible ? "visible" : "none" },
			drape: t.drape,
			interactive: t.interactive
		};
	}
	layerIds() {
		return this.layers.map((e) => e.id);
	}
	removeLayer(e) {
		let t = this.layers.findIndex((t) => t.id === e);
		if (t < 0) return;
		let [n] = this.layers.splice(t, 1);
		this.free(n.stylesBuf), n.uniform.destroy(), n.ownsSource && !this.layers.some((e) => e.source === n.source) && this.removeSource(n.source.id), this.env.invalidate();
	}
	moveLayer(e, t) {
		let n = this.layer(e);
		this.layers.splice(this.layers.indexOf(n), 1);
		let r = t === void 0 ? -1 : this.layers.findIndex((e) => e.id === t);
		r < 0 ? this.layers.push(n) : this.layers.splice(r, 0, n), this.env.invalidate();
	}
	setPaintProperty(e, t, n) {
		let r = this.layer(e);
		n == null ? delete r.paint[t] : (this.checkPaint(e, r.type, t, n), r.paint[t] = n), r.dirty = !0, this.env.invalidate();
	}
	getPaintProperty(e, t) {
		return this.layer(e).paint[t];
	}
	setLayoutProperty(e, t, n) {
		let r = this.layer(e);
		if (t !== "visibility") throw Error(`douar: couche « ${e} » : propriété « ${String(t)} » inconnue (visibility)`);
		r.visible = n !== "none", this.env.invalidate();
	}
	getLayoutProperty(e, t) {
		let n = this.layer(e);
		return t === "visibility" ? n.visible ? "visible" : "none" : void 0;
	}
	setFilter(e, t) {
		let n = this.layer(e), r = Tr(t ?? null);
		this.checkExpression(e, "filter", r), n.filter = r, n.rawFilter = t ?? null, n.dirty = !0, this.env.invalidate();
	}
	getFilter(e) {
		return this.layer(e).rawFilter;
	}
	indicesOf(e, t) {
		return e.byId || (e.byId = /* @__PURE__ */ new Map(), e.geom.features.forEach((t, n) => {
			if (t.id === void 0) return;
			let r = e.byId.get(t.id);
			r ? r.push(n) : e.byId.set(t.id, [n]);
		})), e.byId.get(t) ?? [];
	}
	setFeatureState(e, t) {
		let n = this.sources.get(e?.source);
		return !n || e.id === void 0 || e.id === null ? !1 : (n.states.set(e.id, {
			...n.states.get(e.id),
			...t
		}), this.restate(n, e.id), !0);
	}
	removeFeatureState(e, t) {
		let n = this.sources.get(e?.source);
		if (!n) return;
		if (e.id === void 0) {
			let e = [...n.states.keys()];
			n.states.clear();
			for (let t of e) this.restate(n, t);
			return;
		}
		let r = n.states.get(e.id);
		r && (t === void 0 ? n.states.delete(e.id) : (delete r[t], Object.keys(r).length || n.states.delete(e.id)), this.restate(n, e.id));
	}
	getFeatureState(e) {
		return { ...this.sources.get(e?.source)?.states.get(e.id) };
	}
	restate(e, t) {
		let n = this.indicesOf(e, t);
		if (n.length) {
			for (let t of this.layers) {
				if (t.source !== e || !t.stateful || t.dirty || !t.stylesBuf) continue;
				let r = this.styler(t);
				for (let e of n) r(e), this.renderer.device.queue.writeBuffer(t.stylesBuf, e * 16 * 4, t.styles, e * 16, 16);
			}
			this.env.invalidate();
		}
	}
	styler(e) {
		let { paint: t, type: n, source: r } = e, i = {
			properties: {},
			id: void 0,
			geometryType: "",
			state: {}
		}, a = {}, o = (e) => {
			let n = t[e];
			return yr(n) ? br(n, i) : n;
		}, s = (e, t) => {
			let n = fr(o(e)) ?? zi, r = o(t), i = typeof r == "number" && Number.isFinite(r) ? Math.min(1, Math.max(0, r)) : 1;
			return [
				n[0],
				n[1],
				n[2],
				n[3] * i
			];
		}, c = (e, t, n, r) => {
			let i = o(e);
			return typeof i == "number" && Number.isFinite(i) ? Math.min(r, Math.max(n, i)) : t;
		}, l = e.styles;
		return (t) => {
			let o = r.geom.features[t];
			i.properties = o.properties, i.id = o.id, i.geometryType = o.geometryType, i.state = o.id !== void 0 && r.states.get(o.id) || a;
			let u = t * 16;
			l.fill(0, u, u + 16), (e.filter === null || br(e.filter, i)) && (n === "fill" ? l.set(s("fill-color", "fill-opacity"), u) : n === "line" ? (l.set(s("line-color", "line-opacity"), u), l[u + 8] = c("line-width", 1, 0, 1e6), e.reach = Math.max(e.reach, l[u + 8] / 2)) : (l.set(s("circle-color", "circle-opacity"), u), l[u + 8] = c("circle-radius", 5, 0, 1e6), l[u + 9] = c("circle-stroke-width", 0, 0, 1e3), l[u + 9] > 0 && l.set(s("circle-stroke-color", "circle-stroke-opacity"), u + 4), l[u + 10] = c("circle-z-offset", 0, -1e5, 1e5), e.reach = Math.max(e.reach, l[u + 8]), e.outline = Math.max(e.outline, l[u + 9])), l[u + 11] = 1);
		};
	}
	restyle(e) {
		let t = e.source.geom.features.length;
		e.styles.length !== t * 16 && (e.styles = new Float32Array(t * 16), this.free(e.stylesBuf), e.stylesBuf = null, e.stale = !0), e.reach = e.outline = 0, e.stateful = Sr(e.filter) || Object.values(e.paint).some(Sr);
		let n = this.styler(e);
		for (let e = 0; e < t; e++) n(e);
		e.stylesBuf ? t && this.renderer.device.queue.writeBuffer(e.stylesBuf, 0, e.styles) : e.stylesBuf = this.buffer(e.styles, GPUBufferUsage.STORAGE), e.dirty = !1;
	}
	standing(e) {
		return e.type === "circle" && e.paint["circle-pitch-alignment"] !== "map" && e.paint["circle-elevation-reference"] !== "sea";
	}
	points(e, t) {
		let n = e.geom.pts, r = new Float32Array(n.buffer.slice(n.byteOffset, n.byteOffset + n.byteLength));
		for (let e = 2; e < r.length; e += 8) Number.isNaN(r[e]) && (r[e] = t);
		return r;
	}
	async resolveElevations(e) {
		e.elevation = "pending";
		let t = e.generation, n = e.geom.pts, r = n.length / 8, i = [];
		for (let e = 0; e < r; e += Wi) i.push(e);
		await Promise.all(Array.from({ length: Gi }, async () => {
			for (let a = i.shift(); a !== void 0; a = i.shift()) {
				let i = Math.min(r, a + Wi), o = [], s = [];
				for (let t = a; t < i; t++) {
					let r = H(e.geom.origin[0] + n[t * 8], e.geom.origin[1] + n[t * 8 + 1]);
					o.push(r[0].toFixed(6)), s.push(r[1].toFixed(6));
				}
				try {
					let r = `${Ui}?lon=${o.join("|")}&lat=${s.join("|")}&resource=ign_rge_alti_wld&zonly=true`, c = await fetch(r, { signal: AbortSignal.any([this.abort.signal, AbortSignal.timeout(8e3)]) }).then((e) => e.json());
					if (t !== e.generation || this.destroyed) return;
					let l = Array.isArray(c?.elevations) ? c.elevations : [];
					for (let e = a; e < i; e++) {
						let t = l[e - a];
						typeof t == "number" && t > -1e3 && (n[e * 8 + 2] = t);
					}
					this.refreshPoints(e);
				} catch {
					if (t !== e.generation || this.destroyed) return;
				}
			}
		})), t === e.generation && (e.elevation = "done");
	}
	refreshPoints(e) {
		e.buffers.pts && e.geom.pts.length && this.renderer.device.queue.writeBuffer(e.buffers.pts, 0, this.points(e, this.env.groundZ())), this.env.invalidate();
	}
	frame(e, t, n, r, i, a) {
		let s = this.frameOut;
		if (s.draped.length = s.markers.length = 0, s.mask = void 0, this.destroyed || this.empty) return;
		let c = this.mask;
		c && c.item.params[3] > 0 && (c.item.params[0] = c.grid.origin[0] - e[0], c.item.params[1] = c.grid.origin[1] - e[1], c.item.params[10] = i, s.mask = c.item);
		let l = this.renderer.overlays;
		for (let c of this.layers) {
			if (!c.visible) continue;
			let u = c.source, d = u.geom, f = Hi[c.type], p = d[f].length / Vi[c.type];
			if (!p || !d.bbox) continue;
			let m = c.type === "circle" && c.paint["circle-pitch-alignment"] !== "map", h = d.origin[0] - e[0], g = d.origin[1] - e[1], _ = m ? -1e5 : n - e[2], v = m ? 1e5 : r - e[2], y = m ? 0 : 50;
			if (!o(t, [
				h + d.bbox[0] - y,
				g + d.bbox[1] - y,
				_
			], [
				h + d.bbox[2] + y,
				g + d.bbox[3] + y,
				v
			])) continue;
			if (c.dirty && this.restyle(c), this.standing(c) && u.elevation === "none" && this.resolveElevations(u), !u.buffers[f]) {
				u.buffers[f] = this.buffer(f === "pts" ? this.points(u, this.env.groundZ()) : d[f], GPUBufferUsage.STORAGE);
				for (let e of this.layers) e.source === u && e.type === c.type && (e.stale = !0);
			}
			(c.stale || !c.bindGroup) && (c.bindGroup = l.layerGroup(c.uniform, c.stylesBuf, u.buffers[f]), c.stale = !1);
			let b = m ? "marker" : c.type, x = c.item, S = x.params;
			x.kind = b, x.multiply = c.type === "fill" && c.paint["fill-blend"] === "multiply", x.bindGroup = c.bindGroup, x.count = p, x.features = d.features.length, S[0] = h, S[1] = g, S[2] = -e[2], S[3] = 0, S[4] = n - e[2], S[5] = r - e[2], S[6] = 0, S[7] = +(c.paint["circle-elevation-reference"] === "sea"), S[8] = +!!this.metres(c), S[9] = m ? +(c.paint["circle-occlusion"] === "scene") : +(c.drape === "ground"), S[10] = i, S[11] = a, (m ? s.markers : s.draped).push(x);
		}
		return s.draped.length || s.markers.length || s.mask ? s : void 0;
	}
	metres(e) {
		return e.paint[e.type === "line" ? "line-width-unit" : "circle-radius-unit"] === "meters";
	}
	pick(e) {
		if (this.destroyed) return null;
		let t = [], n = null;
		for (let r of [!0, !1]) for (let i = this.layers.length - 1; i >= 0; i--) {
			let a = this.layers[i];
			if (!a.visible || !a.interactive || a.dirty || !a.styles.length) continue;
			let o = a.type === "circle" && a.paint["circle-pitch-alignment"] !== "map";
			if (o === r) {
				if (o) {
					let r = this.pickMarker(a, e);
					if (!r) continue;
					t.length || (n = r.pos), t.push(this.hitOf(a, r.feature));
				} else for (let n of this.pickDraped(a, e)) t.push(this.hitOf(a, n));
			}
		}
		return t.length ? {
			hit: t[0],
			hits: t,
			pos: n
		} : null;
	}
	hitOf(e, t) {
		let n = e.source.geom.features[t];
		return {
			id: n.id,
			properties: n.properties,
			source: e.source.id,
			layer: e.id,
			geometryType: n.geometryType,
			feature: n.feature,
			state: { ...n.id === void 0 ? void 0 : e.source.states.get(n.id) }
		};
	}
	pickMarker(e, t) {
		let n = e.source.geom, r = n.pts, i = e.styles, a = new Uint32Array(r.buffer, r.byteOffset, r.length), o = e.paint["circle-elevation-reference"] === "sea", s = this.metres(e), c = e.paint["circle-occlusion"] === "scene", l = this.env.groundZ(), u = null;
		for (let e = 0; e < r.length; e += 8) {
			let d = a[e + 4], f = d * 16;
			if (!i[f + 11]) continue;
			let p = Number.isNaN(r[e + 2]) ? l : r[e + 2], m = [
				n.origin[0] + r[e],
				n.origin[1] + r[e + 1],
				(o ? r[e + 3] : p) + i[f + 10]
			], h = t.project(m);
			if (!h || h[2] < .1) continue;
			let g = s ? i[f + 8] * t.projScale / h[2] : i[f + 8];
			Math.hypot(h[0] - t.sx, h[1] - t.sy) > g + i[f + 9] + Ki || c && t.pos && t.depth < h[2] - (.5 + 3 * g * h[2] / t.projScale) || (u = {
				feature: d,
				pos: m
			});
		}
		return u;
	}
	pickDraped(e, t) {
		if (!t.pos || e.drape === "ground" && (t.cls === 6 || t.cls >= 3 && t.cls <= 5)) return [];
		let n = e.source, r = n.geom, i = e.styles, a = t.pos[0] - r.origin[0], o = t.pos[1] - r.origin[1], s = t.depth / t.projScale, c = this.metres(e), l = e.type === "fill" ? 0 : (c ? e.reach : e.reach * s) + (e.outline + Ki + 1) * s, u = n.index ??= new Ri(r), d = e.type === "fill" ? 1 : e.type === "line" ? 0 : 2, f = r.segs, p = r.tris, m = r.pts, h = new Uint32Array(f.buffer, f.byteOffset, f.length), g = new Uint32Array(p.buffer, p.byteOffset, p.length), _ = new Uint32Array(m.buffer, m.byteOffset, m.length), v = /* @__PURE__ */ new Set();
		return u.query(a, o, l, (e, t) => {
			if (e !== d) return;
			let n;
			if (e === 1) {
				let e = t * 8;
				if (n = g[e + 6], v.has(n) || !i[n * 16 + 11] || !Li(a, o, p[e], p[e + 1], p[e + 2], p[e + 3], p[e + 4], p[e + 5])) return;
			} else if (e === 0) {
				let e = t * 12;
				n = h[e + 8];
				let r = n * 16;
				if (v.has(n) || !i[r + 11]) return;
				let l = Math.max(c ? i[r + 8] / 2 : i[r + 8] / 2 * s, s / 2) + Ki * s;
				if (Ii(a, o, f[e], f[e + 1], f[e + 2], f[e + 3]) > l) return;
			} else {
				let e = t * 8;
				n = _[e + 4];
				let r = n * 16;
				if (v.has(n) || !i[r + 11]) return;
				let l = Math.max(c ? i[r + 8] : i[r + 8] * s, s / 2) + (i[r + 9] + Ki) * s;
				if (Math.hypot(a - m[e], o - m[e + 1]) > l) return;
			}
			i[n * 16 + 3] <= 0 && i[n * 16 + 7] <= 0 || v.add(n);
		}), [...v].sort((e, t) => t - e);
	}
	destroy() {
		if (!this.destroyed) {
			this.clearMask(), this.destroyed = !0, this.abort.abort();
			for (let e of this.layers) this.free(e.stylesBuf), e.uniform.destroy();
			for (let e of this.sources.values()) e.generation++, this.freeGeometry(e);
			this.layers = [], this.sources.clear();
		}
	}
}, Zi = class {
	id;
	animations;
	size;
	owner;
	asset;
	draws = [];
	skins = [];
	x = 0;
	y = 0;
	z;
	altitude = null;
	lift = 0;
	heading = 0;
	k = 1;
	shown = !0;
	removed = !1;
	track = null;
	from = null;
	fade = 0;
	fadeFor = 0;
	rest;
	pose;
	world;
	root = /* @__PURE__ */ new Float64Array(16);
	tmp = /* @__PURE__ */ new Float64Array(32);
	last = 0;
	shadowRadius = 0;
	shadowBuf = null;
	shadowGroup = null;
	constructor(e, t, n, r, i, a) {
		this.id = e, this.owner = t, this.asset = n;
		let o = n.glb;
		this.animations = o.animations.map((e) => e.name), this.size = [
			o.max[0] - o.min[0],
			o.max[2] - o.min[2],
			o.max[1] - o.min[1]
		];
		let s = o.nodes.length;
		this.rest = {
			t: new Float32Array(s * 3),
			r: new Float32Array(s * 4),
			s: new Float32Array(s * 3)
		}, o.nodes.forEach((e, t) => {
			this.rest.t.set(e.t, t * 3), this.rest.r.set(e.r, t * 4), this.rest.s.set(e.s, t * 3);
		}), this.pose = {
			t: this.rest.t.slice(),
			r: this.rest.r.slice(),
			s: this.rest.s.slice()
		}, this.world = new Float64Array(s * 16), this.z = a;
		for (let e of o.order) {
			let t = o.nodes[e];
			t.mesh < 0 || (n.parts[t.mesh] ?? []).forEach((r, a) => {
				let s = o.meshes[t.mesh][a], c = s.skinned && o.skins[t.skin] ? this.skin(t.skin, i) : null, l = i.uniform(96), u = o.materials[s.material] ?? o.materials[o.materials.length - 1], d = /* @__PURE__ */ new Float32Array(24);
				d.set(u.color, 16), d[20] = +!!c, d[21] = u.cutoff, this.draws.push({
					part: r,
					node: e,
					uniform: l,
					data: d,
					skinned: !!c,
					group: i.group(l, n.textures[s.material] ?? null, c?.buffer ?? null)
				});
			});
		}
		r.shadow && (this.shadowRadius = typeof r.shadow == "number" ? r.shadow : .55 * Math.max(this.size[0], this.size[1], .2), this.shadowBuf = i.uniform(32), this.shadowGroup = i.shadowGroup(this.shadowBuf)), r.center && ([this.x, this.y] = or(r.center[0], r.center[1])), r.position && ([this.x, this.y] = r.position, r.position.length > 2 && (this.altitude = r.position[2])), r.altitude !== void 0 && (this.altitude = r.altitude), this.lift = r.lift ?? 0, this.heading = r.bearing ?? 0, this.k = r.scale ?? 1, this.shown = r.visible ?? !0, r.animation !== void 0 && this.play(r.animation, { fade: 0 });
	}
	skin(e, t) {
		let n = this.skins.find((t) => t.index === e);
		if (!n) {
			let r = this.asset.glb.skins[e].joints.length;
			n = {
				index: e,
				buffer: t.jointBuffer(r),
				data: new Float32Array(Math.max(1, r) * 16)
			}, this.skins.push(n);
		}
		return n;
	}
	get position() {
		return [
			this.x,
			this.y,
			this.z
		];
	}
	get center() {
		return H(this.x, this.y);
	}
	get bearing() {
		return this.heading;
	}
	get scale() {
		return this.k;
	}
	get visible() {
		return this.shown;
	}
	setPosition(e) {
		return this.x = e[0], this.y = e[1], e.length > 2 && (this.altitude = e[2]), this.changed();
	}
	setCenter(e) {
		return [this.x, this.y] = or(e[0], e[1]), this.changed();
	}
	setAltitude(e) {
		return this.altitude = e, this.changed();
	}
	setBearing(e) {
		return this.heading = e, this.changed();
	}
	setScale(e) {
		return this.k = e, this.changed();
	}
	setVisible(e) {
		return this.shown = e, this.changed();
	}
	changed() {
		return this.owner.env.invalidate(), this;
	}
	get animation() {
		return this.track?.anim.name ?? null;
	}
	play(e = 0, t = {}) {
		let n = this.asset.glb.animations, r = typeof e == "number" ? n[e] : n.find((t) => t.name === e);
		return r ? this.track?.anim === r ? (this.track.speed = t.speed ?? this.track.speed, this.track.loop = t.loop ?? this.track.loop, !this.track.loop && this.track.time >= r.duration && (this.track.time = 0), this.changed()) : (this.blendFrom(t.fade ?? .2), this.track = {
			anim: r,
			time: 0,
			speed: t.speed ?? 1,
			loop: t.loop ?? !0
		}, this.changed()) : (console.warn(`douar: modèle « ${this.id} » : animation « ${e} » absente (${this.animations.join(", ") || "aucune"})`), this);
	}
	stop(e = .2) {
		return this.track ? (this.blendFrom(e), this.track = null, this.changed()) : this;
	}
	blendFrom(e) {
		this.fadeFor = Math.max(0, e), this.fade = this.fadeFor > 0 ? 0 : 1, this.from = this.fadeFor > 0 ? {
			t: this.pose.t.slice(),
			r: this.pose.r.slice(),
			s: this.pose.s.slice()
		} : null;
	}
	get moving() {
		if (!this.shown) return !1;
		let e = this.track;
		return !!this.from || !!e && e.speed !== 0 && (e.loop || e.time < e.anim.duration);
	}
	update(e, t, r, i) {
		let a = this.last ? Math.min(.1, (t - this.last) / 1e3) : 0;
		this.last = t;
		let o = this.asset.glb, s = this.pose, c = this.track;
		if (c) {
			c.time += a * c.speed;
			let e = c.anim.duration;
			c.time = c.loop && e > 0 ? (c.time % e + e) % e : Math.min(Math.max(c.time, 0), e);
		}
		if (Qi(this.rest, c, s), this.from) {
			this.fade = this.fadeFor > 0 ? Math.min(1, this.fade + a / this.fadeFor) : 1;
			let e = this.fade * this.fade * (3 - 2 * this.fade);
			$i(this.from, s, e), this.fade >= 1 && (this.from = null);
		}
		let l = this.world, u = this.tmp;
		for (let e of o.order) {
			let t = o.nodes[e].parent;
			t >= 0 ? (ke(s.t.subarray(e * 3), s.r.subarray(e * 4), s.s.subarray(e * 3), u, 0), Ae(l, t * 16, u, 0, l, e * 16)) : ke(s.t.subarray(e * 3), s.r.subarray(e * 4), s.s.subarray(e * 3), l, e * 16);
		}
		if (this.altitude !== null) this.z = this.altitude;
		else {
			let e = i.ground(this.x, this.y);
			e !== null && (this.z = e + this.lift);
		}
		let d = Math.PI - this.heading * n, f = Math.cos(d) * this.k, p = Math.sin(d) * this.k, m = this.root;
		m.fill(0), m[0] = f, m[1] = p, m[6] = this.k, m[8] = p, m[9] = -f, m[12] = this.x - e[0], m[13] = this.y - e[1], m[14] = this.z - e[2], m[15] = 1;
		for (let e of this.skins) {
			let t = o.skins[e.index];
			for (let n = 0; n < t.joints.length; n++) Ae(l, t.joints[n] * 16, t.inverseBind, n * 16, e.data, n * 16);
			r.write(e.buffer, e.data);
		}
		for (let e of this.draws) e.skinned ? e.data.set(m, 0) : Ae(m, 0, l, e.node * 16, e.data, 0), r.write(e.uniform, e.data);
		if (this.shadowBuf) {
			let t = this.altitude === null ? this.z - this.lift : i.ground(this.x, this.y) ?? this.z, n = Math.max(0, this.z - t), a = this.shadowRadius * this.k, o = 1 / (1 + n / (4 * a + .001));
			r.write(this.shadowBuf, new Float32Array([
				m[12],
				m[13],
				t - e[2],
				a * (.6 + .4 * o),
				.34 * o,
				0,
				0,
				0
			]));
		}
	}
	remove() {
		if (!this.removed) {
			this.removed = !0;
			for (let e of this.draws) e.uniform.destroy();
			for (let e of this.skins) e.buffer.destroy();
			this.shadowBuf?.destroy(), this.owner.dropped(this);
		}
	}
};
function Qi(e, t, n) {
	if (n.t.set(e.t), n.r.set(e.r), n.s.set(e.s), t) for (let e of t.anim.channels) {
		let r = e.times, i = r.length, a = e.path === "rotation" ? 4 : 3, o = e.path === "translation" ? n.t : e.path === "rotation" ? n.r : n.s, s = e.node * a, c = e.interpolation === "CUBICSPLINE", l = c ? a * 3 : a, u = c ? a : 0, d = 0, f = i - 1, p = Math.min(Math.max(t.time, r[0]), r[f]);
		for (; f - d > 1;) {
			let e = d + f >> 1;
			r[e] <= p ? d = e : f = e;
		}
		let m = r[f] - r[d], h = e.interpolation === "STEP" || m <= 0 ? 0 : (p - r[d]) / m, g = d * l + u, _ = f * l + u, v = e.values;
		if (a === 4) {
			let e = v[g] * v[_] + v[g + 1] * v[_ + 1] + v[g + 2] * v[_ + 2] + v[g + 3] * v[_ + 3] < 0 ? -1 : 1, t = 0;
			for (let n = 0; n < 4; n++) o[s + n] = v[g + n] * (1 - h) + e * v[_ + n] * h, t += o[s + n] * o[s + n];
			t = Math.sqrt(t) || 1;
			for (let e = 0; e < 4; e++) o[s + e] /= t;
		} else for (let e = 0; e < 3; e++) o[s + e] = v[g + e] * (1 - h) + v[_ + e] * h;
	}
}
function $i(e, t, n) {
	for (let r = 0; r < t.t.length; r++) t.t[r] = e.t[r] + (t.t[r] - e.t[r]) * n, t.s[r] = e.s[r] + (t.s[r] - e.s[r]) * n;
	let r = e.r, i = t.r;
	for (let e = 0; e < i.length; e += 4) {
		let t = r[e] * i[e] + r[e + 1] * i[e + 1] + r[e + 2] * i[e + 2] + r[e + 3] * i[e + 3] < 0 ? -1 : 1, a = 0;
		for (let o = 0; o < 4; o++) i[e + o] = r[e + o] * (1 - n) + t * i[e + o] * n, a += i[e + o] * i[e + o];
		a = Math.sqrt(a) || 1;
		for (let t = 0; t < 4; t++) i[e + t] /= a;
	}
}
var ea = class {
	env;
	gpu;
	models = /* @__PURE__ */ new Map();
	assets = /* @__PURE__ */ new Map();
	frameOut = {
		draws: [],
		shadows: []
	};
	destroyed = !1;
	nextData = 0;
	gpuBytes = 0;
	constructor(e, t) {
		this.gpu = e, this.env = t;
	}
	get empty() {
		return !this.models.size;
	}
	get animating() {
		for (let e of this.models.values()) if (e.moving) return !0;
		return !1;
	}
	async add(e, t) {
		if (this.models.has(e)) throw Error(`douar: le modèle « ${e} » existe déjà`);
		if (!t.url && !t.data) throw Error(`douar: modèle « ${e} » : il faut « url » ou « data »`);
		let n = t.url ? new URL(t.url, location.href).href : `data:${this.nextData++}`, r = this.assets.get(n);
		r || (r = this.load(n, t), this.assets.set(n, r), r.catch(() => this.assets.delete(n)));
		let i = await r;
		if (this.destroyed) throw Error("douar: la carte a été retirée");
		if (this.models.has(e)) throw Error(`douar: le modèle « ${e} » existe déjà`);
		i.refs++;
		let a = new Zi(e, this, i, t, this.gpu(), this.env.groundZ());
		return this.models.set(e, a), this.env.invalidate(), a;
	}
	async load(e, t) {
		let n = t.data;
		if (!n) {
			let e = await fetch(t.url);
			if (!e.ok) throw Error(`douar: modèle introuvable (${e.status}) : ${t.url}`);
			n = await e.arrayBuffer();
		}
		let r = Te(n), i = this.gpu(), a = r.meshes.map((e) => e.map((e) => i.createPart(e))), o = /* @__PURE__ */ new Map(), s = [];
		for (let e of r.materials) e.image >= 0 && r.images[e.image] && !o.has(e.image) && o.set(e.image, await i.createTexture(r.images[e.image]).catch(() => null)), s.push(o.get(e.image) ?? null);
		let c = [...o.values()].filter((e) => !!e), l = a.flat().reduce((e, t) => e + t.bytes, 0) + c.reduce((e, t) => e + t.width * t.height * 16 / 3, 0);
		return this.gpuBytes += l, {
			key: e,
			glb: r,
			parts: a,
			textures: s,
			owned: c,
			bytes: l,
			refs: 0
		};
	}
	get(e) {
		return this.models.get(e);
	}
	ids() {
		return [...this.models.keys()];
	}
	remove(e) {
		this.models.get(e)?.remove();
	}
	dropped(e) {
		this.models.get(e.id) === e && this.models.delete(e.id);
		let t = e.asset;
		--t.refs <= 0 && !this.destroyed && (this.assets.delete(t.key), this.free(t)), this.env.invalidate();
	}
	free(e) {
		for (let t of e.parts.flat()) t.vertex.destroy(), t.index?.destroy();
		for (let t of e.owned) t.destroy();
		this.gpuBytes -= e.bytes;
	}
	frame(e, t) {
		if (!this.models.size) return;
		let n = this.frameOut, r = this.gpu();
		n.draws.length = 0, n.shadows.length = 0;
		for (let i of this.models.values()) if (i.visible) {
			i.update(e, t, r, this.env);
			for (let e of i.draws) n.draws.push(e);
			i.shadowGroup && n.shadows.push(i.shadowGroup);
		}
		return n.draws.length ? n : void 0;
	}
	destroy() {
		this.destroyed = !0;
		for (let e of [...this.models.values()]) e.remove();
		for (let e of this.assets.values()) e.then((e) => this.free(e), () => {});
		this.assets.clear();
	}
}, ta = {
	carte: 3,
	sansombre: 3,
	photo: 2
}, na = R / 2, ra = 6e3, ia = 15e3, aa = 16, oa = [
	-1e5,
	6e6,
	13e5,
	72e5
], sa = 1, ca = 2e4, la = 51.2, ua = 140, da = 204.8, fa = 1500, pa = 256, ma = "IGNF_COSIA_2021-2023,IGNF_COSIA_2024-2026", ha = "https://data.geopf.fr/wms-r/wms", ga = "HR.ORTHOIMAGERY.ORTHOPHOTOS", _a = 200, va = 1100, ya = [
	3,
	1,
	2,
	4,
	5,
	6,
	7,
	8
], ba = {
	7: 25e3,
	8: 1e5
}, xa = 6, Sa = class {
	renderer;
	api;
	levels = [];
	enabled = !1;
	hd = !1;
	source = "photo";
	noShadows = !1;
	onChange;
	focus = [0, 0];
	height = Infinity;
	hdBusy = !1;
	hdCanvas = null;
	hdTiles = /* @__PURE__ */ new Map();
	carteTiles = /* @__PURE__ */ new Map();
	carteSmall = /* @__PURE__ */ new Map();
	carteCanvas = null;
	carteRequests = 0;
	carteErrors = 0;
	photoTiles = [];
	photoCanvas = null;
	photoOff = !1;
	photoRetryAt = 0;
	photoRequests = 0;
	photoErrors = 0;
	speed = 0;
	sample = [
		0,
		0,
		-1
	];
	movedAt = -Infinity;
	speedTimer = 0;
	hdRequests = 0;
	hdErrors = 0;
	nextAt = 0;
	busy = !1;
	timer = 0;
	backoffUntil = 0;
	dead = !1;
	requests = 0;
	errors = 0;
	bytesReceived = 0;
	constructor(e, t) {
		this.renderer = e, this.api = t, this.levels.push({
			extent: la,
			src: null,
			center: null,
			loading: !1,
			failed: !1
		});
		for (let e = 1; e < 9; e++) this.levels.push({
			extent: _a * 4 ** (e - 1),
			src: null,
			center: null,
			loading: !1,
			failed: !1
		});
	}
	uniforms(e) {
		let t = /* @__PURE__ */ new Float32Array(36);
		return this.levels.forEach((n, r) => {
			n.center && n.src && (r === 0 && (this.source !== "photo" || this.noShadows || !this.hd || this.height > ua * 1.5) || t.set([
				n.center[0] - e[0],
				n.center[1] - e[1],
				n.extent,
				n.src === "carte" ? n.server ? 3 : 2 : 1
			], r * 4));
		}), t;
	}
	setFocus(e, t, n = Infinity) {
		let r = performance.now(), i = e !== this.focus[0] || t !== this.focus[1], a = i && r - this.movedAt > 200;
		i && (this.movedAt = r);
		let [o, s, c] = this.sample;
		if (c < 0 || a) this.sample = [
			e,
			t,
			r
		], a && (this.speed = 0);
		else if (r - c >= 50) {
			let i = (r - c) / 1e3, a = Math.hypot(e - o, t - s) / i;
			a > ca * Math.max(1, n / 1e3) ? this.speed = 0 : this.speed += (a - this.speed) * (1 - Math.exp(-i / .25)), this.sample = [
				e,
				t,
				r
			];
		}
		this.focus = [e, t], this.height = n, this.pump(), this.pumpHd();
	}
	aligned(e) {
		return this.source === "photo" && e.extent > _a;
	}
	wanted(e) {
		let t = e.extent === la ? la / 2 : this.aligned(e) ? e.extent / 2 : e.extent / 8;
		return [Math.round(this.focus[0] / t) * t, Math.round(this.focus[1] / t) * t];
	}
	focusSpeed() {
		return performance.now() - this.movedAt > 300 ? 0 : this.speed;
	}
	keepsUp(e) {
		let t = this.levels[e];
		return this.source !== "photo" || this.focusSpeed() * sa < t.extent / (this.aligned(t) ? 4 : 6);
	}
	dropPhotoTiles() {
		this.photoTiles = [];
	}
	stale(e) {
		if (!e.center) return !0;
		if (this.aligned(e)) {
			let t = e.extent * 5 / 16;
			return Math.abs(this.focus[0] - e.center[0]) > t || Math.abs(this.focus[1] - e.center[1]) > t;
		}
		let t = this.wanted(e);
		return Math.abs(t[0] - e.center[0]) > e.extent / 6 || Math.abs(t[1] - e.center[1]) > e.extent / 6;
	}
	destroy() {
		this.enabled = !1, this.dead = !0, clearTimeout(this.timer), clearTimeout(this.speedTimer);
	}
	pump() {
		if (!this.enabled || this.busy || this.dead) return;
		let e = performance.now();
		if (e < this.nextAt || e < this.backoffUntil) {
			this.timer ||= window.setTimeout(() => {
				this.timer = 0, this.pump();
			}, Math.max(this.nextAt, this.backoffUntil) - e + 5);
			return;
		}
		let t = [...this.levels.keys()].filter((e) => e > 0 && this.needed(e) && this.stale(this.levels[e])), n = ya.find((e) => this.needed(e) && (!this.levels[e].center || this.levels[e].src !== this.want(e))) ?? t.find((e) => this.keepsUp(e)) ?? (this.wideDue() ? 2 : void 0);
		n === void 0 ? t.length && !this.speedTimer && (this.speedTimer = window.setTimeout(() => {
			this.speedTimer = 0, this.pump();
		}, 250)) : this.load(n);
	}
	wideDue() {
		let e = this.levels[2];
		return this.source === "carte" && !!this.api && this.height < fa && !e.server && !e.fallback;
	}
	needed(e) {
		return !(e in ba) || this.height >= ba[e];
	}
	want(e) {
		return this.source === "carte" ? "carte" : this.noShadows && e === 1 && this.api ? "sansombre" : "photo";
	}
	async load(e) {
		let t = this.levels[e], n = this.wanted(t), r = this.want(e), i = t.extent / 2, a = r === "carte", o = new URLSearchParams({
			SERVICE: "WMS",
			VERSION: "1.3.0",
			REQUEST: "GetMap",
			LAYERS: a ? ma : ga,
			STYLES: "",
			CRS: "EPSG:2154",
			BBOX: `${n[0] - i},${n[1] - i},${n[0] + i},${n[1] + i}`,
			WIDTH: String(R),
			HEIGHT: String(R),
			FORMAT: a ? "image/png" : "image/jpeg",
			...a ? { TRANSPARENT: "TRUE" } : {}
		});
		this.busy = !0, t.loading = !0;
		try {
			let i = a && e === 2 && this.height < fa, s = !!this.api && (r === "sansombre" || a && e === 1 || i);
			if (s) {
				let r = a ? "carte" : "sansombre";
				if (!await this.composeServer(r, n, t.extent, e)) {
					if (!i) throw Error(`tuiles ${r} indisponibles`);
					s = !1;
				}
			}
			if (t.fallback = i && !s, r === "photo" && e <= xa && this.api && !this.photoOff && performance.now() >= this.photoRetryAt) {
				let r = await this.composePhoto(n, t.extent, e);
				r === "ok" ? s = !0 : r === "gone" ? this.photoOff = !0 : this.photoRetryAt = performance.now() + ia, r !== "ok" && console.warn(`ortho : tuiles photo du serveur ${r === "gone" ? "absentes" : "en échec"}, WMS de l'IGN`);
			}
			if (!s) {
				this.nextAt = performance.now() + va, this.requests++;
				let t = await fetch(`${ha}?${o}`, { mode: "cors" });
				if (t.status === 429) throw this.backoffUntil = performance.now() + 8e3, Error("429");
				if (!t.ok) throw Error(`HTTP ${t.status}`);
				let n = await t.blob();
				if (!n.type.startsWith("image/")) throw Error(`réponse inattendue (${n.type})`);
				this.bytesReceived += n.size;
				let r = await createImageBitmap(n, {
					colorSpaceConversion: "none",
					premultiplyAlpha: "none"
				});
				if (this.dead) return r.close();
				this.renderer.uploadOrtho(e, r), r.close();
			}
			if (this.dead) return;
			t.center = n, t.src = r, t.server = s, t.failed = !1, this.onChange?.();
		} catch (e) {
			this.errors++, t.failed = !0, console.warn("ortho", e), this.nextAt = performance.now() + 3e3;
		} finally {
			t.loading = !1, this.busy = !1, this.pump();
		}
	}
	pumpHd() {
		let e = this.levels[0];
		if (!this.hd || !this.api || !this.enabled || this.dead || this.hdBusy || this.height > ua || this.source !== "photo" || this.noShadows || e.center && !this.stale(e)) return;
		let t = this.wanted(e);
		this.hdBusy = !0, e.loading = !0, this.composeHd(t).then((n) => {
			e.failed = !n, n && !this.dead && (e.center = t, e.src = "photo", this.onChange?.());
		}).catch((t) => {
			e.failed = !0, this.hdErrors++, console.warn("ortho hd", t);
		}).finally(() => {
			e.loading = !1, this.hdBusy = !1, !this.dead && e.center && this.stale(e) && setTimeout(() => this.pumpHd(), 200);
		});
	}
	async composeHd(e) {
		let t = la / 2, n = e[0] - t, r = e[1] + t, i = [Math.floor(n / la), Math.floor((e[0] + t - 1e-6) / la)], a = [Math.floor((e[1] - t) / la), Math.floor((r - 1e-6) / la)], o = [];
		for (let e = i[0]; e <= i[1]; e++) for (let t = a[0]; t <= a[1]; t++) o.push([e, t]);
		let s = await Promise.all(o.map(([e, t]) => this.hdTile(e, t)));
		if (s.some((e) => !e) || this.dead) return !1;
		let c = this.hdCanvas ??= new OffscreenCanvas(R, R), l = c.getContext("2d");
		if (!l) return !1;
		let u = R / la;
		o.forEach(([e, t], i) => {
			l.drawImage(s[i], (e * la - n) * u, (r - (t + 1) * la) * u, R, R);
		});
		let d = await createImageBitmap(c, { colorSpaceConversion: "none" });
		return this.renderer.uploadOrtho(0, d), d.close(), !0;
	}
	async composeServer(e, t, n, r) {
		let i = n / 2, a = t[0] - i, o = t[1] + i, s = [];
		for (let e = Math.floor(a / da); e <= Math.floor((t[0] + i - 1e-6) / da); e++) for (let n = Math.floor((t[1] - i) / da); n <= Math.floor((o - 1e-6) / da); n++) s.push([e, n]);
		let c = n > 2 * da, l = await Promise.all(s.map(([t, n]) => this.serverTile(e, t, n, c)));
		if (l.some((e) => !e) || this.dead) return !1;
		let u = this.carteCanvas ??= new OffscreenCanvas(R, R), d = u.getContext("2d");
		if (!d) return !1;
		d.clearRect(0, 0, R, R), d.imageSmoothingEnabled = e !== "carte";
		let f = R / n, p = da * f;
		s.forEach(([e, t], n) => {
			d.drawImage(l[n], (e * da - a) * f, (o - (t + 1) * da) * f, p, p);
		});
		let m = await createImageBitmap(u, {
			colorSpaceConversion: "none",
			premultiplyAlpha: "none"
		});
		return this.renderer.uploadOrtho(r, m), m.close(), !0;
	}
	async composePhoto(e, t, n) {
		let r = t / 2, i = t / 2, a = e[0] - i, o = e[1] + i, s = [];
		for (let t = Math.floor(a / r); t <= Math.floor((e[0] + i - 1e-6) / r); t++) for (let n = Math.floor((e[1] - i) / r); n <= Math.floor((o - 1e-6) / r); n++) s.push([t, n]);
		let [c, l, u, d] = oa, f = ([e, t]) => (e + 1) * r > c && (t + 1) * r > l && e * r < u && t * r < d, p = await Promise.all(s.map((e) => f(e) ? this.photoTile(n, e[0], e[1]) : null));
		if (p.includes("gone")) return "gone";
		if (p.some((e, t) => !e && f(s[t])) || this.dead) return "error";
		let m;
		try {
			m = await Promise.all(p.map((e) => e instanceof Blob ? createImageBitmap(e, { colorSpaceConversion: "none" }) : null));
		} catch (e) {
			return console.warn("ortho photo", e), "error";
		}
		let h = this.photoCanvas ??= new OffscreenCanvas(R, R), g = h.getContext("2d");
		if (!g || this.dead) return m.forEach((e) => e?.close()), "error";
		g.imageSmoothingEnabled = !1, g.fillStyle = "#fff", g.fillRect(0, 0, R, R);
		let _ = R / t;
		s.forEach(([e, t], n) => {
			let i = m[n];
			i && (g.drawImage(i, Math.round((e * r - a) * _), Math.round((o - (t + 1) * r) * _), na, na), i.close());
		});
		let v = await createImageBitmap(h, { colorSpaceConversion: "none" });
		return this.dead ? (v.close(), "error") : (this.renderer.uploadOrtho(n, v), v.close(), "ok");
	}
	photoTile(e, t, n) {
		let r = this.photoTiles[e] ??= /* @__PURE__ */ new Map(), i = `${t}/${n}`, a = r.get(i);
		if (a) return r.delete(i), r.set(i, a), a;
		this.photoRequests++;
		let o = new AbortController(), s = setTimeout(() => o.abort(), ra), c = fetch(this.api(`/api/v1/ortho/photo/${e}/${i}?r=${ta.photo}`), {
			mode: "cors",
			signal: o.signal
		}).then(async (e) => {
			if (clearTimeout(s), e.status === 404) return "gone";
			if (!e.ok) throw Error(`HTTP ${e.status}`);
			let t = await e.blob();
			return this.bytesReceived += t.size, t;
		}).catch((t) => (this.photoErrors++, r.get(i) === c && r.delete(i), console.warn("ortho photo", e, i, t), null)).finally(() => clearTimeout(s));
		return a = c, r.set(i, a), r.size > aa && r.delete(r.keys().next().value), a;
	}
	serverTile(e, t, n, r = !1) {
		let i = `${e}/${t}/${n}`, a = r ? this.carteSmall : this.carteTiles, o = a.get(i);
		if (!o && (this.carteRequests++, o = fetch(this.api(`/api/v1/ortho/${i}?r=${ta[e]}`), { mode: "cors" }).then(async (e) => {
			if (!e.ok) throw Error(`HTTP ${e.status}`);
			let t = await e.blob();
			return this.bytesReceived += t.size, createImageBitmap(t, {
				colorSpaceConversion: "none",
				premultiplyAlpha: "none",
				...r ? {
					resizeWidth: pa,
					resizeHeight: pa,
					resizeQuality: "pixelated"
				} : {}
			});
		}).catch((e) => (this.carteErrors++, a.delete(i), console.warn("ortho", i, e), null)), a.set(i, o), a.size > (r ? 64 : 32))) {
			let e = a.keys().next().value;
			a.get(e)?.then((e) => e?.close()), a.delete(e);
		}
		return o;
	}
	hdTile(e, t) {
		let n = `${e}/${t}`, r = this.hdTiles.get(n);
		if (!r && (this.hdRequests++, r = fetch(this.api(`/api/v1/ortho/hd/${n}`), { mode: "cors" }).then(async (e) => {
			if (!e.ok) throw Error(`HTTP ${e.status}`);
			let t = await e.blob();
			return this.bytesReceived += t.size, createImageBitmap(t, { colorSpaceConversion: "none" });
		}).catch((e) => (this.hdErrors++, this.hdTiles.delete(n), console.warn("ortho hd", n, e), null)), this.hdTiles.set(n, r), this.hdTiles.size > 48)) {
			let e = this.hdTiles.keys().next().value;
			this.hdTiles.get(e)?.then((e) => e?.close()), this.hdTiles.delete(e);
		}
		return r;
	}
	get loading() {
		return this.levels.some((e) => e.loading);
	}
	progress(e) {
		if (e.wanted = e.loaded = e.failed = 0, e.bytes = this.bytesReceived, !this.enabled || this.dead) return e;
		let t = this.hd && !!this.api && this.source === "photo" && !this.noShadows && this.height <= ua;
		return this.levels.forEach((n, r) => {
			(r !== 0 || t) && this.needed(r) && (e.wanted++, n.center && n.src === (r === 0 ? "photo" : this.want(r)) && !this.stale(n) ? e.loaded++ : n.failed && !n.loading && e.failed++);
		}), e;
	}
}, Ca = {
	terrain: {
		label: "Hypsométrie",
		stops: [
			[0, "#1d4f5c"],
			[.18, "#3f7f54"],
			[.4, "#a7b56a"],
			[.6, "#d9c27a"],
			[.8, "#9a6a4b"],
			[1, "#f2efe9"]
		]
	},
	turbo: {
		label: "Turbo",
		stops: [
			[0, "#30123b"],
			[.13, "#4662d7"],
			[.25, "#36aaf9"],
			[.38, "#1ae4b6"],
			[.5, "#72fe5e"],
			[.63, "#c8ef34"],
			[.75, "#faba39"],
			[.88, "#f66b19"],
			[1, "#7a0403"]
		]
	},
	viridis: {
		label: "Viridis",
		stops: [
			[0, "#440154"],
			[.25, "#3b528b"],
			[.5, "#21918c"],
			[.75, "#5ec962"],
			[1, "#fde725"]
		]
	},
	magma: {
		label: "Magma",
		stops: [
			[0, "#000004"],
			[.25, "#51127c"],
			[.5, "#b73779"],
			[.75, "#fc8961"],
			[1, "#fcfdbf"]
		]
	},
	ice: {
		label: "Glacier",
		stops: [
			[0, "#0b1b2e"],
			[.35, "#1f5b8c"],
			[.7, "#7cc4e6"],
			[1, "#f1fbff"]
		]
	},
	gray: {
		label: "Gris",
		stops: [[0, "#202326"], [1, "#f0f0f0"]]
	}
}, wa = (e) => [
	1,
	3,
	5
].map((t) => parseInt(e.slice(t, t + 2), 16));
function Y(e, t = [
	.5,
	.5,
	.5
]) {
	if (typeof e != "string" || !/^#[0-9a-f]{6}$/i.test(e)) return t;
	let [n, r, i] = wa(e);
	return [
		n / 255,
		r / 255,
		i / 255
	];
}
function Ta(e) {
	let t = Ca[e].stops, n = /* @__PURE__ */ new Uint8Array(1024);
	for (let e = 0; e < 256; e++) {
		let r = e / 255, i = 0;
		for (; i < t.length - 2 && r > t[i + 1][0];) i++;
		let [a, o] = t[i], [s, c] = t[i + 1], l = Math.min(1, Math.max(0, (r - a) / (s - a))), u = wa(o), d = wa(c);
		n.set([
			u[0] + (d[0] - u[0]) * l,
			u[1] + (d[1] - u[1]) * l,
			u[2] + (d[2] - u[2]) * l,
			255
		], e * 4);
	}
	return n;
}
function Ea(e) {
	return `linear-gradient(90deg, ${Ca[e].stops.map(([e, t]) => `${t} ${(e * 100).toFixed(0)}%`).join(", ")})`;
}
var Da = [
	{
		code: 1,
		name: "Non classé",
		color: "#9da3ab"
	},
	{
		code: 2,
		name: "Sol",
		color: "#b5835a"
	},
	{
		code: 3,
		name: "Végétation basse",
		color: "#b9e07a"
	},
	{
		code: 4,
		name: "Végétation moyenne",
		color: "#6fbf3f"
	},
	{
		code: 5,
		name: "Végétation haute",
		color: "#2e7d32"
	},
	{
		code: 6,
		name: "Bâtiment",
		color: "#ef5b3b"
	},
	{
		code: 9,
		name: "Eau",
		color: "#3b8fe6"
	},
	{
		code: 17,
		name: "Pont",
		color: "#b06cc4"
	},
	{
		code: 64,
		name: "Sursol pérenne",
		color: "#e6c84f"
	},
	{
		code: 65,
		name: "Artefact",
		color: "#ff4fa3"
	},
	{
		code: 66,
		name: "Point virtuel",
		color: "#4fd1e6"
	},
	{
		code: 67,
		name: "Divers bâti",
		color: "#f2a07a"
	},
	{
		code: 250,
		name: "Modèle de terrain (RGE ALTI)",
		color: "#5d6875"
	}
];
function Oa(e) {
	return Da.find((t) => t.code === e)?.name ?? (e === 11 ? "Route" : `Classe ${e}`);
}
function ka(e) {
	let t = /* @__PURE__ */ new Uint8Array(1024);
	for (let e = 0; e < 256; e++) t.set([
		200,
		200,
		200,
		255
	], e * 4);
	for (let e of Da) t.set([...wa(e.color), 255], e.code * 4);
	for (let n of e) t[n * 4 + 3] = 0;
	return t;
}
function Aa(e) {
	let t = (e * .137 % 1 + 1) % 1, n = .55, r = 1.25 - n * .7, i = 2 * n - r, a = (e) => (e = (e + 1) % 1, e < 1 / 6 ? i + 3.7799999999999994 * e : e < .5 ? r : e < 2 / 3 ? i + .6299999999999999 * (2 / 3 - e) * 6 : i);
	return [
		a(t + 1 / 3),
		a(t),
		a(t - 1 / 3)
	];
}
// src/mesh.worker.ts?worker&inline
var ja = "(function(){let e=e=>e===0||e>6?6:e,t=(t,n)=>t!==7&&t!==8&&t!==10&&e(n)<=4;function n(e){let t=new DataView(e);if(t.getUint32(0,!0)!==827151428)throw Error(`not a DTM1 tile`);let n=t.getUint8(5),r={level:t.getUint8(4),grid:n,flags:t.getUint8(6),x:t.getUint32(8,!0),y:t.getUint32(12,!0),zMin:t.getFloat32(16,!0),zStep:t.getFloat32(20,!0),zMax:t.getFloat32(24,!0)},i=(n+1)*(n+1),a=new Uint8Array(e,32),o=new Uint32Array(i+1>>1),s=0;for(let e=0;e<i;e++){let t=a[e]|a[i+e]<<8;s=s+(t>>1^-(t&1))&65535,o[e>>1]|=s<<(e&1)*16}return{header:r,heights:o}}function r(e){let t=new DataView(e);if(t.getUint32(0,!0)!==826758212)throw Error(`not a DTG1 answer`);let r=t.getUint32(4,!0),i=[],a=8+16*r;for(let o=0;o<r;o++){let r=t.getUint32(8+16*o+12,!0);if(a+r>e.byteLength)throw Error(`DTG1: truncated`);r&&i.push(n(e.slice(a,a+r))),a+=r}if(a!==e.byteLength)throw Error(`DTG1: lengths do not add up`);return i}let i=.3,a=Math.cos(20*Math.PI/180);function o(e,t,n,r){let i=Math.min(8191,Math.round(n/.05));return(e&3|(t?4:0)|i<<3|(r&65535)<<16)>>>0}function s(e){if(e.byteLength<4||new DataView(e).getUint32(0,!0)!==843924036)throw Error(`not a DBM2 tile`);return c(e)}function c(e){let t=new DataView(e);if(e.byteLength<80)throw Error(`truncated DBM2 tile`);let n=t.getUint32(4,!0),r=t.getUint32(8,!0),s=t.getUint32(12,!0),c=t.getUint32(28,!0),l=t.getUint32(68,!0),u=t.getUint32(72,!0),d=t.getUint32(76,!0),f=[t.getFloat32(56,!0),t.getFloat32(60,!0),t.getFloat32(64,!0)],p={level:t.getUint8(16),x:t.getUint32(20,!0),y:t.getUint32(24,!0),buildings:s,origin:[t.getFloat64(32,!0),t.getFloat64(40,!0),t.getFloat64(48,!0)],ext:[0,0,0],lidar:!!(t.getUint8(17)&1)},m=80+8*c,h=m+2*l,g=h+4*n,_=g+6*r,v=_+23*s;if(e.byteLength<v+d)throw Error(`truncated DBM2 tile`);let y=new Uint8Array(e),b=(e,t,n)=>y[e+n]|y[e+t+n]<<8,x=new Float32Array(n),S=new Float32Array(n);for(let e=0;e<2;e++){let t=e?S:x,r=h+e*2*n,i=0;for(let a=0;a<n;a++){let o=b(r,n,a);i=i+(o>>1^-(o&1))&65535,t[a]=i*f[e],t[a]>p.ext[e]&&(p.ext[e]=t[a])}}let C=new Uint16Array(s);for(let e=0;e<s;e++)C[e]=b(_+8*s,s,e);let w=0,T=0;for(let e=0,t=0;e<c;e++){let n=0;for(let r=b(80+4*c,c,e);r>0;r--)n+=b(m,l,t++);w+=5*n,T+=3*b(80+6*c,c,e)+6*n}let E=new Float32Array(4*w),D=new Uint32Array(E.buffer),O=new Uint32Array(T),k=new Uint32Array(w/5*6),A=0,j=new Uint32Array(s+1),M=new Float32Array(s),N=new Float32Array(s),P=new Float32Array(s),F=new Float32Array(4*s),I=0,L=0,R=0,z=0,B=0,V=0;for(let e=0;e<s;e++){j[e]=I;let t=1/0,n=-1/0,s=0,u=1/0,d=1/0,h=-1/0,_=-1/0;for(let i=0;i<C[e]&&V<c;i++,V++){let i=b(80,c,V)*f[2],v=b(80+2*c,c,V)*f[2];t=Math.min(t,i),n=Math.max(n,v),v>p.ext[2]&&(p.ext[2]=v);let y=b(80+4*c,c,V),C=b(80+6*c,c,V),w=0;for(let e=0;e<y;e++)w+=b(m,l,R+e);let T=o(2,!0,v-i,e),j=I;for(let e=0;e<w;e++,I++)u=Math.min(u,x[B+e]),h=Math.max(h,x[B+e]),d=Math.min(d,S[B+e]),_=Math.max(_,S[B+e]),E[4*I]=x[B+e],E[4*I+1]=S[B+e],E[4*I+2]=v,D[4*I+3]=T;for(let e=0;e<3*C;e+=3,z++){let e=b(g,3*r,3*z),t=b(g,3*r,3*z+1),n=b(g,3*r,3*z+2);if(e>=w||t>=w||n>=w)throw Error(`DBM2: roof triangle out of its polygon`);O[L++]=j+e,O[L++]=j+t,O[L++]=j+n,s+=Math.abs((x[B+t]-x[B+e])*(S[B+n]-S[B+e])-(x[B+n]-x[B+e])*(S[B+t]-S[B+e]))/2}let M=o(1,!1,v-i,e),N=o(1,!0,v-i,e);for(let e=0,t=B;e<y;e++){let e=b(m,l,R++);for(let n=0;n<e;n++){let r=t+n,o=t+(n+1)%e,s=I,c=[[r,i,M],[o,i,M],[o,v,N],[r,v,N]];for(let[e,t,n]of c)E[4*I]=x[e],E[4*I+1]=S[e],E[4*I+2]=t,D[4*I+3]=n,I++;O.set([s,s+1,s+2,s,s+2,s+3],L),L+=6,k[A++]=s+3,k[A++]=s+2|0,k[A++]=s,k[A++]=s+1|2<<30;let l=t+(n+e-1)%e,u=x[r]-x[l],d=S[r]-S[l],f=x[o]-x[r],p=S[o]-S[r],m=Math.hypot(u,d),h=Math.hypot(f,p);m>0&&h>0&&(u*f+d*p)/(m*h)<a&&(k[A++]=s,k[A++]=s+3|1<<30)}t+=e}B+=w}M[e]=t+i,N[e]=Math.max(0,n-t-i),P[e]=s,u<=h&&(F[4*e]=u,F[4*e+1]=d,F[4*e+2]=h,F[4*e+3]=_)}if(j[s]=I,V!==c||I!==w||L!==T||B!==n||z!==r)throw Error(`DBM2: polygon sizes do not add up`);let H=new BigUint64Array(s),U=0n;for(let e=0;e<s;e++){let t=0,n=0;for(let n=0;n<4;n++)t+=y[_+n*s+e]*2**(8*n);for(let t=0;t<4;t++)n+=y[_+(4+t)*s+e]*2**(8*t);U=BigInt.asUintN(64,U+(BigInt(n)<<32n)+BigInt(t)),H[e]=U}let W=e=>{let t=new Uint16Array(s);for(let n=0;n<s;n++)t[n]=b(e,s,n);return t},G=[],K=new TextDecoder;for(let e=v,t=v+d;e<t&&G.length<u;){let n=e;for(;n<t&&y[n]!==0;)n++;G.push(K.decode(y.subarray(e,n))),e=n+1}let q={ids:H,strings:G,first:j,flags:y.slice(_+10*s,_+11*s),codes:y.slice(_+11*s,_+16*s),floors:y.slice(_+16*s,_+17*s),dwellings:W(_+17*s),year:W(_+19*s),rnb:W(_+21*s),ground:M,height:N,area:P,bbox:F};return{header:p,verts:E,indices:O,edges:k.slice(0,A),table:q}}function l(e){let t=new DataView(e);if(t.getUint32(0,!0)!==826758724)throw Error(`not a DVG1 tile`);let n=t.getUint32(4,!0),r={level:t.getUint8(8),x:t.getUint32(12,!0),y:t.getUint32(16,!0),trees:n,origin:[t.getFloat64(24,!0),t.getFloat64(32,!0),t.getFloat64(40,!0)],top:0,lidar:!!(t.getUint8(9)&1)},i=t.getFloat32(48,!0),a=new Uint8Array(e,64),o=(e,t)=>a[e*2*n+t]|a[e*2*n+n+t]<<8,s=(e,t)=>a[6*n+e*n+t],c=new Uint32Array(8*n),l=new Float32Array(c.buffer),u=Math.imul(r.x,73856093)^Math.imul(r.y,19349663);for(let e=0;e<n;e++){let t=s(0,e)*.25,n=o(2,e)*i;l[8*e]=o(0,e)/128,l[8*e+1]=o(1,e)/128,l[8*e+2]=n,l[8*e+3]=t,l[8*e+4]=s(1,e)*.1,l[8*e+5]=s(2,e)/255;let a=(Math.imul(e+1,2654435761)^u)>>>12;c[8*e+6]=s(3,e)&3|a<<2,c[8*e+7]=s(4,e)|s(5,e)<<8|s(6,e)<<16|s(7,e)<<24,n+t>r.top&&(r.top=n+t)}return{header:r,trees:c}}function u(e,t,n,r,i,a,o,s,c,l,u){let d=/* @__PURE__ */ new Map,f=/* @__PURE__ */ new Map;for(let e=0;e<t;e++)for(let t of[n[e],n[e+1]-1]){let n=r[t]*65536+i[t],a=f.get(n);a?a.push(e,t):f.set(n,[e,t])}let p=(e,t)=>{let a=t===n[e],o=a?s[e]:c[e];if(o!==65535)return u(o);let l=a?t+1:t-1,d=(a?r[l]-r[t]:r[t]-r[l])/64,f=(a?i[l]-i[t]:i[t]-i[l])/64,p=Math.hypot(d,f);return p>1e-6?[d/p,f/p]:[1,0]},m=e=>e<<24>>24;for(let t of f.values()){if(t.length!==4||t[0]===t[2])continue;let[r,i,s,c]=t;if(Math.abs(a[i]-a[c])*o>.3)continue;let u=i===n[r]==(c===n[s]);for(let t=0;t<4;t+=2)for(let n=0;n<2;n++){let r=(t+n)*e+i,a=(t+(u?1-n:n))*e+c;l[r]=l[a]=t===2?Math.round((m(l[r])+m(l[a]))/2)&255:Math.round((l[r]+l[a])/2)}let f=p(r,i),h=p(s,c),g=f[0]+(u?-h[0]:h[0]),_=f[1]+(u?-h[1]:h[1]),v=Math.hypot(g,_);if(v<1e-6)continue;let y=[g/v,_/v],b=1/Math.max(y[0]*f[0]+y[1]*f[1],.4);d.set(i,[y[0],y[1],b]),d.set(c,u?[-y[0],-y[1],b]:[y[0],y[1],b])}return d}let d=.03,f=e=>Math.round(Math.max(-1,Math.min(1,e))*32767)&65535;function p(n){let r=new DataView(n);if(n.byteLength<64||r.getUint32(0,!0)!==826561092)throw Error(`not a DRD1 tile`);let i=r.getUint32(4,!0),a=r.getUint32(8,!0),o=r.getUint32(12,!0),s=r.getUint32(16,!0),c=r.getUint32(20,!0),l=r.getFloat32(36,!0),p={level:r.getUint8(24),flags:r.getUint8(25),x:r.getUint32(28,!0),y:r.getUint32(32,!0),vertices:i,pieces:a,junctions:o,triangles:c,origin:[r.getFloat64(40,!0),r.getFloat64(48,!0),r.getFloat64(56,!0)],min:[0,0,0],max:[0,0,0]},m={index:new Uint16Array(a),ids:new BigUint64Array(a),name:new Uint16Array(a).fill(65535),number:new Uint16Array(a).fill(65535),strings:[]},h={header:p,verts:/* @__PURE__ */ new Uint32Array,pieces:/* @__PURE__ */ new Uint32Array,bridgeFirst:0,coarseEnd:0,bridgeCoarseEnd:0,jverts:/* @__PURE__ */ new Uint32Array,jidx:/* @__PURE__ */ new Uint32Array,jcoarse:0,jsurfaces:0,table:{...m,index:/* @__PURE__ */ new Uint16Array,ids:/* @__PURE__ */ new BigUint64Array,name:/* @__PURE__ */ new Uint16Array,number:/* @__PURE__ */ new Uint16Array}};if(p.flags&16||i<2&&o===0)return h;let g=64+15*i,_=g+18*a,v=_+10*o,y=v+8*s;if(n.byteLength<y+6*c)throw Error(`truncated DRD1 tile`);let b=new Uint8Array(n),x=new Int8Array(n),S=(e,t,n=!1)=>{let r=new Uint16Array(t),i=0;for(let a=0;a<t;a++){let o=b[e+a]|b[e+t+a]<<8;n?r[a]=i=i+(o>>1^-(o&1))&65535:r[a]=o}return r},C=[1/0,1/0,1/0],w=[-1/0,-1/0,-1/0],T=(e,t,n,r,i)=>{C[0]=Math.min(C[0],e-i),w[0]=Math.max(w[0],e+i),C[1]=Math.min(C[1],t-i),w[1]=Math.max(w[1],t+i),C[2]=Math.min(C[2],n),w[2]=Math.max(w[2],r)},E=S(64,i,!0),D=S(64+2*i,i,!0),O=S(64+4*i,i,!0),k=b.slice(64+6*i,64+15*i),A=(e,t)=>k[e*i+t],j=S(g,a),M=(e,t)=>b[g+(2+e)*a+t],N=S(g+14*a,a),P=S(g+16*a,a),F=e=>x[g+6*a+e],I=new Uint32Array(a+1);for(let e=0;e<a;e++)I[e+1]=I[e]+j[e];if(I[a]!==i)throw Error(`DRD1: piece sizes do not add up`);let L=e=>[Math.cos(e*2*Math.PI/65536),Math.sin(e*2*Math.PI/65536)],R=u(i,a,I,E,D,O,l,N,P,k,L),z=[...Array(a).keys()],B=e=>F(e)>0?2:+(F(e)<0),V=e=>(B(e)===2?2:0)+ +!t(M(0,e)&15,M(1,e)&15);z.sort((e,t)=>V(e)-V(t)||B(e)-B(t)||e-t);let H=new Uint32Array(8*i),U=new Float32Array(H.buffer),W=new Uint32Array(4*a),G=new Float32Array(W.buffer),K=0,q=i,J=-1,Y=i,X=/* @__PURE__ */ new Float64Array(3),Z=/* @__PURE__ */ new Float64Array(3);for(let e=0;e<a;e++){let t=z[e],n=V(t);n>=1&&J<0&&(J=K),n>=2&&q===i&&(q=K),n===3&&Y===i&&(Y=K);let r=I[t],o=I[t+1],s=(e,t)=>{t[0]=E[e]/64-256,t[1]=D[e]/64-256,t[2]=O[e]*l},c=e=>{if(e<r||e+1>=o)return null;let t=(E[e+1]-E[e])/64,n=(D[e+1]-D[e])/64,i=Math.hypot(t,n);return i>1e-6?[t/i,n/i]:null},u=(((b[g+10*a+t]|b[g+11*a+t]<<8|b[g+12*a+t]<<16)>>>0)+b[g+13*a+t]*16777216)/100,p=u;for(let n=r;n<o;n++){s(n,X),n>r&&(s(n-1,Z),u+=Math.hypot(X[0]-Z[0],X[1]-Z[1]));let i=c(n-1),a=c(n),l=i??a??[1,0],p,m=1,h=R.get(n);if(h)[p,m]=[[h[0],h[1]],h[2]];else if(n===r&&N[t]!==65535)p=L(N[t]);else if(n===o-1&&P[t]!==65535)p=L(P[t]);else{let e=(i?.[0]??0)+(a?.[0]??0),t=(i?.[1]??0)+(a?.[1]??0),n=Math.hypot(e,t);p=n>1e-6?[e/n,t/n]:l;let r=i??l;m=1/Math.max(p[0]*r[0]+p[1]*r[1],.4)}let g=A(0,n),_=A(1,n),v=n===r&&M(5,t)&1?-.03:n===o-1&&M(5,t)&2?d:0;U[8*K]=X[0]+p[0]*v,U[8*K+1]=X[1]+p[1]*v,U[8*K+2]=X[2],U[8*K+3]=u+v,H[8*K+4]=f(-p[1])|f(p[0])<<16,H[8*K+5]=g|_<<8|A(2,n)<<16|A(3,n)<<24,H[8*K+6]=0,H[8*K+7]=Math.min(255,Math.round(m*100))|A(8,n)<<8|e<<16;let y=(Math.max(g,_)*.05+1.2)*m;T(X[0],X[1],X[2]-1.8,X[2]+1.5,y),K++}W[4*e]=M(0,t)&15|(M(1,t)&15)<<4|Math.min(M(2,t),15)<<8|(M(3,t)&15)<<12|Math.max(0,Math.min(255,F(t)+8))<<16|M(5,t)<<24,G[4*e+1]=p,G[4*e+2]=u,W[4*e+3]=M(6,t)|M(7,t)<<8,m.index[e]=t}let Q=y+6*c;if(r.getUint8(26)>=1&&n.byteLength>=Q+4+12*a){let e=r.getUint32(Q,!0),t=Q+4,i=t+8*a,o=i+2*a,s=o+2*a,c=S(i,a),l=S(o,a);if(n.byteLength>=s+e){m.strings=new TextDecoder().decode(b.subarray(s,s+e)).split(`\\0`),m.strings.pop();for(let e=0;e<a;e++){let n=m.index[e],r=0n;for(let e=7;e>=0;e--)r=r<<8n|BigInt(b[t+e*a+n]);m.ids[e]=r,m.name[e]=c[n],m.number[e]=l[n]}}}let ee=S(v,s,!0),te=S(v+2*s,s,!0),ne=S(v+4*s,s,!0),re=S(y,3*c),ie=[],ae=[],oe=[],se=[],ce=/* @__PURE__ */ new Float32Array(1),le=new Uint32Array(ce.buffer),ue=e=>(ce[0]=e,le[0]),de=[4,6,7],fe=(e,t,n,r,i,a)=>(ie.push(ue(e),ue(t),ue(n),r>>>0,(f(i)|f(a)<<16)>>>0,0,0,0),ie.length/8-1),$=0,pe=0,me=S(_+4*o,o),he=S(_+6*o,o),ge=S(_+8*o,o);for(let t=0;t<o;t++){let n=b[_+t],r=b[_+o+t],i=x[_+2*o+t],a=b[_+3*o+t]*.01,u=me[t],d=Math.min(he[t],u),f=ge[t];if($+u>s||pe+f>c)throw Error(`DRD1: polygon sizes do not add up`);let p=(e,t)=>e|t<<8|(n&15)<<12|(r&15)<<16|Math.max(0,Math.min(15,i+8))<<20,m=new Float64Array(u),h=new Float64Array(u),g=new Float64Array(u),y=new Float64Array(u),S=new Float64Array(u),C=new Float64Array(u);for(let e=0;e<u;e++)m[e]=ee[$+e]/64-256,h[e]=te[$+e]/64-256,g[e]=ne[$+e]*l;let w=(e,t)=>re[3*(pe+e)+t];for(let e=0;e<f;e++){let t=w(e,0),n=w(e,1),r=w(e,2);if(t>=u||n>=u||r>=u)continue;let i=m[n]-m[t],a=h[n]-h[t],o=g[n]-g[t],s=m[r]-m[t],c=h[r]-h[t],l=g[r]-g[t],d=a*l-o*c,f=o*s-i*l,p=i*c-a*s;p<0&&(d=-d,f=-f,p=-p);for(let e of[t,n,r])y[e]+=d,S[e]+=f,C[e]+=p}let E=ie.length/8;for(let e=0;e<u;e++){let t=Math.hypot(y[e],S[e],C[e]);fe(m[e],h[e],g[e],p(b[v+6*s+$+e],de[n]??4),t>0?y[e]/t:0,t>0?S[e]/t:0),T(m[e],h[e],g[e]-Math.max(a,.3),g[e]+.1,1)}let D=e(r&15)<=4?ae:oe;for(let e=0;e<f;e++){let t=w(e,0),n=w(e,1),r=w(e,2);t<u&&n<u&&r<u&&D.push(E+t,E+n,E+r)}for(let e=0;e<d;e++){let t=(e+1)%d,n=m[t]-m[e],r=h[t]-h[e],i=Math.hypot(n,r);if(i<1e-4)continue;let o=r/i,c=-n/i,l=!!(b[v+7*s+$+e]&2)&&a>0,u=b[v+6*s+$+e],f=b[v+6*s+$+t];if(!l&&(u!==0||f!==0))continue;let _=l?0:.6,y=l?a:.25,x=l?1:3,S=l?o:o*.4167,C=l?c:c*.4167,w=Math.hypot(S,C,+!l),T=fe(m[e],h[e],g[e],p(l?255:0,x),S/w,C/w),E=fe(m[t],h[t],g[t],p(l?255:0,x),S/w,C/w),D=fe(m[e]+o*_,h[e]+c*_,g[e]-y,p(255,x),S/w,C/w),O=fe(m[t]+o*_,h[t]+c*_,g[t]-y,p(255,x),S/w,C/w);se.push(T,E,O,T,O,D)}$+=u,pe+=f}if($!==s||pe!==c)throw Error(`DRD1: polygon sizes do not add up`);C[0]<=w[0]&&(p.min=[C[0],C[1],C[2]],p.max=[w[0],w[1],w[2]]),J<0&&(J=q);let _e=ae.length;for(let e of oe)ae.push(e);let ve=ae.length;for(let e of se)ae.push(e);return{header:p,verts:H,pieces:W,bridgeFirst:q,coarseEnd:Math.min(J,q),bridgeCoarseEnd:Y,jverts:Uint32Array.from(ie),jidx:Uint32Array.from(ae),jcoarse:_e,jsurfaces:ve,table:m}}let m=[``,`SURF_EAU`,`TRON_EAU`,`TRONLAIS`];function h(e){let t=new DataView(e);if(e.byteLength<64||t.getUint32(0,!0)!==827610948)throw Error(`not a DWT1 tile`);let[n,r,i,a,o,s,c]=[4,8,12,16,20,24,28].map(e=>t.getUint32(e,!0)),l=t.getUint8(63);if(l>1)throw Error(`DWT1 minor ${l}`);let u=2**-t.getUint8(62),f={level:t.getUint8(60),flags:t.getUint8(61),x:t.getUint32(32,!0),y:t.getUint32(36,!0),objects:n,triangles:0,origin:[t.getFloat64(40,!0),t.getFloat64(48,!0),t.getFloat32(56,!0)],min:[0,0,0],max:[0,0,0]},p=new Uint8Array(e),h=64,g=t=>{if(h+t>e.byteLength)throw Error(`truncated DWT1 tile`);let n=h;return h+=t,n},_=(e,t,n=!1)=>{let r=g(e*t),i=new Float64Array(e),a=0;for(let o=0;o<e;o++){let s=0;for(let n=0;n<t;n++)s+=p[r+n*e+o]*2**(8*n);n?i[o]=a=a+(s>>1^-(s&1))&65535:i[o]=s}return i},v=()=>p.slice(g(n),h),y=v(),b=v(),x=v();v();let S=v(),C=_(n,8),w=_(n,2),T=_(r,2),E=_(r,2),D=p.slice(g(r),h),O=/* @__PURE__ */ new Float64Array,k=O,A=O,j=/* @__PURE__ */ new Uint8Array;r>0&&(O=_(i,2,!0),k=_(i,2,!0),A=_(i,2,!0),j=p.slice(g(i),h));let M=_(a,2),N=_(a,2),P=_(a,4),F=/* @__PURE__ */ new Float64Array,I=F,L=F,R=/* @__PURE__ */ new Uint8Array,z=F;a>0&&(F=_(o,2,!0),I=_(o,2,!0),L=_(o,2,!0),R=p.slice(g(o),h),z=_(3*s,2));let B=new TextDecoder().decode(p.subarray(g(c),h)).split(`\\0`),V=[];for(let e=0;e<n;e++){let t=m[x[e]]??``;V.push({kind:y[e],flags:b[e],id:t?t+String(C[e]).padStart(16,`0`):null,name:w[e]===65535?null:B[w[e]]??null,bias:S[e]/100})}let H=0;for(let e=0;e<r;e++)E[e]>=2&&(H+=E[e]);let U=o+3*H,W=new Uint32Array(4*U),G=new Float32Array(W.buffer),K=[1/0,1/0,1/0],q=[-1/0,-1/0,-1/0],J=(e,t,n)=>{let r=b[t]??0;return(Math.max(0,Math.min(255,e))|Math.min(t,1023)<<8|(y[t]&15)<<18|(r&1)<<22|!!n<<23|(S[t]??0)<<24)>>>0},Y=0,X=(e,t,n,r)=>(G[4*Y]=e,G[4*Y+1]=t,G[4*Y+2]=n,W[4*Y+3]=r,K[0]=Math.min(K[0],e),K[1]=Math.min(K[1],t),K[2]=Math.min(K[2],n),q[0]=Math.max(q[0],e),q[1]=Math.max(q[1],t),q[2]=Math.max(q[2],n+.25+(r>>>24)/100),Y++),Z=[],Q=0,ee=0;for(let e=0;e<a;e++){let t=N[e],n=P[e],r=M[e];if(Q+t>o||ee+n>s)throw Error(`DWT1: polygon sizes do not add up`);let i=Y;for(let e=Q;e<Q+t;e++){let t=l===0?R[e]+8:R[e];X(F[e]/64-256,I[e]/64-256,L[e]*u,J(t,r,!1))}for(let e=ee;e<ee+n;e++){let n=z[3*e],r=z[3*e+1],a=z[3*e+2];n<t&&r<t&&a<t&&Z.push(i+n,i+r,i+a)}Q+=t,ee+=n}if(Q!==o||ee!==s)throw Error(`DWT1: polygon sizes do not add up`);Q=0;for(let e=0;e<r;e++){let t=E[e],n=T[e];if(Q+t>i)throw Error(`DWT1: ribbon sizes do not add up`);if(t<2){Q+=t;continue}let r=e=>O[e]/64-256,a=e=>k[e]/64-256,o=e=>{if(e<Q||e+1>=Q+t)return null;let n=r(e+1)-r(e),i=a(e+1)-a(e),o=Math.hypot(n,i);return o>1e-6?[n/o,i/o]:null},s=Y;for(let i=Q;i<Q+t;i++){let s=o(i-1),c=o(i),l=s??c??[1,0],f=(s?.[0]??0)+(c?.[0]??0),p=(s?.[1]??0)+(c?.[1]??0),m=Math.hypot(f,p),h=m>1e-6?[f/m,p/m]:l,g=1/Math.max(h[0]*l[0]+h[1]*l[1],.5),_=j[i]*.05,v=i===Q&&D[e]&1?-.03:i===Q+t-1&&D[e]&2?d:0,y=r(i)+h[0]*v,b=a(i)+h[1]*v,x=A[i]*u,S=-h[1]*_*g,C=h[0]*_*g;X(y+S,b+C,x,J(8,n,!0)),X(y,b,x,J(Math.round(_/.25)+8,n,!0)),X(y-S,b-C,x,J(8,n,!0))}for(let e=0;e+1<t;e++){let t=s+3*e,n=t+3;Z.push(t,t+1,n+1,t,n+1,n,t+1,t+2,n+2,t+1,n+2,n+1)}Q+=t}if(Q!==i)throw Error(`DWT1: ribbon sizes do not add up`);return f.triangles=Z.length/3,K[0]<=q[0]&&(f.min=[K[0],K[1],K[2]],f.max=[q[0],q[1],q[2]]),{header:f,objects:V,verts:W,indices:Uint32Array.from(Z)}}let g=/* @__PURE__ */ new Map;self.onmessage=async e=>{let t=e.data;if(`cancel`in t){g.get(t.cancel)?.abort();return}let i=new AbortController;g.set(t.id,i);let a=(e,t=[])=>self.postMessage(e,t);try{let e=await fetch(t.url,{signal:i.signal});if(!e.ok){a({id:t.id,ok:!1,error:`HTTP ${e.status}`,aborted:!1,status:e.status});return}let o=await e.arrayBuffer(),c=Number(e.headers.get(`content-length`))||o.byteLength;if(t.kind===`terrainKids`){let e=r(o);a({id:t.id,ok:!0,kind:`terrainKids`,tiles:e,bytes:c},e.map(e=>e.heights.buffer))}else if(t.kind===`terrain`){let{header:e,heights:r}=n(o);a({id:t.id,ok:!0,kind:`terrain`,header:e,heights:r,bytes:c},[r.buffer])}else if(t.kind===`roads`){let e=p(o),n=e.table;a({id:t.id,ok:!0,kind:`roads`,bytes:c,...e},[e.verts.buffer,e.pieces.buffer,e.jverts.buffer,e.jidx.buffer,n.index.buffer,n.ids.buffer,n.name.buffer,n.number.buffer])}else if(t.kind===`vegetation`){let{header:e,trees:n}=l(o);a({id:t.id,ok:!0,kind:`vegetation`,header:e,trees:n,bytes:c},[n.buffer])}else if(t.kind===`water`){let e=h(o);a({id:t.id,ok:!0,kind:`water`,bytes:c,...e},[e.verts.buffer,e.indices.buffer])}else{let{header:e,verts:n,indices:r,edges:i,table:l}=s(o),u=[n.buffer,r.buffer,i.buffer];if(l){let e=l;u.push(e.ids.buffer,e.first.buffer,e.flags.buffer,e.codes.buffer,e.floors.buffer,e.dwellings.buffer,e.year.buffer,e.rnb.buffer,e.ground.buffer,e.height.buffer,e.area.buffer,e.bbox.buffer)}a({id:t.id,ok:!0,kind:`buildings`,header:e,verts:n,indices:r,edges:i,table:l,bytes:c},u)}}catch(e){a({id:t.id,ok:!1,error:String(e),aborted:i.signal.aborted})}finally{g.delete(t.id)}}})();\n//# sourceMappingURL=mesh.worker-B0ZlEZvP.js.map", Ma = typeof self < "u" && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", ja], { type: "text/javascript;charset=utf-8" });
function Na(e) {
	let t;
	try {
		if (t = Ma && (self.URL || self.webkitURL).createObjectURL(Ma), !t) throw "";
		let n = new Worker(t, { name: e?.name });
		return n.addEventListener("error", () => {
			(self.URL || self.webkitURL).revokeObjectURL(t);
		}), n;
	} catch {
		return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(ja), { name: e?.name });
	}
}
// src/features.ts
var Pa = 0, Fa = 1, Ia = 2, La = 3, Ra = 4, za = {
	usage: 1,
	usage2: 2,
	nature: 3,
	wallMaterial: 4,
	roofMaterial: 5,
	height: 6,
	floors: 7,
	year: 8,
	dwellings: 9
}, Ba = {
	usage: Fa,
	usage2: Ia,
	nature: Pa,
	wallMaterial: La,
	roofMaterial: Ra
}, Va = 8, Ha = 264, Ua = {
	1: "pierre",
	2: "meulière",
	3: "béton",
	4: "briques",
	5: "aggloméré",
	6: "bois",
	9: "autres"
}, Wa = {
	1: "tuiles",
	2: "ardoises",
	3: "zinc, aluminium",
	4: "béton",
	9: "autres"
};
function Ga(e, t) {
	if (!e) return null;
	let n = t === "walls" ? Ua : Wa, r = [...new Set(e.split("").filter((e) => e !== "0"))].map((e) => n[e] ?? `code ${e}`);
	return r.length ? r.join(" et ") : "indéterminé";
}
function Ka(e, t = 255) {
	if (typeof e != "string" || !/^#[0-9a-f]{6}$/i.test(e)) return 0;
	let n = parseInt(e.slice(1), 16);
	return (n >> 16 & 255 | (n >> 8 & 255) << 8 | (n & 255) << 16 | t << 24) >>> 0;
}
function qa(e) {
	if (typeof e == "bigint") return e > 0n ? e : null;
	if (typeof e == "number") return Number.isSafeInteger(e) && e > 0 ? BigInt(e) : null;
	let t = /^(?:BATIMENT)?(\d{1,19})$/.exec(String(e).trim());
	return t && BigInt(t[1]) || null;
}
var Ja = (e) => `BATIMENT${e.toString().padStart(16, "0")}`;
function Ya(e, t) {
	let n = 0, r = e.length - 1;
	for (; n <= r;) {
		let i = n + r >> 1;
		if (e[i] === t) return i;
		e[i] < t ? n = i + 1 : r = i - 1;
	}
	return -1;
}
var Xa = class {
	renderer;
	styled = !1;
	tiles = /* @__PURE__ */ new Map();
	states = /* @__PURE__ */ new Map();
	codes = [
		0,
		1,
		2,
		3,
		4
	].map(() => /* @__PURE__ */ new Map());
	styles = /* @__PURE__ */ new Uint32Array(272);
	style = {
		rule: null,
		hideLight: !1,
		hiddenUsages: [],
		highlight: ""
	};
	constructor(e) {
		this.renderer = e;
	}
	attach(e) {
		let t = e.ids.length, n = new Uint32Array(8 * t), r = new Float32Array(n.buffer), i = this.codes.map((e) => e.size), a = this.codes.map(() => /* @__PURE__ */ new Map()), o = (n, r) => {
			let i = e.codes[n * t + r];
			if (i === 255) return 0;
			let o = a[n].get(i);
			if (o === void 0) {
				let t = this.codes[n], r = e.strings[i] ?? "";
				o = t.get(r), o === void 0 && (o = t.size < 254 ? t.size + 1 : 255, o < 255 && t.set(r, o)), a[n].set(i, o);
			}
			return o;
		};
		for (let i = 0; i < t; i++) {
			let t = 8 * i;
			n[t + 1] = (e.flags[i] & 2) << 1 | o(Fa, i) << 8, n[t + 2] = (o(Ia, i) | o(Pa, i) << 8 | o(La, i) << 16 | o(Ra, i) << 24) >>> 0;
			let a = e.dwellings[i] === 65535 ? 255 : Math.min(254, e.dwellings[i]);
			n[t + 3] = (e.year[i] | e.floors[i] << 16 | a << 24) >>> 0, r[t + 4] = e.height[i];
		}
		for (let [t, r] of this.states) {
			let i = Ya(e.ids, t);
			i >= 0 && this.stateWords(n, i, r);
		}
		return this.codes.some((e, t) => e.size !== i[t]) && this.styled && this.bake(), n;
	}
	add(e, t, n, r, i) {
		let a = 0;
		for (let e = 0; e < n.ids.length; e++) (r[8 * e] || r[8 * e + 1] & 3) && a++;
		let o = {
			h: t,
			table: n,
			objects: r,
			stated: a,
			gpu: i
		};
		return this.tiles.set(e, o), o;
	}
	remove(e) {
		this.tiles.delete(e);
	}
	stateWords(e, t, n) {
		let r = 8 * t;
		e[r] = n ? Ka(n.color) : 0, e[r + 1] = e[r + 1] & -4 | !!n?.hidden | (n?.highlight ? 2 : 0);
	}
	getState(e) {
		let t = qa(e);
		return t === null ? {} : { ...this.states.get(t) };
	}
	setState(e, t) {
		let n = qa(e);
		if (n === null) return !1;
		let r = {
			...this.states.get(n),
			...t
		};
		return r.hidden || delete r.hidden, r.highlight || delete r.highlight, Ka(r.color) || delete r.color, Object.keys(r).length ? this.states.set(n, r) : this.states.delete(n), this.apply(n), !0;
	}
	removeState(e, t) {
		if (e === void 0) {
			let e = [...this.states.keys()];
			this.states.clear();
			for (let t of e) this.apply(t);
			return;
		}
		if (t) {
			this.setState(e, { [t]: void 0 });
			return;
		}
		let n = qa(e);
		n !== null && this.states.delete(n) && this.apply(n);
	}
	apply(e) {
		let t = this.states.get(e);
		for (let n of this.tiles.values()) {
			let r = Ya(n.table.ids, e);
			if (r < 0) continue;
			let i = 8 * r, a = n.objects[i] !== 0 || !!(n.objects[i + 1] & 3);
			this.stateWords(n.objects, r, t);
			let o = n.objects[i] !== 0 || !!(n.objects[i + 1] & 3);
			n.stated += !!o - +!!a, n.gpu && this.renderer.writeObject(n.gpu, r, n.objects);
		}
	}
	setStyle(e) {
		let t = {
			rule: e.buildingColorBy ?? null,
			hideLight: !!e.buildingHideLight,
			hiddenUsages: Array.isArray(e.buildingHiddenUsages) ? e.buildingHiddenUsages : [],
			highlight: e.buildingHighlightColor
		};
		JSON.stringify(t) !== JSON.stringify(this.style) && (this.style = structuredClone(t), this.styled = !!t.rule || t.hideLight || t.hiddenUsages.length > 0, this.bake());
	}
	bake() {
		let e = this.styles, t = new Float32Array(e.buffer), { rule: n, hideLight: r, hiddenUsages: i, highlight: a } = this.style;
		e.fill(0), e[3] = +!!r | (i.length ? 2 : 0), e[4] = Ka(a, 150) || Ka("#ffb020", 150);
		for (let t of i) {
			let n = this.codes[Fa].get(t);
			n && (e[Ha + (n >> 5)] |= 1 << (n & 31));
		}
		if (n && za[n.attribute]) {
			let r = Ka(n.fallback);
			e[0] = za[n.attribute], e[Va] = r, e[263] = r;
			let i = Ba[n.attribute];
			if (i !== void 0 && "match" in n) for (let [t, a] of this.codes[i]) e[Va + a] = Ka(n.match?.[t]) || r;
			else if (i === void 0 && "stops" in n && Array.isArray(n.stops)) {
				let r = n.stops.filter((e) => Array.isArray(e) && Number.isFinite(e[0]) && Ka(e[1])).sort((e, t) => e[0] - t[0]);
				if (r.length) {
					let n = r[0][0], i = Math.max(r[r.length - 1][0], n + .001);
					t[1] = n, t[2] = i;
					for (let t = 1; t <= 255; t++) e[Va + t] = Za(r, n + (t - 1) / 254 * (i - n));
				}
			} else e[0] = 0;
		}
		this.renderer.setBuildingStyles(e);
	}
	at(e, t, n) {
		let r = null, i = 1;
		for (let a of this.tiles.values()) {
			if (t >= a.table.ids.length) continue;
			let o = a.h.origin, s = a.table.bbox, c = Math.max(o[0] + s[4 * t] - e[0], 0, e[0] - o[0] - s[4 * t + 2]), l = Math.max(o[1] + s[4 * t + 1] - e[1], 0, e[1] - o[1] - s[4 * t + 3]), u = o[2] + a.table.ground[t], d = Math.max(u - 1 - e[2], 0, e[2] - u - a.table.height[t] * Math.max(1, n) - 1), f = Math.hypot(c, l) + d;
			f < i && (i = f, r = a);
		}
		return r && this.feature(r, t);
	}
	get(e) {
		let t = qa(e);
		if (t === null) return null;
		for (let e of this.tiles.values()) {
			let n = Ya(e.table.ids, t);
			if (n >= 0) return this.feature(e, n);
		}
		return null;
	}
	values(e) {
		let t = Ba[e];
		return t === void 0 ? [] : [...this.codes[t].keys()];
	}
	feature(e, t) {
		let n = e.table, r = n.ids[t];
		if (!r) return null;
		let i = n.ids.length, a = (e) => {
			let r = n.codes[e * i + t];
			return r === 255 ? null : n.strings[r] ?? null;
		}, o = a(La), s = a(Ra), c = Ja(r);
		return {
			layer: "buildings",
			id: c,
			properties: {
				id: c,
				nature: a(Pa),
				usage: a(Fa),
				usage2: a(Ia),
				floors: n.floors[t] === 255 ? null : n.floors[t],
				dwellings: n.dwellings[t] === 65535 ? null : n.dwellings[t],
				year: n.year[t] || null,
				height: Math.round(n.height[t] * 100) / 100,
				ground: Math.round((e.h.origin[2] + n.ground[t]) * 100) / 100,
				area: Math.round(n.area[t] * 10) / 10,
				wallMaterial: o,
				wallMaterialLabel: Ga(o, "walls"),
				roofMaterial: s,
				roofMaterialLabel: Ga(s, "roof"),
				light: !!(n.flags[t] & 2),
				lidar: !!(n.flags[t] & 1),
				rnb: n.rnb[t] === 65535 ? null : n.strings[n.rnb[t]] ?? null
			},
			state: { ...this.states.get(r) }
		};
	}
};
function Za(e, t) {
	let n = 0;
	for (; n < e.length - 1 && e[n + 1][0] < t;) n++;
	let r = e[n], i = e[Math.min(n + 1, e.length - 1)], a = i[0] > r[0] ? Math.min(1, Math.max(0, (t - r[0]) / (i[0] - r[0]))) : 0, o = Ka(r[1]), s = Ka(i[1]), c = 255 << 24;
	for (let e = 0; e < 24; e += 8) {
		let t = o >> e & 255, n = s >> e & 255;
		c |= Math.round(t + (n - t) * a) << e;
	}
	return c >>> 0;
}
// src/sea.ts
var Qa = 15, $a = .02, eo = 1e5, to = new Set([
	[0, 2],
	[0, 3],
	[0, 4],
	[0, 5],
	[0, 7],
	[0, 8],
	[1, 2],
	[1, 3],
	[1, 4],
	[1, 7],
	[5, 0],
	[6, 0],
	[7, 0],
	[8, 0],
	[8, 1],
	[9, 2]
].map(([e, t]) => e * 16 + t)), no = (e, t) => to.has(e * 16 + t), ro = 1e7, io = [
	[
		-1e7,
		-1e7,
		0,
		ro,
		!0
	],
	[
		128e4,
		-1e7,
		ro,
		6384e3,
		!0
	],
	[
		128e4,
		6384e3,
		ro,
		ro,
		!1
	],
	[
		64e4,
		-1e7,
		128e4,
		6e6,
		!0
	],
	[
		0,
		-1e7,
		64e4,
		6e6,
		!1
	],
	[
		0,
		7152e3,
		128e4,
		ro,
		!1
	]
], ao = (e, t) => e > 0 && 2 * e >= t;
function oo(e, t) {
	return e < 64e4 && t > 628e4 || e > 7e5 && e < 104e4 && t < 632e4 || e > 11e5 && t < 625e4;
}
function so(e, t) {
	return e > 34e4 && e < 7e5 && t < 627e4 || e > 66e4 && t > 67e5 && (e > 76e4 || t < 7115e3) || e > 104e4 && t > 632e4;
}
function co(e, t) {
	let n = e.grid, r = n + 1, i = n >> 1, a = Qa + $a * 2048e3 / 2 ** e.level / n, o = (e, n) => {
		let i = n * r + e;
		return t[i >> 1] >>> (i & 1) * 16 & 65535;
	}, s = [
		0,
		0,
		0,
		0
	], c = [
		0,
		0,
		0,
		0
	], l = 0, u = 0, d = 0;
	for (let t = 0; t <= n; t++) for (let r = 0; r <= n; r++) {
		let f = o(r, t);
		if (f === 65535) {
			d++;
			continue;
		}
		let p = r > 0 && o(r - 1, t) === 65535 || r < n && o(r + 1, t) === 65535 || t > 0 && o(r, t - 1) === 65535 || t < n && o(r, t + 1) === 65535, m = e.zMin + f * e.zStep;
		if (!p || Math.abs(m) < .01) continue;
		let h = m <= a;
		h ? l++ : u++;
		for (let e = 0; e < 4; e++) {
			let n = e & 1, a = e >> 1;
			(n ? r >= i : r <= i) && (a ? t >= i : t <= i) && (h ? s[e]++ : c[e]++);
		}
	}
	if (!d) return null;
	let f = 2048e3 / 2 ** e.level, p = e.x * f, m = 6e6 + e.y * f, h = (e, t, n) => oo(e, t) || !so(e, t) && n, g = h(p + f / 2, m + f / 2, ao(l, u)), _ = 0;
	for (let e = 0; e < 4; e++) {
		let t = s[e] + c[e] >= 4 ? ao(s[e], c[e]) : ao(l, u);
		h(p + ((e & 1) + .5) * f / 2, m + ((e >> 1) + .5) * f / 2, t) && (_ |= 1 << e);
	}
	return {
		self: g,
		quad: _
	};
}
function lo(e, t, n, r, i, a) {
	let o = /* @__PURE__ */ new Float32Array(16), s = Math.min(Math.max(.5, (n - e) * .001), 50);
	[
		[e - s, t - s],
		[n + s, t - s],
		[n + s, r + s],
		[e - s, r + s]
	].forEach(([e, t], n) => o.set([
		e - i,
		t - a,
		0,
		0
	], 4 * n));
	let c = new Uint32Array(o.buffer);
	for (let e = 0; e < 4; e++) c[4 * e + 3] = 262143;
	return {
		verts: c,
		indices: new Uint32Array([
			0,
			1,
			2,
			0,
			2,
			3
		])
	};
}
var uo = -.5, fo = .5;
function po(e, t) {
	let n = e.grid, r = n + 1, i = n >> 1, a = [
		0,
		0,
		0,
		0
	], o = [
		0,
		0,
		0,
		0
	], s = e.zStep > 0 ? (uo - e.zMin) / e.zStep : e.zMin < -.5 ? Infinity : -Infinity;
	for (let e = 0; e <= n; e++) for (let c = 0; c <= n; c++) {
		let n = e * r + c, l = t[n >> 1] >>> (n & 1) * 16 & 65535;
		if (l === 65535) continue;
		let u = +(l < s), d = +(c > i) + (e > i ? 2 : 0);
		o[d]++, a[d] += u;
	}
	return a.map((e, t) => o[t] ? e / o[t] : 0);
}
var mo = (e, t) => e[0] <= t[2] + 1 && t[0] <= e[2] + 1 && e[1] <= t[3] + 1 && t[1] <= e[3] + 1, ho = class {
	seeds = [];
	cands = [];
	hash = 0;
	lastHash = -1;
	last = [];
	reset() {
		this.seeds.length = 0, this.cands.length = 0, this.hash = 2166136261;
	}
	mix(e, t) {
		let n = this.hash;
		for (let t = 0; t < 4; t++) n = Math.imul(n ^ Math.round(e[t]), 16777619);
		this.hash = Math.imul(n ^ t, 16777619);
	}
	seed(e, t, n, r) {
		let i = [
			e,
			t,
			n,
			r
		];
		this.seeds.push(i), this.mix(i, 1);
	}
	add(e, t, n, r) {
		if (n?.self) return;
		let i = (t[0] + t[2]) / 2, a = (t[1] + t[3]) / 2;
		for (let o = 0; o < 4; o++) {
			let s = [
				o & 1 ? i : t[0],
				o & 2 ? a : t[1],
				o & 1 ? t[2] : i,
				o & 2 ? t[3] : a
			];
			n && n.quad & 1 << o ? (this.seeds.push(s), this.mix(s, 1)) : r && r[o] >= fo && (this.cands.push({
				key: `${e}/u${o}`,
				r: s
			}), this.mix(s, 2));
		}
	}
	resolve() {
		if (this.hash === this.lastHash) return this.last;
		this.lastHash = this.hash;
		let e = this.connected(), t = /* @__PURE__ */ new Map();
		for (let { key: n } of e) {
			let e = n.slice(0, -3);
			t.set(e, (t.get(e) ?? 0) + 1);
		}
		let n = [];
		for (let r of e) {
			let i = r.key.slice(0, -3);
			if (t.get(i) !== 4) n.push(r);
			else if (r.key.endsWith("/u0")) {
				let t = e.find((e) => e.key === `${i}/u3`).r;
				n.push({
					key: `${i}/u`,
					r: [
						r.r[0],
						r.r[1],
						t[2],
						t[3]
					]
				});
			}
		}
		return this.last = n, n;
	}
	connected() {
		let e = this.cands, t = [];
		if (!e.length || !this.seeds.length) return t;
		let n = new Uint8Array(e.length);
		for (let r = 0; r < e.length; r++) for (let i of this.seeds) if (mo(e[r].r, i)) {
			n[r] = 1, t.push(e[r]);
			break;
		}
		for (let r = 0; r < t.length; r++) for (let i = 0; i < e.length; i++) !n[i] && mo(e[i].r, t[r].r) && (n[i] = 1, t.push(e[i]));
		return t;
	}
}, X = 6e6, go = 2048e3, _o = [
	4e4,
	603e4,
	125e4,
	712e4
], vo = 700, yo = 350, bo = 4, xo = 1.25, So = 8, Co = 10, wo = 4, To = 2.5, Eo = 30, Do = 350, Oo = 20, ko = [-100, 4810], Ao = 10, jo = 6, Mo = 2, No = [
	6,
	4,
	4
], Po = (e) => e === "terrain" ? 0 : e === "buildings" || e === "vegetation" ? 1 : 2, Fo = 2e3, Io = 2, Lo = 500, Ro = 10, zo = 150, Bo = 60, Vo = 40, Ho = 20, Uo = 150, Wo = 1500, Go = 250, Ko = 1600, qo = 160, Jo = 160, Yo = 160, Xo = 240, Zo = 10, Qo = 2, $o = 8e3, es = 6, ts = 400, ns = {
	terrain: 2,
	terrainKids: 1,
	buildings: 2,
	vegetation: 2,
	water: 3,
	roads: 7
}, rs = (e, t, n, r) => `terrainKids/${e}/${t}/${n}/${r}`, is = (e) => go / 2 ** e, Z = (e, t, n, r) => `${e}/${t}/${n}/${r}`;
function as(e, t, n) {
	let r = is(e);
	return [
		t * r,
		X + n * r,
		(t + 1) * r,
		X + (n + 1) * r
	];
}
function os(e) {
	return e[0] < _o[2] && e[2] > _o[0] && e[1] < _o[3] && e[3] > _o[1];
}
function ss(e, t, n) {
	let r = Math.max(t[0] - e[0], 0, e[0] - n[0]), i = Math.max(t[1] - e[1], 0, e[1] - n[1]), a = Math.max(t[2] - e[2], 0, e[2] - n[2]);
	return Math.hypot(r, i, a);
}
var cs = (e, t) => e * 65536 + t, ls = 0, us = 1, ds = 2, fs = (e, t) => e.dist - t.dist, ps = (e, t) => Math.hypot(Math.max(t[0] - e[0], 0, e[0] - t[2]), Math.max(t[1] - e[1], 0, e[1] - t[3])), ms = (e, t, n = 0) => Math.hypot(Math.max(e[0] - t[0], t[2] - e[0]) + n, Math.max(e[1] - t[1], t[3] - e[1]) + n);
function hs(e, t, n = xo) {
	let r = Math.min(1, Math.max(0, (t - e) / ((n - 1) * e)));
	return [
		.8 * e,
		e,
		1 - r * r * (3 - 2 * r)
	];
}
var gs = [], _s = () => ({
	wanted: 0,
	loaded: 0,
	failed: 0,
	bytes: 0
}), vs = () => ({
	requested: 0,
	received: 0,
	bytes: 0
}), ys = () => ({
	requested: 0,
	received: 0,
	failed: 0,
	cancelled: 0,
	cancelledBytes: 0,
	terrainTiles: 0,
	terrainEvictedUnseen: 0,
	terrainEvictedUndrawn: 0,
	byKind: {
		terrain: vs(),
		buildings: vs(),
		vegetation: vs(),
		roads: vs(),
		water: vs()
	}
}), bs = class {
	renderer;
	api;
	terrainOn = !1;
	buildingsOn = !1;
	vegetationOn = !1;
	buildingsRadius = 2500;
	vegetationRadius = 1500;
	roadsOn = !1;
	roadsRadius = 1200;
	fogEnd = 0;
	fogHeight = 10;
	roadFit = !0;
	maxParallel = Ao;
	terrainGroups = !0;
	groupsOff = !1;
	pauseWhenFast = !0;
	speed = 0;
	climb = 0;
	fast = !1;
	lastCam = null;
	lastAt = 0;
	protocol = null;
	protocolAt = 0;
	terrainLag = [];
	buildingsHeightScale = 1;
	treeScale = 1;
	zAuto = null;
	onUpdate;
	onDenied;
	terrain = /* @__PURE__ */ new Map();
	buildings = /* @__PURE__ */ new Map();
	features;
	roadFeatures;
	treeFeatures;
	vegetation = /* @__PURE__ */ new Map();
	roads = /* @__PURE__ */ new Map();
	waterOn = !1;
	waterRadius = 2e3;
	drawnWater = {
		tiles: 0,
		triangles: 0,
		sea: 0
	};
	water = /* @__PURE__ */ new Map();
	waterTiles = [];
	waterItems = [];
	wMin = [
		0,
		0,
		0
	];
	wMax = [
		0,
		0,
		0
	];
	waterCells = [];
	streamsFade = [0, 0];
	sheets = /* @__PURE__ */ new Map();
	seaDrawn = [];
	seaFill = new ho();
	failed = /* @__PURE__ */ new Map();
	inflight = /* @__PURE__ */ new Map();
	groupOf = /* @__PURE__ */ new Map();
	jobs = /* @__PURE__ */ new Map();
	seaCells = /* @__PURE__ */ new Set();
	cellsNow = /* @__PURE__ */ new Map();
	terrainAsked = /* @__PURE__ */ new Set();
	seen = /* @__PURE__ */ new Map();
	dropped = /* @__PURE__ */ new Map();
	queue = [];
	worker;
	nextId = 1;
	urlSuffix = "";
	counters = ys();
	bytesReceived = 0;
	errors = 0;
	drawn = {
		terrain: 0,
		buildings: 0,
		triangles: 0,
		trees: 0,
		roads: 0,
		roadTriangles: 0
	};
	progress = {
		terrain: _s(),
		buildings: _s(),
		vegetation: _s(),
		roads: _s(),
		water: _s()
	};
	constructor(e, t) {
		this.renderer = e, this.api = t, this.features = new Xa(e), this.roadFeatures = new Mn(e), this.treeFeatures = new In(e), this.worker = new Na(), this.worker.onmessage = (e) => this.onResult(e.data);
	}
	get busy() {
		return this.inflight.size > 0 || this.queue.length > 0;
	}
	get queued() {
		return this.queue.length;
	}
	get paused() {
		return this.fast;
	}
	get slowest() {
		let e = performance.now(), t = 0;
		for (let n of this.jobs.values()) t = Math.max(t, e - (n.sent ?? e));
		return t;
	}
	waitsAt(e, t, n, r, i, a, o, s) {
		let c = [
			t,
			n,
			t,
			n
		];
		if (!os(c) || this.inFog(e, c, i)) return null;
		let l = !1;
		if (this.terrainOn) {
			l = !0;
			let e = 16, i;
			for (; e >= 4; e--) {
				let r = is(e);
				if (i = this.terrain.get(Z("terrain", e, Math.floor(t / r), Math.floor((n - X) / r)))) break;
			}
			if (!i) return !0;
			if (i.h.flags & 4) return !1;
			if (e < 16 && is(e) / i.h.grid * a / Math.max(1, r) > So * o) return !0;
		}
		let u = e[2] - i, d = this.fogged(this.buildingsRadius, u), f = Co * a / Math.max(1, r) >= wo * s;
		if (this.buildingsOn && f && u <= (this.fogEnd > 0 ? To : xo) * d && Math.hypot(t - e[0], n - e[1]) <= d) {
			l = !0;
			let e = is(12), r = Math.floor(t / e), i = Math.floor((n - X) / e), a = Z("buildings", 12, r, i);
			if (!this.buildings.has(a) && !((this.failed.get(a) ?? 0) > performance.now()) && this.cellOf(r, i) !== us) return !0;
		}
		return !l && null;
	}
	get inflightCount() {
		return this.inflight.size;
	}
	get inflightUnwanted() {
		let e = performance.now(), t = 0;
		for (let n of this.inflight.keys()) e - (this.seen.get(n) ?? 0) > Lo && t++;
		return t;
	}
	resetCounters() {
		this.counters = ys(), this.countersSince = performance.now();
	}
	countersSince = 0;
	get terrainUse() {
		let e = this.counters, t = e.terrainEvictedUnseen, n = e.terrainEvictedUndrawn;
		for (let e of this.terrain.values()) e.at >= this.countersSince && (e.seen ? e.drawn || n++ : t++);
		return {
			received: e.terrainTiles,
			unseen: t,
			undrawn: n,
			groupsOff: this.groupsOff
		};
	}
	missing(e, t, n) {
		e.wanted++;
		let r = this.groupOf.get(t);
		r ? this.seen.set(r, n) : this.inflight.has(t) ? this.fast && e !== this.progress.terrain || this.seen.set(t, n) : (this.failed.get(t) ?? 0) > n && e.failed++;
	}
	resetProgress(e) {
		e.wanted = e.loaded = e.failed = 0;
	}
	frame(e, t, n, r, i, a, o) {
		let s = performance.now(), c = [];
		for (let e in this.progress) this.resetProgress(this.progress[e]);
		this.cellsNow.clear(), this.terrainAsked.clear(), this.terrainLag.length = 0, this.trackSpeed(e, s);
		let l = this.terrainOn ? this.selectTerrain(e, t, n, r, s, c) : [], u = this.buildingsOn ? this.selectBuildings(e, t, i, a, s, c) : [], d = this.vegetationOn ? this.selectVegetation(e, t, i, o, s, c) : [], f = this.roadsOn ? this.selectRoads(e, t, i, s, c) : [];
		this.roadsOn || (this.drawn.roads = this.drawn.roadTriangles = 0), this.terrainOn && this.waterOn || (this.seaDrawn.length = 0);
		let p = this.waterOn ? this.selectWater(e, t, n, i, s, c) : gs;
		return this.waterOn || (this.drawnWater.tiles = this.drawnWater.triangles = this.drawnWater.sea = 0), this.cancelUnwanted(s), this.queue = (this.fast ? c.filter((e) => e.kind === "terrain") : c).sort((e, t) => t.prio - e.prio), this.pump(), this.evict(s), {
			terrain: l,
			buildings: u,
			trees: d,
			roads: f,
			water: p
		};
	}
	trackSpeed(e, t) {
		let n = this.lastCam, r = t - this.lastAt;
		if (n && r > 0) {
			let t = e[0] - n[0], i = e[1] - n[1], a = e[2] - n[2];
			if (r > Go || Math.hypot(t, i, a) > Wo) this.speed = this.climb = 0;
			else {
				let e = Math.min(1, r / Uo);
				this.speed += (Math.hypot(t, i) * 1e3 / r - this.speed) * e, this.climb += (a * 1e3 / r - this.climb) * e;
			}
		}
		this.lastCam = [
			e[0],
			e[1],
			e[2]
		], this.lastAt = t, this.fast = this.pauseWhenFast ? this.fast ? !(this.speed < Vo && this.climb < Ho) : this.speed > zo || this.climb > Bo : !1;
	}
	groundAt(e, n) {
		for (let r = 16; r >= 4; r--) {
			let i = is(r), a = Math.floor(e / i), o = Math.floor((n - X) / i), s = this.terrain.get(Z("terrain", r, a, o));
			if (!s?.heights) continue;
			let c = s.h.grid, l = c + 1, u = s.heights, d = t((e - a * i) / i * c, 0, c), f = t((n - X - o * i) / i * c, 0, c), p = Math.min(c - 1, Math.floor(d)), m = Math.min(c - 1, Math.floor(f)), h = (e, t) => {
				let n = t * l + e;
				return u[n >> 1] >>> (n & 1) * 16 & 65535;
			}, g = h(p, m), _ = h(p + 1, m), v = h(p, m + 1), y = h(p + 1, m + 1);
			if (g === 65535 || _ === 65535 || v === 65535 || y === 65535) continue;
			let b = d - p, x = f - m;
			return s.h.zMin + s.h.zStep * ((g * (1 - b) + _ * b) * (1 - x) + (v * (1 - b) + y * b) * x);
		}
		return null;
	}
	selectTerrain(e, t, n, r, i, a) {
		let s = [], c = this.progress.terrain, l = (e, t, n, r) => {
			let o = Z("terrain", e, t, n);
			this.terrain.has(o) || (this.missing(c, o, i), this.inflight.has(o) || this.groupOf.has(o) || (this.failed.get(o) ?? 0) > i || (this.terrainAsked.add(o), a.push({
				key: o,
				kind: "terrain",
				l: e,
				x: t,
				y: n,
				prio: r
			})));
		}, u = (e, t, n, r, o, s) => {
			if (!this.terrainGroups || this.groupsOff) return !1;
			let l = rs(r, e, t, n), u = this.inflight.has(l), d = (this.failed.get(l) ?? 0) > i, f = o.map(([e, t, n]) => Z("terrain", e, t, n));
			if (!u && !d && f.some((e) => this.terrain.has(e) || this.inflight.has(e) || this.groupOf.has(e))) return !1;
			for (let e of f) c.wanted++, d && !u && c.failed++, this.terrainAsked.add(e);
			return u ? this.seen.set(l, i) : d || a.push({
				key: l,
				kind: "terrain",
				l: e,
				x: t,
				y: n,
				kids: r,
				tiles: f,
				prio: Math.max(...o.map(s))
			}), !0;
		}, d = this.waterOn;
		this.seaDrawn.length = 0, this.seaFill.reset();
		let f = (e, t) => e ? e.h.flags & 4 ? [Math.min(t[0], 0), Math.max(t[1], 0)] : e.sea && (e.sea.self || e.sea.quad) ? [Math.min(e.h.zMin, 0), Math.max(e.h.zMax, 0)] : [e.h.zMin, e.h.zMax] : t, p = (e, t, n) => {
			let r = [];
			for (let i = 0; i < 2; i++) for (let a = 0; a < 2; a++) os(as(e + 1, 2 * t + a, 2 * n + i)) && r.push([
				e + 1,
				2 * t + a,
				2 * n + i
			]);
			return r;
		}, m = (t, n, i, a) => t > 2 * r ? 5e5 + t : 1e5 - ps(e, as(n, i, a)) + 100, h = (e, t, n, r) => e.sea ? !!(e.sea.quad & 1 << (t & 1) + 2 * (n & 1)) : r, g = (a, c, _, v, y) => {
			let b = Z("terrain", a, c, _), x = this.terrain.get(b), S = as(a, c, _), C = f(x, v), w = [
				S[0],
				S[1],
				C[0]
			], T = [
				S[2],
				S[3],
				C[1]
			];
			if (this.inFog(e, S, C[0]) || !o(t, [
				w[0] - e[0],
				w[1] - e[1],
				w[2] - e[2]
			], [
				T[0] - e[0],
				T[1] - e[1],
				T[2] - e[2]
			])) return;
			let E = Math.max(1, ss(e, w, T)), D = is(a) / 64 * n / E;
			if (!x) l(a, c, _, 1e6 + D);
			else if (x.lastUsed = i, x.seen = !0, x.h.flags & 4) x.drawn = !0, d && (y || E > 1e5 || oo((S[0] + S[2]) / 2, (S[1] + S[3]) / 2)) && this.seaSheet(b, S[0], S[1], S[2], S[3], S[0], S[1], e, t, i);
			else {
				if (D > r && a < 16) {
					let n = p(a, c, _);
					if (n.every(([e, t, n]) => this.terrain.has(Z("terrain", e, t, n)))) {
						for (let [e, t, r] of n) g(e, t, r, C, h(x, t, r, y));
						if (d && n.length < 4) for (let n = 0; n < 2; n++) for (let r = 0; r < 2; r++) {
							let o = 2 * c + r, s = 2 * _ + n, l = as(a + 1, o, s);
							if (os(l)) continue;
							let u = ss(e, [
								l[0],
								l[1],
								0
							], [
								l[2],
								l[3],
								0
							]) > eo;
							(h(x, o, s, y) || u || oo((l[0] + l[2]) / 2, (l[1] + l[3]) / 2)) && this.seaSheet(Z("terrain", a + 1, o, s), l[0], l[1], l[2], l[3], l[0], l[1], e, t, i);
						}
						return;
					}
					if (!u(a, c, _, 1, n, ([e, t, n]) => m(D, e, t, n))) for (let [e, t, r] of n) l(e, t, r, m(D, e, t, r));
					if (D > 4 * r && a + 1 < 16) {
						let e = n.flatMap(([e, t, n]) => p(e, t, n));
						if (!u(a, c, _, 2, e, ([e, t, n]) => m(D / 4, e, t, n))) for (let [t, n, r] of e) l(t, n, r, m(D / 4, t, n, r));
					}
					this.terrainLag.push({
						b: S,
						lag: D / r
					});
				}
				s.push({
					t: x,
					dist: E
				}), x.drawn = !0, d && this.seaFill.add(b, S, x.sea, x.under), d && x.sea && (x.sea.self || E > 1e5) && this.seaSheet(b, S[0], S[1], S[2], S[3], S[0], S[1], e, t, i);
			}
		}, _ = is(4), v = Math.floor(_o[0] / _), y = Math.floor((_o[1] - X) / _), b = v, x = y;
		for (let e = y; e * _ + X < _o[3]; e++) for (let t = v; t * _ < _o[2]; t++) g(4, t, e, ko, no(t, e)), b = t + 1, x = e + 1;
		if (d) {
			let n = v * _, r = X + y * _, a = b * _, o = X + x * _, s = (n + a) / 2, c = (r + o) / 2;
			io.forEach(([n, r, a, o, l], u) => {
				if (!l && ss(e, [
					n,
					r,
					0
				], [
					a,
					o,
					0
				]) <= 1e5) return;
				let d = Math.min(Math.max(s, n), a), f = Math.min(Math.max(c, r), o);
				this.seaSheet(`sea/${u}`, n, r, a, o, d, f, e, t, i);
			});
		}
		if (d) for (let { key: n, r } of this.seaFill.resolve()) this.seaSheet(n, r[0], r[1], r[2], r[3], r[0], r[1], e, t, i);
		s.sort((e, t) => e.dist - t.dist), this.updateZ(s), this.drawn.terrain = s.length, c.wanted += s.length, c.loaded += s.length;
		let S = [];
		for (let { t } of s) {
			if (!t.gpu) continue;
			let n = as(t.l, t.x, t.y), r = is(t.l) / t.h.grid;
			S.push({
				gpu: t.gpu,
				offset: [
					n[0] - e[0],
					n[1] - e[1],
					t.h.zMin - e[2]
				],
				zMin: t.h.zMin,
				zStep: t.h.zStep,
				cell: r,
				grid: t.h.grid,
				skirt: Math.min(500, r * 2 + 2),
				fade: 1,
				alpha: 1
			});
		}
		return S;
	}
	updateZ(e) {
		let t = Infinity, n = -Infinity;
		for (let { t: r } of e.slice(0, 48)) r.h.flags & 4 || (t = Math.min(t, r.h.zMin), n = Math.max(n, r.h.zMax));
		isFinite(t) && (n = Math.max(n, t + 10), this.zAuto = this.zAuto ? [this.zAuto[0] + (t - this.zAuto[0]) * .5, this.zAuto[1] + (n - this.zAuto[1]) * .5] : [t, n]);
	}
	inFog(e, t, n) {
		return this.fogEnd <= 0 ? !1 : ps(e, t) > Math.max(this.fogEnd, (e[2] - n) * this.fogHeight);
	}
	fogged(e, t) {
		return this.fogEnd > 0 ? Math.min(e, Math.max(this.fogEnd, t * this.fogHeight)) : e;
	}
	selectBuildings(e, t, n, r, i, a) {
		let s = this.fogged(this.buildingsRadius, e[2] - n), c = this.fogEnd > 0 ? To : xo;
		if (e[2] - n > c * s) return this.drawn.buildings = 0, [];
		let l = hs(s, e[2] - n, c), u = is(12), d = Math.floor((e[0] - s) / u), f = Math.floor((e[0] + s) / u), p = Math.floor((e[1] - s - X) / u), m = Math.floor((e[1] + s - X) / u), h = [], g = 0;
		for (let c = p; c <= m; c++) for (let u = d; u <= f; u++) {
			let d = as(12, u, c);
			if (!os(d)) continue;
			let f = Math.hypot(Math.max(d[0] - e[0], 0, e[0] - d[2]), Math.max(d[1] - e[1], 0, e[1] - d[3]));
			if (f > s) continue;
			let p = Z("buildings", 12, u, c), m = this.buildings.get(p), _ = m ? m.h.origin[2] : n - 150, v = m ? m.h.origin[2] + m.h.ext[2] * Math.max(1, this.buildingsHeightScale) : n + 350;
			if (o(t, [
				d[0] - 64 - e[0],
				d[1] - 64 - e[1],
				_ - e[2]
			], [
				d[2] + 64 - e[0],
				d[3] + 64 - e[1],
				v - e[2]
			])) {
				if (m) m.lastUsed = i, this.progress.buildings.wanted++, this.progress.buildings.loaded++, m.gpu && (g += (m.gpu.indices ?? 0) / 3, h.push({
					dist: f,
					m: {
						gpu: m.gpu,
						offset: [
							m.h.origin[0] - e[0],
							m.h.origin[1] - e[1],
							m.h.origin[2] - e[2]
						],
						mode: r.mode,
						roof: r.roof,
						wall: r.wall,
						photo: r.photo,
						ground: !1,
						cls: 6,
						objects: !!m.f && (this.features.styled || m.f.stated > 0),
						radiusFade: l[2] < 1 || ms(e, d, 64) > l[0] ? l : void 0
					}
				}));
				else {
					let e = this.cellOf(u, c);
					if (e === us) {
						this.progress.buildings.wanted++, this.progress.buildings.loaded++;
						continue;
					}
					this.missing(this.progress.buildings, p, i), e === ls && !this.inflight.has(p) && (this.failed.get(p) ?? 0) <= i && a.push({
						key: p,
						kind: "buildings",
						l: 12,
						x: u,
						y: c,
						prio: 1e5 - f
					});
				}
			}
		}
		return h.sort((e, t) => e.dist - t.dist), this.drawn.buildings = h.length, this.drawn.triangles = g, h.map((e) => e.m);
	}
	selectVegetation(e, t, n, r, i, a) {
		let s = this.fogged(this.vegetationRadius, e[2] - n);
		if (this.drawn.trees = 0, e[2] - n > xo * s) return [];
		let c = hs(s, e[2] - n), l = is(12), u = Math.floor((e[0] - s) / l), d = Math.floor((e[0] + s) / l), f = Math.floor((e[1] - s - X) / l), p = Math.floor((e[1] + s - X) / l), m = [];
		for (let l = f; l <= p; l++) for (let f = u; f <= d; f++) {
			let u = as(12, f, l);
			if (!os(u)) continue;
			let d = Math.hypot(Math.max(u[0] - e[0], 0, e[0] - u[2]), Math.max(u[1] - e[1], 0, e[1] - u[3]));
			if (d > s) continue;
			let p = Z("vegetation", 12, f, l), h = this.vegetation.get(p), g = Math.max(1, this.treeScale), _ = Oo * g, v = h ? h.h.origin[2] : n - 150, y = h ? h.h.origin[2] + h.h.top * g : n + 200;
			if (!o(t, [
				u[0] - _ - e[0],
				u[1] - _ - e[1],
				v - e[2]
			], [
				u[2] + _ - e[0],
				u[3] + _ - e[1],
				y - e[2]
			])) continue;
			if (!h) {
				let e = this.cellOf(f, l);
				if (e === us) {
					this.progress.vegetation.wanted++, this.progress.vegetation.loaded++;
					continue;
				}
				this.missing(this.progress.vegetation, p, i), e === ls && !this.inflight.has(p) && (this.failed.get(p) ?? 0) <= i && a.push({
					key: p,
					kind: "vegetation",
					l: 12,
					x: f,
					y: l,
					prio: 1e5 - d - 250
				});
				continue;
			}
			if (h.lastUsed = i, this.progress.vegetation.wanted++, this.progress.vegetation.loaded++, !h.gpu) continue;
			let b = ss(e, [
				u[0],
				u[1],
				v
			], [
				u[2],
				u[3],
				y
			]);
			this.drawn.trees += h.gpu.count, m.push({
				dist: b,
				t: {
					gpu: h.gpu,
					offset: [
						h.h.origin[0] - e[0],
						h.h.origin[1] - e[1],
						h.h.origin[2] - e[2]
					],
					mode: r.mode,
					crown: r.crown,
					trunk: r.trunk,
					photo: r.photo,
					coarse: b > Do,
					radiusFade: c
				}
			});
		}
		return m.sort((e, t) => e.dist - t.dist), m.map((e) => e.t);
	}
	selectRoads(t, n, r, i, a) {
		let s = this.fogged(this.roadsRadius, t[2] - r);
		if (this.drawn.roads = 0, this.drawn.roadTriangles = 0, t[2] - r > xo * s) return [];
		let c = hs(s, t[2] - r), l = is(12), u = Math.floor((t[0] - s) / l), d = Math.floor((t[0] + s) / l), f = Math.floor((t[1] - s - X) / l), p = Math.floor((t[1] + s - X) / l), m = [];
		for (let l = f; l <= p; l++) for (let f = u; f <= d; f++) {
			let u = as(12, f, l);
			if (!os(u)) continue;
			let d = Math.hypot(Math.max(u[0] - t[0], 0, t[0] - u[2]), Math.max(u[1] - t[1], 0, t[1] - u[3]));
			if (d > s) continue;
			let p = Z("roads", 12, f, l), h = this.roads.get(p), g = h?.h.origin, _ = h && g ? [
				g[0] + h.h.min[0],
				g[1] + h.h.min[1],
				g[2] + h.h.min[2]
			] : [
				u[0] - Eo,
				u[1] - Eo,
				r - 150
			], v = h && g ? [
				g[0] + h.h.max[0],
				g[1] + h.h.max[1],
				g[2] + h.h.max[2]
			] : [
				u[2] + Eo,
				u[3] + Eo,
				r + 150
			];
			if (!h) {
				if (!o(n, e.sub(_, t), e.sub(v, t))) continue;
				let r = this.cellOf(f, l);
				if (r === us) {
					this.progress.roads.wanted++, this.progress.roads.loaded++;
					continue;
				}
				this.missing(this.progress.roads, p, i), r === ls && !this.inflight.has(p) && (this.failed.get(p) ?? 0) <= i && a.push({
					key: p,
					kind: "roads",
					l: 12,
					x: f,
					y: l,
					prio: 1e5 - d - 150,
					fit: this.roadFit
				});
				continue;
			}
			if (h.lastUsed = i, this.progress.roads.wanted++, this.progress.roads.loaded++, !h.gpu || !g || !o(n, e.sub(_, t), e.sub(v, t))) continue;
			let y = ss(t, _, v), b = y > vo, x = y <= yo;
			this.drawn.roads++, this.drawn.roadTriangles += xs(h.gpu, b, x), m.push({
				dist: y,
				t: {
					gpu: h.gpu,
					offset: [
						g[0] - t[0],
						g[1] - t[1],
						g[2] - t[2]
					],
					originZ: g[2],
					noise: [g[0] % 4096, g[1] % 4096],
					coarse: b,
					skirts: x,
					maxImportance: b ? bo : 6,
					lag: this.lagUnder(u),
					radiusFade: c
				}
			});
		}
		return m.sort((e, t) => e.dist - t.dist), m.map((e) => e.t);
	}
	lagUnder(e) {
		let t = 1;
		for (let n of this.terrainLag) n.b[0] < e[2] + Eo && n.b[2] > e[0] - Eo && n.b[1] < e[3] + Eo && n.b[3] > e[1] - Eo && (t = Math.max(t, n.lag));
		return t;
	}
	selectWater(e, t, n, r, i, a) {
		let s = this.fogged(this.waterRadius, e[2] - r), c = this.fogged(Math.max(s, Math.min($o, Qo * (e[2] - r))), e[2] - r), l = this.waterTiles;
		l.length = 0;
		let u = this.waterItems;
		u.length = 0;
		let d = this.drawnWater;
		d.tiles = d.triangles = 0;
		let f = this.streamsFade;
		f[0] = .8 * s, f[1] = s, this.seaDrawn.sort(fs);
		for (let e of this.seaDrawn) u.push(e.item);
		d.sea = this.seaDrawn.length;
		let p = is(12), m = Math.floor((e[0] - c) / p), h = Math.floor((e[0] + c) / p), g = Math.floor((e[1] - c - X) / p), _ = Math.floor((e[1] + c - X) / p), v = this.wMin, y = this.wMax, b = this.waterCells;
		b.length = 0;
		for (let n = g; n <= _; n++) for (let a = m; a <= h; a++) {
			let l = a * p, u = X + n * p, d = l + p, f = u + p;
			if (!(l < _o[2] && d > _o[0] && u < _o[3] && f > _o[1])) continue;
			let h = Math.hypot(Math.max(l - e[0], 0, e[0] - d), Math.max(u - e[1], 0, e[1] - f));
			if (h > c) continue;
			let _ = this.water.get(cs(a, n));
			if (_ && h <= s && (_.lastUsed = i), v[0] = l - Zo - e[0], v[1] = u - Zo - e[1], v[2] = r - 150 - e[2], y[0] = d + Zo - e[0], y[1] = f + Zo - e[1], y[2] = r + 150 - e[2], !o(t, v, y)) {
				if (!_) continue;
				let n = _.h.origin;
				for (let t = 0; t < 3; t++) v[t] = n[t] + _.h.min[t] - e[t], y[t] = n[t] + _.h.max[t] - e[t];
				if (!o(t, v, y)) continue;
			}
			b.push(Math.round(h) * 1048576 + (a - m) * 1024 + (n - g));
		}
		b.sort((e, t) => e - t);
		let x = Math.min(b.length, 224);
		for (let r = 0; r < x; r++) {
			let c = b[r], u = Math.floor(c / 1048576), p = m + (c >> 10 & 1023), h = g + (c & 1023), _ = this.water.get(cs(p, h));
			if (!_) {
				let e = Z("water", 12, p, h);
				this.missing(this.progress.water, e, i), !this.inflight.has(e) && (this.failed.get(e) ?? 0) <= i && a.push({
					key: e,
					kind: "water",
					l: 12,
					x: p,
					y: h,
					prio: 1e5 - u - 200
				});
				continue;
			}
			if (_.lastUsed = i, this.progress.water.wanted++, this.progress.water.loaded++, !_.gpu) continue;
			let x = _.h.origin;
			for (let t = 0; t < 3; t++) v[t] = x[t] + _.h.min[t] - e[t], y[t] = x[t] + _.h.max[t] - e[t], _.item.offset[t] = x[t] - e[t];
			if (!o(t, v, y)) continue;
			_.dist = Math.hypot(Math.max(v[0], 0, -y[0]), Math.max(v[1], 0, -y[1]), Math.max(v[2], 0, -y[2]));
			let S = _.gpu.count;
			if (_.item.radiusFade = f, _.dist > s) {
				if (!_.farCount || Math.sqrt(_.farArea) * n < es * _.dist) continue;
				S = _.farCount;
			}
			_.item.count = S, d.tiles++, d.triangles += S / 3, l.push(_);
		}
		l.sort(fs);
		for (let e of l) u.push(e.item);
		return u;
	}
	seaSheet(e, t, n, r, i, a, s, c, l, u) {
		if (this.seaFill.seed(t, n, r, i), this.inFog(c, [
			t,
			n,
			r,
			i
		], 0)) return;
		let d = this.wMin, f = this.wMax;
		if (d[0] = t - c[0], d[1] = n - c[1], d[2] = -1 - c[2], f[0] = r - c[0], f[1] = i - c[1], f[2] = 1 - c[2], !o(l, d, f)) return;
		let p = this.sheets.get(e);
		if (!p) {
			let { verts: o, indices: c } = lo(t, n, r, i, a, s), l = this.renderer.createWater(o, c);
			p = {
				gpu: l,
				ox: a,
				oy: s,
				dist: 0,
				lastUsed: u,
				item: {
					gpu: l,
					offset: [
						0,
						0,
						0
					],
					originZ: 0,
					sheet: !0
				}
			}, this.sheets.set(e, p);
		}
		p.lastUsed = u, p.item.offset[0] = a - c[0], p.item.offset[1] = s - c[1], p.item.offset[2] = 0 - c[2], p.dist = Math.hypot(Math.max(d[0], 0, -f[0]), Math.max(d[1], 0, -f[1]), Math.max(d[2], 0, -f[2])), this.seaDrawn.push(p);
	}
	evictWater(e) {
		if (this.water.size <= Xo) return;
		let t = [...this.water.entries()].filter(([, t]) => t.lastUsed < e).sort((e, t) => e[1].lastUsed - t[1].lastUsed);
		for (let [e, n] of t.slice(0, this.water.size - Xo)) n.gpu && this.renderer.destroyWater(n.gpu), this.water.delete(e);
	}
	evictSheets(e) {
		if (this.sheets.size <= ts) return;
		let t = [...this.sheets.entries()].filter(([, t]) => t.lastUsed < e).sort((e, t) => e[1].lastUsed - t[1].lastUsed);
		for (let [e, n] of t.slice(0, this.sheets.size - ts)) this.renderer.destroyWater(n.gpu), this.sheets.delete(e);
	}
	clearSheets() {
		for (let e of this.sheets.values()) this.renderer.destroyWater(e.gpu);
		this.sheets.clear(), this.seaDrawn.length = 0;
	}
	waterAt(e, t, n = 7) {
		let r = is(12), i = this.water.get(cs(Math.floor(e / r), Math.floor((t - X) / r)));
		if (!i) return null;
		let a = e - i.h.origin[0], o = t - i.h.origin[1], s = new Float32Array(i.verts.buffer, i.verts.byteOffset, i.verts.length), c = i.indices;
		for (let e = 0; e + 2 < c.length; e += 3) {
			let t = 4 * c[e], r = 4 * c[e + 1], l = 4 * c[e + 2], u = i.verts[t + 3], d = u >>> 18 & 15;
			if (u & 1 << 22 && !(n & 1) || u & 1 << 23 && !(n & 2) || d <= 1 && !(n & 4)) continue;
			let f = s[t], p = s[t + 1], m = s[r], h = s[r + 1], g = s[l], _ = s[l + 1], v = (h - _) * (f - g) + (g - m) * (p - _);
			if (Math.abs(v) < 1e-9) continue;
			let y = ((h - _) * (a - g) + (g - m) * (o - _)) / v, b = ((_ - p) * (a - g) + (f - g) * (o - _)) / v, x = 1 - y - b;
			if (y < -1e-6 || b < -1e-6 || x < -1e-6) continue;
			let S = i.objects[u >>> 8 & 1023];
			return S ? {
				...S,
				level: i.h.origin[2] + y * s[t + 2] + b * s[r + 2] + x * s[l + 2]
			} : null;
		}
		return null;
	}
	waterObject(e) {
		for (let t of this.water.values()) {
			let n = t.objects.find((t) => Ln(t) === e);
			if (n) return n;
		}
		return null;
	}
	detectProtocol(e) {
		if (this.protocol || e < this.protocolAt || typeof performance.getEntriesByType != "function") return;
		this.protocolAt = e + 2e3;
		let t = this.api("/api/"), n = performance.getEntriesByType("resource");
		for (let e = n.length - 1; e >= 0; e--) if (n[e].name.startsWith(t) && n[e].nextHopProtocol) {
			this.protocol = n[e].nextHopProtocol;
			return;
		}
	}
	get parallel() {
		return this.protocol === "http/1.1" ? Math.min(this.maxParallel, jo) : this.maxParallel;
	}
	pump() {
		let e = this.queue;
		if (!e.length) return;
		let t = performance.now();
		this.detectProtocol(t);
		let n = this.parallel, r = [
			0,
			0,
			0
		], i = [
			0,
			0,
			0
		];
		for (let e of this.jobs.values()) {
			let n = Po(e.kind);
			r[n]++, t - (e.sent ?? t) > Fo && i[n]++;
		}
		let a = r.map((e, t) => e - Math.min(Io, i[t] / 2)), o = a[0] + a[1] + a[2], s = r[0], c = r[1] + r[2], l = [
			!1,
			!1,
			!1
		];
		for (let t of e) this.inflight.has(t.key) || (l[Po(t.kind)] = !0);
		let u = l[0], d = l[1] || l[2], f = 0;
		for (let r = 0; r < e.length; r++) {
			let i = e[r];
			if (this.inflight.has(i.key)) continue;
			let p = Po(i.kind), m = n - o, h = p === 0, g = h ? d ? Math.max(0, Mo - c) : 0 : u ? Math.max(0, Mo - s) : 0, _ = p === 0 ? d : l[0] || l[3 - p];
			m < 1 || m - 1 < g || a[p] + 1 > No[p] && _ ? e[f++] = i : (a[p]++, o++, h ? s++ : c++, this.send(i, t));
		}
		e.length = f;
	}
	cancelUnwanted(e) {
		for (let [t, n] of this.inflight) {
			if (e - (this.seen.get(t) ?? 0) <= Lo) continue;
			let r = this.jobs.get(n);
			r && r.kind === "terrain" && r.l + (r.kids ?? 0) <= Ro || this.cancel(t, n);
		}
	}
	cancel(e, t) {
		this.worker.postMessage({ cancel: t }), this.counters.cancelled++;
		let n = this.jobs.get(t);
		n && this.dropped.set(t, n), n && this.ungroup(n), this.jobs.delete(t), this.inflight.delete(e), this.seen.delete(e);
	}
	ungroup(e) {
		if (e.tiles) for (let t of e.tiles) this.groupOf.get(t) === e.key && this.groupOf.delete(t);
	}
	send(e, t) {
		let n = this.nextId++;
		if (e.sent = t, this.seen.set(e.key, t), this.inflight.set(e.key, n), this.jobs.set(n, e), e.tiles) for (let t of e.tiles) this.groupOf.set(t, e.key);
		let r = ns[e.kids ? "terrainKids" : e.kind], i = [
			e.kids ? `depth=${e.kids}` : "",
			e.kind === "roads" && e.fit === !1 ? "fit=0" : "",
			r ? `r=${r}` : "",
			this.urlSuffix.replace(/^[?&]+/, "")
		].filter(Boolean).join("&");
		this.counters.requested++, this.counters.byKind[e.kind].requested++;
		let a = `/api/v1/${e.kids ? `terrain/${e.l}/${e.x}/${e.y}/children` : e.key}${i ? `?${i}` : ""}`;
		this.worker.postMessage({
			id: n,
			kind: e.kids ? "terrainKids" : e.kind,
			url: this.api(a)
		});
	}
	onResult(e) {
		let t = this.jobs.get(e.id), n = !t;
		if (t) this.jobs.delete(e.id), this.ungroup(t), this.inflight.delete(t.key), this.seen.delete(t.key);
		else if (t = this.dropped.get(e.id), this.dropped.delete(e.id), !t || !e.ok || (this.counters.cancelledBytes += e.bytes, this.inflight.has(t.key) || this.holds(t))) return;
		let r = performance.now();
		if (e.ok && !n) {
			let t = this.counters.byKind[e.kind === "terrainKids" ? "terrain" : e.kind];
			this.counters.received++, t.received++, t.bytes += e.bytes;
		}
		if (!e.ok && t.kids && e.status === 404) this.groupsOff = !0, console.info("douar: no grouped terrain on this API, tiles one by one");
		else if (!e.ok) e.status === 402 && this.onDenied?.(), e.aborted || (this.counters.failed++, this.errors++, this.failed.set(t.key, r + 5e3), console.warn(t.key, e.error));
		else if (e.kind === "terrain" || e.kind === "terrainKids") {
			if (this.bytesReceived += e.bytes, this.progress.terrain.bytes += e.bytes, !this.terrainOn) return;
			for (let { header: t, heights: n } of e.kind === "terrain" ? [e] : e.tiles) {
				let e = Z("terrain", t.level, t.x, t.y);
				if (this.terrain.has(e)) continue;
				this.counters.terrainTiles++;
				let i = !!(t.flags & 4);
				this.terrain.set(e, {
					l: t.level,
					x: t.x,
					y: t.y,
					h: t,
					lastUsed: r,
					at: r,
					seen: !1,
					drawn: !1,
					gpu: i ? null : this.renderer.createTerrain(n),
					heights: i ? null : n,
					sea: i ? null : co(t, n),
					under: i ? null : po(t, n)
				});
			}
		} else if (e.kind === "roads") {
			if (this.bytesReceived += e.bytes, this.progress.roads.bytes += e.bytes, !this.roadsOn || t.fit !== this.roadFit) return;
			let n = this.roads.get(t.key);
			n?.gpu && this.renderer.destroyRoads(n.gpu);
			let i = {
				h: e.header,
				lastUsed: r,
				verts: e.verts,
				pieces: e.pieces,
				table: e.table,
				gpu: e.verts.length || e.jidx.length ? this.renderer.createRoads(e) : null
			};
			this.roads.set(t.key, i), this.roadFeatures.add(t.key, i);
		} else if (e.kind === "water") {
			if (this.bytesReceived += e.bytes, this.progress.water.bytes += e.bytes, !this.waterOn) return;
			let n = e.header.origin, { indices: i, farCount: a, farArea: o } = Ss(e.verts, e.indices), s = i.length ? this.renderer.createWater(e.verts, i) : null;
			this.water.set(cs(t.x, t.y), {
				h: e.header,
				objects: e.objects,
				verts: e.verts,
				indices: i,
				gpu: s,
				dist: 0,
				lastUsed: r,
				farCount: a,
				farArea: o,
				item: {
					gpu: s,
					offset: [
						0,
						0,
						0
					],
					originZ: n[2]
				}
			});
		} else if (e.kind === "vegetation") {
			if (this.bytesReceived += e.bytes, this.progress.vegetation.bytes += e.bytes, !this.vegetationOn) return;
			let n = this.vegetation.get(t.key);
			n?.gpu && this.renderer.destroyTrees(n.gpu);
			let i = {
				h: e.header,
				lastUsed: r,
				trees: e.trees,
				gpu: e.header.trees ? this.renderer.createTrees(e.trees) : null
			};
			this.vegetation.set(t.key, i), this.treeFeatures.add(t.key, i);
		} else {
			if (this.bytesReceived += e.bytes, this.progress.buildings.bytes += e.bytes, !this.buildingsOn) return;
			let n = e.table ? this.features.attach(e.table) : void 0, i = e.indices.length ? this.renderer.createMesh(e.verts, e.indices, n, e.edges) : null, a = this.buildings.get(t.key);
			a?.gpu && this.renderer.destroyMesh(a.gpu);
			let o = e.table && n ? this.features.add(t.key, e.header, e.table, n, i) : null;
			o || this.features.remove(t.key), this.buildings.set(t.key, {
				h: e.header,
				lastUsed: r,
				gpu: i,
				f: o
			});
		}
		this.pump(), this.onUpdate?.();
	}
	cellOf(e, t) {
		if (!this.terrainOn) return ls;
		let n = cs(e, t);
		if (this.seaCells.has(n)) return us;
		let r = this.cellsNow.get(n);
		if (r !== void 0) return r;
		let i = ds;
		for (let r = 12; r >= 4; r--) {
			let a = 12 - r, o = this.terrain.get(Z("terrain", r, e >> a, t >> a));
			if (o) {
				if (o.h.flags & 4) return this.seaCells.add(n), us;
				if (i = ls, r < 12 && o.sea && (o.sea.self || o.sea.quad)) for (let n = r + 1; n <= 12; n++) {
					let r = Z("terrain", n, e >> 12 - n, t >> 12 - n);
					if (this.inflight.has(r) || this.groupOf.has(r) || this.terrainAsked.has(r)) {
						i = ds;
						break;
					}
				}
				break;
			}
		}
		return this.cellsNow.set(n, i), i;
	}
	holds(e) {
		switch (e.kind) {
			case "terrain": return !e.kids && this.terrain.has(e.key);
			case "buildings": return this.buildings.has(e.key);
			case "vegetation": return this.vegetation.has(e.key);
			case "roads": return this.roads.has(e.key);
			case "water": return this.water.has(cs(e.x, e.y));
		}
	}
	evict(e) {
		let t = (t, n, r) => {
			if (t.size <= n) return;
			let i = [...t.entries()].filter(([, t]) => t.lastUsed < e).sort((e, t) => e[1].lastUsed - t[1].lastUsed);
			for (let [e, a] of i.slice(0, t.size - n)) r(a, e), t.delete(e);
		};
		t(this.terrain, Ko, (e) => {
			e.gpu && this.renderer.destroyTerrain(e.gpu), e.at >= this.countersSince && !e.drawn && (e.seen ? this.counters.terrainEvictedUndrawn++ : this.counters.terrainEvictedUnseen++);
		}), t(this.buildings, qo, (e, t) => {
			e.gpu && this.renderer.destroyMesh(e.gpu), this.features.remove(t);
		}), t(this.vegetation, Jo, (e, t) => {
			e.gpu && this.renderer.destroyTrees(e.gpu), this.treeFeatures.remove(t);
		}), t(this.roads, Yo, (e, t) => {
			e.gpu && this.renderer.destroyRoads(e.gpu), this.roadFeatures.remove(t);
		}), this.evictWater(e), this.evictSheets(e);
	}
	clear(e) {
		if (e === "terrain") {
			for (let e of this.terrain.values()) e.gpu && this.renderer.destroyTerrain(e.gpu);
			this.terrain.clear(), this.clearSheets(), this.seaCells.clear(), this.zAuto = null;
		} else if (e === "vegetation") {
			for (let e of this.vegetation.values()) e.gpu && this.renderer.destroyTrees(e.gpu);
			this.vegetation.clear(), this.treeFeatures.tiles.clear();
		} else if (e === "roads") {
			for (let e of this.roads.values()) e.gpu && this.renderer.destroyRoads(e.gpu);
			this.roads.clear(), this.roadFeatures.tiles.clear();
		} else if (e === "water") {
			for (let e of this.water.values()) e.gpu && this.renderer.destroyWater(e.gpu);
			this.water.clear(), this.clearSheets(), this.drawnWater.tiles = this.drawnWater.triangles = this.drawnWater.sea = 0;
		} else {
			for (let e of this.buildings.values()) e.gpu && this.renderer.destroyMesh(e.gpu);
			this.buildings.clear(), this.features.tiles.clear();
		}
		for (let [t, n] of [...this.inflight]) t.startsWith(e) && (this.cancel(t, n), this.dropped.delete(n));
		for (let [t, n] of this.dropped) n.kind === e && this.dropped.delete(t);
	}
	destroy() {
		this.worker.terminate(), this.clear("terrain"), this.clear("buildings"), this.clear("vegetation"), this.clear("roads"), this.clear("water"), this.inflight.clear(), this.jobs.clear(), this.queue = [];
	}
};
function xs(e, t, n) {
	if (t) return ((Math.min(e.coarseEnd, e.segs) + Math.max(0, Math.min(e.bridgeCoarseEnd, e.segs) - e.bridgeFirst)) * ee[1] + e.jcoarse) / 3;
	let r = Math.min(e.bridgeFirst, e.segs);
	return (r * ee[+!n] + (e.segs - r) * ee[2] + (n ? e.jcount : e.jsurfaces)) / 3;
}
function Ss(e, t) {
	let n = new Float32Array(e.buffer, e.byteOffset, e.length), r = new Uint32Array(t.length), i = 0, a = t.length, o = 0;
	for (let s = 0; s + 2 < t.length; s += 3) {
		let c = t[s], l = t[s + 1], u = t[s + 2], d = e[4 * c + 3];
		!(d & 1 << 23) && (d >>> 18 & 15) <= 6 ? (r[i++] = c, r[i++] = l, r[i++] = u, o += Math.abs((n[4 * l] - n[4 * c]) * (n[4 * u + 1] - n[4 * c + 1]) - (n[4 * u] - n[4 * c]) * (n[4 * l + 1] - n[4 * c + 1])) / 2) : (a -= 3, r[a] = c, r[a + 1] = l, r[a + 2] = u);
	}
	return {
		indices: r,
		farCount: i,
		farArea: o
	};
}
// src/styles/aventure.ts
var Cs = "\nfn dzHash(p: vec2f) -> f32 {\n  var q = fract(vec3f(p.xyx) * 0.1031);\n  q += dot(q, q.yzx + 33.33);\n  return fract((q.x + q.y) * q.z);\n}\nfn dzCell(i: vec2f, n: f32) -> f32 { return dzHash(i - n * floor(i / n)); }\nfn dzNoise(p: vec2f, n: f32) -> f32 {\n  let i = floor(p);\n  let f = fract(p);\n  let u = f * f * (3.0 - 2.0 * f);\n  return mix(mix(dzCell(i, n), dzCell(i + vec2f(1.0, 0.0), n), u.x),\n             mix(dzCell(i + vec2f(0.0, 1.0), n), dzCell(i + vec2f(1.0, 1.0), n), u.x), u.y);\n}", ws = "\nconst DZ_SUN = vec3f(-0.45, -0.55, 0.7);\nfn dzLight(n: vec3f) -> f32 { return max(dot(normalize(n), normalize(DZ_SUN)), 0.0); }", Ts = {
	label: "Aventure",
	description: "La carte vive et arrondie d’un jeu de piste : prairies vert pomme, routes sarcelle bordées de jaune, arbres en boules et ciel lumineux.",
	animated: !0,
	settings: {
		terrain: "mesh",
		buildings: "mesh",
		vegetation: "mesh",
		roads: "mesh",
		water: "mesh",
		buildingsRadius: 2500,
		vegetationRadius: 1e3,
		roadsRadius: 1500,
		waterRadius: 2e3,
		colorMode: "carte",
		roadMarkings: "none",
		roadWear: 0,
		roadPhoto: 0,
		buildingHeightScale: .5,
		buildingHideLight: !0,
		treeScale: 1.2,
		fog: 0,
		distanceFog: !1,
		edl: !1,
		exposure: 1,
		carteOutline: 0
	},
	shaders: {
		terrain: Cs + ws + "\nfn surface(s: Surface) -> vec3f {\n  let p = s.world.xy;\n  // Apple green, a little lighter and more yellow in large soft patches.\n  let patches = dzNoise(p / 128.0, 8.0);\n  var c = mix(vec3f(0.56, 0.89, 0.38), vec3f(0.68, 0.94, 0.44), smoothstep(0.35, 0.75, patches));\n  switch s.cover {\n    case 12u, 13u, 14u, 16u: { c = mix(c, vec3f(0.74, 0.95, 0.52), 0.75); }   // lawns, crops: light plots\n    case 2u, 3u, 5u, 15u, 17u: { c = mix(c, vec3f(0.62, 0.9, 0.6), 0.6); }   // paved, bare: cooler tiles\n    case 8u, 9u, 10u, 11u: { c = mix(c, vec3f(0.36, 0.76, 0.34), 0.6); }      // woods: deeper green\n    case 1u: { c = vec3f(0.7, 0.94, 0.78); }                                  // under buildings: mint tiles\n    case 18u: { c = vec3f(0.24, 0.5, 0.47); }                                 // roads beyond their layer\n    case 4u, 6u: { c = vec3f(0.30, 0.66, 0.95); }                             // pools, water\n    case 7u: { c = vec3f(0.94, 0.98, 1.0); }                                  // snow\n    default: {}\n  }\n  // High mountains: pale rock, then snow.\n  c = mix(c, vec3f(0.78, 0.9, 0.84), smoothstep(1900.0, 2500.0, s.world.z));\n  c = mix(c, vec3f(0.96, 0.99, 1.0), smoothstep(2700.0, 3200.0, s.world.z));\n  // A soft grain near the camera, gone with the distance.\n  let near = 1.0 - smoothstep(200.0, 800.0, s.depth);\n  c *= 1.0 + 0.04 * near * (dzNoise(p / 4.0, 256.0) - 0.5);\n  // Gentle relief, never dark.\n  c *= 0.92 + 0.14 * dzLight(s.normal);\n  // Lighter and bluer towards the horizon.\n  let far = smoothstep(500.0, 3500.0, s.depth);\n  return mix(c, vec3f(0.6, 0.92, 0.82), 0.45 * far);\n}",
		roads: ws + "\nfn surface(s: Surface) -> vec3f {\n  let teal = vec3f(0.18, 0.43, 0.42);\n  let light = 0.92 + 0.12 * dzLight(s.normal);\n  var c = teal;\n  if (s.kind == 6u) { c = vec3f(0.6, 0.9, 0.42); }        // planted islands: grass\n  else if (s.kind == 1u) { c = vec3f(0.93, 0.95, 0.62); } // kerbs: the pale yellow of the edges\n  // Far roads melt into the ground instead of scratching the hills.\n  let far = smoothstep(200.0, 2000.0, s.depth);\n  return mix(c * light, vec3f(0.5, 0.82, 0.72), 0.7 * far);\n}",
		buildings: ws + "\nfn surface(s: Surface) -> vec4f {\n  // Toy blocks of mint glass: the map shows through, the edges catch the light.\n  let rim = pow(1.0 - abs(dot(normalize(s.normal), normalize(-s.position))), 3.0);\n  let wall = vec3f(0.5, 0.9, 0.72) * (0.88 + 0.18 * dzLight(s.normal));\n  let roof = vec3f(0.66, 0.96, 0.8);\n  var c = select(roof, wall, s.kind == 1u);\n  c = mix(c, vec3f(0.94, 1.0, 0.96), 0.4 * rim);\n  let far = smoothstep(300.0, 2600.0, s.depth);\n  c = mix(c, vec3f(0.7, 0.93, 0.88), 0.5 * far);\n  let a = clamp(select(0.55, 0.3, s.kind == 1u) + 0.3 * rim, 0.0, 0.85);\n  return vec4f(c * a, a);\n}",
		vegetation: ws + "\n// The crowns sway from the foot, each at its own pace.\nfn vertex(v: Vertex) -> vec3f {\n  let phase = v.time * 1.3 + f32(v.id) * 0.9;\n  return v.position + vec3f(sin(phase), 0.7 * cos(phase * 0.8), 0.0) * 0.02 * v.height;\n}\n\nfn surface(s: Surface) -> vec3f {\n  if (s.kind == 4u) { return vec3f(0.55, 0.42, 0.3); }   // trunks\n  // Bright green balls in two flat tones, a light cap on top.\n  let l = dzLight(s.normal);\n  var c = vec3f(0.28, 0.74, 0.3);\n  if (s.kind == 6u) { c = vec3f(0.2, 0.62, 0.36); }      // conifers, cooler\n  if (s.kind == 7u) { c = vec3f(0.5, 0.84, 0.32); }      // shrubs, lighter\n  c *= mix(0.82, 1.12, smoothstep(0.3, 0.45, l));\n  c = mix(c, vec3f(0.8, 1.0, 0.6), 0.35 * smoothstep(0.75, 0.95, normalize(s.normal).z));\n  let far = smoothstep(300.0, 2600.0, s.depth);\n  return mix(c, vec3f(0.55, 0.85, 0.75), 0.5 * far);\n}",
		water: Cs + "\nfn surface(s: Surface) -> vec3f {\n  let p = s.world.xy;\n  let base = vec3f(0.2, 0.58, 0.95);\n  // Slow soft swirls and a few twinkles near the camera.\n  let n = dzNoise(p / 32.0 + vec2f(s.time * 0.1, s.time * 0.06), 32.0);\n  let m = dzNoise(p / 4.0 - vec2f(s.time * 0.25, -s.time * 0.18), 256.0);\n  var c = base * (0.92 + 0.16 * n);\n  let near = 1.0 - smoothstep(200.0, 1200.0, s.depth);\n  let sparkle = smoothstep(0.82, 0.95, m) * (0.5 + 0.5 * sin(s.time * 3.0 + n * 20.0));\n  c += vec3f(0.6, 0.85, 1.0) * 0.35 * sparkle * near;\n  let graze = pow(1.0 - abs(normalize(s.position).z), 3.0);\n  return mix(c, vec3f(0.6, 0.85, 0.98), 0.45 * graze);\n}",
		post: "\nconst DZ_HAZE = vec3f(0.78, 0.95, 0.93);\n\nfn dzSky(ray: vec3f) -> vec3f {\n  let up = ray.z;\n  var c = mix(DZ_HAZE, vec3f(0.55, 0.82, 0.98), smoothstep(0.0, 0.12, up));\n  c = mix(c, vec3f(0.36, 0.67, 0.96), smoothstep(0.12, 0.6, up));\n  return c;\n}\n\nfn dzInv(d: f32) -> f32 { return select(0.0, 1.0 / d, d > 0.0); }\n\n// Something other than a road (and not the sky) at this pixel.\nfn dzBeside(x: vec2f) -> bool {\n  let k = sceneKind(x);\n  return k != 11u && k != 0u;\n}\n\nfn dzRoad(x: vec2f) -> bool { return sceneKind(x) == 11u; }\n\nfn post(p: Pixel) -> vec3f {\n  if (p.depth == 0.0) { return dzSky(p.ray); }\n  var c = p.color;\n  // Pale yellow edge where a road meets anything else, a pixel wide, only where the road is wide\n  // enough on screen to keep its teal core.\n  if (p.kind == 11u && p.depth < 2500.0) {\n    let x = vec2f(1.0, 0.0);\n    let y = vec2f(0.0, 1.0);\n    let edge = (dzBeside(p.pixel + x) && dzRoad(p.pixel - 2.0 * x))\n            || (dzBeside(p.pixel - x) && dzRoad(p.pixel + 2.0 * x))\n            || (dzBeside(p.pixel + y) && dzRoad(p.pixel - 2.0 * y))\n            || (dzBeside(p.pixel - y) && dzRoad(p.pixel + 2.0 * y));\n    if (edge) { c = mix(c, vec3f(0.96, 0.98, 0.6), 0.85 * (1.0 - smoothstep(1500.0, 2500.0, p.depth))); }\n  }\n  // A soft dark green outline around the trees, cartoon style.\n  if (p.kind == 5u) {\n    let i = 1.0 / p.depth;\n    let e = dzInv(sceneDepth(p.pixel + vec2f(1.0, 0.0)));\n    let w = dzInv(sceneDepth(p.pixel - vec2f(1.0, 0.0)));\n    let n = dzInv(sceneDepth(p.pixel - vec2f(0.0, 1.0)));\n    let so = dzInv(sceneDepth(p.pixel + vec2f(0.0, 1.0)));\n    let k = max(max(i - e, i - w), max(i - n, i - so)) / i;\n    c = mix(c, vec3f(0.08, 0.34, 0.22), 0.7 * smoothstep(0.03, 0.1, k) * (1.0 - smoothstep(400.0, 1200.0, p.depth)));\n  }\n  // A soft halo breathes on the ground around the centre of the view.\n  let size = p.pixel / max(p.uv, vec2f(1e-4));\n  let squash = clamp(-p.ray.z, 0.15, 1.0);\n  let d = (p.uv - 0.5) * vec2f(size.x / size.y, 1.0 / squash);\n  let r = length(d);\n  let wave = fract(p.time * 0.35);\n  let ring = exp(-pow((r - 0.04 - 0.14 * wave) / 0.012, 2.0)) * (1.0 - wave);\n  let glow = exp(-pow(r / 0.07, 2.0)) * (0.5 + 0.5 * sin(p.time * 2.0));\n  c += vec3f(0.9, 1.0, 0.85) * (0.25 * ring + 0.06 * glow);\n  // The haze of the horizon, on the horizontal distance, only for grazing views.\n  let lxy = max(length(p.ray.xy), 1e-4);\n  let flat = p.depth * lxy;\n  let graze = 1.0 - smoothstep(0.25, 0.5, -p.ray.z / lxy);\n  c = mix(c, DZ_HAZE, 0.8 * smoothstep(1500.0, 4500.0, flat) * graze);\n  // A little glow: brighter, a touch more saturated.\n  let lum = dot(c, vec3f(0.2126, 0.7152, 0.0722));\n  return clamp(mix(vec3f(lum), c, 1.18) * 1.02, vec3f(0.0), vec3f(1.0));\n}"
	}
}, Es = "\nfn dzHash(p: vec2f) -> f32 {\n  var q = fract(vec3f(p.xyx) * 0.1031);\n  q += dot(q, q.yzx + 33.33);\n  return fract((q.x + q.y) * q.z);\n}", Ds = "\nfn dzLum(c: vec3f) -> f32 { return dot(c, vec3f(0.2126, 0.7152, 0.0722)); }", Os = "\nfn dzLine(x: f32, period: f32) -> f32 {\n  let w = max(fwidth(x), 1e-4);\n  let d = abs(fract(x / period - 0.5) - 0.5) * period;\n  return (1.0 - smoothstep(w * 0.6, w * 1.6, d)) * (1.0 - smoothstep(0.12, 0.45, w / period));\n}", ks = "\nfn dzCell(i: vec2f, n: f32) -> f32 { return dzHash(i - n * floor(i / n)); }\nfn dzNoise(p: vec2f, n: f32) -> f32 {\n  let i = floor(p);\n  let f = fract(p);\n  let u = f * f * (3.0 - 2.0 * f);\n  return mix(mix(dzCell(i, n), dzCell(i + vec2f(1.0, 0.0), n), u.x),\n             mix(dzCell(i + vec2f(0.0, 1.0), n), dzCell(i + vec2f(1.0, 1.0), n), u.x), u.y);\n}", As = "\nfn dzRim(s: Surface, power: f32) -> f32 {\n  return pow(1.0 - abs(dot(normalize(s.normal), normalize(-s.position))), power);\n}", js = (e, t) => (e.join("") + "\n" + t).trim() + "\n", Ms = {
	label: "Cyberpunk",
	description: "La carte holographique d’une mégapole de nuit : bâti rouge lumineux, réseau de routes cyan où courent des données, ondes radar et parasites d’écran.",
	animated: !0,
	settings: {
		terrain: "mesh",
		buildings: "mesh",
		vegetation: "mesh",
		roads: "mesh",
		water: "mesh",
		buildingsRadius: 3500,
		vegetationRadius: 900,
		roadsRadius: 1600,
		waterRadius: 2e3,
		colorMode: "shaded",
		terrainColors: "custom",
		terrainColor: "#8a909c",
		terrainShading: 1,
		buildingColors: "custom",
		buildingRoofColor: "#ff4a4a",
		buildingWallColor: "#c81428",
		buildingShading: 1,
		treeColors: "custom",
		treeDensity: .6,
		roadMarkings: "basic",
		roadColor: "#20242a",
		markingColor: "#ffffff",
		roadWear: 0,
		roadPhoto: 0,
		waterColors: "custom",
		waterColor: "#06102a",
		edl: !1,
		fog: 0,
		distanceFog: !1,
		exposure: 1
	},
	shaders: {
		buildings: js([
			Es,
			Ds,
			Os
		], "\nconst DZ_FOOT = vec3f(0.16, 0.0, 0.03);\nconst DZ_BODY = vec3f(0.6, 0.03, 0.09);\nconst DZ_HOT = vec3f(1.0, 0.33, 0.33);\nconst DZ_FAR = vec3f(0.012, 0.022, 0.07);\n\nfn surface(s: Surface) -> vec3f {\n  let r = dzHash(vec2f(f32(s.id) * 0.731, 3.7));\n  // The sun shading of the face, from the colour Douar lit.\n  let face = 0.55 + 0.7 * dzLum(s.color);\n  let near = 1.0 - smoothstep(250.0, 1300.0, s.depth);\n  // Floors every 3 m, pillars every 4 m along the wall; roofs: a grid of 4 m.\n  let along = dot(s.world.xy, vec2f(-s.normal.y, s.normal.x));\n  let floors = dzLine(s.height, 3.0);\n  let pillars = dzLine(along, 4.0);\n  let roofGrid = max(dzLine(s.world.x, 4.0), dzLine(s.world.y, 4.0));\n  let stripes = dzLine(s.world.x + s.world.y, 2.0) * step(0.75, r);\n  // Windows: cells of 2 m by 3 m, a few lit, some of them blinking; one in thirty is yellow.\n  let cell = vec2f(floor(along / 2.0), floor(s.height / 3.0));\n  let inCell = vec2f(fract(along / 2.0), fract(s.height / 3.0));\n  let pane = step(0.25, inCell.x) * step(inCell.x, 0.75) * step(0.3, inCell.y) * step(inCell.y, 0.75);\n  let w = dzHash(cell + vec2f(r * 97.0, 11.0));\n  let blink = select(1.0, step(0.0, sin(s.time * (1.5 + 4.0 * w) + w * 50.0)), w > 0.97);\n  let lit = step(0.9, w) * blink * pane * near;\n  let glass = select(vec3f(1.0, 0.55, 0.6), vec3f(1.0, 0.85, 0.2), fract(w * 31.0) < 0.033);\n  // A band of light climbs each building at its own pace; the roof flashes when it reaches it.\n  let scan = smoothstep(0.92, 1.0, fract(s.height / 40.0 - s.time * (0.1 + 0.08 * r) + r));\n  // Now and then a building flickers, like a projection losing its signal.\n  let slot = floor(s.time * 8.0);\n  let flicker = 1.0 - 0.6 * step(0.996, dzHash(vec2f(r * 113.0, slot)));\n  var c: vec3f;\n  if (s.kind == 2u) {\n    // Roofs: lighter than the walls, more so on tall buildings, each with its own shade; some\n    // carry diagonal stripes.\n    let tall = smoothstep(6.0, 40.0, s.height);\n    c = mix(DZ_BODY, DZ_HOT, 0.12 + 0.4 * tall) * face * (0.6 + 0.45 * r)\n      + DZ_HOT * (0.12 * roofGrid + 0.3 * stripes) * near;\n  } else {\n    let up = 1.0 - exp(-s.height / 22.0);\n    c = mix(DZ_FOOT, DZ_BODY, up) * face * 0.8;\n    c += DZ_HOT * (0.5 * floors + 0.16 * pillars * near) + glass * lit * 0.9;\n  }\n  c = (c + vec3f(1.0, 0.5, 0.45) * scan * 0.55) * flicker;\n  return mix(c, DZ_FAR, smoothstep(2900.0, 3600.0, length(s.position.xy)));\n}"),
		vegetation: js([As], "\nfn surface(s: Surface) -> vec4f {\n  // Ghosts of trees: dark, a teal glow on their outline that breathes.\n  let rim = dzRim(s, 2.0);\n  let breath = 0.7 + 0.3 * sin(s.time * 1.7 + f32(s.id) * 1.3);\n  let glow = vec3f(0.05, 0.85, 0.6) * (0.06 + 0.5 * rim) * breath;\n  let fade = 1.0 - smoothstep(600.0, 900.0, length(s.position.xy));\n  let a = 0.35 * fade;\n  return vec4f(glow * fade + vec3f(0.0, 0.015, 0.02) * a, a);\n}"),
		terrain: js([
			Es,
			Ds,
			Os
		], "\nconst DZ_GROUND = vec3f(0.02, 0.04, 0.115);\nconst DZ_GRID = vec3f(0.12, 0.45, 0.8);\nconst DZ_CYAN = vec3f(0.18, 0.82, 0.9);\n\nfn surface(s: Surface) -> vec3f {\n  let relief = 0.4 + 0.8 * dzLum(s.color);\n  let major = max(dzLine(s.world.x, 128.0), dzLine(s.world.y, 128.0));\n  let lx = dzLine(s.world.x, 32.0);\n  let ly = dzLine(s.world.y, 32.0);\n  let level = dzLine(s.world.z, 10.0);\n  // Ticks: a small cross at each crossing of the 32 m grid.\n  let gx = abs(fract(s.world.x / 32.0 + 0.5) - 0.5) * 32.0;\n  let gy = abs(fract(s.world.y / 32.0 + 0.5) - 0.5) * 32.0;\n  let ticks = max(lx * step(gy, 2.5), ly * step(gx, 2.5));\n  // A radar ring leaves the camera every six seconds, lighting the grid as it passes.\n  let ping = fract(s.time / 6.0 - length(s.position.xy) / 1500.0);\n  let front = smoothstep(0.965, 1.0, ping);\n  let wake = pow(ping, 10.0);\n  let fade = 1.0 - smoothstep(1500.0, 5000.0, s.depth);\n  return DZ_GROUND * relief\n       + DZ_GRID * (0.22 * major + 0.55 * ticks + 0.14 * level) * fade\n       + DZ_CYAN * (0.35 * front + wake * 0.5 * max(lx, ly)) * fade;\n}"),
		roads: js([Es, Ds], "\nconst DZ_CYAN = vec3f(0.18, 0.82, 0.9);\n\n// A packet of light every `period` metres of u, running towards +u at `speed` m/s: a sharp\n// head, a tail behind it; one in six is yellow.\nfn dzPacket(u: f32, period: f32, speed: f32, t: f32) -> vec4f {\n  let q = (u - t * speed) / period;\n  let f = fract(q);\n  let dash = smoothstep(0.8, 0.97, f) * (1.0 - smoothstep(0.97, 1.0, f));\n  let gold = step(0.83, dzHash(vec2f(floor(q), period)));\n  return vec4f(mix(vec3f(0.6, 1.0, 1.0), vec3f(1.0, 0.82, 0.15), gold), dash);\n}\n\nfn surface(s: Surface) -> vec3f {\n  // Painted lines come out white in the colour Douar drew: they glow brighter.\n  let paint = smoothstep(0.5, 0.8, dzLum(s.color));\n  // Packets of data run along the network, two streams at right angles.\n  let a = dzPacket(s.world.x + s.world.y, 64.0, 45.0, s.time);\n  let b = dzPacket(s.world.x - s.world.y, 128.0, 30.0, s.time);\n  let near = 1.0 - smoothstep(600.0, 2000.0, s.depth);\n  let kerb = select(0.0, 0.4, s.kind == 1u);\n  return vec3f(0.01, 0.05, 0.08) + DZ_CYAN * (0.42 + 0.5 * paint + kerb)\n       + (a.rgb * a.a + b.rgb * b.a) * 0.9 * near;\n}"),
		water: js([
			Es,
			ks,
			Os
		], "\nfn surface(s: Surface) -> vec3f {\n  // Dark navy, with slow wavy lines of a sonar reading drifting over it.\n  let n = dzNoise(s.world.xy / 32.0 + vec2f(s.time * 0.05, s.time * 0.02), 32.0);\n  let lines = dzLine(s.world.y + 14.0 * n + s.time * 1.5, 8.0);\n  let near = 1.0 - smoothstep(400.0, 1800.0, s.depth);\n  return vec3f(0.006, 0.018, 0.06) + vec3f(0.1, 0.5, 0.75) * 0.16 * lines * near;\n}"),
		post: js([Es], "\nconst DZ_NIGHT = vec3f(0.006, 0.012, 0.04);\nconst DZ_HALO = vec3f(0.75, 0.08, 0.55);\nconst DZ_CYAN = vec3f(0.18, 0.82, 0.9);\nconst DZ_RED = vec3f(1.0, 0.42, 0.42);\n\nfn dzInv(d: f32) -> f32 { return select(0.0, 1.0 / d, d > 0.0); }\n\n// Night sky: a magenta halo over the horizon, a thin cyan line on it, a few stars.\nfn dzSky(ray: vec3f, t: f32) -> vec3f {\n  let up = ray.z;\n  let halo = exp(-max(up, 0.0) * 9.0);\n  var c = mix(DZ_NIGHT, DZ_HALO, pow(halo, 1.5) * 0.85);\n  c += DZ_CYAN * 0.45 * exp(-abs(up) * 140.0);\n  c = mix(c, DZ_NIGHT * 0.7, smoothstep(0.0, -0.12, up));\n  let st = vec2f(atan2(ray.y, ray.x) * 260.0, up * 260.0);\n  let h = dzHash(floor(st));\n  let star = step(0.996, h) * (0.6 + 0.4 * sin(t * 2.0 + h * 90.0)) * smoothstep(0.04, 0.25, up);\n  return c + vec3f(0.8, 0.9, 1.0) * star * 0.6;\n}\n\nfn post(p: Pixel) -> vec3f {\n  let t = p.time;\n  // Glitch: a few moments a minute, some bands of rows slide sideways.\n  let slot = floor(t * 6.0);\n  let on = step(0.95, dzHash(vec2f(slot, 7.0)));\n  let rh = dzHash(vec2f(floor(p.pixel.y / 14.0), slot));\n  let shift = on * step(0.75, rh) * (rh - 0.87) * 70.0;\n  var c: vec3f;\n  if (p.depth == 0.0) {\n    // The light of the transparent layers drawn in front of the sky is kept.\n    c = dzSky(p.ray, t) + sceneColor(p.pixel);\n  } else {\n    // Chromatic aberration, stronger towards the edges and in a glitch (2 or 3 reads).\n    let q = p.uv - 0.5;\n    let ab = 0.7 + 4.0 * dot(q, q) + on * 2.5;\n    let px = p.pixel + vec2f(shift, 0.0);\n    let g = select(p.color.g, sceneColor(px).g, shift != 0.0);\n    c = vec3f(sceneColor(px + vec2f(ab, 0.0)).r, g, sceneColor(px - vec2f(ab, 0.0)).b);\n    // Outlines: steps of depth and changes of class (4 + 2 reads), coloured by what they edge.\n    let i = dzInv(p.depth);\n    let e = dzInv(sceneDepth(p.pixel + vec2f(1.0, 0.0)));\n    let w = dzInv(sceneDepth(p.pixel - vec2f(1.0, 0.0)));\n    let n = dzInv(sceneDepth(p.pixel - vec2f(0.0, 1.0)));\n    let so = dzInv(sceneDepth(p.pixel + vec2f(0.0, 1.0)));\n    let k = (abs(e + w - 2.0 * i) + abs(n + so - 2.0 * i)) / max(max(i, max(e, w)), 1e-6);\n    let kE = sceneKind(p.pixel + vec2f(1.0, 0.0));\n    let kS = sceneKind(p.pixel + vec2f(0.0, 1.0));\n    let other = kE != p.kind || kS != p.kind;\n    let edge = max(smoothstep(0.004, 0.012, k), select(0.0, 0.8, other));\n    let road = p.kind == 11u || kE == 11u || kS == 11u;\n    var ink = vec3f(0.1, 0.25, 0.6) * 0.5;\n    if (p.kind == 6u) { ink = DZ_RED; }\n    else if (road) { ink = DZ_CYAN * 0.9; }\n    else if (p.kind == 9u || kE == 9u || kS == 9u) { ink = DZ_CYAN * 0.4; }\n    else if (p.kind == 5u) { ink = vec3f(0.1, 0.8, 0.6) * 0.5; }\n    c += ink * edge;\n    // A glow around what is bright: four reads around the pixel.\n    var glow = vec3f(0.0);\n    glow += max(sceneColor(p.pixel + vec2f(3.0, 3.0)) - 0.4, vec3f(0.0));\n    glow += max(sceneColor(p.pixel + vec2f(-3.0, 3.0)) - 0.4, vec3f(0.0));\n    glow += max(sceneColor(p.pixel + vec2f(3.0, -3.0)) - 0.4, vec3f(0.0));\n    glow += max(sceneColor(p.pixel + vec2f(-3.0, -3.0)) - 0.4, vec3f(0.0));\n    c += glow * 0.22;\n    // A violet haze gives depth; far grazing ground melts into the halo of the horizon.\n    c = mix(c, vec3f(0.07, 0.015, 0.11), 0.3 * smoothstep(1800.0, 6000.0, p.depth));\n    let graze = 1.0 - smoothstep(0.08, 0.4, -p.ray.z / max(length(p.ray.xy), 1e-4));\n    c = mix(c, dzSky(p.ray, t), smoothstep(3500.0, 9000.0, p.depth) * graze);\n  }\n  // The screen: lines, a band rolling down, grain, darker corners.\n  c *= 0.9 + 0.1 * sin(p.pixel.y * 3.14159265);\n  c *= 1.0 + 0.08 * smoothstep(0.96, 1.0, fract(p.uv.y * 0.6 - t * 0.12));\n  c += (dzHash(p.pixel + fract(t * 7.0) * 311.0) - 0.5) * 0.025;\n  let v = p.uv - 0.5;\n  return c * (1.0 - 0.55 * smoothstep(0.25, 0.85, dot(v, v) * 2.0));\n}")
	}
}, Ns = "\nfn dzLum(c: vec3f) -> f32 { return dot(c, vec3f(0.2126, 0.7152, 0.0722)); }\nfn dzHash(p: vec2f) -> f32 {\n  var q = fract(vec3f(p.xyx) * 0.1031);\n  q += dot(q, q.yzx + 33.33);\n  return fract((q.x + q.y) * q.z);\n}\nfn dzCell(i: vec2f, n: f32) -> f32 { return dzHash(i - n * floor(i / n)); }\nfn dzNoise(p: vec2f, n: f32) -> f32 {\n  let i = floor(p);\n  let f = fract(p);\n  let u = f * f * (3.0 - 2.0 * f);\n  return mix(mix(dzCell(i, n), dzCell(i + vec2f(1.0, 0.0), n), u.x),\n             mix(dzCell(i + vec2f(0.0, 1.0), n), dzCell(i + vec2f(1.0, 1.0), n), u.x), u.y);\n}\n// Shade of the clouds at a point of the ground (1 = in the sun), drifting north-east. They repeat\n// every 1024 m: faded far away, where the repeat would show.\nfn dzClouds(world: vec2f, t: f32, depth: f32) -> f32 {\n  let p = world + vec2f(7.0, 4.0) * t;\n  let n = 0.65 * dzNoise(p / 256.0, 4.0) + 0.35 * dzNoise(p / 64.0 + 7.0, 16.0);\n  return 1.0 - 0.22 * smoothstep(0.52, 0.74, n) * (1.0 - smoothstep(1500.0, 4500.0, depth));\n}\n", Ps = Ns + "\nfn surface(s: Surface) -> vec3f {\n  return s.color * dzClouds(s.world.xy, s.time, s.depth);\n}", Fs = {
	label: "Détaillé",
	description: "La ville en jumeau numérique : photo aérienne sur le relief, bâti, chaque arbre et chaque rue, eau qui bouge sous un ciel de plein jour.",
	animated: !0,
	settings: {
		terrain: "mesh",
		buildings: "mesh",
		vegetation: "mesh",
		roads: "mesh",
		water: "mesh",
		buildingsRadius: 3e3,
		vegetationRadius: 2e3,
		roadsRadius: 2e3,
		waterRadius: 3e3,
		colorMode: "ortho",
		orthoVivid: .8,
		exposure: 1.2,
		terrainColors: "auto",
		terrainShading: 1,
		buildingColors: "custom",
		buildingPhoto: 1,
		buildingWallColor: "#b7b3ab",
		buildingShading: 1,
		treeColors: "custom",
		treePhoto: .5,
		treeBroadleafColor: "#4d6b3a",
		treeConiferColor: "#34502f",
		treeShrubColor: "#6b7f45",
		treeTrunkColor: "#4a3b2c",
		treeShading: 1,
		treeDensity: 1,
		treeMinHeight: 0,
		roadMaxImportance: 6,
		roadNatures: [
			"motorway",
			"dual",
			"single",
			"ramp",
			"roundabout",
			"gravel",
			"track",
			"path",
			"cycleway",
			"stairs"
		],
		roadMarkings: "full",
		roadBridges: !0,
		roadWear: .5,
		roadPhoto: .5,
		waterColors: "auto",
		fog: 0,
		distanceFog: !1,
		edl: !1
	},
	shaders: {
		buildings: Ns + "\n// Soft box: 1 inside [a, b], with edges a pixel wide that fade where they would merge.\nfn dzBand(x: f32, a: f32, b: f32, w: f32) -> f32 {\n  return smoothstep(a - w, a + w, x) * (1.0 - smoothstep(b - w, b + w, x));\n}\n\nfn surface(s: Surface) -> vec3f {\n  var c = s.color;\n  if (s.kind == 1u) {\n    // Each building its own render: white, cream, grey stone, a warmer ochre now and then.\n    let b = dzHash(vec2f(f32(s.id) * 0.731, 3.0));\n    let b2 = dzHash(vec2f(f32(s.id) * 0.293, 11.0));\n    var tone = mix(vec3f(1.04, 1.03, 1.02), vec3f(1.0, 0.97, 0.92), smoothstep(0.3, 0.7, b));\n    tone = mix(tone, vec3f(0.82, 0.83, 0.85), step(0.78, b2));\n    tone = mix(tone, vec3f(1.0, 0.92, 0.82), step(0.94, b2));\n    c *= tone;\n    // Walls: rows of windows, 2.56 m apart (divides 1024) on floors of 3 m, from the first floor.\n    let t = normalize(vec2f(-s.normal.y, s.normal.x) + vec2f(1e-5, 0.0));\n    let along = dot(s.world.xy, t);\n    let u = fract(along / 2.56);\n    let v = fract(s.height / 3.0);\n    let wu = fwidth(along / 2.56);\n    let wv = fwidth(s.height / 3.0);\n    let pane = dzBand(u, 0.34, 0.66, wu) * dzBand(v, 0.25, 0.78, wv);\n    // Gone when a window is under a few pixels (no moire), and on the ground floor.\n    let fade = (1.0 - smoothstep(0.25, 0.5, max(wu, wv))) * smoothstep(2.6, 3.2, s.height);\n    // Glass: dark to sky-lit, each window its own; one in ten is a blind bay.\n    let r = dzHash(vec2f(floor(along / 2.56), floor(s.height / 3.0)) + f32(s.id) * 0.37);\n    let up = 0.5 + 0.5 * normalize(s.position).z;\n    let glass = mix(vec3f(0.17, 0.19, 0.22), vec3f(0.48, 0.54, 0.6), 0.55 * r + 0.25 * up) * (0.6 + 0.4 * dzLum(c));\n    c = mix(c, glass, pane * fade * 0.55 * step(0.1, r));\n    // Darker towards the foot of the wall, where the street shades it.\n    c *= 0.86 + 0.14 * smoothstep(0.0, 4.0, s.height);\n  }\n  return c * dzClouds(s.world.xy, s.time, s.depth);\n}",
		terrain: Ps,
		roads: Ps,
		vegetation: Ns + "\n// The wind bends the trees from their foot, each at its own pace, in gusts that cross the map.\nfn vertex(v: Vertex) -> vec3f {\n  let gust = 0.4 + 0.6 * dzNoise((v.world.xy + vec2f(14.0, 8.0) * v.time) / 64.0, 16.0);\n  let phase = v.time * 1.3 + f32(v.id) * 0.7;\n  let sway = vec2f(sin(phase) + 0.5, 0.7 * cos(phase * 0.8) + 0.3);\n  return v.position + vec3f(sway, 0.0) * 0.012 * gust * v.height;\n}\n\nfn surface(s: Surface) -> vec3f {\n  // Leaves catch the light as they turn.\n  let shimmer = 1.0 + 0.05 * sin(s.time * 2.5 + f32(s.id) * 2.3 + s.world.z * 1.5);\n  // Clumps of leaves (about 1 m, then 0.25 m), dark gaps between them.\n  let q = s.world.xy + vec2f(s.world.z * 0.7, s.world.z * 0.4);\n  let clump = 0.6 * dzNoise(q, 1024.0) + 0.4 * dzNoise(q * 4.0, 4096.0);\n  let leaf = 0.68 + 0.55 * clump;\n  let near = 1.0 - smoothstep(120.0, 500.0, s.depth);\n  let k = select(shimmer * mix(1.0, leaf, near), 1.0, s.kind == 4u);\n  // Foliage seen from afar is darker and less green than a lit sphere.\n  let c = mix(s.color, vec3f(dzLum(s.color)), 0.15) * 0.85;\n  return c * k * dzClouds(s.world.xy, s.time, s.depth);\n}",
		water: Ns + "\nfn dzWaves(p: vec2f, t: f32) -> f32 {\n  return dzNoise(p / 4.0 + vec2f(t * 0.35, t * 0.2), 256.0) * 0.6\n       + dzNoise(p / 2.0 - vec2f(t * 0.3, -t * 0.45), 512.0) * 0.4;\n}\n\nfn surface(s: Surface) -> vec3f {\n  let sea = s.kind == 2u;\n  // The sea: a longer swell, deeper blue; rivers and lakes: short ripples, green-brown.\n  let size = select(1.0, 4.0, sea);\n  let p = s.world.xy / size;\n  let h = dzWaves(p, s.time);\n  let slope = vec2f(dzWaves(p + vec2f(0.5, 0.0), s.time) - h, dzWaves(p + vec2f(0.0, 0.5), s.time) - h);\n  // Waves finer than a pixel only sparkle: they calm down with the distance (the sea's later).\n  let near = 1.0 - smoothstep(select(150.0, 400.0, sea), select(1200.0, 2500.0, sea), s.depth);\n  // Rivers and lakes in a town are calm; the sea is choppier.\n  let n = normalize(vec3f(-slope * select(0.6, 1.2, sea) * near, 1.0));\n  let view = normalize(-s.position);\n  let sun = normalize(vec3f(-0.45, -0.55, 0.7));\n  let fresnel = 0.04 + 0.96 * pow(1.0 - max(dot(n, view), 0.0), 5.0);\n  let glint = pow(max(dot(reflect(-sun, n), view), 0.0), 200.0);\n  let deep = select(vec3f(0.12, 0.17, 0.16), vec3f(0.06, 0.15, 0.22), sea);\n  var c = mix(deep, s.color, 0.15) * (0.9 + 0.2 * h);\n  // The sky it reflects: pale at the horizon, bluer above.\n  let r = reflect(-view, n);\n  let skyc = mix(vec3f(0.78, 0.84, 0.88), vec3f(0.42, 0.58, 0.76), smoothstep(0.0, 0.6, r.z));\n  c = mix(c, skyc, clamp(fresnel, 0.0, 0.85));\n  return (c + vec3f(1.0, 0.96, 0.88) * 0.7 * glint * near) * dzClouds(s.world.xy, s.time, s.depth);\n}",
		post: "\n// Daylight sky: deep blue above, pale and warm at the horizon, a glow around the sun.\nfn dzSky(ray: vec3f) -> vec3f {\n  let el = ray.z;\n  let sun = normalize(vec3f(-0.45, -0.55, 0.7));\n  var c = mix(vec3f(0.80, 0.85, 0.88), vec3f(0.34, 0.52, 0.75), smoothstep(-0.01, 0.32, el));\n  let toSun = max(dot(normalize(ray), sun), 0.0);\n  c += vec3f(1.0, 0.92, 0.78) * (0.10 * pow(toSun, 6.0) + 0.25 * pow(toSun, 60.0));\n  return mix(c, vec3f(0.80, 0.84, 0.86), smoothstep(0.0, -0.2, el));\n}\n\n// Soft depth cue: a little darker just behind a nearer building or tree (no drawn line, and none\n// between two slopes of the terrain).\nfn dzDepthCue(p: Pixel) -> f32 {\n  var sum = 0.0;\n  for (var k = 0; k < 4; k++) {\n    let a = f32(k) * 1.5707963;\n    let q = p.pixel + vec2f(cos(a), sin(a)) * 1.5;\n    let n = sceneDepth(q);\n    let kq = sceneKind(q);\n    if (n > 0.0 && (kq == 5u || kq == 6u)) { sum += max(0.0, log2(p.depth / n) - 0.03); }\n  }\n  return 1.0 - 0.3 * (1.0 - exp(-sum * 12.0));\n}\n\nfn post(p: Pixel) -> vec3f {\n  let horizon = dzSky(vec3f(normalize(p.ray.xy + vec2f(1e-5, 0.0)) * 0.999, 0.02));\n  if (p.depth == 0.0) { return dzSky(p.ray); }\n  var c = p.color * dzDepthCue(p);\n  // A touch of grade: a gentle S-curve and a little warmth in the light.\n  let l = dot(c, vec3f(0.2126, 0.7152, 0.0722));\n  c = c + (c - vec3f(l)) * 0.06;\n  c = mix(c, c * c * (3.0 - 2.0 * c), 0.25);\n  c *= vec3f(1.01, 1.0, 0.98);\n  // Aerial perspective: luminous haze over the horizontal distance, towards the horizon colour.\n  let dist = p.depth * length(p.ray.xy);\n  // Thinner along a ray that climbs: mountain sides above the view stay clear further.\n  let scale = 5500.0 * (1.0 + 8.0 * clamp(p.ray.z + 0.04, 0.0, 0.4));\n  let haze = 1.0 - exp(-dist / scale);\n  let far = smoothstep(8000.0, 20000.0, dist);\n  return mix(c, horizon, clamp(0.8 * haze + far, 0.0, 1.0));\n}"
	}
}, Is = "\nfn dzHash(p: vec2f) -> f32 {\n  var q = fract(vec3f(p.xyx) * 0.1031);\n  q += dot(q, q.yzx + 33.33);\n  return fract((q.x + q.y) * q.z);\n}\n// 1 between a and b of a cell coordinate f (0 to 1), soft over a pixel (w = fwidth).\nfn dzBand(f: f32, a: f32, b: f32, w: f32) -> f32 {\n  return smoothstep(a - w, a + w, f) * (1.0 - smoothstep(b - w, b + w, f));\n}", Ls = "\nstruct DzFacade { pane: f32, cover: f32, cell: vec2f, shop: f32, detail: f32 };\n\nfn dzFacade(s: Surface, r: f32) -> DzFacade {\n  let n = normalize(s.normal + vec3f(1e-5, 0.0, 0.0));\n  let t = normalize(vec2f(-n.y, n.x) + vec2f(1e-5, 0.0));\n  let spacing = 2.6 + 0.8 * fract(r * 13.0);\n  let u = dot(s.world.xy, t) / spacing;\n  let v = s.height / 3.0;\n  let wu = fwidth(u);\n  let wv = fwidth(v);\n  let shop = select(0.0, 1.0, s.height < 3.0);\n  let wx = mix(vec2f(0.3, 0.7), vec2f(0.08, 0.92), shop);\n  let wy = mix(vec2f(0.34, 0.82), vec2f(0.1, 0.84), shop);\n  let pane = dzBand(fract(u), wx.x, wx.y, wu) * dzBand(fract(v), wy.x, wy.y, wv);\n  // Under 3 pixels a window would shimmer: the grid melts into its mean tint.\n  let detail = 1.0 - smoothstep(0.2, 0.42, max(wu, wv));\n  return DzFacade(pane, (wx.y - wx.x) * (wy.y - wy.x), vec2f(floor(u), floor(v)), shop, detail);\n}", Rs = `${Is}${Ls}
const DZ_SKY = vec3f(0.80, 0.88, 0.96);

fn surface(s: Surface) -> vec3f {
  let r = dzHash(vec2f(f32(s.id) * 1.37, 11.0));
  let f = dzFacade(s, r);
  let n = normalize(s.normal);
  let sun = normalize(vec3f(-0.5, -0.65, 0.58));
  let diff = max(dot(n, sun), 0.0);
  if (s.kind != 1u) {
    // Roofs: nearly white, just enough sun to read the slopes.
    return vec3f(0.965, 0.958, 0.945) * (0.9 + 0.12 * diff);
  }
  // One tint per block, all of a family: cream, sand, pearl grey, peach.
  var tints = array<vec3f, 4>(vec3f(0.955, 0.935, 0.895), vec3f(0.93, 0.905, 0.865), vec3f(0.915, 0.915, 0.91), vec3f(0.95, 0.915, 0.885));
  let facade = tints[min(u32(r * 4.0), 3u)];
  // The foot of the walls a little darker.
  let ao = 0.86 + 0.14 * smoothstep(0.0, 5.0, s.height);
  let wall = facade * (0.8 + 0.24 * diff) * ao;
  // The glass reflects the sky, more and more as the view grazes the facade.
  let fres = pow(1.0 - abs(dot(n, normalize(-s.position))), 2.0);
  let glass = mix(vec3f(0.46, 0.56, 0.66), DZ_SKY, 0.3 + 0.55 * fres) * (0.88 + 0.16 * diff);
  let k = mix(f.cover * 0.55, f.pane, f.detail);
  return mix(wall, glass, k);
}`, zs = "\nfn surface(s: Surface) -> vec3f {\n  let c = s.color;\n  if (s.kind == 1u || s.kind == 6u) { return c; }          // kerbs of the islands\n  if (c.r - c.b > 0.05) { return mix(c, vec3f(0.94, 0.89, 0.79), 0.75); }   // gravel, track, path\n  if (c.g > c.r + 0.04) { return c; }                         // cycle lane\n  return vec3f(1.0, 1.0, 0.995);\n}", Bs = "\nfn surface(s: Surface) -> vec3f {\n  let n = normalize(s.normal);\n  let sun = normalize(vec3f(-0.55, 0.6, 0.58));\n  let w = smoothstep(200.0, 700.0, s.world.z);\n  return s.color * clamp(1.0 + 0.45 * w * (dot(n, sun) - sun.z), 0.82, 1.05);\n}", Vs = (e) => `
const DZ_CASING = vec3f(${e.casing});
const DZ_OUTLINE = vec3f(${e.outline});
const DZ_SHORE = vec3f(${e.shore});

${e.sky}

fn dzNear(d: f32, p: vec2f) -> bool {
  let e = sceneDepth(p);
  return e > 0.0 && abs(e - d) < 0.04 * d + 0.5;
}

fn post(p: Pixel) -> vec3f {
  if (p.kind == 0u) { return dzSky(p.ray); }
  var c = p.color;
  let d = p.depth;
  let o = 1.25;
  let pa = p.pixel + vec2f(o, 0.0);
  let pb = p.pixel - vec2f(o, 0.0);
  let pc = p.pixel + vec2f(0.0, o);
  let pd = p.pixel - vec2f(0.0, o);
  let ka = sceneKind(pa);
  let kb = sceneKind(pb);
  let kc = sceneKind(pc);
  let kd = sceneKind(pd);
  let near = 1.0 - smoothstep(1000.0, 2200.0, d);
  if (p.kind == 2u || p.kind == 5u) {
    // The casing of roads and tracks, on the ground along them.
    let road = (ka == 11u && dzNear(d, pa)) || (kb == 11u && dzNear(d, pb)) || (kc == 11u && dzNear(d, pc)) || (kd == 11u && dzNear(d, pd));
    if (road && p.kind == 2u) { c = mix(c, DZ_CASING, 0.85 * near); }
    let water = ka == 9u || kb == 9u || kc == 9u || kd == 9u;
    if (water && p.kind == 2u) { c = mix(c, DZ_SHORE, 0.7 * near); }
  }
  if (p.kind == 6u) {
    // The silhouette of the buildings: a change of class or a step of depth.
    let edge = ka != 6u || kb != 6u || kc != 6u || kd != 6u || !dzNear(d, pa) || !dzNear(d, pb) || !dzNear(d, pc) || !dzNear(d, pd);
    if (edge) { c = mix(c, DZ_OUTLINE, 0.7 * near); }
  }
  // Haze towards the horizon, on grazing views only: seen from above the map stays crisp.
  let lxy = max(length(p.ray.xy), 1e-4);
  let graze = 1.0 - smoothstep(0.12, 0.4, -p.ray.z / lxy);
  let far = smoothstep(900.0, 3000.0, d);
  return mix(c, ${e.haze}, far * graze);
}`, Hs = Vs({
	casing: "0.74, 0.72, 0.68",
	outline: "0.62, 0.6, 0.57",
	shore: "0.52, 0.72, 0.86",
	haze: "dzSky(p.ray)",
	sky: "\nfn dzSky(r: vec3f) -> vec3f {\n  return mix(vec3f(0.94, 0.955, 0.965), vec3f(0.66, 0.8, 0.94), smoothstep(0.0, 0.45, r.z));\n}"
}), Us = `${Is}${Ls}
fn surface(s: Surface) -> vec3f {
  let r = dzHash(vec2f(f32(s.id) * 1.37, 11.0));
  let f = dzFacade(s, r);
  let n = normalize(s.normal);
  let moon = normalize(vec3f(0.4, 0.5, 0.75));
  let diff = max(dot(n, moon), 0.0);
  if (s.kind != 1u) { return vec3f(0.105, 0.12, 0.17) * (0.85 + 0.3 * diff); }
  // The street lights the foot of the walls.
  let wall = vec3f(0.13, 0.15, 0.21) * (0.8 + 0.3 * diff) + vec3f(0.32, 0.2, 0.08) * exp(-s.height / 3.5);
  // Each window draws lots: lit or not, warm or cold. Most shop fronts stay lit.
  let rr = dzHash(f.cell + vec2f(f32(s.id) * 3.1, 7.0));
  let on = select(step(0.52, rr), step(0.2, rr), f.shop > 0.5);
  let warm = mix(vec3f(1.0, 0.7, 0.36), vec3f(1.0, 0.86, 0.6), fract(rr * 7.0));
  let tone = select(warm, vec3f(0.72, 0.84, 1.0), fract(rr * 13.0) > 0.82);
  let light = mix(vec3f(0.05, 0.065, 0.1), tone * (1.05 + 0.2 * f.shop), on);
  // From afar the facade keeps the mean light of its windows.
  let avg = f.cover * 0.5 * vec3f(1.0, 0.78, 0.5);
  return mix(wall + avg * (1.0 - f.detail), light, f.pane * f.detail);
}`, Ws = "\nfn dzHashR(p: vec2f) -> f32 {\n  var q = fract(vec3f(p.xyx) * 0.1031);\n  q += dot(q, q.yzx + 33.33);\n  return fract((q.x + q.y) * q.z);\n}\nfn surface(s: Surface) -> vec3f {\n  let c = s.color;\n  if (s.kind == 1u || s.kind == 6u) { return c * 0.3; }\n  if (c.r - c.b > 0.05) { return vec3f(0.24, 0.22, 0.2); }\n  if (c.g > c.r + 0.04) { return vec3f(0.16, 0.27, 0.22); }\n  // Street lights: one per cell of 32 m, somewhere in its cell.\n  let g = s.world.xy / 32.0;\n  let cell = floor(g);\n  let at = cell + vec2f(0.2, 0.2) + 0.6 * vec2f(dzHashR(cell), dzHashR(cell + 17.0));\n  let pool = exp(-dot(g - at, g - at) * 18.0);\n  return vec3f(0.27, 0.3, 0.37) + vec3f(0.55, 0.36, 0.14) * pool;\n}", Gs = Vs({
	casing: "0.42, 0.47, 0.58",
	outline: "0.42, 0.5, 0.68",
	shore: "0.2, 0.36, 0.55",
	haze: "vec3f(0.07, 0.09, 0.15)",
	sky: "\nfn dzStar(r: vec3f) -> f32 {\n  let q = floor(normalize(r) * 220.0);\n  let h = fract(sin(dot(q, vec3f(12.9898, 78.233, 37.719))) * 43758.5453);\n  return step(0.9965, h) * smoothstep(0.02, 0.2, r.z);\n}\nfn dzSky(r: vec3f) -> vec3f {\n  let base = mix(vec3f(0.12, 0.14, 0.22), vec3f(0.02, 0.035, 0.08), smoothstep(0.0, 0.5, r.z));\n  return base + vec3f(0.85, 0.88, 1.0) * dzStar(r);\n}"
}), Ks = {
	terrain: "mesh",
	buildings: "mesh",
	vegetation: "mesh",
	roads: "mesh",
	water: "mesh",
	buildingsRadius: 0,
	vegetationRadius: 1200,
	roadsRadius: 1500,
	waterRadius: 2500,
	colorMode: "carte",
	terrainColors: "auto",
	terrainShading: 0,
	carteOutline: .2,
	buildingColors: "custom",
	buildingPhoto: 0,
	buildingShading: .3,
	treeColors: "custom",
	treePhoto: 0,
	treeShading: .6,
	treeMinHeight: 2,
	roadNatures: [
		"motorway",
		"dual",
		"single",
		"ramp",
		"roundabout",
		"gravel",
		"track",
		"path",
		"cycleway"
	],
	roadMarkings: "none",
	roadWear: 0,
	roadPhoto: 0,
	roadBridges: !0,
	roadColor: "#fafafa",
	cycleColor: "#cfe8cf",
	waterColors: "custom",
	edl: !1,
	fog: 0,
	distanceFog: !1,
	exposure: 1,
	buildingEdges: !0,
	buildingEdgeParts: "outline",
	buildingEdgeWidth: 1,
	buildingEdgeFade: 1200,
	labelKinds: [
		"city",
		"district",
		"hamlet",
		"water",
		"street"
	],
	labelFont: "system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif",
	labelWeight: 600,
	labelHalo: 2
}, qs = {
	label: "Navigation",
	description: "La carte d’un GPS : façades à fenêtres, chaussées blanches cernées, parcs et eau en aplats doux.",
	animated: !1,
	settings: {
		...Ks,
		carteTheme: {
			inconnu: "#ebe7e0",
			batiment: "#e5e1da",
			permeable: "#ebe6dc",
			impermeable: "#e9e5de",
			piscine: "#a6d8f2",
			sol_nu: "#ebe4d6",
			eau: "#a6d4f0",
			neige: "#ffffff",
			conifere: "#c4e3b8",
			feuillu: "#cde9c1",
			broussaille: "#d6ecc9",
			vigne: "#e2edd2",
			pelouse: "#d2ecc6",
			culture: "#eff1df",
			terre_labouree: "#eee8d8",
			serre: "#e9ecef",
			coupe: "#dcead0",
			autre: "#e9e6e0",
			route: "#f1eee8"
		},
		buildingRoofColor: "#f6f4f0",
		buildingWallColor: "#ece6dc",
		buildingEdgeColor: "#a79f93",
		buildingEdgeOpacity: .55,
		treeBroadleafColor: "#a6d495",
		treeConiferColor: "#8cc28a",
		treeShrubColor: "#bfe2ad",
		treeTrunkColor: "#bcae9c",
		waterColor: "#9fd0ef",
		labelColor: "#3a4250",
		labelStreetColor: "#5d6674",
		labelWaterColor: "#2f6f9c",
		labelHaloColor: "#ffffff"
	},
	shaders: {
		buildings: Rs,
		roads: zs,
		terrain: Bs,
		post: Hs
	}
}, Js = {
	label: "Nuit",
	description: "La carte de navigation le soir : fenêtres allumées, lampadaires sur la chaussée, ciel étoilé.",
	animated: !1,
	settings: {
		...Ks,
		carteTheme: {
			inconnu: "#1b2130",
			batiment: "#1f2534",
			permeable: "#1d2331",
			impermeable: "#1e2433",
			piscine: "#1d3a5a",
			sol_nu: "#1f2430",
			eau: "#14304d",
			neige: "#3a4254",
			conifere: "#17291f",
			feuillu: "#1a2e23",
			broussaille: "#1d3026",
			vigne: "#1f2c25",
			pelouse: "#1b3026",
			culture: "#21282a",
			terre_labouree: "#232527",
			serre: "#22283a",
			coupe: "#1c2a24",
			autre: "#1d2230",
			route: "#2a303e"
		},
		buildingRoofColor: "#1c2130",
		buildingWallColor: "#222838",
		buildingEdgeColor: "#5d6c8c",
		buildingEdgeOpacity: .6,
		treeBroadleafColor: "#22392d",
		treeConiferColor: "#1b3026",
		treeShrubColor: "#28402f",
		treeTrunkColor: "#2a2a2e",
		waterColor: "#12304f",
		labelColor: "#e6eaf2",
		labelStreetColor: "#b4bdcc",
		labelWaterColor: "#8ab8e0",
		labelHaloColor: "#121826"
	},
	shaders: {
		buildings: Us,
		roads: Ws,
		terrain: Bs,
		post: Gs
	}
}, Ys = {
	label: "Plan",
	description: "Un plan de ville clair en aplats doux, routes gris-bleu, parcs vert pâle et eau turquoise, le plus léger à dessiner.",
	animated: !1,
	settings: {
		colorMode: "carte",
		terrain: "mesh",
		terrainColors: "auto",
		terrainShading: 0,
		carteOutline: .25,
		carteTheme: {
			inconnu: "#f9f8f7",
			batiment: "#e8e9ed",
			permeable: "#f7f5f1",
			impermeable: "#f7f6f5",
			piscine: "#90daee",
			sol_nu: "#f4f2ed",
			eau: "#90daee",
			neige: "#ffffff",
			conifere: "#cdeed8",
			feuillu: "#d8f5e3",
			broussaille: "#e0f5e6",
			vigne: "#ebf4e4",
			pelouse: "#dcf6e6",
			culture: "#f1f4ea",
			terre_labouree: "#f3f1ea",
			serre: "#eceef0",
			coupe: "#e8f3e8",
			autre: "#f0f0f0",
			route: "#c2d3df"
		},
		buildings: "mesh",
		buildingsRadius: 2800,
		buildingColors: "custom",
		buildingRoofColor: "#eff0f1",
		buildingWallColor: "#e4e2de",
		buildingShading: .22,
		buildingColorBy: {
			attribute: "usage",
			match: {
				"Commercial et services": "#fdf8e2",
				Religieux: "#dcdee4"
			}
		},
		vegetation: "hidden",
		roads: "mesh",
		roadsRadius: 1200,
		roadColor: "#c2d3df",
		markingColor: "#ffffff",
		cycleColor: "#cfe3d6",
		roadBridges: !1,
		roadMarkings: "none",
		roadWear: 0,
		roadPhoto: 0,
		water: "mesh",
		waterColors: "custom",
		waterColor: "#90daee",
		edl: !1,
		fog: 0,
		distanceFog: !1,
		exposure: 1,
		labelColor: "#2f3640",
		labelStreetColor: "#5a6472",
		labelNatureColor: "#3d7a48",
		labelWaterColor: "#2f6f9c",
		labelHaloColor: "#ffffff"
	},
	shaders: {
		terrain: "\nfn surface(s: Surface) -> vec3f {\n  let n = normalize(s.normal);\n  let sun = normalize(vec3f(-0.55, 0.6, 0.58));\n  let w = smoothstep(250.0, 750.0, s.world.z);\n  let shade = clamp(1.0 + 0.4 * w * (dot(n, sun) - sun.z), 0.84, 1.04);\n  return s.color * shade;\n}\n",
		roads: "\nfn surface(s: Surface) -> vec3f {\n  return vec3f(0.761, 0.827, 0.875);\n}\n",
		post: "\nconst dzSkyLow = vec3f(0.955, 0.962, 0.968);\nconst dzSkyTop = vec3f(0.80, 0.87, 0.93);\n\nfn dzSky(r: vec3f) -> vec3f {\n  return mix(dzSkyLow, dzSkyTop, smoothstep(0.02, 0.6, r.z));\n}\n\nfn post(p: Pixel) -> vec3f {\n  if (p.kind == 0u) { return dzSky(p.ray); }\n  // Haze towards the horizon, on grazing rays only (looking down the map stays crisp), scaled on\n  // the distance of what the view is centred on.\n  let mid = sceneDepth(0.5 * p.pixel / max(p.uv, vec2f(1e-6)));\n  let span = select(1500.0, clamp(mid, 400.0, 6000.0), mid > 0.0);\n  let lxy = max(length(p.ray.xy), 1e-4);\n  let graze = 1.0 - smoothstep(0.15, 0.4, -p.ray.z / lxy);\n  let far = smoothstep(1.6 * span, 5.0 * span, p.depth);\n  return mix(p.color, dzSkyLow, far * graze);\n}\n"
	}
}, Xs = {
	label: "Réaliste",
	description: "La photo aérienne en couleurs réelles, posée sur les points du relevé LiDAR.",
	animated: !1,
	settings: {
		fog: .3,
		edlStrength: .45,
		exposure: 1.1
	}
}, Zs = {
	label: "Scientifique",
	description: "Le relevé LiDAR brut en nuage de points sur fond noir, coloré par l’altitude du violet au rouge et balayé par un plan laser.",
	animated: !0,
	settings: {
		terrain: "points",
		buildings: "points",
		vegetation: "points",
		roads: "hidden",
		water: "hidden",
		colorMode: "elevation",
		ramp: "turbo",
		autoRange: !0,
		pointSize: .9,
		edl: !0,
		edlStrength: .8,
		fog: 0,
		distanceFog: !1,
		sky: !1,
		contours: !1
	},
	shaders: { post: "\n// The points come in turbo: its hue at its nine stops, and the brightest channel there.\nvar<private> DZ_HUE: array<f32, 9> = array<f32, 9>(284.0, 229.0, 203.0, 165.0, 112.0, 72.0, 39.0, 23.0, 1.0);\nvar<private> DZ_TOP: array<f32, 9> = array<f32, 9>(0.231, 0.843, 0.976, 0.894, 0.996, 0.937, 0.98, 0.965, 0.478);\n// Survey ramp drawn instead: deep violet, blue, cyan, green, yellow, orange, red.\nvar<private> DZ_RAMP: array<vec3f, 8> = array<vec3f, 8>(\n  vec3f(0.34, 0.06, 0.66), vec3f(0.42, 0.14, 1.0), vec3f(0.14, 0.32, 1.0), vec3f(0.04, 0.78, 1.0),\n  vec3f(0.1, 0.95, 0.42), vec3f(0.82, 0.96, 0.12), vec3f(1.0, 0.6, 0.05), vec3f(1.0, 0.14, 0.04));\n\n// Place on the ramp (0 lowest, 1 highest) and shading of a point colour; x < 0 for a grey.\nfn dzTurbo(c: vec3f) -> vec2f {\n  let mx = max(c.r, max(c.g, c.b));\n  let dl = mx - min(c.r, min(c.g, c.b));\n  if (dl < 0.02 * mx + 1e-4) { return vec2f(-1.0, 1.0); }\n  var h = 0.0;\n  if (mx == c.r) { h = (c.g - c.b) / dl; } else if (mx == c.g) { h = (c.b - c.r) / dl + 2.0; } else { h = (c.r - c.g) / dl + 4.0; }\n  h = h * 60.0;\n  if (h < 0.0) { h += 360.0; }\n  var t = select(0.0, 1.0, h > 320.0 || h < DZ_HUE[8]);\n  var top = select(DZ_TOP[0], DZ_TOP[8], t > 0.5);\n  for (var i = 0; i < 8; i++) {\n    let a = DZ_HUE[i];\n    let b = DZ_HUE[i + 1];\n    if (h <= a && h >= b) {\n      let f = (a - h) / (a - b);\n      t = (f32(i) + f) / 8.0;\n      top = mix(DZ_TOP[i], DZ_TOP[i + 1], f);\n    }\n  }\n  return vec2f(t, min(mx / top, 1.25));\n}\n\nfn dzRamp(t: f32) -> vec3f {\n  let x = clamp(t, 0.0, 1.0) * 7.0;\n  let i = min(u32(x), 6u);\n  return mix(DZ_RAMP[i], DZ_RAMP[i + 1u], x - f32(i));\n}\n\nfn dzHash3(p: vec3f) -> f32 { return fract(sin(dot(p, vec3f(12.9898, 78.233, 37.719))) * 43758.5453); }\n\n// Lines of altitude every iv metres, about a pixel wide (z changes by w across a pixel).\nfn dzIso(z: f32, iv: f32, w: f32) -> f32 {\n  let f = abs(fract(z / iv + 0.5) - 0.5) * iv;\n  return 1.0 - smoothstep(0.0, max(w, 1e-3) * 1.2, f);\n}\n\nfn post(p: Pixel) -> vec3f {\n  if (p.depth <= 0.0) { return vec3f(0.0); }\n  let vig = 1.0 - smoothstep(0.4, 0.9, length(p.uv - 0.5)) * 0.5;\n  let tt = dzTurbo(p.color);\n  if (tt.x < 0.0) { return p.color * vig; }\n  // The range of the tiles runs from their lowest point to their highest, often a mast or a stray\n  // return: its top is cut (a red summit), and the low ground, where most of a view lies, gets more\n  // of the ramp.\n  let t = pow(clamp((tt.x - 0.06) / 0.8, 0.0, 1.0), 0.65);\n  var col = dzRamp(t) * min(tt.y * 1.2, 1.25);\n\n  // Twinkle: each half-metre cell of the survey breathes on its own beat.\n  let cell = dzHash3(floor(p.world * 2.0));\n  col *= 0.88 + 0.12 * sin(p.time * 2.2 + cell * 6.2831853);\n\n  // Iso-lines climbing slowly, faint, their spacing a power of 2 that follows the distance.\n  let z = p.world.z;\n  let w = fwidth(z);\n  let lv = log2(max(p.depth * 0.012, 0.5));\n  let iv = exp2(floor(lv));\n  let ph = fract(p.time / 8.0);\n  let iso = dzIso(z - ph * iv, iv, w) * (1.0 - fract(lv)) + dzIso(z - ph * iv * 2.0, iv * 2.0, w);\n  // None across the edges of points and roofs, where the altitude jumps between pixels.\n  let even = 1.0 - smoothstep(0.1 * iv, 0.3 * iv, w);\n  col += vec3f(0.6, 0.9, 1.0) * min(iso, 1.0) * even * 0.16;\n\n  // Laser sheet: a white line climbs the ramp from the lowest point to the highest, lighting a\n  // short wake below it.\n  let s = fract(p.time / 7.0) * 1.3 - 0.15;\n  let dt = t - s;\n  let edge = exp(-dt * dt / 0.00006);\n  let wake = select(0.0, exp(dt / 0.04), dt < 0.0);\n  col = col * (1.0 + 0.6 * wake) + vec3f(0.85, 0.97, 1.0) * edge * 0.5;\n  return col * vig;\n}\n" }
}, Qs = {
	U: "#e3826f",
	AU: "#f2a65a",
	A: "#f3d98b",
	N: "#93c48b",
	autre: "#c9c9c9"
}, $s = {
	light: {
		paper: "#f2f6f7",
		ink: "#11171b",
		accent: "#516f00",
		ground: "#e9edee",
		border: "#fcfefe",
		veilOpacity: .85,
		zoneOpacity: .65
	},
	dark: {
		paper: "#04090c",
		ink: "#ebeff2",
		accent: "#bcf053",
		ground: "#e9edee",
		border: "#0b1216",
		veilOpacity: .94,
		zoneOpacity: .65
	}
}, ec = (e) => {
	let t = parseInt(e.slice(1), 16);
	return [
		(t >> 16) / 255,
		(t >> 8 & 255) / 255,
		(t & 255) / 255
	];
}, tc = (e) => "#" + e.map((e) => Math.round(Math.min(1, Math.max(0, e)) * 255).toString(16).padStart(2, "0")).join(""), nc = (e) => `vec3f(${ec(e).map((e) => e.toFixed(4)).join(", ")})`;
function rc(e, t = "light", n = $s[t].zoneOpacity) {
	if (n >= 1) return e;
	let r = ec($s[t].ground);
	return tc(ec(e).map((e, t) => (e - (1 - n) * r[t]) / n));
}
function ic(e, t = "light", n = {}) {
	let r = $s[t], i = ["get", n.typeProperty ?? "type"], a = n.prefix ?? "zonage", o = [
		"==",
		["get", n.communeProperty ?? "commune"],
		!0
	], s = ["!", o], c = [
		"boolean",
		["feature-state", "selected"],
		!1
	], l = (e) => rc(Qs[e], t, r.zoneOpacity);
	return [
		{
			id: `${a}-zones`,
			type: "fill",
			source: e,
			filter: s,
			drape: "ground",
			paint: {
				"fill-color": [
					"match",
					i,
					"U",
					l("U"),
					"AU",
					l("AU"),
					"A",
					l("A"),
					"N",
					l("N"),
					l("autre")
				],
				"fill-opacity": r.zoneOpacity
			}
		},
		{
			id: `${a}-limites`,
			type: "line",
			source: e,
			filter: s,
			drape: "ground",
			interactive: !1,
			paint: {
				"line-color": [
					"case",
					c,
					r.accent,
					r.border
				],
				"line-width": [
					"case",
					c,
					3,
					1
				],
				"line-opacity": [
					"case",
					c,
					1,
					.85
				]
			}
		},
		{
			id: `${a}-commune`,
			type: "line",
			source: e,
			filter: o,
			drape: "ground",
			interactive: !1,
			paint: {
				"line-color": r.ink,
				"line-width": 2,
				"line-opacity": .9
			}
		}
	];
}
var ac = (e) => `
fn surface(s: Surface) -> vec3f {
  let n = normalize(s.normal);
  let sun = vec3f(-0.5, 0.5, 0.7071068);
  let x = 2.2 * (dot(n, sun) - sun.z) - 1.2 * (1.0 - n.z);
  let shade = min(1.0 + x / (1.0 + abs(x) / 0.45), 1.08);
  return ${nc(e.ground)} * shade;
}
`, oc = "\nfn surface(s: Surface) -> vec3f {\n  if (s.kind == 1u) { return s.color * (0.84 + 0.16 * smoothstep(0.0, 4.0, s.height)); }\n  return s.color;\n}\n", sc = "\nfn surface(s: Surface) -> vec3f {\n  let l = dot(s.color, vec3f(0.2126, 0.7152, 0.0722));\n  return mix(s.color, vec3f(l), 0.35 * smoothstep(400.0, 1600.0, s.depth));\n}\n", cc = "\nconst dzTanY = 0.46630766;                 // tan(25°) : la moitié du champ vertical de la carte (50°)\nconst dzSun = vec3f(-0.5, 0.5, 0.7071068); // lumière du nord-ouest, à 45°\n\n// Point de la scène au pixel q, dans le repère de la vue (droite, haut, avant ; m), et sa profondeur.\nfn dzView(q: vec2f, size: vec2f, tx: f32) -> vec4f {\n  let d = sceneDepth(q);\n  let n = vec2f(2.0 * q.x / size.x - 1.0, 1.0 - 2.0 * q.y / size.y);\n  return vec4f(vec3f(n.x * tx, n.y * dzTanY, 1.0) * d, d);\n}\n\n// Pas retenu le long d'un axe : vers le voisin le plus proche en profondeur, rien au bord d'un objet.\nfn dzSide(c: vec4f, a: vec4f, b: vec4f) -> vec4f {\n  let da = select(1e9, abs(a.w - c.w), a.w > 0.0);\n  let db = select(1e9, abs(b.w - c.w), b.w > 0.0);\n  if (min(da, db) > 0.08 * c.w) { return vec4f(0.0); }\n  return select(vec4f(c.xyz - b.xyz, 1.0), vec4f(a.xyz - c.xyz, 1.0), da <= db);\n}\n\n// Normale (repère de la vue) d'après les voisins à st pixels ; w = 0 : pas de normale sûre.\nfn dzNormal(p: Pixel, size: vec2f, tx: f32, st: f32) -> vec4f {\n  let c0 = dzView(p.pixel, size, tx);\n  let sx = dzSide(c0, dzView(p.pixel + vec2f(st, 0.0), size, tx), dzView(p.pixel - vec2f(st, 0.0), size, tx));\n  let sy = dzSide(c0, dzView(p.pixel - vec2f(0.0, st), size, tx), dzView(p.pixel + vec2f(0.0, st), size, tx));\n  if (sx.w == 0.0 || sy.w == 0.0) { return vec4f(0.0); }\n  var nv = normalize(cross(sx.xyz, sy.xyz));\n  if (dot(nv, c0.xyz) > 0.0) { nv = -nv; }   // face à la caméra\n  return vec4f(nv, 1.0);\n}\n\n// Normale au monde d'une normale de la vue, pour une inclinaison et un cap.\nfn dzWorld(nv: vec3f, pitch: f32, heading: f32) -> vec3f {\n  let ch = cos(heading); let sh = sin(heading); let cp = cos(pitch); let sp = sin(pitch);\n  return vec3f(ch, -sh, 0.0) * nv.x + vec3f(-sh * sp, -ch * sp, cp) * nv.y + vec3f(sh * cp, ch * cp, sp) * nv.z;\n}\n\n// Cap de la caméra pour une inclinaison, d'après le rayon r du pixel (c : le même rayon dans la vue).\nfn dzHeading(r: vec3f, c: vec3f, pitch: f32) -> f32 {\n  let g = c.z * cos(pitch) - c.y * sin(pitch);\n  return atan2(r.x, r.y) - atan2(c.x, g);\n}\n\n// Ombrage du relief au pixel : 1 sur le plat, comme celui du terrain.\nfn dzRelief(p: Pixel) -> f32 {\n  let size = p.pixel / max(p.uv, vec2f(1e-6));\n  let tx = dzTanY * size.x / size.y;\n  let n1 = dzNormal(p, size, tx, 2.0);\n  let n2 = dzNormal(p, size, tx, 4.0);\n  if (n1.w + n2.w == 0.0) { return 1.0; }\n  let nv = normalize(n1.xyz + n2.xyz);\n  // La caméra, d'après le rayon de ce pixel.\n  let ndc = vec2f(2.0 * p.uv.x - 1.0, 1.0 - 2.0 * p.uv.y);\n  let c = vec3f(ndc.x * tx, ndc.y * dzTanY, 1.0);\n  let r = normalize(p.ray);\n  let phi = atan2(c.y, c.z);\n  let a = asin(clamp(r.z * length(c) / length(c.yz), -1.0, 1.0));\n  let p1 = a - phi;\n  let p2 = -3.14159265 - a - phi;\n  let lo = -1.5621;   // -89,5°, la vue la plus plongeante\n  var n = dzWorld(nv, p1, dzHeading(r, c, p1));\n  if (p2 >= lo) {\n    let n2w = dzWorld(nv, p2, dzHeading(r, c, p2));\n    if (p1 < lo || n2w.z > n.z) { n = n2w; }\n  }\n  let x = 2.2 * (dot(n, dzSun) - dzSun.z) - 1.2 * (1.0 - max(n.z, 0.0));\n  return min(1.0 + x / (1.0 + abs(x) / 0.45), 1.08);\n}\n\nfn post(p: Pixel) -> vec3f {\n  let far = smoothstep(150.0, 600.0, p.depth);\n  if ((p.kind != 2u && p.kind != 11u) || far == 0.0) { return p.color; }\n  return min(p.color * mix(1.0, dzRelief(p), far), vec3f(1.0));\n}\n";
function lc(e) {
	let t = $s[e];
	return {
		terrain: ac(t),
		buildings: oc,
		vegetation: sc,
		post: cc
	};
}
var uc = {
	colorMode: "elevation",
	terrain: "mesh",
	buildings: "mesh",
	vegetation: "mesh",
	roads: "mesh",
	water: "mesh",
	terrainColors: "custom",
	terrainShading: 0,
	buildingColors: "custom",
	buildingPhoto: 0,
	buildingShading: .55,
	buildingOpacity: 1,
	buildingEdges: !0,
	buildingEdgeWidth: 1,
	buildingEdgeParts: "outline",
	buildingEdgeFade: 2500,
	treeColors: "custom",
	treePhoto: 0,
	treeShading: .6,
	treeOpacity: 1,
	vegetationRadius: 1500,
	roadsRadius: 1500,
	roadMarkings: "none",
	roadBridges: !1,
	roadWear: 0,
	roadPhoto: 0,
	roadNatures: [
		"motorway",
		"dual",
		"single",
		"ramp",
		"roundabout"
	],
	waterColors: "custom",
	waterOpacity: 1,
	edl: !1,
	contours: !1,
	fog: 0,
	exposure: 1,
	distanceFog: !0,
	viewHeight: 10,
	fogDepth: .3,
	appearFx: "dither",
	labels: "hidden"
}, dc = {
	label: "Zonage",
	description: "Le plan de zonage d’une commune en 3D : terrain en papier clair, relief éclairé au nord-ouest sous les zones, bâti neutre à liserés, ciel de la page.",
	animated: !1,
	settings: {
		...uc,
		terrainColor: $s.light.ground,
		skyColor: $s.light.paper,
		buildingRoofColor: "#fbfcfc",
		buildingWallColor: "#dfe4e6",
		buildingEdgeColor: "#3c474e",
		buildingEdgeOpacity: .5,
		treeBroadleafColor: "#a9bca2",
		treeConiferColor: "#8fa98f",
		treeShrubColor: "#bccbb3",
		treeTrunkColor: "#b3aa9c",
		roadColor: "#f7f9f9",
		cycleColor: "#eef2f2",
		markingColor: "#ffffff",
		waterColor: "#a3c6d4",
		labelColor: "#11171b",
		labelHaloColor: "#f2f6f7"
	},
	shaders: lc("light")
}, fc = {
	label: "Zonage sombre",
	description: "Le plan de zonage sur une page sombre : la commune claire et colorée, éclairée au nord-ouest, dans un voile de la couleur de la page.",
	animated: !1,
	settings: {
		...uc,
		terrainColor: $s.dark.ground,
		skyColor: $s.dark.paper,
		buildingRoofColor: "#e3e8ea",
		buildingWallColor: "#aab3b8",
		buildingEdgeColor: "#0b1216",
		buildingEdgeOpacity: .6,
		treeBroadleafColor: "#7f9a7c",
		treeConiferColor: "#6b876e",
		treeShrubColor: "#93a88b",
		treeTrunkColor: "#6f675d",
		roadColor: "#d4dadd",
		cycleColor: "#c8cfd2",
		markingColor: "#ffffff",
		waterColor: "#6f9aab",
		labelColor: "#ebeff2",
		labelHaloColor: "#04090c"
	},
	shaders: lc("dark")
};
function pc(e) {
	return e === "dark" ? fc : dc;
}
// src/styles/index.ts
var mc = {
	navigation: qs,
	nuit: Js,
	plan: Ys,
	aventure: Ts,
	scientifique: Zs,
	cyberpunk: Ms,
	realiste: Xs,
	detaille: Fs,
	zonage: dc,
	"zonage-sombre": fc
}, hc = {
	lum: "\nfn dzLum(c: vec3f) -> f32 { return dot(c, vec3f(0.2126, 0.7152, 0.0722)); }",
	hash: "\nfn dzHash(p: vec2f) -> f32 {\n  var q = fract(vec3f(p.xyx) * 0.1031);\n  q += dot(q, q.yzx + 33.33);\n  return fract((q.x + q.y) * q.z);\n}",
	noise: "\nfn dzCell(i: vec2f, n: f32) -> f32 { return dzHash(i - n * floor(i / n)); }\nfn dzNoise(p: vec2f, n: f32) -> f32 {\n  let i = floor(p);\n  let f = fract(p);\n  let u = f * f * (3.0 - 2.0 * f);\n  return mix(mix(dzCell(i, n), dzCell(i + vec2f(1.0, 0.0), n), u.x),\n             mix(dzCell(i + vec2f(0.0, 1.0), n), dzCell(i + vec2f(1.0, 1.0), n), u.x), u.y);\n}",
	line: "\nfn dzLine(x: f32, period: f32) -> f32 {\n  let w = max(fwidth(x), 1e-4);\n  let d = abs(fract(x / period - 0.5) - 0.5) * period;\n  return (1.0 - smoothstep(w * 0.6, w * 1.6, d)) * (1.0 - smoothstep(0.12, 0.45, w / period));\n}",
	rim: "\nfn dzRim(s: Surface, power: f32) -> f32 {\n  return pow(1.0 - abs(dot(normalize(s.normal), normalize(-s.position))), power);\n}",
	edge: "\nfn dzInv(d: f32) -> f32 { return select(0.0, 1.0 / d, d > 0.0); }\nfn dzEdge(p: Pixel) -> f32 {\n  let i = dzInv(p.depth);\n  let e = dzInv(sceneDepth(p.pixel + vec2f(1.0, 0.0)));\n  let w = dzInv(sceneDepth(p.pixel - vec2f(1.0, 0.0)));\n  let n = dzInv(sceneDepth(p.pixel - vec2f(0.0, 1.0)));\n  let s = dzInv(sceneDepth(p.pixel + vec2f(0.0, 1.0)));\n  let k = (abs(e + w - 2.0 * i) + abs(n + s - 2.0 * i)) / max(max(i, max(e, w)), 1e-6);\n  let other = sceneKind(p.pixel + vec2f(1.0, 0.0)) != p.kind || sceneKind(p.pixel + vec2f(0.0, 1.0)) != p.kind;\n  return max(smoothstep(0.004, 0.012, k), select(0.0, 0.7, other));\n}",
	vignette: "\nfn dzVignette(uv: vec2f, strength: f32) -> f32 {\n  let q = uv - 0.5;\n  return 1.0 - strength * smoothstep(0.25, 0.85, dot(q, q) * 2.0);\n}"
}, Q = (e, t) => (e.map((e) => hc[e]).join("") + "\n" + t).trim() + "\n", gc = (e, t) => Q(["rim"], `
const DZ_TINT = vec3f(${e});

fn surface(s: Surface) -> vec4f {
  let rim = dzRim(s, 2.0);
  // Fine lines that climb, and a wide band of light that crosses the heights now and then.
  let lines = pow(0.5 + 0.5 * sin(s.world.z * ${t} - s.time * 3.0), 4.0);
  let band = smoothstep(0.93, 1.0, fract(s.world.z / 64.0 - s.time * 0.11));
  let flicker = 0.92 + 0.08 * sin(s.time * 23.0 + f32(s.id) * 1.7);
  let light = DZ_TINT * (0.05 + 0.2 * lines + 0.9 * rim + 1.3 * band) * flicker + vec3f(0.35) * band;
  // A low alpha: what is behind stays, the light adds to it.
  return vec4f(light, 0.15 + 0.3 * rim);
}`), _c = {
	label: "Hologramme",
	description: "La ville en lumière projetée : volumes translucides, lignes qui montent, sol en grille sombre.",
	animated: !0,
	layers: {
		buildings: gc("0.2, 0.85, 1.0", "4.0"),
		vegetation: gc("0.25, 1.0, 0.6", "9.0"),
		terrain: Q(["lum", "line"], "\nconst DZ_TINT = vec3f(0.2, 0.85, 1.0);\n\nfn surface(s: Surface) -> vec3f {\n  let grid = max(dzLine(s.world.x, 32.0), dzLine(s.world.y, 32.0));\n  let fine = max(dzLine(s.world.x, 8.0), dzLine(s.world.y, 8.0));\n  let level = dzLine(s.world.z, 5.0);\n  // A ring of light leaves the camera every five seconds.\n  let ping = pow(fract(s.time * 0.2 - length(s.position.xy) / 900.0), 10.0);\n  let relief = 0.4 + 0.6 * dzLum(s.color);\n  return vec3f(0.01, 0.045, 0.07) * relief\n       + DZ_TINT * (0.4 * grid + 0.1 * fine + 0.22 * level + ping * (0.12 + 0.5 * grid));\n}"),
		roads: Q([], "\nfn surface(s: Surface) -> vec3f {\n  // Pulses of light every 32 m, the same on every road.\n  let pulse = pow(0.5 + 0.5 * sin((s.world.x + s.world.y) * 6.2831853 / 32.0 - s.time * 4.0), 6.0);\n  return vec3f(0.02, 0.07, 0.1) + vec3f(1.0, 0.62, 0.15) * (0.22 + 0.6 * pulse);\n}"),
		water: Q(["hash", "noise"], "\nfn surface(s: Surface) -> vec4f {\n  let n = dzNoise(s.world.xy / 16.0 + vec2f(s.time * 0.25, s.time * 0.1), 64.0);\n  let bands = pow(0.5 + 0.5 * sin(n * 22.0 + s.time * 1.5), 6.0);\n  return vec4f(vec3f(0.1, 0.35, 1.0) * (0.12 + 0.75 * bands), 0.55);\n}"),
		post: Q(["vignette"], "\nfn post(p: Pixel) -> vec3f {\n  var c = p.color;\n  if (p.depth == 0.0) {\n    // A night sky; the light of the transparent layers drawn in front of it is kept.\n    c = mix(vec3f(0.02, 0.07, 0.11), vec3f(0.0, 0.01, 0.03), smoothstep(-0.05, 0.5, p.ray.z)) + sceneColor(p.pixel);\n  }\n  // The lines of a screen, and a slow roll of brightness.\n  c *= 0.9 + 0.1 * sin(p.pixel.y * 2.0);\n  c *= 0.96 + 0.04 * sin(p.uv.y * 9.0 - p.time * 1.3);\n  return c * dzVignette(p.uv, 0.45);\n}")
	}
}, vc = {
	label: "Néon",
	description: "Nuit synthwave : fenêtres allumées, grille magenta au sol, routes lumineuses, soleil rayé.",
	animated: !0,
	layers: {
		buildings: Q(["hash", "rim"], "\nfn surface(s: Surface) -> vec3f {\n  let body = vec3f(0.035, 0.02, 0.09);\n  if (s.kind != 1u) { return body * 1.6 + vec3f(1.0, 0.15, 0.7) * 0.25 * dzRim(s, 3.0); }\n  // Walls: windows 2.6 m apart on floors of 3 m, a third of them lit, each with its own colour.\n  let along = dot(s.world.xy, vec2f(-s.normal.y, s.normal.x));\n  let cell = vec2f(floor(along / 2.6), floor(s.height / 3.0));\n  let inCell = vec2f(fract(along / 2.6), fract(s.height / 3.0));\n  let pane = step(0.2, inCell.x) * step(inCell.x, 0.8) * step(0.3, inCell.y) * step(inCell.y, 0.8);\n  let r = dzHash(cell + vec2f(f32(s.id) * 3.1, 0.0));\n  let twinkle = 0.75 + 0.25 * sin(s.time * (0.5 + r * 2.0) + r * 40.0);\n  let lit = step(0.66, r) * twinkle;\n  let light = mix(vec3f(1.0, 0.25, 0.8), vec3f(0.2, 0.9, 1.0), step(0.5, fract(r * 7.0)));\n  // The street lights the foot of the walls.\n  let foot = vec3f(1.0, 0.1, 0.6) * 0.35 * exp(-s.height / 4.0);\n  return body + foot + light * pane * lit;\n}"),
		vegetation: Q(["hash", "rim"], "\nfn surface(s: Surface) -> vec3f {\n  let hue = dzHash(vec2f(f32(s.id), 5.0));\n  let glow = mix(vec3f(0.1, 1.0, 0.75), vec3f(0.75, 0.25, 1.0), hue);\n  return vec3f(0.02, 0.04, 0.07) + glow * (0.1 + 0.55 * dzRim(s, 2.0));\n}"),
		terrain: Q(["lum", "line"], "\nfn surface(s: Surface) -> vec3f {\n  let grid = max(dzLine(s.world.x, 32.0), dzLine(s.world.y, 32.0));\n  // The grid breathes; the relief stays readable under it.\n  let beat = 0.75 + 0.25 * sin(s.time * 1.5 - s.world.y * 6.2831853 / 256.0);\n  return vec3f(0.05, 0.015, 0.1) * (0.5 + dzLum(s.color)) + vec3f(1.0, 0.1, 0.75) * grid * 0.7 * beat;\n}"),
		roads: Q([], "\nfn surface(s: Surface) -> vec3f {\n  let pulse = pow(0.5 + 0.5 * sin((s.world.x - s.world.y) * 6.2831853 / 64.0 + s.time * 3.0), 8.0);\n  return vec3f(0.01, 0.02, 0.05) + vec3f(0.1, 0.85, 1.0) * (0.3 + 0.7 * pulse);\n}"),
		water: Q(["hash", "noise"], "\nfn surface(s: Surface) -> vec3f {\n  let n = dzNoise(s.world.xy / 8.0 + vec2f(s.time * 0.4, -s.time * 0.25), 128.0);\n  let m = dzNoise(s.world.xy / 32.0 - vec2f(s.time * 0.1, 0.0), 32.0);\n  let crest = smoothstep(0.62, 0.9, n);\n  return vec3f(0.03, 0.01, 0.1) + mix(vec3f(1.0, 0.2, 0.8), vec3f(0.2, 0.8, 1.0), m) * (0.12 + 0.8 * crest);\n}"),
		post: Q(["edge", "vignette"], "\nfn post(p: Pixel) -> vec3f {\n  var c = p.color;\n  if (p.depth == 0.0) {\n    // Sunset: violet above, pink at the horizon, a sun in the north cut by dark stripes.\n    let up = p.ray.z;\n    c = mix(vec3f(1.0, 0.3, 0.55), vec3f(0.05, 0.02, 0.16), smoothstep(-0.02, 0.4, up));\n    let sun = normalize(vec3f(0.0, 1.0, 0.16));\n    let disc = smoothstep(0.985, 0.988, dot(normalize(p.ray), sun));\n    let stripes = step(0.35, fract(up * 55.0)) + step(0.19, up);\n    c = mix(c, mix(vec3f(1.0, 0.25, 0.5), vec3f(1.0, 0.9, 0.3), smoothstep(0.02, 0.3, up)), disc * min(stripes, 1.0));\n    c = mix(c, vec3f(0.03, 0.01, 0.08), smoothstep(0.0, -0.06, up));\n  } else {\n    c += vec3f(1.0, 0.2, 0.75) * dzEdge(p) * 0.6;\n  }\n  return c * dzVignette(p.uv, 0.4);\n}")
	}
}, yc = {
	label: "Verre",
	description: "Bâtiments, arbres et eau en verre teinté, plus opaques sur la tranche ; le reste inchangé.",
	animated: !1,
	layers: {
		buildings: Q([
			"lum",
			"line",
			"rim"
		], "\nfn surface(s: Surface) -> vec4f {\n  let rim = dzRim(s, 1.6);\n  // Slabs every 3 m show through the walls; roofs are frosted.\n  let slab = select(0.0, dzLine(s.height, 3.0), s.kind == 1u);\n  let a = clamp(select(0.2, 0.5, s.kind == 2u) + 0.5 * rim + 0.3 * slab, 0.0, 0.92);\n  let glass = mix(vec3f(0.55, 0.8, 0.95), vec3f(1.0), 0.6 * rim + 0.5 * slab) * (0.55 + 0.6 * dzLum(s.color));\n  return vec4f(glass * a, a);\n}"),
		vegetation: Q(["rim"], "\nfn surface(s: Surface) -> vec4f {\n  let rim = dzRim(s, 1.5);\n  let a = select(0.35 + 0.45 * rim, 0.9, s.kind == 4u);\n  let glass = mix(s.color * vec3f(0.8, 1.15, 0.95), vec3f(0.9, 1.0, 0.95), 0.5 * rim);\n  return vec4f(glass * a, a);\n}"),
		water: Q(["hash", "noise"], "\nfn surface(s: Surface) -> vec4f {\n  // Clearer where the view dives, a mirror of the sky where it grazes.\n  let graze = pow(1.0 - abs(normalize(s.position).z), 3.0);\n  let grain = dzNoise(s.world.xy / 4.0, 256.0) - 0.5;\n  let a = clamp(0.45 + 0.45 * graze, 0.0, 0.92);\n  let glass = mix(s.color * vec3f(0.75, 1.0, 1.1), vec3f(0.82, 0.9, 0.97), graze) + 0.05 * grain;\n  return vec4f(glass * a, a);\n}")
	}
}, bc = Q(["lum", "line"], "\nfn surface(s: Surface) -> vec3f {\n  let lum = dzLum(s.color);\n  // 1 where the wave is, then down to 0 until the next one (240 m a second, one every 960 m).\n  let wave = fract(s.time * 0.25 - length(s.position) / 960.0);\n  let echo = pow(wave, 5.0);\n  let front = smoothstep(0.96, 1.0, wave);\n  let level = dzLine(s.world.z, 4.0);\n  let green = vec3f(0.25, 1.0, 0.45);\n  return vec3f(0.0, 0.035, 0.02) + green * (0.2 * lum + (0.5 * lum + 0.3 * level) * echo) + vec3f(0.7, 1.0, 0.8) * front * 0.5;\n}"), xc = {
	label: "Sonar",
	description: "Une onde part de la caméra et révèle la scène en vert phosphore, puis s’éteint.",
	animated: !0,
	layers: {
		buildings: bc,
		vegetation: bc,
		terrain: bc,
		roads: bc,
		water: bc,
		post: Q(["vignette"], "\nfn post(p: Pixel) -> vec3f {\n  var c = p.color;\n  if (p.depth == 0.0) { c = vec3f(0.0, 0.02, 0.012); }\n  // The grain of a tube screen.\n  let grain = fract(sin(dot(floor(p.pixel * 0.5), vec2f(12.9898, 78.233)) + p.time) * 43758.5453);\n  return (c + 0.03 * (grain - 0.5)) * dzVignette(p.uv, 0.6);\n}")
	}
}, Sc = {
	label: "Plan bleu",
	description: "Bleu d’architecte : aplats, hachures blanches par surface et contours tracés. Immobile.",
	animated: !1,
	layers: {
		buildings: Q(["lum", "line"], "\nfn surface(s: Surface) -> vec3f {\n  let paper = vec3f(0.07, 0.24, 0.52);\n  // Walls: the floors; roofs: hatches at 45°, 2 m apart.\n  let ink = select(dzLine(s.world.x + s.world.y, 2.0) * 0.55, dzLine(s.height, 3.0) * 0.7, s.kind == 1u);\n  return mix(paper * (0.75 + 0.5 * dzLum(s.color)), vec3f(0.92, 0.96, 1.0), ink);\n}"),
		vegetation: Q(["rim"], "\nfn surface(s: Surface) -> vec3f {\n  return mix(vec3f(0.1, 0.33, 0.6), vec3f(0.92, 0.96, 1.0), 0.75 * dzRim(s, 2.5));\n}"),
		terrain: Q(["lum", "line"], "\nfn surface(s: Surface) -> vec3f {\n  let paper = vec3f(0.05, 0.19, 0.45) * (0.8 + 0.4 * dzLum(s.color));\n  let minor = max(dzLine(s.world.x, 16.0), dzLine(s.world.y, 16.0));\n  let major = max(dzLine(s.world.x, 128.0), dzLine(s.world.y, 128.0));\n  let level = dzLine(s.world.z, 5.0);\n  return mix(paper, vec3f(0.92, 0.96, 1.0), max(max(0.12 * minor, 0.4 * major), 0.3 * level));\n}"),
		roads: Q([], "\nfn surface(s: Surface) -> vec3f {\n  return vec3f(0.16, 0.38, 0.68);\n}"),
		water: Q(["line"], "\nfn surface(s: Surface) -> vec3f {\n  // The wavy lines of water on a drawing.\n  let wavy = s.world.y + 0.8 * sin(s.world.x * 6.2831853 / 8.0);\n  return mix(vec3f(0.03, 0.13, 0.36), vec3f(0.92, 0.96, 1.0), 0.45 * dzLine(wavy, 4.0));\n}"),
		post: Q(["edge", "vignette"], "\nfn post(p: Pixel) -> vec3f {\n  if (p.depth == 0.0) { return vec3f(0.04, 0.16, 0.4) * dzVignette(p.uv, 0.3); }\n  return mix(p.color, vec3f(0.95, 0.98, 1.0), dzEdge(p) * 0.85) * dzVignette(p.uv, 0.3);\n}")
	}
}, Cc = "\n// Shade of the clouds at a point of the ground (1 = in the sun), drifting north-east.\nfn dzClouds(world: vec2f, time: f32) -> f32 {\n  let p = world + vec2f(9.0, 5.0) * time;\n  let n = 0.65 * dzNoise(p / 256.0, 4.0) + 0.35 * dzNoise(p / 64.0 + 7.0, 16.0);\n  return 1.0 - 0.34 * smoothstep(0.5, 0.72, n);\n}", wc = Q(["hash", "noise"], Cc + "\n\nfn surface(s: Surface) -> vec3f {\n  return s.color * dzClouds(s.world.xy, s.time);\n}"), Tc = {
	hologramme: _c,
	neon: vc,
	verre: yc,
	sonar: xc,
	plan: Sc,
	vivant: {
		label: "Vivant",
		description: "La carte telle quelle, en vie : ombres de nuages qui passent, arbres au vent, eau qui bouge et scintille.",
		animated: !0,
		layers: {
			buildings: wc,
			terrain: wc,
			roads: wc,
			vegetation: Q(["hash", "noise"], Cc + "\n\n// The wind bends the trees from their foot, each at its own pace, in gusts that cross the map.\nfn vertex(v: Vertex) -> vec3f {\n  let gust = 0.4 + 0.6 * dzNoise((v.world.xy + vec2f(9.0, 5.0) * v.time * 2.0) / 64.0, 16.0);\n  let phase = v.time * 1.6 + f32(v.id) * 0.7;\n  let sway = vec2f(sin(phase) + 0.6, 0.7 * cos(phase * 0.8) + 0.4);\n  return v.position + vec3f(sway, 0.0) * 0.022 * gust * v.height;\n}\n\nfn surface(s: Surface) -> vec3f {\n  // Leaves catch the light as they turn.\n  let shimmer = 1.0 + 0.07 * sin(s.time * 3.0 + f32(s.id) * 2.3 + s.world.z * 1.5);\n  return s.color * select(shimmer, 1.0, s.kind == 4u) * dzClouds(s.world.xy, s.time);\n}"),
			water: Q(["hash", "noise"], Cc + "\n\nfn dzWaves(p: vec2f, t: f32) -> f32 {\n  return dzNoise(p / 4.0 + vec2f(t * 0.35, t * 0.2), 256.0) * 0.6\n       + dzNoise(p / 2.0 - vec2f(t * 0.3, -t * 0.45), 512.0) * 0.4;\n}\n\nfn surface(s: Surface) -> vec3f {\n  // The sea (kind 2) has a longer swell than rivers and lakes.\n  let size = select(1.0, 3.0, s.kind == 2u);\n  let p = s.world.xy / size;\n  let h = dzWaves(p, s.time);\n  let slope = vec2f(dzWaves(p + vec2f(0.5, 0.0), s.time) - h, dzWaves(p + vec2f(0.0, 0.5), s.time) - h);\n  let n = normalize(vec3f(-slope * 1.6, 1.0));\n  let view = normalize(-s.position);\n  let sun = normalize(vec3f(-0.45, -0.55, 0.7));\n  // The sky on the water where the view grazes it, the sun on the crests.\n  let fresnel = pow(1.0 - max(dot(n, view), 0.0), 4.0);\n  let glint = pow(max(dot(reflect(-sun, n), view), 0.0), 90.0);\n  let near = 1.0 - smoothstep(300.0, 1500.0, s.depth);\n  var c = s.color * (0.82 + 0.36 * h);\n  c = mix(c, vec3f(0.72, 0.84, 0.95), 0.55 * fresnel);\n  return (c + vec3f(1.0, 0.97, 0.9) * glint * near) * dzClouds(s.world.xy, s.time);\n}")
		}
	},
	matieres: {
		label: "Matières",
		description: "Le sol selon sa nature (mode Carte) : dalles sur l’enrobé, grain du gravier, sillons, pelouse au vent, eau qui ride.",
		animated: !0,
		settings: { colorMode: "carte" },
		layers: {
			terrain: Q([
				"hash",
				"noise",
				"line"
			], "\nfn surface(s: Surface) -> vec3f {\n  let p = s.world.xy;\n  // A texture finer than a pixel only flickers: it fades out with the distance.\n  let near = 1.0 - smoothstep(150.0, 600.0, s.depth);\n  let wind = sin(s.time * 1.4 + dzNoise(p / 16.0, 64.0) * 12.0);\n  var k = 1.0;            // multiplies the colour of the theme\n  var add = vec3f(0.0);   // light added to it\n  switch s.cover {\n    case 2u: {   // permeable: gravel\n      k = 0.82 + 0.36 * dzNoise(p / 0.25, 4096.0);\n    }\n    case 3u: {   // impermeable: asphalt grain, slabs of 4 m\n      let joint = max(dzLine(p.x, 4.0), dzLine(p.y, 4.0));\n      k = 0.93 + 0.14 * dzNoise(p / 0.5, 2048.0) - 0.2 * joint;\n    }\n    case 4u, 6u: {   // swimming pool, water: ripples\n      let n = dzNoise(p / 2.0 + vec2f(s.time * 0.3, s.time * 0.2), 512.0);\n      let ripple = pow(0.5 + 0.5 * sin(n * 7.0 + s.time * 1.5), 3.0);\n      k = 0.92 + 0.12 * ripple;\n      add = vec3f(0.1) * smoothstep(0.8, 1.0, ripple);\n    }\n    case 5u: {   // bare ground: ripples of sand, 2 m apart\n      k = 0.93 + 0.09 * sin(p.x * 3.14159265 + dzNoise(p / 8.0, 128.0) * 9.0);\n    }\n    case 7u: {   // snow: glitter\n      add = vec3f(0.35) * step(0.985, dzHash(floor(p / 0.25)));\n    }\n    case 8u, 9u: {   // conifers, broadleaf: the crowns seen from above\n      k = 0.68 + 0.55 * dzNoise(p / select(5.0, 3.0, s.cover == 8u), 1024.0);\n    }\n    case 10u: {   // scrub: mottled\n      k = 0.75 + 0.5 * dzNoise(p / 2.0, 512.0);\n    }\n    case 11u: {   // vines: rows 2 m apart\n      k = 1.0 - 0.3 * dzLine(p.x + p.y, 2.0);\n    }\n    case 12u: {   // lawn: mowing stripes of 4 m, a shiver of wind\n      k = 0.95 + 0.07 * step(0.5, fract(p.x / 8.0)) + 0.04 * wind;\n    }\n    case 13u: {   // crops: rows, waves of wind\n      k = 0.95 - 0.16 * dzLine(p.x - p.y, 2.0) + 0.08 * wind;\n    }\n    case 14u: {   // ploughed land: furrows 1 m apart\n      k = 0.88 + 0.13 * sin(p.y * 6.2831853);\n    }\n    case 15u: {   // greenhouse: panes of 4 m\n      add = vec3f(0.3) * dzLine(p.x, 4.0);\n    }\n    case 16u: {   // clear-cut: stumps and brash\n      k = 0.8 + 0.4 * dzNoise(p / 1.0, 1024.0);\n    }\n    default: {}   // unknown, buildings, other, roads: the colour of the theme\n  }\n  return s.color * mix(1.0, k, near) + add * near;\n}"),
			water: Q(["hash", "noise"], "\nfn surface(s: Surface) -> vec3f {\n  let near = 1.0 - smoothstep(150.0, 600.0, s.depth);\n  let n = dzNoise(s.world.xy / 2.0 + vec2f(s.time * 0.3, s.time * 0.2), 512.0);\n  let ripple = pow(0.5 + 0.5 * sin(n * 7.0 + s.time * 1.5), 3.0);\n  return s.color * mix(1.0, 0.92 + 0.12 * ripple, near) + vec3f(0.1) * smoothstep(0.8, 1.0, ripple) * near;\n}")
		}
	},
	altitude: {
		label: "Teintes d’altitude",
		description: "Terrain en teintes hypsométriques, du littoral aux sommets, avec courbes tous les 5 et 25 m. Immobile.",
		animated: !1,
		layers: { terrain: Q(["line"], "\nfn surface(s: Surface) -> vec3f {\n  let z = s.world.z;   // altitude (m)\n  // One line per stop: the colour reached, between which altitudes.\n  var c = vec3f(0.36, 0.62, 0.45);\n  c = mix(c, vec3f(0.74, 0.80, 0.48), smoothstep(0.0, 60.0, z));\n  c = mix(c, vec3f(0.93, 0.83, 0.55), smoothstep(60.0, 200.0, z));\n  c = mix(c, vec3f(0.80, 0.60, 0.40), smoothstep(200.0, 600.0, z));\n  c = mix(c, vec3f(0.62, 0.50, 0.45), smoothstep(600.0, 1500.0, z));\n  c = mix(c, vec3f(0.96, 0.96, 0.98), smoothstep(1500.0, 2800.0, z));\n  // The relief from the slope itself, whatever the colour mode.\n  let light = 0.62 + 0.5 * max(dot(normalize(s.normal), normalize(vec3f(-0.45, -0.55, 0.7))), 0.0);\n  let lines = max(0.22 * dzLine(z, 5.0), 0.45 * dzLine(z, 25.0));\n  return c * light * (1.0 - lines);\n}") }
	},
	zonage: {
		label: "Zonage",
		description: "Plan de zonage : sol clair uni, relief éclairé au nord-ouest sous les zones drapées, pied des murs assombri, relief redessiné de loin par-dessus les zones. Immobile.",
		animated: !1,
		settings: {
			terrainColors: "custom",
			terrainShading: 0
		},
		layers: { ...dc.shaders }
	}
}, Ec = [
	{
		level: "low",
		dpr: 1
	},
	{
		level: "medium",
		dpr: 1
	},
	{
		level: "medium",
		dpr: 1.5
	},
	{
		level: "high",
		dpr: 1.5
	},
	{
		level: "high",
		dpr: 2
	},
	{
		level: "ultra",
		dpr: 2
	}
];
function Dc(e = {}) {
	let t = typeof navigator < "u" ? navigator : {}, n = (e) => typeof matchMedia == "function" && matchMedia(e).matches, r = t.userAgent ?? "", i = t.userAgentData?.mobile === !0 || /Android|iPhone|iPod|Mobile/i.test(r) || /Macintosh/.test(r) && (t.maxTouchPoints ?? 0) > 1 || n("(pointer: coarse)") && !n("(any-pointer: fine)"), a = t.hardwareConcurrency ?? 0, o = t.deviceMemory ?? 0, s = (e.vendor ?? "").toLowerCase(), c = !!e.software || /swiftshader|llvmpipe|software|microsoft basic/i.test(`${e.vendor} ${e.architecture}`), l = a > 0 && a <= 4 || o > 0 && o <= 4, u = (a === 0 || a >= 8) && (o === 0 || o >= 8), d;
	d = c ? 0 : i ? l ? 0 : u ? 2 : 1 : l ? 2 : s.includes("intel") ? 3 : 4;
	let f = c ? 192 : i ? l ? 256 : 384 : l ? 512 : 768;
	return {
		mobile: i,
		cores: a,
		memoryGB: o,
		gpuVendor: e.vendor ?? "",
		software: c,
		step: d,
		budgetMB: f
	};
}
var Oc = 40, kc = 8, Ac = 1500, jc = 1e3, Mc = 3, Nc = 2e4, Pc = 3e5, Fc = class {
	top;
	step;
	fps = 0;
	samples = [];
	good = 0;
	banned = /* @__PURE__ */ new Map();
	constructor(e, t = Ec.length - 1) {
		this.top = t, this.step = Math.max(0, Math.min(t, e));
	}
	get current() {
		return Ec[this.step];
	}
	reset() {
		this.samples.length = 0;
	}
	frame(e, t, n) {
		if (e <= 0 || e > jc) return this.reset(), null;
		this.samples.push(e);
		let r = this.samples.reduce((e, t) => e + t, 0);
		if (this.samples.length < Oc && (this.samples.length < kc || r < Ac)) return null;
		if (this.fps = this.samples.length * 1e3 / r, this.reset(), this.fps < n) {
			if (this.good = 0, this.step === 0) return null;
			let e = this.banned.get(this.step), n = e ? Math.min(Pc, e.ms * 2) : Nc;
			return this.banned.set(this.step, {
				until: t + n,
				ms: n
			}), --this.step;
		}
		if (this.fps >= Math.max(n * 1.8, 48)) {
			if (++this.good < Mc || this.step >= this.top) return null;
			let e = this.banned.get(this.step + 1);
			return e && t < e.until ? null : (this.good = 0, ++this.step);
		}
		return this.good = 0, null;
	}
}, Ic = "(function(){function e(e){let t=new DataView(e);if(t.getUint32(0,!0)!==827085892)throw Error(`not a DTL1 tile`);let n=t.getUint32(4,!0),r={n,level:t.getUint8(8),source:t.getUint8(9),refine:t.getUint8(10),spacing:t.getFloat32(20,!0),min:[t.getFloat64(24,!0),t.getFloat64(32,!0),t.getFloat64(40,!0)],step:[t.getFloat32(48,!0),t.getFloat32(52,!0),t.getFloat32(56,!0)],ext:[t.getFloat32(60,!0),t.getFloat32(64,!0),t.getFloat32(68,!0)]},i=new Uint8Array(e),a=t.getUint8(11),o=!!(a&16),s=!!(a&32),c=!!(a&64),l=80+n,u=l+n,d=u+n,f=d+n,p=f+n,m=p+n,h=s?m:m+n,g=h+n,_=g+n,v=new Uint32Array(2*n),y=/* @__PURE__ */ new Uint8Array(256);for(let e=0;e<256;e++)y[e]=Math.min(63,Math.round(Math.sqrt((e*256+128)/8192)*63));let b=0,x=0,S=0;for(let e=0;e<n;e++){let t=i[_+e],n=t&15,r=t>>4,a=r<=1?0:n<=1?1:n>=r?3:2,s=o?i[m+e]:y[i[h+e]]|a<<6,C=i[80+e]|i[l+e]<<8,w=i[u+e]|i[d+e]<<8,T=i[f+e]|i[p+e]<<8;c?(b=b+(C>>1^-(C&1))&65535,x=x+(w>>1^-(w&1))&65535,S=S+(T>>1^-(T&1))&65535):(b=C,x=w,S=T),v[2*e]=(b|x<<16)>>>0,v[2*e+1]=(S|s<<16|i[g+e]<<24)>>>0}return{header:r,data:v}}let t=/* @__PURE__ */ new Map;self.onmessage=async n=>{let r=n.data;if(`cancel`in r){t.get(r.cancel)?.abort();return}let i=new AbortController;t.set(r.id,i);let a=performance.now();try{let t=await fetch(r.url,{signal:i.signal,priority:`high`});if(!t.ok)throw Error(`HTTP ${t.status}`);let n=await t.arrayBuffer(),o=Number(t.headers.get(`content-length`))||n.byteLength,s=performance.now(),{header:c,data:l}=e(n),u=performance.now(),d={id:r.id,ok:!0,header:c,data:l,bytes:o,fetchMs:s-a,decodeMs:u-s};self.postMessage(d,[l.buffer])}catch(e){let t={id:r.id,ok:!1,error:String(e),aborted:i.signal.aborted};self.postMessage(t)}finally{t.delete(r.id)}}})();\n//# sourceMappingURL=decode.worker-opj5G7a2.js.map", Lc = typeof self < "u" && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", Ic], { type: "text/javascript;charset=utf-8" });
function Rc(e) {
	let t;
	try {
		if (t = Lc && (self.URL || self.webkitURL).createObjectURL(Lc), !t) throw "";
		let n = new Worker(t, { name: e?.name });
		return n.addEventListener("error", () => {
			(self.URL || self.webkitURL).revokeObjectURL(t);
		}), n;
	} catch {
		return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(Ic), { name: e?.name });
	}
}
// src/tiles.ts
var zc = 5, Bc = 380, Vc = 220, Hc = (e, t, n) => `${e - 1}/${t >> 1}/${n >> 1}`, Uc = class {
	renderer;
	api;
	viewBody;
	tiles = /* @__PURE__ */ new Map();
	wanted = /* @__PURE__ */ new Map();
	hidden = null;
	queue = [];
	inflight = /* @__PURE__ */ new Map();
	jobs = /* @__PURE__ */ new Map();
	failed = /* @__PURE__ */ new Map();
	workers = [];
	load = [];
	nextId = 1;
	timer = 0;
	budgetBytes = 768e6;
	frozen = !1;
	dirty = !0;
	lastChange = 0;
	lastView = 0;
	viewBusy = !1;
	answering = !1;
	bytesReceived = 0;
	tilesReceived = 0;
	decodeMs = 0;
	fetchMs = 0;
	errors = 0;
	last = {
		complete: !0,
		points: 0,
		sse: 0,
		max_points: 0,
		pending: 0,
		elapsed_ms: 0,
		rtt: 0
	};
	zAuto = null;
	onUpdate;
	fadeMs = 750;
	onSelection;
	onDenied;
	paused = !1;
	constructor(e, t, n) {
		this.renderer = e, this.api = t, this.viewBody = n;
		let r = Math.min(4, Math.max(2, Math.floor((navigator.hardwareConcurrency || 4) / 2)));
		for (let e = 0; e < r; e++) {
			let t = new Rc();
			t.onmessage = (t) => this.onResult(e, t.data), this.workers.push(t), this.load.push(0);
		}
		this.timer = window.setInterval(() => this.tick(), 50);
	}
	touch() {
		this.dirty = !0, this.lastChange = performance.now();
	}
	tick() {
		if (this.viewBusy || this.frozen || this.paused) return;
		let e = performance.now();
		if (!(this.dirty && (e - this.lastChange > 90 || e - this.lastView > Vc) || !this.last.complete && e - this.lastView > 600 || e - this.lastView > 4e3)) return;
		let t = this.viewBody();
		t && (this.answering = this.dirty || !this.last.complete, this.dirty = !1, this.viewBusy = !0, this.lastView = e, this.requestView(t).catch((e) => console.warn("view", e)).finally(() => this.viewBusy = this.answering = !1));
	}
	async requestView(e) {
		let t = performance.now(), n = await fetch(this.api("/api/v1/view"), {
			method: "POST",
			body: JSON.stringify(e)
		});
		if (g(n.status)) {
			this.paused = !0, this.onDenied?.(n);
			return;
		}
		if (!n.ok) throw Error(`view: HTTP ${n.status}`);
		let { tiles: r, ...i } = await n.json();
		this.last = {
			...i,
			rtt: performance.now() - t
		}, this.apply(r);
	}
	apply(e) {
		let t = this.hidden;
		t && (e = e.filter((e) => !t(null, [
			e.bbox[0],
			e.bbox[1],
			e.bbox[3],
			e.bbox[4]
		], e.bbox[2]))), this.wanted = new Map(e.map((e) => [e.key, e]));
		for (let t of e) {
			let e = this.tiles.get(t.key);
			e && (e.pointSizeM = t.point_size || 0);
		}
		for (let [e, t] of this.inflight) this.wanted.has(e) || this.workers[t.worker].postMessage({ cancel: t.id });
		let n = performance.now();
		this.queue = e.filter((e) => !this.tiles.has(e.key) && !this.inflight.has(e.key) && (this.failed.get(e.key) ?? 0) < n).sort((e, t) => Number(e.l > 11) - Number(t.l > 11) || t.sse - e.sse), this.updateZ(e), this.onSelection?.(e), this.reconcile(), this.pump();
	}
	updateZ(e) {
		let t = e.filter((e) => e.source === "lidar" || e.l >= 9).slice(0, 48), n = Infinity, r = -Infinity;
		for (let e of t) e.bbox[2] < -80 || e.bbox[5] > 4810 || (n = Math.min(n, e.bbox[2]), r = Math.max(r, e.bbox[5]));
		isFinite(n) && (r = Math.max(r, n + 10), this.zAuto = this.zAuto ? [this.zAuto[0] + (n - this.zAuto[0]) * .5, this.zAuto[1] + (r - this.zAuto[1]) * .5] : [n, r]);
	}
	pump() {
		for (; this.inflight.size < zc && this.queue.length;) {
			let e = this.queue.shift();
			if (this.tiles.has(e.key) || this.inflight.has(e.key) || !this.wanted.has(e.key)) continue;
			let t = 0;
			for (let e = 1; e < this.workers.length; e++) this.load[e] < this.load[t] && (t = e);
			let n = this.nextId++;
			this.load[t]++, this.inflight.set(e.key, {
				id: n,
				worker: t
			}), this.jobs.set(n, e), this.workers[t].postMessage({
				id: n,
				url: this.api(`${e.url}?profile=view`)
			});
		}
	}
	onResult(e, t) {
		this.load[e]--;
		let n = this.jobs.get(t.id);
		if (this.jobs.delete(t.id), n) {
			if (this.inflight.delete(n.key), t.ok) {
				this.bytesReceived += t.bytes, this.tilesReceived++, this.decodeMs = this.decodeMs ? this.decodeMs * .9 + t.decodeMs * .1 : t.decodeMs, this.fetchMs = this.fetchMs ? this.fetchMs * .9 + t.fetchMs * .1 : t.fetchMs;
				let e = t.header, r = performance.now(), i = {
					key: n.key,
					x: n.x,
					y: n.y,
					gpu: e.n ? this.renderer.createTile(t.data) : null,
					h: e,
					min: [...e.min],
					max: [
						e.min[0] + e.ext[0],
						e.min[1] + e.ext[1],
						e.min[2] + e.ext[2]
					],
					pointSizeM: this.wanted.get(n.key)?.point_size ?? n.point_size ?? 0,
					shown: !1,
					shownAt: 0,
					hiddenAt: 0,
					lastUsed: r,
					color: Aa(e.level)
				};
				this.tiles.set(n.key, i), this.failed.delete(n.key), this.reconcile();
			} else t.aborted || (this.errors++, this.failed.set(n.key, performance.now() + 4e3), console.warn(n.key, t.error));
			this.pump();
		}
	}
	reconcile() {
		let e = performance.now(), t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set();
		for (let e of this.wanted.values()) if (!this.tiles.has(e.key)) {
			t.add(e.key);
			for (let t = e.l, r = e.x, i = e.y; t > 0; t--, r >>= 1, i >>= 1) {
				let e = Hc(t, r, i);
				if (n.has(e)) break;
				n.add(e);
			}
		}
		let r = (e) => {
			for (let n = e.h.level, r = e.x, i = e.y; n > 0; n--, r >>= 1, i >>= 1) if (t.has(Hc(n, r, i))) return !0;
			return !1;
		};
		for (let i of this.tiles.values()) {
			let a = this.wanted.has(i.key);
			a && (i.lastUsed = e);
			let o = a || i.shown && t.size > 0 && (n.has(i.key) || r(i));
			o && !i.shown ? i.shownAt = i.hiddenAt && e - i.hiddenAt < Bc ? e - this.fadeMs : e : !o && i.shown && (i.hiddenAt = e), i.shown = o;
		}
		let i = this.renderer.gpuBytes;
		if (i > this.budgetBytes) {
			let t = [...this.tiles.values()].filter((t) => !t.shown && e - t.hiddenAt > Bc).sort((e, t) => e.lastUsed - t.lastUsed);
			for (let e of t) {
				if (i <= this.budgetBytes * .9) break;
				e.gpu && (i -= e.gpu.bytes, this.renderer.destroyTile(e.gpu)), this.tiles.delete(e.key);
			}
		}
		this.onUpdate?.();
	}
	drawList(e, t, n) {
		let r = performance.now(), i = [], a = [], s = !1, c = 0;
		for (let l of this.tiles.values()) {
			let u = l.shown ? 1 : 1 - (r - l.hiddenAt) / Bc;
			if (u <= 0) continue;
			let d = [
				l.min[0] - e[0],
				l.min[1] - e[1],
				l.min[2] - e[2]
			], f = [
				l.max[0] - e[0],
				l.max[1] - e[1],
				l.max[2] - e[2]
			];
			if (!o(t, d, f) || this.hidden?.(e, [
				l.min[0],
				l.min[1],
				l.max[0],
				l.max[1]
			], l.min[2]) || (n && a.push({
				min: d,
				size: [
					l.max[0] - l.min[0],
					l.max[1] - l.min[1],
					l.max[2] - l.min[2]
				],
				color: [...l.color, 1]
			}), !l.gpu)) continue;
			let p = this.fadeMs > 0 ? Math.min(1, (r - l.shownAt) / this.fadeMs) : 1;
			(p < 1 || u < 1) && (s = !0);
			let m = Math.max(d[0], 0, -f[0]), h = Math.max(d[1], 0, -f[1]), g = Math.max(d[2], 0, -f[2]);
			c += l.h.n, i.push({
				dist: m * m + h * h + g * g,
				d: {
					gpu: l.gpu,
					n: l.h.n,
					offset: d,
					step: l.h.step,
					minZ: l.h.min[2],
					pointSizeM: l.pointSizeM,
					color: l.color,
					fade: p,
					alpha: u
				}
			});
		}
		return i.sort((e, t) => e.dist - t.dist), {
			draws: i.map((e) => e.d),
			boxes: a,
			animating: s,
			points: c
		};
	}
	get busy() {
		return this.inflight.size > 0 || this.queue.length > 0 || !this.last.complete;
	}
	progress(e, t = performance.now()) {
		let n = 0, r = 0;
		for (let e of this.wanted.keys()) this.tiles.has(e) ? n++ : (this.failed.get(e) ?? 0) > t && !this.inflight.has(e) && r++;
		let i = !this.frozen && (this.dirty || this.answering || !this.last.complete) ? 1 : 0;
		return e.wanted = this.wanted.size + i, e.loaded = n, e.failed = r, e.bytes = this.bytesReceived, e;
	}
	get queued() {
		return this.queue.length;
	}
	get downloading() {
		return this.inflight.size;
	}
	stats() {
		let e = 0, t = 0, n = /* @__PURE__ */ new Set();
		for (let r of this.tiles.values()) r.shown && (e++, t += r.h.n, n.add(r.h.level));
		let r = [...n].sort((e, t) => e - t);
		return {
			shown: e,
			cached: this.tiles.size - e,
			shownPts: t,
			levels: r
		};
	}
	tileAt(e, t) {
		let n = null;
		for (let r of this.tiles.values()) !r.shown || e < r.min[0] || e > r.max[0] || t < r.min[1] || t > r.max[1] || (!n || r.h.level > n.h.level) && (n = r);
		return n && {
			key: n.key,
			level: n.h.level,
			zmin: n.min[2],
			zmax: n.max[2]
		};
	}
	waitsAt(e, t) {
		let n = !1, r = !1;
		for (let i of this.wanted.values()) e < i.bbox[0] || e > i.bbox[3] || t < i.bbox[1] || t > i.bbox[4] || (n = !0, this.tiles.has(i.key) || (r = !0));
		return n ? r && !this.tileAt(e, t) : null;
	}
	destroy() {
		clearInterval(this.timer), this.frozen = !0;
		for (let e of this.workers) e.terminate();
		this.workers = [], this.queue = [], this.inflight.clear(), this.jobs.clear();
		for (let e of this.tiles.values()) e.gpu && this.renderer.destroyTile(e.gpu);
		this.tiles.clear();
	}
	clearAll() {
		for (let e of this.tiles.values()) e.gpu && this.renderer.destroyTile(e.gpu);
		this.tiles.clear(), this.touch();
	}
}, Wc = 3, Gc = 4e-4, Kc = {
	K: .25,
	C0: .5,
	VMAX: 3,
	SMIN: .05,
	DMAX: 5
}, qc = .15, Jc = Y("#a8a49c"), Yc = .05, Xc = 33, Zc = 14, Qc = 15e3, $c = 36e6, el = {
	png: "image/png",
	jpeg: "image/jpeg",
	webp: "image/webp"
}, tl = {
	pos: [
		125950,
		6798290,
		330
	],
	heading: -58 * n,
	pitch: -17 * n
}, nl = {
	dark: {
		zenith: [
			.03,
			.05,
			.065
		],
		horizon: [
			.15,
			.2,
			.235
		],
		ground: .55,
		flat: .5
	},
	light: {
		zenith: [
			.62,
			.72,
			.8
		],
		horizon: [
			.9,
			.93,
			.945
		],
		ground: .9,
		flat: 1
	}
}, rl = /* @__PURE__ */ new Set([
	"quality",
	"targetFps",
	"renderScale",
	"adaptive",
	"maxDpr",
	"antialias",
	"budgetMB",
	"showBoxes",
	"freezeLod",
	"capture"
]), il = [
	"buildings",
	"vegetation",
	"terrain",
	"roads",
	"water",
	"post"
], al = [
	"points",
	"terrain",
	"buildings",
	"vegetation",
	"roads",
	"imagery",
	"water"
], ol = 100, sl = 200, cl = 2e3, ll = 4e3, ul = .5, dl = .25, fl = class extends Error {}, pl = class extends Error {
	progress;
	constructor(e) {
		super(`douar: incomplete view (${e.loaded} of ${e.wanted} tiles, ${e.failed} failed${e.idle ? "" : ", not idle"})`), this.progress = e, this.name = "IncompleteImageError";
	}
}, ml = class i {
	canvas;
	renderer;
	camera = new c();
	controls;
	tiles;
	ortho;
	meshes;
	labels;
	routeLayer = new cn();
	api;
	settings;
	hover = null;
	center = null;
	continuous = !1;
	device;
	theme;
	ownCanvas;
	listeners = /* @__PURE__ */ new Map();
	abort = new AbortController();
	observer;
	raf = 0;
	removed = !1;
	denied = null;
	dirty = !0;
	animating = !1;
	dpr = 1;
	cssW = 1;
	cssH = 1;
	dynScale = 1;
	lastMove = 0;
	prev = performance.now();
	viewProj = /* @__PURE__ */ new Float64Array(16);
	mouse = {
		x: -1,
		y: -1,
		moved: !1,
		inside: !1
	};
	hoverPending = !1;
	centerPending = !1;
	lastCenter = 0;
	frames = 0;
	fpsT = performance.now();
	perf = {
		fps: 0,
		frameMs: 0,
		scale: 1,
		points: 0,
		draws: 0
	};
	governor;
	lastDrawn = 0;
	pointsOn = !0;
	look = null;
	prog = gl();
	progAt = 0;
	coldAt = 0;
	coldSeenAt = -Infinity;
	cold = !1;
	loader = null;
	progSent = "";
	wasIdle = !1;
	waterLook = null;
	shaderAnimated = !1;
	shaderPreset = null;
	style = null;
	presetUndo = [];
	onScreen = !0;
	screenWatch = null;
	lastAnim = 0;
	clock = null;
	data;
	models;
	maxBounds = null;
	pageLabelsGen = 0;
	static supported() {
		return typeof navigator < "u" && "gpu" in navigator;
	}
	static async create(e) {
		let t = typeof e.container == "string" ? document.getElementById(e.container) : e.container;
		if (!t) throw Error(`douar: container "${String(e.container)}" not found`);
		let n, r = !(t instanceof HTMLCanvasElement);
		t instanceof HTMLCanvasElement ? n = t : (n = document.createElement("canvas"), n.style.cssText = "display:block;width:100%;height:100%;touch-action:none;outline:none", t.append(n));
		let a = new st(n);
		try {
			await a.init();
		} catch (e) {
			throw r && n.remove(), new fl(e.message);
		}
		return new i(n, r, a, e);
	}
	constructor(e, t, n, r) {
		this.canvas = e, this.ownCanvas = t, this.renderer = n, this.api = v(r.apiUrl, r.accessKey);
		let i = typeof r.style == "string" ? mc[r.style] : r.style;
		this.settings = {
			...B,
			...i?.settings,
			...r.settings
		}, this.theme = r.theme ?? "dark";
		let a = this.settings;
		this.device = Dc(n.adapterMeta), this.governor = new Fc(this.device.step), n.onLost = (e) => this.emit("lost", e), n.pipelines.onReady = () => this.dirty = !0, n.setRamp(Ta(a.ramp)), n.setClasses(ka(this.hiddenClasses())), this.controls = new x(this.camera, e, (e, t) => {
			let n = this.hover;
			return n && Math.hypot(n.sx - e, n.sy - t) < 6 && performance.now() - n.at < 600 ? n.pos : null;
		}, r.keyboard ?? !0), this.controls.onTap = (e, t) => {
			this.listeners.get("click")?.size && this.pick(e, t).then((e) => !this.removed && this.emit("click", e));
		}, this.setInteractive(r.interactive ?? !0), this.controls.wheelZoom = r.scrollZoom ?? !0, this.controls.onChange = () => {
			this.lastMove = performance.now(), this.tiles.touch(), this.dirty = !0, this.emit("move", void 0);
		}, this.tiles = new Uc(n, this.api, () => this.viewBody()), this.tiles.onUpdate = () => this.dirty = !0, this.tiles.hidden = (e, t, n) => this.meshes.inFog(e ?? this.camera.pos, t, n), this.tiles.onDenied = (e) => void _(e).then((e) => this.deny(e)), this.tiles.budgetBytes = this.budgetMB() * 1e6, this.tiles.frozen = a.freezeLod, this.tiles.fadeMs = this.appearMs(), this.meshes = new bs(n, this.api), this.meshes.pauseWhenFast = !a.capture, this.meshes.onUpdate = () => this.dirty = !0, this.meshes.onDenied = () => this.deny({
			code: "payment_required",
			message: "solde épuisé : ajoutez des fonds"
		}), this.meshes.features.setStyle(a), this.applyLayers(), this.applyWater(), this.data = new Xi(n, {
			invalidate: () => this.dirty = !0,
			groundZ: () => this.controls.groundZ
		}), this.models = new ea(() => n.models, {
			invalidate: () => this.dirty = !0,
			ground: (e, t) => this.meshes.groundAt(e, t),
			groundZ: () => this.controls.groundZ
		}), this.labels = new jt(this.api), this.labels.onUpdate = () => this.dirty = !0, this.labels.setStyle(a, Math.min(devicePixelRatio || 1, a.maxDpr)), this.ortho = new Sa(n, this.api), this.ortho.onChange = () => this.dirty = !0, this.ortho.enabled = a.colorMode === "ortho" || a.colorMode === "carte", this.ortho.source = a.colorMode === "carte" ? "carte" : "photo", this.ortho.hd = a.orthoHd, this.ortho.noShadows = a.orthoNoShadows;
		let o = this.abort.signal;
		e.addEventListener("pointermove", (e) => {
			this.mouse.x = e.offsetX, this.mouse.y = e.offsetY, this.mouse.moved = !0, this.mouse.inside = !0;
		}, { signal: o }), document.addEventListener("visibilitychange", () => {
			this.lastDrawn = 0, this.governor.reset();
		}, { signal: o }), e.addEventListener("pointerleave", () => {
			this.mouse.inside = !1, this.setHover(null);
		}, { signal: o }), this.camera.set(tl), this.controls.goal = this.camera.state, this.jumpTo(r), this.observer = new ResizeObserver(() => this.resize()), this.observer.observe(e), typeof IntersectionObserver < "u" && (this.screenWatch = new IntersectionObserver((e) => this.onScreen = e[e.length - 1].isIntersecting), this.screenWatch.observe(e)), this.resize(), this.updateFocus(), this.raf = requestAnimationFrame((e) => this.loop(e)), (r.style || r.shaderPreset || r.shaders) && this.initialShaders(r);
		let s = this.meshes;
		n.warm({
			points: this.pointsOn,
			terrain: s.terrainOn,
			buildings: s.buildingsOn,
			vegetation: s.vegetationOn,
			roads: s.roadsOn,
			water: s.waterOn,
			antialias: a.antialias !== "none"
		}), r.loader !== !1 && (this.loader = en(this, typeof r.loader == "object" ? r.loader : {}), this.loader.setTheme(this.theme)), this.countLoad();
	}
	async countLoad() {
		try {
			let e = await fetch(this.api("/api/v1/load"), {
				method: "POST",
				keepalive: !0
			});
			return g(e.status) ? (this.deny(await _(e)), !1) : e.ok;
		} catch {
			return !1;
		}
	}
	deny(e) {
		if (this.removed) return;
		this.tiles.paused = !0;
		let t = !this.denied;
		(!this.denied || !this.denied.url && e.url) && (this.denied = e), t && this.emit("error", e);
	}
	get accessError() {
		return this.denied;
	}
	async retry() {
		if (!this.denied) return !0;
		let e = this.denied;
		this.denied = null;
		let t = await this.countLoad();
		return t ? (this.tiles.paused = !1, this.tiles.touch(), this.dirty = !0) : this.denied ||= e, t;
	}
	async initialShaders(e) {
		let t = e.style ? await this.setStyle(e.style) : [];
		e.style && e.settings && this.set(e.settings), e.shaderPreset && t.push(...await this.setShaderPreset(e.shaderPreset));
		for (let n of il) {
			let r = e.shaders?.[n];
			r && t.push(...await this.applyShader(n, r));
		}
		for (let e of t) console.warn(`douar: shader, line ${e.line}: ${e.message}`);
	}
	setInteractive(e) {
		this.controls.setEnabled(e), this.ownCanvas && (this.canvas.style.touchAction = e ? "none" : "auto");
	}
	get interactive() {
		return this.controls.enabled;
	}
	on(e, t) {
		let n = this.listeners.get(e);
		return n || this.listeners.set(e, n = /* @__PURE__ */ new Set()), n.add(t), this;
	}
	off(e, t) {
		return this.listeners.get(e)?.delete(t), this;
	}
	emit(e, t) {
		let n = this.listeners.get(e);
		if (n) for (let e of [...n]) e(t);
	}
	set(e) {
		let t = this.settings, n = Object.keys(e).filter((n) => e[n] !== void 0 && JSON.stringify(t[n]) !== JSON.stringify(e[n]));
		if (!n.length) return;
		for (let r of n) t[r] = structuredClone(e[r]);
		let r = (e) => n.includes(e);
		this.look = null, this.waterLook = null, (r("water") || r("waterRadius")) && this.applyWater(), r("ramp") && this.renderer.setRamp(Ta(t.ramp));
		let i = r("terrain") || r("buildings") || r("vegetation") || r("buildingsRadius") || r("vegetationRadius");
		(r("hiddenClasses") || i) && this.renderer.setClasses(ka(this.hiddenClasses())), (i || r("roads") || r("roadsRadius") || r("roadFit") || r("distanceFog") || r("fogDistance") || r("viewDistance") || r("viewHeight")) && this.applyLayers(), r("capture") && (this.meshes.pauseWhenFast = !t.capture), (r("quality") || r("capture")) && (this.governor.reset(), this.tiles.touch(), this.resize()), r("freezeLod") && (this.tiles.frozen = t.freezeLod || !this.pointsOn, this.tiles.touch()), (r("budgetMB") || r("quality") || r("capture")) && (this.tiles.budgetBytes = this.budgetMB() * 1e6, this.tiles.reconcile()), (r("colorMode") || r("orthoHd") || r("orthoNoShadows")) && (this.ortho.noShadows = t.orthoNoShadows, this.ortho.enabled = t.colorMode === "ortho" || t.colorMode === "carte", this.ortho.source = t.colorMode === "carte" ? "carte" : "photo", this.ortho.hd = t.orthoHd, this.ortho.pump(), this.ortho.pumpHd()), r("maxDpr") && this.resize(), (r("appearFx") || r("appearMs") || r("capture")) && (this.tiles.fadeMs = this.appearMs()), (r("buildingColorBy") || r("buildingHideLight") || r("buildingHiddenUsages") || r("buildingHighlightColor")) && this.meshes.features.setStyle(t), (n.some((e) => e.startsWith("label")) || r("maxDpr")) && this.labels.setStyle(t, this.dpr), this.dirty = !0, this.emit("settings", n), (r("quality") || r("capture")) && this.emit("quality", this.quality);
	}
	statesOf(e) {
		let t = this.meshes;
		return e === "buildings" ? t.features : e === "roads" ? t.roadFeatures : e === "vegetation" ? t.treeFeatures : null;
	}
	setFeatureState(e, t, n) {
		if (typeof e == "object") return this.data.setFeatureState(e, t);
		let r = this.statesOf(e)?.setState(t, n) ?? !1;
		return this.dirty = !0, r;
	}
	removeFeatureState(e, t, n) {
		if (typeof e == "object") return this.data.removeFeatureState(e, t);
		this.statesOf(e)?.removeState(t, n), this.dirty = !0;
	}
	getFeatureState(e, t) {
		return typeof e == "object" ? this.data.getFeatureState(e) : t === void 0 ? {} : this.statesOf(e)?.getState(t) ?? {};
	}
	getFeature(e, t) {
		let n = this.meshes;
		switch (e) {
			case "buildings": return n.features.get(t);
			case "roads": return n.roadFeatures.get(t);
			case "vegetation": return n.treeFeatures.get(t);
			case "water": {
				let e = n.waterObject(t);
				return e && Rn(e);
			}
			case "labels": return this.labels.get(t);
			default: return null;
		}
	}
	roadFilter() {
		let e = this.settings, n = 0;
		for (let t of e.roadNatures ?? []) dn[t] && (n |= 1 << dn[t] - 1);
		return {
			natures: n,
			maxImportance: Math.round(t(Number.isFinite(e.roadMaxImportance) ? e.roadMaxImportance : 6, 1, 6)),
			tunnels: !!e.roadTunnels
		};
	}
	addModel(e, t) {
		return this.models.add(e, t);
	}
	getModel(e) {
		return this.models.get(e);
	}
	getModelIds() {
		return this.models.ids();
	}
	removeModel(e) {
		return this.models.remove(e), this;
	}
	groundHeight(e, t) {
		return this.meshes.groundAt(e, t);
	}
	addSource(e, t) {
		return this.data.addSource(e, t), this;
	}
	getSource(e) {
		return this.data.getSource(e);
	}
	removeSource(e) {
		return this.data.removeSource(e), this;
	}
	async addFile(e, t, n = {}) {
		let r = n.color ?? "#e11d48";
		this.data.addSource(e, {
			type: "geojson",
			format: n.format,
			crs: n.crs,
			promoteId: n.promoteId
		});
		let i = this.data.getSource(e);
		try {
			await i.setData(t);
		} catch (t) {
			throw this.data.removeSource(e), t;
		}
		let a = (e, t) => [
			"coalesce",
			["get", e],
			t
		], o = [
			{
				id: `${e}-fill`,
				type: "fill",
				source: e,
				paint: {
					"fill-color": a("fill", r),
					"fill-opacity": a("fill-opacity", .25)
				}
			},
			{
				id: `${e}-line`,
				type: "line",
				source: e,
				paint: {
					"line-color": a("stroke", r),
					"line-width": a("stroke-width", 4),
					"line-opacity": a("stroke-opacity", 1)
				}
			},
			{
				id: `${e}-circle`,
				type: "circle",
				source: e,
				paint: {
					"circle-radius": 6,
					"circle-color": a("marker-color", r),
					"circle-stroke-width": 2,
					"circle-stroke-color": "#ffffff"
				}
			}
		];
		for (let e of o) this.data.addLayer(e, n.beforeId);
		return n.fit !== !1 && await this.fitSource(e, { duration: n.duration }), i;
	}
	removeFile(e) {
		for (let t of [
			"fill",
			"line",
			"circle"
		]) this.data.removeLayer(`${e}-${t}`);
		return this.data.getSource(e) && this.data.removeSource(e), this;
	}
	getSourceBounds(e) {
		let t = this.data.bboxOf(e);
		if (!t) return null;
		let n = [
			H(t[0], t[1]),
			H(t[2], t[1]),
			H(t[0], t[3]),
			H(t[2], t[3])
		];
		return [
			Math.min(...n.map((e) => e[0])),
			Math.min(...n.map((e) => e[1])),
			Math.max(...n.map((e) => e[0])),
			Math.max(...n.map((e) => e[1]))
		];
	}
	async fitSource(e, t = {}) {
		let n = this.data.bboxOf(e);
		n && await this.fitBox(n, NaN, t);
	}
	addLayer(e, t) {
		return this.data.addLayer(e, t), this;
	}
	getLayer(e) {
		return this.data.getLayer(e);
	}
	getLayerIds() {
		return this.data.layerIds();
	}
	removeLayer(e) {
		return this.data.removeLayer(e), this;
	}
	moveLayer(e, t) {
		return this.data.moveLayer(e, t), this;
	}
	setPaintProperty(e, t, n) {
		return this.data.setPaintProperty(e, t, n), this;
	}
	getPaintProperty(e, t) {
		return this.data.getPaintProperty(e, t);
	}
	setLayoutProperty(e, t, n) {
		return this.data.setLayoutProperty(e, t, n), this;
	}
	getLayoutProperty(e, t) {
		return this.data.getLayoutProperty(e, t);
	}
	setFilter(e, t) {
		return this.data.setFilter(e, t), this;
	}
	getFilter(e) {
		return this.data.getFilter(e);
	}
	async fitBounds(e, n = {}) {
		let r = Sl(e), i = n.elevation;
		if (i === void 0) {
			let e = H((r[0] + r[2]) / 2, (r[1] + r[3]) / 2);
			if (i = await this.queryElevation(e[0], e[1]).catch(() => this.controls.groundZ), this.removed) return;
		}
		let a = this.fitView(r, Number.isFinite(i) ? i : this.controls.groundZ, n);
		if (n.duration === 0) {
			this.controls.stop(), this.controls.constrain(a), this.camera.set(a), this.controls.goal = this.camera.state, this.lastMove = performance.now(), this.tiles.touch(), this.dirty = !0, this.emit("move", void 0);
			return;
		}
		let o = Math.hypot(a.pos[0] - this.camera.pos[0], a.pos[1] - this.camera.pos[1]);
		this.controls.animate(a, n.duration ?? t(900 + Math.log2(1 + o / 100) * 220, 900, 3200)), await new Promise((e) => {
			let t = () => this.removed || !this.controls.flying ? e() : requestAnimationFrame(t);
			requestAnimationFrame(t);
		});
	}
	fitView([r, i, a, o], s, c) {
		let u = typeof c.padding == "number" || c.padding === void 0 ? {
			top: c.padding ?? 40,
			right: c.padding ?? 40,
			bottom: c.padding ?? 40,
			left: c.padding ?? 40
		} : {
			top: c.padding.top ?? 0,
			right: c.padding.right ?? 0,
			bottom: c.padding.bottom ?? 0,
			left: c.padding.left ?? 0
		}, d = this.cssW, f = this.cssH, p = -1 + 2 * u.left / d, m = Math.max(p + .2, 1 - 2 * u.right / d), h = -1 + 2 * u.bottom / f, g = Math.max(h + .2, 1 - 2 * u.top / f), _ = (c.bearing ?? 0) * n, v = t(c.pitch ?? -55, -89.5, -5) * n, { fwd: y, right: b, up: x } = l(_, v), S = Math.tan(this.camera.fovY / 2), C = d / f * S, w = [
			[
				r,
				i,
				s
			],
			[
				a,
				i,
				s
			],
			[
				r,
				o,
				s
			],
			[
				a,
				o,
				s
			]
		], T = (t, n) => {
			let r = e.sub(t, e.scale(y, n)), i = Infinity, a = -Infinity, o = Infinity, s = -Infinity;
			for (let t of w) {
				let n = e.sub(t, r), c = e.dot(n, y);
				if (c <= .001) return null;
				let l = e.dot(n, b) / (c * C), u = e.dot(n, x) / (c * S);
				i = Math.min(i, l), a = Math.max(a, l), o = Math.min(o, u), s = Math.max(s, u);
			}
			return {
				nx0: i,
				nx1: a,
				ny0: o,
				ny1: s
			};
		}, E = [
			(r + a) / 2,
			(i + o) / 2,
			s
		], D = Math.sin(_), O = Math.cos(_), k = 500;
		for (let e = 0; e < 6; e++) {
			let e = 20, t = 5e6;
			for (let n = 0; n < 40; n++) {
				let n = Math.sqrt(e * t), r = T(E, n);
				r && r.nx1 - r.nx0 <= m - p && r.ny1 - r.ny0 <= g - h ? t = n : e = n;
			}
			k = t;
			let n = T(E, k);
			if (!n) break;
			let r = (n.nx0 + n.nx1) / 2 - (p + m) / 2, i = (n.ny0 + n.ny1) / 2 - (h + g) / 2;
			if (Math.abs(r) < .001 && Math.abs(i) < .001) break;
			let a = i * k * S / Math.max(.15, -Math.sin(v));
			E[0] += b[0] * r * k * C + D * a, E[1] += b[1] * r * k * C + O * a;
		}
		return {
			pos: e.sub(E, e.scale(y, k)),
			heading: _,
			pitch: v
		};
	}
	setMaxBounds(e, t = {}) {
		if (!e) return this.controls.bounds = null, this.maxBounds = null, this;
		let n = Sl(e), r = t.maxHeight ?? 1.5 * Math.max(n[2] - n[0], n[3] - n[1]);
		return this.controls.bounds = {
			box: n,
			height: Math.max(20, r)
		}, this.maxBounds = [...e], this.controls.flying || (this.controls.constrain(this.controls.goal), this.dirty = !0), this;
	}
	getMaxBounds() {
		return this.maxBounds && [...this.maxBounds];
	}
	setMask(e, t = {}) {
		return this.data.setMask(e, t.crs, t), this;
	}
	setMaskStyle(e) {
		return this.data.setMaskStyle(e), this;
	}
	getMaskStyle() {
		return this.data.getMaskStyle();
	}
	setPageLabels(e, n = {}) {
		let r = ++this.pageLabelsGen, i = {
			size: t(n.size ?? 13, 6, 48),
			color: n.color ?? "",
			haloColor: n.haloColor ?? "",
			bold: n.bold ?? !0
		}, a = (e ?? []).map((e) => {
			let [t, n] = or(e.position[0], e.position[1]), r = Math.max(0, e.room ?? 0);
			return {
				text: String(e.text ?? ""),
				x: t,
				y: n,
				z: e.position[2] ?? NaN,
				room: r,
				rank: e.rank ?? -r
			};
		});
		this.labels.setPage(a, i);
		let o = a.map((e, t) => Number.isFinite(e.z) ? -1 : t).filter((e) => e >= 0);
		return o.length && bl(o.map((e) => H(a[e].x, a[e].y))).then((e) => {
			r !== this.pageLabelsGen || this.removed || (o.forEach((t, n) => a[t].z = e[n]), this.labels.setPage(a, i));
		}), this;
	}
	dataRange() {
		let e = this.pointsOn ? this.tiles.zAuto : null, t = this.meshes.zAuto, n = Math.min(e?.[0] ?? Infinity, t?.[0] ?? Infinity), r = Math.max(e?.[1] ?? -Infinity, t?.[1] ?? -Infinity);
		Number.isFinite(n) && Number.isFinite(r) || (n = this.controls.groundZ - 50, r = this.controls.groundZ + 150);
		let i = Math.max(25, (r - n) * .5);
		return [n - i, r + i];
	}
	dataHit(e, t, n, r) {
		if (this.data.empty) return e;
		let { fwd: i } = this.camera.basis(), a = this.camera.pos, o = this.data.pick({
			sx: n,
			sy: r,
			pos: e?.pos ?? null,
			cls: e?.cls ?? 0,
			depth: e ? t : 0,
			projScale: this.camera.projScale(this.cssH),
			project: (e) => {
				let t = this.project(e);
				return t && [
					t[0],
					t[1],
					(e[0] - a[0]) * i[0] + (e[1] - a[1]) * i[1] + (e[2] - a[2]) * i[2]
				];
			}
		});
		if (!o) return e;
		if (e) e.geojson = o.hit, e.geojsonFeatures = o.hits;
		else if (o.pos) {
			let t = o.pos;
			e = {
				pos: t,
				lngLat: H(t[0], t[1]),
				cls: 0,
				attr: 0,
				sx: n,
				sy: r,
				at: performance.now(),
				features: [],
				geojson: o.hit,
				geojsonFeatures: o.hits
			};
		}
		return e;
	}
	hiddenClasses() {
		let e = this.settings, t = new Set(e.hiddenClasses);
		for (let n of [
			"terrain",
			"buildings",
			"vegetation"
		]) if (e[n] !== "points") for (let e of fn[n]) t.add(e);
		return [...t];
	}
	applyLayers() {
		let e = this.settings, t = this.meshes, n = e.terrain === "mesh", r = e.buildings === "mesh", i = e.vegetation === "mesh";
		t.terrainOn && !n && t.clear("terrain"), t.buildingsOn && !r && t.clear("buildings"), t.vegetationOn && !i && t.clear("vegetation"), t.terrainOn = n, t.buildingsOn = r, t.vegetationOn = i, t.buildingsRadius = e.buildingsRadius > 0 ? e.buildingsRadius : this.viewDistance(), t.vegetationRadius = e.vegetationRadius;
		let a = e.roads === "mesh";
		t.roadsOn && (!a || t.roadFit !== e.roadFit) && t.clear("roads"), t.roadsOn = a, t.roadFit = e.roadFit, t.roadsRadius = e.roadsRadius, t.fogEnd = e.distanceFog ? this.viewDistance() : 0, t.fogHeight = $(e.viewHeight, 0, 100, B.viewHeight);
		let o = e.terrain === "points" || e.buildings === "points" || e.vegetation === "points";
		this.pointsOn && !o && this.tiles.clearAll(), this.pointsOn = o, this.tiles.frozen = e.freezeLod || !o, this.tiles.touch(), this.dirty = !0;
	}
	viewDistance() {
		let e = this.settings;
		return $(e.fogDistance > 0 ? e.fogDistance : e.viewDistance, 300, 5e4, B.viewDistance);
	}
	applyWater() {
		let e = this.settings, t = this.meshes, n = e.water === "mesh";
		t.waterOn && !n && t.clear("water"), t.waterOn = n, t.waterRadius = $(e.waterRadius, 250, 1e4, B.waterRadius), this.dirty = !0;
	}
	waterFilter() {
		let e = this.settings;
		return +!!e.waterIntermittent | (e.waterStreams ? 2 : 0) | (e.waterSea ? 4 : 0);
	}
	waterStyle(e) {
		let t = this.settings, n = this.waterLook;
		if (!n) {
			let e = Y(t.waterColor, Y(B.waterColor));
			if (t.waterColors !== "custom") {
				let n = t.colorMode;
				n === "carte" ? e = vl(hl(t.carteTheme, "eau")) : n === "classification" && (e = vl(Da.find((e) => e.code === 9).color));
			}
			n = this.waterLook = {
				color: e,
				opacity: $(t.waterOpacity, .2, 1, 1),
				pull: [
					0,
					0,
					0,
					Yc
				],
				filter: this.waterFilter()
			};
		}
		return n.pull[0] = t.terrain === "mesh" ? 0 : .03, n.pull[1] = e, n.pull[2] = t.terrain === "mesh" ? 0 : qc, n;
	}
	animDue(e) {
		return !this.shaderAnimated || !this.onScreen || e - this.lastAnim < Xc ? !1 : (this.lastAnim = e, !0);
	}
	async setShader(e, t) {
		return this.shaderPreset = null, this.applyShader(e, t);
	}
	async applyShader(e, t) {
		let n = await this.renderer.setShader(e, t);
		return this.removed || (this.shaderAnimated = il.some((e) => /\btime\b/.test(this.renderer.getShader(e) ?? "")), this.dirty = !0), n;
	}
	async setShaderPreset(e) {
		let t = e ? Tc[e].layers : {}, n = {};
		for (let [e, t, r] of this.presetUndo) this.settings[e] === r && (n[e] = t);
		this.presetUndo = [];
		let r = e ? Tc[e].settings : void 0;
		for (let e of Object.keys(r ?? {})) {
			let t = e in n ? n[e] : this.settings[e];
			t !== r[e] && this.presetUndo.push([
				e,
				t,
				r[e]
			]);
		}
		this.set({
			...n,
			...r
		});
		let i = await Promise.all(il.map((e) => this.applyShader(e, t[e] ?? null)));
		return this.shaderPreset = e, i.flat();
	}
	async setStyle(e) {
		let t = typeof e == "string" ? mc[e] : e, n = Object.fromEntries(Object.keys(B).filter((e) => !rl.has(e)).map((e) => [e, B[e]]));
		this.presetUndo = [], this.set({
			...n,
			...t?.settings
		});
		let r = await Promise.all(il.map((e) => this.applyShader(e, t?.shaders?.[e] ?? null)));
		return this.shaderPreset = null, this.style = typeof e == "string" ? e : null, r.flat();
	}
	getStyle() {
		return this.style;
	}
	getShaderPreset() {
		return this.shaderPreset;
	}
	getShader(e) {
		return this.renderer.getShader(e);
	}
	paletteFor = null;
	palette = new Float32Array(mn.length * 4);
	cartePalette(e) {
		return e !== this.paletteFor && (mn.forEach((t, n) => this.palette.set([...vl(hl(e, t)), 1], n * 4)), this.paletteFor = e), this.palette;
	}
	buildingStyle() {
		let t = this.settings, n = t.colorMode;
		if (t.buildingColors === "custom") {
			let e = $(t.buildingPhoto, 0, 1, 0);
			return {
				mode: +(n === "ortho" && e > 0),
				roof: Y(t.buildingRoofColor, Y(B.buildingRoofColor)),
				wall: Y(t.buildingWallColor, Y(B.buildingWallColor)),
				photo: e
			};
		}
		if (n === "ortho") return {
			mode: 1,
			roof: [
				.62,
				.6,
				.58
			],
			wall: [
				.86,
				.84,
				.8
			]
		};
		if (n === "carte") {
			let n = vl(hl(t.carteTheme, "batiment"));
			return {
				mode: 0,
				roof: n,
				wall: e.scale(n, .86)
			};
		}
		if (n === "classification") {
			let t = Da.find((e) => e.code === 6).color, n = [
				1,
				3,
				5
			].map((e) => parseInt(t.slice(e, e + 2), 16) / 255);
			return {
				mode: 0,
				roof: n,
				wall: e.scale(n, .85)
			};
		}
		return {
			mode: 0,
			roof: [
				.74,
				.71,
				.68
			],
			wall: [
				.9,
				.88,
				.85
			]
		};
	}
	treeStyle() {
		let e = this.settings, t = e.colorMode;
		if (e.treeColors === "custom") {
			let n = $(e.treePhoto, 0, 1, 0);
			return {
				mode: +(t === "ortho" && n > 0),
				crown: Y(e.treeBroadleafColor, Y(B.treeBroadleafColor)),
				trunk: Y(e.treeTrunkColor, Y(B.treeTrunkColor)),
				photo: n
			};
		}
		let n = [
			.36,
			.29,
			.22
		];
		if (t === "ortho") return {
			mode: 1,
			crown: [
				.3,
				.42,
				.24
			],
			trunk: n
		};
		if (t === "carte") return {
			mode: 0,
			crown: vl(hl(e.carteTheme, "feuillu")),
			trunk: n
		};
		if (t === "classification") {
			let e = Da.find((e) => e.code === 5).color;
			return {
				mode: 0,
				crown: [
					1,
					3,
					5
				].map((t) => parseInt(e.slice(t, t + 2), 16) / 255),
				trunk: n
			};
		}
		return {
			mode: 0,
			crown: [
				.36,
				.5,
				.28
			],
			trunk: n
		};
	}
	lod1Look() {
		if (this.look) return this.look;
		let e = this.settings, t = B, n = /* @__PURE__ */ new Float32Array(32), r = (e, t) => Y(e, Y(t));
		return n.set(r(e.terrainColor, t.terrainColor), 0), n[3] = +(e.terrainColors === "custom" && e.terrain === "mesh"), n[4] = $(e.terrainShading, 0, 1, 1), n.set([
			$(e.buildingHeightScale, .1, 10, 1),
			$(e.buildingMinHeight, 0, 1e3, 0),
			$(e.buildingShading, 0, 1, 1),
			$(e.buildingOpacity, .2, 1, 1)
		], 8), n.set([
			$(e.treeScale, .25, 4, 1),
			$(e.treeMinHeight, 0, 100, 0),
			$(e.treeDensity, 0, 1, 1),
			$(e.treeShading, 0, 1, 1)
		], 12), n[16] = $(e.treeOpacity, .2, 1, 1), n[17] = +(e.treeColors === "custom"), n.set(r(e.treeConiferColor, t.treeConiferColor), 20), n.set(r(e.treeShrubColor, t.treeShrubColor), 24), n.set([...r(e.highlightColor, t.highlightColor), .6], 28), this.meshes.buildingsHeightScale = n[8], this.meshes.treeScale = n[12], this.look = {
			buildings: this.buildingStyle(),
			trees: this.treeStyle(),
			fx: n
		};
	}
	roadStyle(e) {
		let n = this.settings, r = n.terrain === "mesh", i = 0;
		for (let e of n.roadNatures ?? []) dn[e] && (i |= 1 << dn[e] - 1);
		let a = (e, n = 0, r = 1) => t(Number.isFinite(e) ? e : r, n, r);
		return {
			asphalt: Y(n.roadColor, Y(B.roadColor)),
			photo: a(n.roadPhoto),
			stone: Jc,
			wear: a(n.roadWear),
			marking: Y(n.markingColor, Y(B.markingColor)),
			opacity: a(n.roadOpacity, .2, 1),
			natures: i,
			flags: (n.roadBridges ? 2 : 0) | (n.roadTunnels ? 4 : 0) | (n.terrain === "mesh" ? 8 : 0) | (n.colorMode === "carte" ? 16 : 0),
			maxImportance: Math.round(a(n.roadMaxImportance, 1, 6)),
			markings: n.roadMarkings === "full" ? 2 : +(n.roadMarkings === "basic"),
			fade: [
				400,
				650,
				.35,
				1.2
			],
			pull: [
				.05,
				r ? Kc.K * e : Gc,
				.015,
				r ? 0 : qc
			],
			bound: r ? [
				Kc.K * Kc.C0,
				Kc.VMAX,
				Kc.SMIN,
				Kc.DMAX
			] : [
				0,
				1e9,
				.25,
				1e9
			],
			cycle: Y(n.cycleColor, Y(B.cycleColor))
		};
	}
	get auto() {
		return this.settings.quality === "auto" && !this.settings.capture;
	}
	get level() {
		let e = this.settings.quality;
		return e === "auto" ? this.settings.capture ? "ultra" : this.governor.current.level : e;
	}
	get quality() {
		return {
			auto: this.auto,
			level: this.level,
			pixelRatio: this.dpr,
			fps: this.auto ? this.governor.fps : 0
		};
	}
	appearMosaic() {
		let e = this.settings, t = bn(e.appearFx);
		return e.capture ? !1 : t === "auto" ? ![
			e.terrain,
			e.buildings,
			e.vegetation
		].includes("mesh") && e.roads !== "mesh" && e.water !== "mesh" : t === "mosaic";
	}
	appearMs() {
		return this.settings.capture || bn(this.settings.appearFx) === "none" ? 0 : t(this.settings.appearMs, 0, 3e3);
	}
	sky(e) {
		let t = nl[this.theme], n = xl(e.skyColor), r = xl(e.fogColor) ?? n;
		return !n && !r ? t : {
			zenith: n ?? t.zenith,
			horizon: r ?? t.horizon,
			ground: 1,
			flat: 1
		};
	}
	retro() {
		let e = this.settings, n = {
			none: 0,
			gameboy: 1,
			amber: 2,
			phosphor: 3
		}[e.retroPalette] ?? 0, r = Math.round(t(e.retroPixel || 1, 1, 16) * this.dpr), i = e.retroColors > 0 ? Math.round(t(e.retroColors, 2, 64)) : n ? 4 : 0, a = [
			r,
			i,
			t(e.retroDither || 0, 0, 1),
			t(e.retroScanlines || 0, 0, 1),
			t(e.retroCurvature || 0, 0, .2),
			t(e.retroVignette || 0, 0, 1),
			n,
			0
		];
		return r > 1 || i > 0 || a[3] > 0 || a[4] > 0 || a[5] > 0 ? a : void 0;
	}
	budgetMB() {
		return this.auto ? Math.min(this.settings.budgetMB, this.device.budgetMB) : this.settings.budgetMB;
	}
	timeFrame(e) {
		let t = this.lastDrawn;
		if (this.lastDrawn = e, !this.auto || !t) return;
		let n = this.governor.current;
		if (this.governor.frame(e - t, e, this.settings.targetFps) === null) return;
		let r = this.governor.current;
		r.level !== n.level && this.tiles.touch(), r.dpr !== n.dpr && this.resize(), this.dirty = !0, this.emit("quality", this.quality);
	}
	setTheme(e) {
		this.theme = e, this.loader?.setTheme(e), this.dirty = !0;
	}
	pose(r, i) {
		if (r.position === void 0 && r.center === void 0 && r.target === void 0 && r.bearing === void 0 && r.pitch === void 0 && r.distance === void 0) return null;
		let a = this.controls.goal, o = r.bearing === void 0 ? a.heading : r.bearing * n, s = r.pitch === void 0 ? a.pitch : t(r.pitch, -89.5, 25) * n;
		if (r.position) return {
			pos: [...r.position],
			heading: o,
			pitch: s
		};
		let c = r.target ? [...r.target] : r.center ? [...or(r.center[0], r.center[1]), r.elevation ?? i] : null;
		return c ? {
			pos: e.sub(c, e.scale(l(o, s).fwd, r.distance ?? 500)),
			heading: o,
			pitch: s
		} : r.distance === void 0 ? {
			pos: [...a.pos],
			heading: o,
			pitch: s
		} : null;
	}
	jumpTo(e) {
		let t = this.pose(e, this.controls.groundZ);
		t && (this.controls.stop(), this.controls.constrain(t), this.camera.set(t), this.controls.goal = this.camera.state, this.lastMove = performance.now(), this.tiles.touch(), this.dirty = !0, this.emit("move", void 0));
	}
	async flyTo(e) {
		let n = this.controls.groundZ;
		if (e.center && !e.target && !e.position && e.elevation === void 0 && (n = await this.queryElevation(e.center[0], e.center[1])), this.removed) return;
		let r = this.pose(e, n);
		if (!r) return;
		let i = Math.hypot(r.pos[0] - this.camera.pos[0], r.pos[1] - this.camera.pos[1]);
		this.controls.animate(r, e.duration ?? t(900 + Math.log2(1 + i / 100) * 220, 900, 3200)), await new Promise((e) => {
			let t = () => this.removed || !this.controls.flying ? e() : requestAnimationFrame(t);
			requestAnimationFrame(t);
		});
	}
	route(e) {
		return rn(this.api, e);
	}
	setRoute(e, t) {
		this.routeLayer.set(e, t), this.dirty = !0;
	}
	getRoute() {
		return this.routeLayer.route;
	}
	async fitRoute(e = {}) {
		let t = e.route ?? this.routeLayer.route;
		if (!t) return;
		let n = e.leg === void 0 ? void 0 : t.legs[e.leg], [r, i, a, o] = t.bbox, s = 0, c = 0;
		n && ([r, i, a, o] = [
			Infinity,
			Infinity,
			-Infinity,
			-Infinity
		]);
		for (let e = n?.from ?? 0, l = n?.to ?? t.line.length / 3 - 1; e <= l; e++) {
			let l = t.line[e * 3], u = t.line[e * 3 + 1], d = t.line[e * 3 + 2];
			n && ([r, i, a, o] = [
				Math.min(r, l),
				Math.min(i, u),
				Math.max(a, l),
				Math.max(o, u)
			]), Number.isFinite(d) && (s += d, c++);
		}
		await this.fitBox([
			r,
			i,
			a,
			o
		], c ? s / c : this.controls.groundZ, e);
	}
	async fitBox([e, r, i, a], o, s) {
		let c = t(s.pitch ?? -60, -89.5, -15), l = Math.tan(this.camera.fovY / 2), u = i - e, d = (a - r) * Math.sin(-c * n), f = Math.max(250, 1.25 * Math.max(u / (2 * l * this.camera.aspect), d / (2 * l))), p = (e + i) / 2, m = (r + a) / 2;
		if (!Number.isFinite(o)) {
			let [e, t] = H(p, m);
			o = await this.queryElevation(e, t).catch(() => this.controls.groundZ), Number.isFinite(o) || (o = this.controls.groundZ);
		}
		await this.flyTo({
			target: [
				p,
				m,
				o
			],
			distance: f,
			pitch: c,
			bearing: s.bearing ?? 0,
			duration: s.duration
		});
	}
	geocode(e, t = {}) {
		return Un(this.api, e, t.proximity === void 0 ? {
			...t,
			proximity: this.lookAt()
		} : t);
	}
	reverseGeocode(e, t = {}) {
		let n = Math.abs(e[0]) <= 180 && Math.abs(e[1]) <= 90;
		return Wn(this.api, n ? [e[0], e[1]] : H(e[0], e[1]), t);
	}
	flyToResult(e, t = {}) {
		return this.flyTo({
			...Gn(e),
			...t
		});
	}
	lookAt() {
		let e = this.center?.pos ?? this.camera.pos;
		return H(e[0], e[1]);
	}
	async cameraPath(e, t, r) {
		let [i, a] = await Promise.all([e ? this.poseOf(e) : this.currentPose(), this.poseOf(t)]);
		return p(i, a, this.camera.fovY / n, r);
	}
	currentPose() {
		let { pos: t, heading: r, pitch: i } = this.camera.state, { fwd: a } = l(r, i), o = t[2] - this.controls.groundZ, s = a[2] < -.05 && o > 0 ? o / -a[2] : 1e3;
		return {
			target: e.add(t, e.scale(a, s)),
			distance: s,
			bearing: r / n,
			pitch: i / n
		};
	}
	async poseOf(e) {
		let n = this.currentPose(), r;
		if (e.target) r = [...e.target];
		else if (e.center) r = [...or(e.center[0], e.center[1]), e.elevation ?? await this.queryElevation(e.center[0], e.center[1])];
		else if (e.position) throw TypeError("douar: cameraPath takes a center or a target, not a position");
		else r = n.target;
		return {
			target: r,
			distance: e.distance !== void 0 && e.distance > 0 ? e.distance : n.distance,
			bearing: e.bearing ?? n.bearing,
			pitch: t(e.pitch ?? n.pitch, -89.5, 25)
		};
	}
	async queryElevation(e, t) {
		try {
			let n = `https://data.geopf.fr/altimetrie/1.0/calcul/alti/rest/elevation.json?lon=${e}&lat=${t}&resource=ign_rge_alti_wld&zonly=true`, r = (await fetch(n, { signal: AbortSignal.timeout(2500) }).then((e) => e.json())).elevations?.[0];
			if (typeof r == "number" && r > -1e3) return r;
		} catch {}
		let [n, r] = or(e, t), i = this.tiles.tileAt(n, r);
		return i ? i.zmin + (i.zmax - i.zmin) * .25 : 0;
	}
	hitFrom(t, n, r) {
		let i = t.depth > 0 && !t.overlay && !!t.tag, a = this.settings.labels !== "hidden";
		if (!i) {
			let e = a ? this.labels.hit(n, r, null) : null, t = e?.properties.position;
			return e && t ? {
				pos: t,
				lngLat: H(t[0], t[1]),
				cls: 0,
				attr: 0,
				feature: e,
				features: [e],
				geojsonFeatures: [],
				sx: n,
				sy: r,
				at: performance.now()
			} : null;
		}
		let o = t.tag, s = t.x / this.dpr, c = t.y / this.dpr, l = this.camera.ray(s / this.cssW * 2 - 1, 1 - c / this.cssH * 2, o), u = [
			Math.sin(o.heading) * Math.cos(o.pitch),
			Math.cos(o.heading) * Math.cos(o.pitch),
			Math.sin(o.pitch)
		], d = t.depth / Math.max(e.dot(l, u), 1e-4), f = e.add(o.pos, e.scale(l, d)), p = {
			pos: f,
			lngLat: H(f[0], f[1]),
			cls: t.cls,
			attr: t.attr,
			features: [],
			geojsonFeatures: [],
			sx: n,
			sy: r,
			at: performance.now()
		}, m = this.meshes, h = this.settings, g = null;
		t.object >= 0 ? g = m.features.at(f, t.object, m.buildingsHeightScale) : t.cls === 9 && m.waterOn ? (p.water = m.waterAt(f[0], f[1], this.waterFilter()), g = p.water && Rn(p.water, p.water.level)) : (t.cls === 11 || t.cls === 17) && m.roadsOn ? g = m.roadFeatures.at(f, this.roadFilter()) : t.cls === 5 && m.vegetationOn && (g = m.treeFeatures.at(f, {
			scale: m.treeScale,
			minHeight: $(h.treeMinHeight, 0, 100, 0),
			density: $(h.treeDensity, 0, 1, 1)
		})), g && p.features.push(g);
		let _ = a ? this.labels.hit(n, r, {
			pos: f,
			depth: t.depth,
			solid: t.cls === 2 || t.cls === 6
		}) : null;
		return _ && p.features.unshift(_), p.features.length && (p.feature = p.features[0]), p;
	}
	async pick(e, t) {
		let n = await this.renderer.pick(e * this.dpr, t * this.dpr);
		return this.removed ? null : this.dataHit(this.hitFrom(n, e, t), n.depth, e, t);
	}
	project(e) {
		let t = this.camera.pos, n = this.viewProj, r = [
			e[0] - t[0],
			e[1] - t[1],
			e[2] - t[2]
		], i = n[0] * r[0] + n[4] * r[1] + n[8] * r[2] + n[12], a = n[1] * r[0] + n[5] * r[1] + n[9] * r[2] + n[13], o = n[3] * r[0] + n[7] * r[1] + n[11] * r[2] + n[15];
		return o <= 1e-6 ? null : [(i / o * .5 + .5) * this.cssW, (.5 - a / o * .5) * this.cssH];
	}
	setHover(e) {
		(e || this.hover) && (this.hover = e, this.emit("hover", e));
	}
	schedulePicks(e) {
		let t = this.mouse;
		t.moved && t.inside && !this.hoverPending && (t.moved = !1, this.hoverPending = !0, this.pick(t.x, t.y).then((e) => {
			this.hoverPending = !1, !this.removed && t.inside && this.setHover(e);
		})), !this.centerPending && e - this.lastCenter > 150 && (this.lastCenter = e, this.centerPending = !0, this.pick(this.cssW / 2, this.cssH / 2).then((e) => {
			this.centerPending = !1, this.removed || (this.center = e, this.updateFocus());
		}));
	}
	updateFocus() {
		let { camera: t, controls: n, center: r } = this, { fwd: i } = t.basis();
		r ? (n.groundZ += (r.pos[2] - n.groundZ) * .5, n.focusDist = e.dist(r.pos, t.pos)) : n.focusDist = Math.max(50, (t.pos[2] - n.groundZ) * 2);
		let a = Math.max(5, t.pos[2] - n.groundZ), o = Math.hypot(i[0], i[1]) || 1, s = Math.min(r ? Math.hypot(r.pos[0] - t.pos[0], r.pos[1] - t.pos[1]) : a * 3, a * 1.5 + 60);
		this.ortho.setFocus(t.pos[0] + i[0] / o * s, t.pos[1] + i[1] / o * s, a);
	}
	resize() {
		let e = this.canvas.getBoundingClientRect();
		this.cssW = Math.max(1, e.width), this.cssH = Math.max(1, e.height), this.dpr = Math.min(devicePixelRatio || 1, this.settings.maxDpr, this.auto ? this.governor.current.dpr : Infinity), this.renderer.resize(this.cssW * this.dpr, this.cssH * this.dpr), this.dpr = this.renderer.width / this.cssW, this.labels?.setStyle(this.settings, this.dpr), this.camera.aspect = this.cssW / this.cssH, this.tiles.touch(), this.governor.reset(), this.dirty = !0;
	}
	viewBody() {
		if (!this.cssH) return null;
		let e = this.camera, t = [
			Math.round(e.pos[0]),
			Math.round(e.pos[1]),
			0
		], r = e.glViewProj(t);
		return r.every(Number.isFinite) ? {
			position: e.pos,
			origin: t,
			view_proj: r,
			fov_y: e.fovY / n,
			viewport_height: this.cssH,
			quality: this.level,
			max_wait_ms: 700
		} : null;
	}
	invalidate() {
		this.dirty = !0;
	}
	renderFrame(e = !1) {
		this.draw(e);
	}
	draw(e, n) {
		let i = performance.now(), { camera: o, settings: s, renderer: c, tiles: l } = this, u = r(o.proj(), o.view());
		this.viewProj = u;
		let d = a(u), f = this.pointsOn ? l.drawList(o.pos, d, s.showBoxes) : {
			draws: [],
			boxes: [],
			animating: !1,
			points: 0
		};
		n || (this.animating = f.animating);
		let p = e ? 1 : t(s.renderScale * this.dynScale, .3, 1), m = this.dpr * p, h = Math.max(5, o.pos[2] - this.controls.groundZ), g = o.projScale(Math.round((n ?? c.main).height * p)), _ = gn[this.level] * m * Wc, v = this.lod1Look(), y = this.meshes.frame(o.pos, d, g, _, this.controls.groundZ, v.buildings, v.trees), b = s.terrain === "mesh" ? .1 * _ / g : Gc, x = this.pointsOn ? l.zAuto ?? this.meshes.zAuto : this.meshes.zAuto ?? l.zAuto, S = s.autoRange ? x ?? [0, 100] : [s.zMin, s.zMax], { fwd: C, right: w, up: T } = o.basis(), E = Math.tan(o.fovY / 2), D = this.sky(s), O = {
			view: o.view(),
			proj: o.proj(),
			projScale: g,
			pointPx: gn[this.level] * s.pointSize * m,
			sizeScale: m,
			zRange: [S[0], S[1]],
			mode: pn[s.colorMode],
			intensityGamma: s.intensityGamma,
			intensityGain: s.intensityGain,
			ortho: this.ortho.uniforms(o.pos),
			orthoGrade: yl(s.orthoVivid),
			orthoEdges: s.orthoEdges ? [
				.16 - .13 * s.orthoEdgeSensitivity,
				.85,
				.8
			] : [
				0,
				0,
				0
			],
			carte: {
				palette: this.cartePalette(s.carteTheme),
				outline: s.carteOutline
			},
			lod1: v.fx,
			time: this.clock ?? i / 1e3,
			camera: [
				o.pos[0],
				o.pos[1],
				o.pos[2]
			],
			scale: p,
			appearPx: this.appearMosaic() ? Zc * m : 0,
			draws: f.draws,
			boxes: f.boxes,
			meshes: y.buildings,
			trees: y.trees,
			terrain: y.terrain,
			roads: y.roads,
			roadStyle: y.roads.length ? this.roadStyle(_ / g) : void 0,
			water: y.water,
			waterStyle: y.water.length ? this.waterStyle(b) : void 0,
			focus: null,
			overlays: this.data.empty ? void 0 : this.data.frame(o.pos, d, ...this.dataRange(), p, this.dpr),
			models: this.models.empty ? void 0 : this.models.frame(o.pos, i),
			compose: {
				right: w,
				up: T,
				fwd: C,
				camZ: o.pos[2],
				tanX: E * o.aspect,
				tanY: E,
				fogDensity: s.fog * 1.1 / Math.max(2500, h * 30),
				fogEnd: this.meshes.fogEnd,
				fogStart: 1 - $(s.fogDepth, .1, 1, B.fogDepth),
				fogHeight: this.meshes.fogHeight,
				edl: s.edl ? s.edlStrength : 0,
				edlRadius: s.edlRadius,
				contourInterval: s.contourInterval,
				contourOpacity: +!!s.contours,
				sky: s.sky,
				...D,
				exposure: $(s.exposure, .5, 2, 1),
				retro: this.retro()
			}
		};
		if (O.antialias = s.antialias !== "none" && !O.compose.retro, O.route = this.routeLayer.frame(o.pos, this.dpr), s.buildingEdges && s.buildings === "mesh") {
			let e = $(s.buildingEdgeFade, 0, 1e6, 800);
			O.edges = {
				color: [...Y(s.buildingEdgeColor, [
					.23,
					.25,
					.27
				]), $(s.buildingEdgeOpacity, 0, 1, .75)],
				width: $(s.buildingEdgeWidth, .25, 6, 1) * this.dpr,
				fade: e > 0 ? [.6 * e, e] : [1e9, 2e9],
				parts: s.buildingEdgeParts === "roof" ? 1 : s.buildingEdgeParts === "all" ? 7 : 3
			};
		}
		if (s.labels !== "hidden" || this.labels.hasPage) {
			let e = C[2] < -.02 ? Math.min(h / -C[2], h * 12) : h * 12;
			O.labels = this.labels.update({
				pos: o.pos,
				viewProj: u,
				width: this.cssW,
				height: this.cssH,
				dpr: this.dpr,
				projScale: o.projScale(this.cssH),
				focus: [
					o.pos[0] + C[0] * e,
					o.pos[1] + C[1] * e,
					this.controls.groundZ
				],
				range: e,
				groundZ: this.controls.groundZ
			}, i), this.labels.animating && (this.animating = !0);
		}
		n ? c.render(O, n) : (c.frameTag = o.state, c.render(O) && (this.perf.scale = p, this.perf.points = f.points, this.perf.draws = f.draws.length, this.frames++, this.emit("render", void 0)));
	}
	async toImage(e = {}) {
		let t = await this.toCanvas(e), n = el[e.format ?? "png"] ?? "image/png";
		return new Promise((r, i) => t.toBlob((e) => e ? r(e) : i(/* @__PURE__ */ Error("douar: the image could not be encoded")), n, e.quality ?? .92));
	}
	async toCanvas(e = {}) {
		let t = e;
		t.signal?.throwIfAborted();
		let n = this.cssW / this.cssH, r = (e) => e !== void 0 && Number.isFinite(e) && e >= 1 ? Math.round(e) : 0, i = r(t.width), a = r(t.height);
		if (!i && !a) {
			let e = t.pixelRatio !== void 0 && t.pixelRatio > 0 ? t.pixelRatio : this.dpr;
			i = Math.max(1, Math.round(this.cssW * e)), a = Math.max(1, Math.round(this.cssH * e));
		} else a ? i ||= Math.max(1, Math.round(a * n)) : a = Math.max(1, Math.round(i / n));
		if (t.strict && Math.abs(i / a / n - 1) > .01) throw RangeError(`douar: image of ${i} × ${a} pixels, canvas of other proportions (${Math.round(this.cssW)} × ${Math.round(this.cssH)}): its sides would not be loaded`);
		let o = this.renderer.device.limits.maxTextureDimension2D;
		if (i > o || a > o || i * a > $c) throw RangeError(`douar: image of ${i} × ${a} pixels too large (${o} a side, ${$c / 1e6} million pixels at most)`);
		let s = t.idle === !0 || t.idle === void 0 && t.strict ? Qc : t.idle || 0, c = !s || await this.whenIdle(s, t.signal, t.strict);
		if (await this.renderer.settled(), this.removed) throw Error("douar: the map was removed");
		if (t.strict && !c) throw new pl(this.progress);
		let { renderer: l, camera: u } = this, d = document.createElement("canvas"), f = l.createTarget(d), p = document.createElement("canvas");
		p.width = i, p.height = a;
		let m = p.getContext("2d"), h = a / this.cssH, g = {
			dpr: this.dpr,
			aspect: u.aspect,
			viewProj: this.viewProj
		}, _ = g.viewProj;
		try {
			l.resizeTarget(f, i, a), this.dpr = h, u.aspect = i / a, this.clock = t.time !== void 0 && Number.isFinite(t.time) ? t.time : null, this.draw(!0, f), _ = this.viewProj, m.drawImage(d, 0, 0);
		} finally {
			this.dpr = g.dpr, u.aspect = g.aspect, this.viewProj = g.viewProj, this.clock = null, l.destroyTarget(f), this.dirty = !0;
		}
		if (t.overlay) {
			let e = [...u.pos];
			m.save(), t.overlay(m, {
				width: i,
				height: a,
				pixelRatio: h,
				project: (t) => {
					let n = [
						t[0] - e[0],
						t[1] - e[1],
						t[2] - e[2]
					], r = _[3] * n[0] + _[7] * n[1] + _[11] * n[2] + _[15];
					if (r <= 1e-6) return null;
					let o = _[0] * n[0] + _[4] * n[1] + _[8] * n[2] + _[12], s = _[1] * n[0] + _[5] * n[1] + _[9] * n[2] + _[13];
					return [(o / r * .5 + .5) * i, (.5 - s / r * .5) * a];
				}
			}), m.restore();
		}
		return p;
	}
	whenIdle(e, t, n = !1) {
		let r = performance.now(), i = 0;
		return this.dirty = !0, new Promise((a, o) => {
			let s = () => {
				if (t?.aborted) return o(t.reason);
				if (this.removed) return a(!1);
				let c = performance.now(), l = this.measure(this.prog, c);
				if (i = !this.dirty && !this.loading && l.idle && !(n && l.failed) ? i + 1 : 0, i >= 2) return a(!0);
				if (c - r >= e) return a(!1);
				setTimeout(s, ol);
			};
			setTimeout(s, ol);
		});
	}
	loop(e) {
		if (this.removed) return;
		this.raf = requestAnimationFrame((e) => this.loop(e));
		let t = Math.min(.1, (e - this.prev) / 1e3);
		this.prev = e;
		let { renderer: n, settings: r } = this, i = this.controls.update(t);
		i && (this.tiles.touch(), this.lastMove = e);
		let a = e - this.lastMove < 200;
		if (this.meshes.paused && !i && (this.dirty = !0), r.adaptive && a) {
			let e = n.gpuMs;
			e > 15 ? this.dynScale = Math.max(.5, this.dynScale - .06) : e < 8 && (this.dynScale = Math.min(1, this.dynScale + .04));
		} else this.dynScale < 1 && !a && (this.dynScale = 1, this.dirty = !0);
		this.denied || (this.dirty || i || this.animating || this.continuous || this.models.animating ? (this.dirty = !1, this.renderFrame(), this.perf.frameMs = this.perf.frameMs * .9 + t * 1e3 * .1, this.timeFrame(e)) : this.animDue(e) ? (this.renderFrame(), this.lastDrawn = 0) : (this.lastDrawn = 0, n.pendingPicks && (n.frameTag = this.camera.state, n.flushPicks()))), this.schedulePicks(e), e - this.progAt > ol && (this.listeners.get("progress")?.size || this.listeners.get("idle")?.size) && (this.progAt = e, this.checkProgress(e)), e - this.coldAt > ol && (this.coldAt = e, this.checkCold(e)), e - this.fpsT > 1e3 && (this.perf.fps = this.frames * 1e3 / (e - this.fpsT), this.frames = 0, this.fpsT = e);
	}
	stats() {
		return this.perf;
	}
	get caching() {
		return this.cold;
	}
	missingShare() {
		let e = this.camera, t = this.meshes, n = Math.tan(e.fovY / 2), r = this.controls.groundZ, i = e.projScale(this.renderer.main.height), a = gn[this.level] * this.dpr * Wc;
		return Pt(e.pos, e.basis(), n * e.aspect, n, r, (n, o, s) => {
			let c = t.waitsAt(e.pos, n, o, s, r, i, a, this.dpr);
			return c || !this.pointsOn ? c : this.tiles.waitsAt(n, o) ?? c;
		});
	}
	checkCold(e) {
		(this.meshes.slowest > cl || this.pointsOn && !this.tiles.last.complete) && (this.coldSeenAt = e);
		let t = (this.pointsOn && this.tiles.busy || this.meshes.busy) && !this.denied && !this.meshes.paused && e - this.coldSeenAt < ll && this.missingShare() > (this.cold ? dl : ul);
		t !== this.cold && (this.cold = t, this.emit("caching", t));
	}
	get loading() {
		return this.pointsOn && this.tiles.busy || this.meshes.busy || this.ortho.loading;
	}
	get progress() {
		return _l(this.measure(this.prog, performance.now()));
	}
	measure(e, t) {
		let n = e.layers, r = this.meshes.progress;
		this.pointsOn ? this.tiles.progress(n.points, t) : (n.points.wanted = n.points.loaded = n.points.failed = 0, n.points.bytes = this.tiles.bytesReceived);
		for (let e of [
			"terrain",
			"buildings",
			"vegetation",
			"roads",
			"water"
		]) Object.assign(n[e], r[e]);
		this.ortho.progress(n.imagery), e.wanted = e.loaded = e.failed = e.bytes = 0;
		for (let t of al) e.wanted += n[t].wanted, e.loaded += n[t].loaded, e.failed += n[t].failed, e.bytes += n[t].bytes;
		return e.idle = e.loaded + e.failed >= e.wanted && !this.animating && !this.renderer.compiling && t - this.lastMove > sl, e;
	}
	checkProgress(e) {
		let t = this.measure(this.prog, e), n = `${t.idle}`;
		for (let e of al) n += `|${t.layers[e].wanted},${t.layers[e].loaded},${t.layers[e].failed},${t.layers[e].bytes}`;
		if (n === this.progSent) return;
		this.progSent = n;
		let r = _l(t);
		this.emit("progress", r), t.idle && !this.wasIdle && this.emit("idle", r), this.wasIdle = t.idle;
	}
	remove() {
		this.removed || (this.removed = !0, cancelAnimationFrame(this.raf), this.observer.disconnect(), this.screenWatch?.disconnect(), this.abort.abort(), this.controls.destroy(), this.ortho.destroy(), this.tiles.destroy(), this.meshes.destroy(), this.labels.destroy(), this.data.destroy(), this.models.destroy(), this.renderer.destroy(), this.loader?.remove(), this.listeners.clear(), this.ownCanvas && this.canvas.remove());
	}
};
function hl(e, t) {
	let n = e?.[t];
	return typeof n == "string" && /^#[0-9a-f]{6}$/i.test(n) ? n : hn.plan[t];
}
function $(e, n, r, i) {
	return t(Number.isFinite(e) ? e : i, n, r);
}
function gl() {
	let e = {};
	for (let t of al) e[t] = {
		wanted: 0,
		loaded: 0,
		failed: 0,
		bytes: 0
	};
	return {
		layers: e,
		wanted: 0,
		loaded: 0,
		failed: 0,
		bytes: 0,
		idle: !1
	};
}
function _l(e) {
	let t = {
		...e,
		layers: { ...e.layers }
	};
	for (let n of al) t.layers[n] = { ...e.layers[n] };
	return t;
}
function vl(e) {
	return [
		1,
		3,
		5
	].map((t) => parseInt(e.slice(t, t + 2), 16) / 255);
}
function yl(e) {
	let t = Math.max(0, Math.min(2, e));
	return [
		.045 * t,
		1 - .03 * t,
		1 + .32 * t,
		1 + .08 * t
	];
}
async function bl(e) {
	let t = e.map(() => NaN), n = [];
	for (let t = 0; t < e.length; t += 120) n.push(t);
	let r = async () => {
		for (let r = n.shift(); r !== void 0; r = n.shift()) {
			let n = e.slice(r, r + 120);
			try {
				let e = `https://data.geopf.fr/altimetrie/1.0/calcul/alti/rest/elevation.json?lon=${n.map((e) => e[0].toFixed(6)).join("|")}&lat=${n.map((e) => e[1].toFixed(6)).join("|")}&resource=ign_rge_alti_wld&zonly=true`, i = await fetch(e, { signal: AbortSignal.timeout(8e3) }).then((e) => e.json()), a = Array.isArray(i?.elevations) ? i.elevations : [];
				n.forEach((e, n) => {
					let i = a[n];
					typeof i == "number" && i > -1e3 && (t[r + n] = i);
				});
			} catch {}
		}
	};
	return await Promise.all([r(), r()]), t;
}
function xl(e) {
	let t = e ? fr(e) : null;
	return t ? [
		t[0],
		t[1],
		t[2]
	] : null;
}
function Sl(e) {
	let [t, n, r, i] = e;
	if (![
		t,
		n,
		r,
		i
	].every(Number.isFinite) || t > r || n > i) throw TypeError("douar: une emprise est [ouest, sud, est, nord] en longitude, latitude");
	let a = (t + r) / 2, o = (n + i) / 2, s = Infinity, c = Infinity, l = -Infinity, u = -Infinity;
	for (let [e, d] of [
		[t, n],
		[r, n],
		[t, i],
		[r, i],
		[a, n],
		[a, i],
		[t, o],
		[r, o]
	]) {
		let [t, n] = or(e, d);
		s = Math.min(s, t), c = Math.min(c, n), l = Math.max(l, t), u = Math.max(u, n);
	}
	return [
		s,
		c,
		l,
		u
	];
}
// src/zonage.ts
var Cl = Math.PI / 180;
function wl(e) {
	if (Array.isArray(e) && e.length === 4 && typeof e[0] == "number") {
		let [t, n, r, i] = e, a = [
			[t, n],
			[r, n],
			[r, i],
			[t, i]
		];
		return {
			pts: a,
			rings: [a]
		};
	}
	if (Array.isArray(e)) {
		let t = e.map((e) => [e[0], e[1]]);
		return {
			pts: t,
			rings: [t]
		};
	}
	let t = (e.type === "Polygon" ? [e.coordinates] : e.coordinates).map((e) => (e[0] ?? []).map((e) => [e[0], e[1]]));
	return {
		pts: t.flat(),
		rings: t
	};
}
function Tl(e) {
	let t = [...e].sort((e, t) => e[0] - t[0] || e[1] - t[1]);
	if (t.length < 3) return t;
	let n = (e, t, n) => (t[0] - e[0]) * (n[1] - e[1]) - (t[1] - e[1]) * (n[0] - e[0]), r = [];
	for (let e of t) {
		for (; r.length >= 2 && n(r[r.length - 2], r[r.length - 1], e) <= 0;) r.pop();
		r.push(e);
	}
	let i = [];
	for (let e = t.length - 1; e >= 0; e--) {
		let r = t[e];
		for (; i.length >= 2 && n(i[i.length - 2], i[i.length - 1], r) <= 0;) i.pop();
		i.push(r);
	}
	return r.slice(0, -1).concat(i.slice(0, -1));
}
function El(e) {
	let t = 0;
	for (let n = 0, r = e.length - 1; n < e.length; r = n++) t += (e[r][0] + e[n][0]) * (e[r][1] - e[n][1]);
	return Math.abs(t) / 2;
}
function Dl(e) {
	return -(50 + 12 * Math.min(1, Math.max(0, Math.log(Math.max(e, 1) / 300) / Math.log(8e3 / 300))));
}
function Ol(e, t, n, r = 48) {
	let i = (Math.sqrt(5) - 1) / 2, a = n - i * (n - t), o = t + i * (n - t), s = e(a), c = e(o);
	for (let l = 0; l < r; l++) s < c ? (n = o, o = a, c = s, a = n - i * (n - t), s = e(a)) : (t = a, a = o, s = c, o = t + i * (n - t), c = e(o));
	return (t + n) / 2;
}
function kl(e, t, n = {}) {
	let { pts: r, rings: i } = wl(e);
	if (!r.length) throw Error("frameCommune : emprise vide");
	let a = Tl(r.map(([e, t]) => or(e, t))), o = i.reduce((e, t) => e + El(t.map(([e, t]) => or(e, t))), 0) / 1e4, s = Math.min(-15, Math.max(-89.5, n.pitch ?? Dl(o))), c = n.bearing ?? 0, l = Math.max(1, t.width), u = Math.max(1, t.height), d = typeof n.padding == "object" ? {
		top: n.padding.top ?? 0,
		right: n.padding.right ?? 0,
		bottom: n.padding.bottom ?? 0,
		left: n.padding.left ?? 0
	} : {
		top: n.padding ?? 24,
		right: n.padding ?? 24,
		bottom: n.padding ?? 24,
		left: n.padding ?? 24
	}, f = Math.tan((n.fovY ?? 50) * Cl / 2), p = l / u * f, m = p * Math.max(.05, 1 - 2 * d.right / l), h = p * Math.max(.05, 1 - 2 * d.left / l), g = f * Math.max(.05, 1 - 2 * d.top / u), _ = f * Math.max(.05, 1 - 2 * d.bottom / u), v = c * Cl, y = s * Cl, b = Math.cos(v), x = Math.sin(v), S = Math.cos(y), C = Math.sin(y), w = [
		x * S,
		b * S,
		C
	], T = [
		b,
		-x,
		0
	], E = [
		-x * C,
		-b * C,
		S
	], D = [x, b], O = Infinity, k = Infinity, A = -Infinity, j = -Infinity;
	for (let [e, t] of a) O = Math.min(O, e), k = Math.min(k, t), A = Math.max(A, e), j = Math.max(j, t);
	let M = (O + A) / 2, N = (k + j) / 2, P = a.map(([e, t]) => [e - M, t - N]), F = (e, t) => {
		let n = 0;
		for (let [r, i] of P) {
			let a = r - e * T[0] - t * D[0], o = i - e * T[1] - t * D[1], s = a * T[0] + o * T[1], c = a * E[0] + o * E[1], l = a * w[0] + o * w[1];
			n = Math.max(n, s / m - l, -s / h - l, c / g - l, -c / _ - l);
		}
		return n;
	}, I = Math.max(A - O, j - k, 1), ee = (e) => Ol((t) => F(t, e), -I, I), L = Ol((e) => F(ee(e), e), -I, I), te = Math.max(50, F(ee(L), L) * 1.0005), ne = (e) => P.map(([t, n]) => {
		let r = t - e * D[0], i = n - e * D[1];
		return [
			r * T[0] + i * T[1],
			r * E[0] + i * E[1],
			r * w[0] + i * w[1] + te
		];
	}), re = (e, t) => {
		let n = Infinity, r = Infinity, i = Infinity, a = Infinity;
		for (let [o, s, c] of e) {
			let e = (o - t) / c, l = s / c;
			n = Math.min(n, h + e), r = Math.min(r, m - e), i = Math.min(i, g - l), a = Math.min(a, _ + l);
		}
		return {
			left: n,
			rgt: r,
			top: i,
			bottom: a
		};
	}, ie = (e) => {
		let t = -I, n = I;
		for (let r = 0; r < 60; r++) {
			let r = (t + n) / 2, i = re(e, r);
			i.left < i.rgt ? n = r : t = r;
		}
		return (t + n) / 2;
	}, ae = (e) => {
		let t = ne(e);
		if (t.some((e) => e[2] < 1)) return {
			a: 0,
			slack: -1e9
		};
		let n = ie(t), r = re(t, n);
		return {
			a: n,
			slack: Math.min(r.left / p, r.rgt / p, r.top / f, r.bottom / f)
		};
	}, oe = Ol((e) => -ae(e).slack, L - I, L + I, 64), se = ae(oe).a, ce = M + se * T[0] + oe * D[0], le = N + se * T[1] + oe * D[1], [ue, de] = H(ce, le), fe = te * -C, pe = ce - w[0] * te, me = le - w[1] * te, he = 0;
	for (let [e, t] of a) he = Math.max(he, Math.hypot(e - pe, t - me));
	let ge = Math.min(5e4, Math.max(1500, Math.ceil(Math.max(he / .7 * 1.05, fe * 1.1) / 100) * 100)), _e = {
		center: [ue, de],
		distance: te,
		pitch: s,
		bearing: c
	};
	return n.elevation !== void 0 && (_e.elevation = n.elevation), {
		camera: _e,
		settings: {
			viewDistance: ge,
			viewHeight: 10,
			fogDepth: .3,
			distanceFog: !0,
			buildingsRadius: 0
		},
		altitude: fe,
		area: o,
		reach: he
	};
}
function Al(e, t, n) {
	let r = !1, i = Infinity;
	for (let a of n) for (let n = 0, o = a.length - 1; n < a.length; o = n++) {
		let [s, c] = a[n], [l, u] = a[o];
		c > t != u > t && e < (l - s) * (t - c) / (u - c) + s && (r = !r);
		let d = l - s, f = u - c, p = d || f ? Math.max(0, Math.min(1, ((e - s) * d + (t - c) * f) / (d * d + f * f))) : 0, m = s + p * d - e, h = c + p * f - t;
		i = Math.min(i, m * m + h * h);
	}
	return (r ? 1 : -1) * Math.sqrt(i);
}
function jl(e, t = 1) {
	let n = e[0], r = Infinity, i = Infinity, a = -Infinity, o = -Infinity;
	for (let [e, t] of n) r = Math.min(r, e), i = Math.min(i, t), a = Math.max(a, e), o = Math.max(o, t);
	let s = Math.min(a - r, o - i);
	if (!(s > 0)) return [
		r,
		i,
		0
	];
	let c = (t, n, r) => {
		let i = Al(t, n, e);
		return {
			x: t,
			y: n,
			h: r,
			d: i,
			max: i + r * Math.SQRT2
		};
	}, l = [], u = (e) => {
		l.push(e);
		for (let e = l.length - 1; e > 0;) {
			let t = e - 1 >> 1;
			if (l[t].max >= l[e].max) break;
			[l[t], l[e]] = [l[e], l[t]], e = t;
		}
	}, d = () => {
		let e = l[0], t = l.pop();
		if (l.length) {
			l[0] = t;
			for (let e = 0;;) {
				let t = 2 * e + 1, n = t + 1, r = e;
				if (t < l.length && l[t].max > l[r].max && (r = t), n < l.length && l[n].max > l[r].max && (r = n), r === e) break;
				[l[r], l[e]] = [l[e], l[r]], e = r;
			}
		}
		return e;
	}, f = s / 2;
	for (let e = r; e < a; e += s) for (let t = i; t < o; t += s) u(c(e + f, t + f, f));
	let p = 0, m = 0, h = 0;
	for (let e = 0, t = n.length - 1; e < n.length; t = e++) {
		let r = n[e][0] * n[t][1] - n[t][0] * n[e][1];
		m += (n[e][0] + n[t][0]) * r, h += (n[e][1] + n[t][1]) * r, p += r * 3;
	}
	let g = p ? c(m / p, h / p, 0) : c((r + a) / 2, (i + o) / 2, 0), _ = c((r + a) / 2, (i + o) / 2, 0);
	_.d > g.d && (g = _);
	for (let e = 0; l.length && e < 2e4; e++) {
		let e = d();
		if (e.d > g.d && (g = e), e.max - g.d <= t) continue;
		let n = e.h / 2;
		u(c(e.x - n, e.y - n, n)), u(c(e.x + n, e.y - n, n)), u(c(e.x - n, e.y + n, n)), u(c(e.x + n, e.y + n, n));
	}
	return [
		g.x,
		g.y,
		Math.max(0, g.d)
	];
}
function Ml(e, t = {}) {
	let n = t.codeProperty ?? "code", r = t.communeProperty ?? "commune", i = t.minRoom ?? 8, a = [];
	for (let t of e.features) {
		let e = t.properties ?? {}, o = e[n];
		if (e[r] === !0 || o == null || o === "") continue;
		let s = t.geometry, c = s?.type === "Polygon" ? [s.coordinates] : s?.type === "MultiPolygon" ? s.coordinates : [];
		for (let e of c) {
			let t = e.map((e) => e.map(([e, t]) => or(e, t)));
			if (!t[0] || t[0].length < 3) continue;
			let [n, r, s] = jl(t, 1);
			s < i || a.push({
				text: String(o),
				position: H(n, r),
				room: Math.round(s * 10) / 10
			});
		}
	}
	return a.sort((e, t) => t.room - e.room);
}
// src/support.ts
var Nl = {
	maxTextureDimension2D: 8192,
	maxStorageBuffersPerShaderStage: 8,
	maxStorageBufferBindingSize: 134217728
};
async function Pl(e = {}) {
	try {
		let t = typeof navigator < "u" ? navigator.gpu : void 0;
		if (!t) return !1;
		let n = await t.requestAdapter({ powerPreference: "high-performance" });
		if (!n || (n.info?.isFallbackAdapter ?? n.isFallbackAdapter) && !e.software) return !1;
		let r = n.limits;
		for (let [e, t] of Object.entries(Nl)) if ((r[e] ?? 0) < t) return !1;
		return (await n.requestDevice({ requiredLimits: {
			maxStorageBufferBindingSize: n.limits.maxStorageBufferBindingSize,
			maxBufferSize: n.limits.maxBufferSize
		} })).destroy(), !0;
	} catch {
		return !1;
	}
}
async function Fl(e, t = {}) {
	if (!Array.isArray(e) || e.length !== 4 || !e.every(Number.isFinite)) throw TypeError("douar: coverage([ouest, sud, est, nord])");
	let n = v(t.apiUrl, t.key), r = [AbortSignal.timeout(t.timeout ?? 5e3)];
	t.signal && r.push(t.signal);
	let i = await fetch(n(`/api/v1/coverage?bbox=${e.map((e) => +e.toFixed(6)).join(",")}`), { signal: AbortSignal.any(r) }), a = await i.json().catch(() => null);
	if (!i.ok || !a) throw Error(`douar: couverture : HTTP ${i.status}${typeof a?.error == "string" ? ` (${a.error})` : ""}`);
	return {
		lidar: Number(a.lidar) || 0,
		dalles: Number(a.dalles) || 0,
		covered: Number(a.covered) || 0,
		areaKm2: Number(a.area_km2) || 0,
		bbox: Array.isArray(a.bbox) ? a.bbox.map(Number) : [
			0,
			0,
			0,
			0
		]
	};
}
// src/search-control.ts
var Il = {
	placeholder: "Rechercher une adresse, une commune…",
	empty: "Aucun résultat",
	error: "Recherche indisponible",
	results: "Résultats",
	housenumber: "Adresse",
	street: "Voie",
	locality: "Lieu-dit",
	municipality: "Commune",
	poi: "Lieu"
}, Ll = "\n.douar-search{position:relative;box-sizing:border-box;width:var(--douar-search-width,300px);max-width:calc(100% - 24px);font:var(--douar-search-font,14px/1.35 system-ui,sans-serif);color:var(--douar-search-color,#e8eaed)}\n.douar-search.douar-search-over{position:absolute;z-index:var(--douar-search-z,5);margin:12px}\n.douar-search *{box-sizing:border-box}\n.douar-search input{display:block;width:100%;padding:9px 12px;font:inherit;color:inherit;background:var(--douar-search-bg,rgba(22,26,31,.92));border:1px solid var(--douar-search-border,rgba(255,255,255,.14));border-radius:var(--douar-search-radius,8px);outline:none}\n.douar-search input::placeholder{color:var(--douar-search-muted,#9aa3ad)}\n.douar-search input:focus-visible{border-color:var(--douar-search-accent,#4da3ff)}\n.douar-search ul{position:absolute;left:0;right:0;margin:4px 0 0;padding:4px;list-style:none;max-height:min(60vh,340px);overflow:auto;background:var(--douar-search-bg,rgba(22,26,31,.92));border:1px solid var(--douar-search-border,rgba(255,255,255,.14));border-radius:var(--douar-search-radius,8px)}\n.douar-search.douar-search-up ul{bottom:100%;margin:0 0 4px}\n.douar-search ul[hidden]{display:none}\n.douar-search li{display:flex;gap:10px;align-items:baseline;justify-content:space-between;padding:7px 8px;border-radius:calc(var(--douar-search-radius,8px) - 3px);cursor:pointer}\n.douar-search li[aria-selected=true]{background:var(--douar-search-hover,rgba(255,255,255,.1))}\n.douar-search li small,.douar-search li.douar-search-note{color:var(--douar-search-muted,#9aa3ad)}\n.douar-search li small{flex:none;font-size:.82em}\n.douar-search li.douar-search-note{cursor:default}\n", Rl = 0;
function zl(e, t = {}) {
	let n = t, r = {
		...Il,
		...n.labels
	}, i = e.canvas.ownerDocument;
	if (!i.getElementById("douar-search-css")) {
		let e = i.createElement("style");
		e.id = "douar-search-css", e.textContent = Ll, i.head.append(e);
	}
	let a = `douar-search-${++Rl}`, o = i.createElement("div");
	o.className = "douar-search";
	let s = i.createElement("input");
	s.type = "search", s.autocomplete = "off", s.spellcheck = !1, s.placeholder = n.placeholder ?? r.placeholder, s.setAttribute("role", "combobox"), s.setAttribute("aria-label", s.placeholder), s.setAttribute("aria-autocomplete", "list"), s.setAttribute("aria-expanded", "false"), s.setAttribute("aria-controls", `${a}-list`);
	let c = i.createElement("ul");
	if (c.id = `${a}-list`, c.hidden = !0, c.setAttribute("role", "listbox"), c.setAttribute("aria-label", r.results), o.append(s, c), n.container) n.container.append(o);
	else {
		let t = e.canvas.parentElement ?? i.body;
		getComputedStyle(t).position === "static" && (t.style.position = "relative");
		let [r, a] = (n.position ?? "top-left").split("-");
		o.classList.add("douar-search-over"), o.classList.toggle("douar-search-up", r === "bottom"), o.style[r] = "0", o.style[a] = "0", t.append(o);
	}
	let l = [], u = -1, d = 0, f = null, p = !1, m = (e) => {
		c.hidden = !e, s.setAttribute("aria-expanded", String(e)), e || s.removeAttribute("aria-activedescendant");
	}, h = (e) => {
		if (c.replaceChildren(), e || !l.length) {
			let t = i.createElement("li");
			t.className = "douar-search-note", t.setAttribute("role", "presentation"), t.textContent = e ?? r.empty, c.append(t);
		}
		l.forEach((e, t) => {
			let n = i.createElement("li");
			n.id = `${a}-${t}`, n.setAttribute("role", "option"), n.setAttribute("aria-selected", String(t === u));
			let o = i.createElement("span");
			o.textContent = e.label;
			let s = i.createElement("small");
			s.textContent = r[e.type] ?? "", n.append(o, s), n.addEventListener("mousedown", (e) => {
				e.preventDefault(), v(t);
			}), c.append(n);
		}), u >= 0 ? s.setAttribute("aria-activedescendant", `${a}-${u}`) : s.removeAttribute("aria-activedescendant"), m(!0);
	}, g = async (t) => {
		f?.abort();
		let i = f = new AbortController();
		try {
			let r = await e.geocode(t, {
				...n.geocode,
				signal: i.signal
			});
			if (i.signal.aborted || p) return;
			l = r, u = r.length ? 0 : -1, h();
		} catch (e) {
			if (i.signal.aborted || p) return;
			l = [], u = -1, h(r.error), n.onError ? n.onError(e) : console.warn(e);
		}
	}, _ = (e) => {
		clearTimeout(d);
		let t = s.value.trim();
		t.length < 3 ? (f?.abort(), l = [], u = -1, m(!1)) : d = window.setTimeout(() => void g(t), e);
	}, v = (t) => {
		let r = l[t];
		r && (s.value = r.label, m(!1), s.blur(), n.fly !== !1 && e.flyToResult(r, n.flyOptions), n.onSelect?.(r));
	};
	return s.addEventListener("input", () => _(n.debounce ?? 200)), s.addEventListener("keydown", (e) => {
		if (e.key === "ArrowDown" || e.key === "ArrowUp") {
			if (e.preventDefault(), !l.length) return;
			u = (u + (e.key === "ArrowDown" ? 1 : l.length - 1)) % l.length, h(), c.children[u]?.scrollIntoView({ block: "nearest" });
		} else e.key === "Enter" && u >= 0 && !c.hidden ? (e.preventDefault(), v(u)) : e.key === "Escape" && (m(!1), s.blur());
	}), s.addEventListener("focus", () => l.length && h()), s.addEventListener("blur", () => m(!1)), {
		element: o,
		input: s,
		get results() {
			return l;
		},
		search(e) {
			s.value = e, _(0);
		},
		clear() {
			s.value = "", _(0);
		},
		remove() {
			p = !0, clearTimeout(d), f?.abort(), o.remove();
		}
	};
}
export { un as BUILDING_COLOR_RULES, hn as CARTE_THEMES, Da as CLASSES, pn as COLOR_MODES, m as DEFAULT_API, B as DEFAULT_SETTINGS, n as DEG, ml as DouarMap, Bn as GEOCODE_MIN_CHARS, zn as GEOCODE_TYPES, mn as GROUND_CLASSES, pl as IncompleteImageError, ln as LABEL_KINDS, fn as LAYER_CLASSES, vn as PRESETS, Ec as QUALITY_LADDER, gn as QUALITY_SSE, Ca as RAMPS, yn as RETRO_PRESETS, dn as ROAD_NATURES, tn as ROUTE_MAX_POINTS, an as ROUTE_STYLE, nn as RouteError, il as SHADER_LAYERS, Tc as SHADER_PRESETS, Sn as STATE_LAYERS, mc as STYLES, fl as UnsupportedError, xn as WATER_KINDS, Qs as ZONAGE_COLORS, $s as ZONAGE_PALETTES, en as addLoader, zl as addSearchControl, v as apiClient, t as clamp, Oa as className, Tl as convexHull, Fl as coverage, Qr as detectFormat, rn as fetchRoute, sr as fmtDms, kl as frameCommune, Dl as framePitch, Un as geocode, Vr as gpxToGeoJSON, Jr as kmlColor, Zr as kmlToGeoJSON, Ga as materialLabel, Y as parseColor, ei as parseGeoFile, jl as poleOfInaccessibility, Dc as probeDevice, Ea as rampCss, Gn as resultView, Wn as reverseGeocode, Pl as supported, or as toL93, H as toWgs84, e as v3, rc as zonageFillColor, Ml as zonageLabels, ic as zonageLayers, lc as zonageShaders, pc as zonageStyle };

