// The app screen on the page. renderVals() returns every value that stage.html uses in {{ }}.
import { Component } from 'preact';
import view from './stage.html';

export class Stage extends Component {
  constructor(props) {
    super(props);
    this.state = {
      i: null,
      d: null,
      b: 0,
      s: 0,
      k: '',
      f: this.none(),
      g: this.none(),
      h: '',
      on: false,
      cu: null,
      ck: 0,
      q: this.q0(),
      w: this.w0(),
      e: this.e0(),
      ch: -1,
    };
    this.memo = {};
    this.lay = this.props.part === 'layout';
    this.root = (e) => {
      if (e && e !== this.el) {
        this.el = e;
        this.seen(e);
      }
    };
  }
  // graph dialog: view, base, draft and applied conditions, indicators (0 = off, else the draw number)
  q0() {
    const n = { pl: 0, lo: 1, hi: 11, st: [0, 0, 0, 0, 0], na: [0, 0, 0, 0, 0, 0, 0, 0], sh: -1 };
    return { v: 0, base: 0, D: n, F: n, ind: [1, 0, 0, 0, 0, 0, 0, 0, 0], sq: 1, pg: 0 };
  }
  // widget: 0 app / 1 widget over the app / 2 widget over the game, battles counted, vertical, log, pinned, reset, new battle
  w0() {
    return { ph: 0, n: 8, o: this.small() ? 1 : 0, l: 0, p: 0, z: 0, f: 0 };
  }
  // layout editing: on, omitted blocks, text size, row height, fold
  e0() {
    return { ed: 0, om: [0, 0, 0, 0, 0, 0], tx: 15, rw: 24, fo: 1 };
  }
  // a length in the app's own pixels
  ux(n) {
    return 'calc(var(--s)*' + +n.toFixed(2) + ')';
  }
  small() {
    return typeof innerWidth === 'number' && innerWidth <= 760;
  }
  seen(e) {
    if (!this.lay) return;
    e.querySelectorAll('.stage>.p').forEach((x) => {
      x.inert = true;
    });
    if (this.calm()) {
      this.setState((s) => ({ e: { ...s.e, ed: 1 } }));
      return;
    }
    if (typeof IntersectionObserver !== 'function') return;
    this.io = new IntersectionObserver(
      (r) => {
        const v = r[r.length - 1].isIntersecting;
        if (v && !this.own && !this.state.on) this.demo(7);
        if (!v) {
          this.own = false;
          if (this.state.on) this.rest();
        }
      },
      { threshold: 0.35 },
    );
    this.io.observe(e);
  }
  // filter: battle type, platoon, tier range, ship types (DD CA BB CV SS), AUTO (battle type, tier range, ship type)
  none() {
    return { bt: 0, pl: 0, lo: 1, hi: 11, st: [1, 1, 1, 1, 1], au: [0, 0, 0] };
  }
  plain(f) {
    return !f.bt && !f.pl && f.lo === 1 && f.hi === 11 && f.st.every(Boolean) && !f.au.some(Boolean);
  }
  componentWillUnmount() {
    clearTimeout(this.t);
    if (this.io) this.io.disconnect();
    if (this.rb) {
      cancelAnimationFrame(this.rb.af);
      if (this.rb.ro) this.rb.ro.disconnect();
    }
  }
  // ribbon of all scenes (phone): one position 0..6 drives the names, the underline and the plate above; it follows the finger and settles on release
  rib(to) {
    const el = this.el && this.el.querySelector('.zq');
    if (!el) return;
    const r = this.rb || (this.rb = { x: to, q: to });
    r.to = to;
    if (r.el !== el) {
      r.el = el;
      r.W = 0;
      const on = (n, f, o) => el.addEventListener(n, f, o),
        end = (e) => {
          const d = r.d;
          if (!d || e.pointerId !== d.id) return;
          r.d = null;
          if (!d.mv) return;
          r.sk = 1;
          setTimeout(() => {
            r.sk = 0;
          }, 60);
          let n = r.to;
          if (e.type === 'pointerup') {
            n = Math.round(r.x - Math.max(-0.35, Math.min(0.35, (d.v * 60) / r.st)));
            if (n === d.n && Math.abs(e.clientX - d.x) > 28) n += e.clientX < d.x ? 1 : -1;
            n = Math.max(0, Math.min(6, n));
          }
          if (n !== r.to) this.gi(n);
          else this.roll();
        };
      on('pointerdown', (e) => {
        if (!e.button && e.isPrimary) r.d = { id: e.pointerId, x: e.clientX, l: e.clientX, t: e.timeStamp, v: 0, n: r.to };
      });
      on('pointermove', (e) => {
        const d = r.d;
        if (!d || e.pointerId !== d.id) return;
        if (!d.mv) {
          if (Math.abs(e.clientX - d.x) < 7) return;
          d.mv = 1;
          d.s = r.x;
          d.o = e.clientX;
          cancelAnimationFrame(r.af);
          r.af = 0;
          try {
            el.setPointerCapture(d.id);
          } catch (_) {}
        }
        const dt = e.timeStamp - d.t;
        if (dt > 0) {
          d.v = (0.6 * (e.clientX - d.l)) / dt + 0.4 * d.v;
          d.l = e.clientX;
          d.t = e.timeStamp;
        }
        const x = d.s - (e.clientX - d.o) / r.st;
        r.x = x < 0 ? x / 3 : x > 6 ? 6 + (x - 6) / 3 : x;
        r.q = r.x;
        this.lace();
      });
      on('pointerup', end);
      on('pointercancel', end);
      on('dragstart', (e) => e.preventDefault());
      on(
        'click',
        (e) => {
          if (r.sk) {
            e.stopPropagation();
            e.preventDefault();
          }
        },
        true,
      );
      const re = () => {
        r.W = 0;
        this.lace();
      };
      if (typeof ResizeObserver === 'function') {
        if (r.ro) r.ro.disconnect();
        r.ro = new ResizeObserver(re);
        r.ro.observe(el);
      }
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(re);
    }
    if (r.d && r.d.mv) return;
    if (this.calm()) r.x = r.q = to;
    this.lace();
    if (r.x !== to || r.q !== to) this.roll();
  }
  roll() {
    const r = this.rb;
    if (r.af) return;
    let t0 = 0;
    const f = (t) => {
      const dt = t0 ? Math.min(40, t - t0) : 16;
      t0 = t;
      r.x += (r.to - r.x) * (1 - Math.exp(-dt / 85));
      r.q += (r.x - r.q) * (1 - Math.exp(-dt / 90));
      const done = Math.abs(r.to - r.x) < 0.003 && Math.abs(r.to - r.q) < 0.006;
      if (done) r.x = r.q = r.to;
      this.lace();
      r.af = done ? 0 : requestAnimationFrame(f);
    };
    r.af = requestAnimationFrame(f);
  }
  lace() {
    const r = this.rb,
      el = r.el,
      B = [...el.querySelectorAll('.zq_s button')],
      I = [...el.querySelectorAll('.zq_s i')],
      u = el.querySelector('.zq_u');
    if (B.length !== 7 || !el.clientWidth) return;
    if (!r.W) {
      r.R = el.clientWidth / 39;
      r.W = B.map((b) => b.offsetWidth);
    }
    const R = r.R,
      x = r.x,
      S = B.map((_, i) => 1 - 0.3 * Math.min(1, Math.abs(i - x))),
      G = [2.6, 2.6, 4, 2.6, 2.6, 4].map((g) => g * R),
      c = [0];
    for (let i = 0; i < 6; i++) c[i + 1] = c[i] + (r.W[i] * S[i] + r.W[i + 1] * S[i + 1]) / 2 + G[i];
    const f = Math.max(0, Math.min(5, Math.floor(x))),
      k = x - f,
      X = c[f] + (c[f + 1] - c[f]) * k;
    r.st = c[6] / 6;
    B.forEach((b, i) => {
      b.style.transform = 'translateX(' + (c[i] - X).toFixed(2) + 'px) translateX(-50%) scale(' + S[i].toFixed(4) + ')';
      b.style.opacity = (1 - 0.34 * Math.min(1, Math.abs(i - x))).toFixed(3);
    });
    I.forEach((s, i) => {
      if (i < 6) s.style.transform = 'translateX(' + (c[i] + (r.W[i] * S[i]) / 2 + G[i] / 2 - X).toFixed(2) + 'px) skewX(-24deg)';
    });
    const kk = Math.max(0, Math.min(1, k));
    u.style.width = (r.W[f] + (r.W[f + 1] - r.W[f]) * kk + R).toFixed(1) + 'px';
    const pl = (z) => {
      const a = (n) => Math.max(0, Math.min(1, n)),
        s = (n) => n * n * (3 - 2 * n);
      return (s(a(z - 2)) + s(a(z - 5)) + (z < 0 ? z * 0.25 : z > 6 ? (z - 6) * 0.25 : 0)).toFixed(4);
    };
    el.style.setProperty('--p', pl(x));
    el.style.setProperty('--q', pl(r.q));
  }
  kit() {
    if (this.kt) return this.kt;
    const T0 = [
      [
        [
          'Fog-Signal',
          'F.O.G',
          0,
          10,
          'Hakuryu',
          'CV',
          [558, 53.58, 103128, 75, 1.14, 4.57],
          [1597, 51.1, 68686, 40, 0.98, 1.63, 8.7],
          1,
          [123964, 10535, 63240, 133190, 0, 1932],
        ],
        [
          'Drift-Lamp',
          '',
          0,
          10,
          'Preussen',
          'BB',
          [451, 58.76, 105814, 39, 1.03, 1.68],
          [3818, 53.93, 70200, 40, 0.93, 1.55, 8.7],
          1,
          [56066, 27793, 1627, 1078470, 0, 1144],
        ],
        [
          'Neko-Pier',
          'N.K',
          1,
          9,
          'Alsace',
          'BB',
          [557, 59.07, 106878, 39, 0.98, 1.6],
          [9905, 55.54, 72461, 36, 0.91, 1.42, 8.5],
          0,
          [47085, 108976, 16116, 1699370, 0, 1173],
        ],
        [
          'Paper-Hull',
          'N.K',
          1,
          8,
          'Monarch',
          'BB',
          [103, 53.4, 85538, 38, 0.98, 1.58],
          [280, 47.86, 54486, 35, 0.68, 1.05, 8.3],
          0,
          [73461, 97307, 17300, 815480, 0, 1359],
        ],
        [
          'Winter-Moor',
          'V.Q',
          0,
          8,
          'Richelieu',
          'BB',
          [201, 55.22, 76388, 38, 0.93, 1.49],
          [4143, 52.09, 65741, 34, 0.89, 1.35, 8.7],
          1,
          [26853, 11583, 17466, 1313420, 0, 969],
        ],
        [
          'Test-Captain',
          'X.LS',
          9,
          10,
          'Des Moines',
          'CA',
          [550, 60.73, 86678, 34, 0.89, 1.35],
          [4810, 56.34, 64453, 33, 0.88, 1.31, 8.4],
          1,
          [84857, 3728, 16981, 1511080, 1, 1965],
        ],
        [
          'Gale-Eight',
          '9.K',
          0,
          9,
          'Roon',
          'CA',
          [329, 57.75, 69767, 33, 0.98, 1.47],
          [7008, 59.39, 69071, 40, 0.95, 1.58, 8.5],
          1,
          [82002, 3273, 33191, 480950, 2, 2191],
        ],
        [
          'Dusk-Crane',
          '',
          0,
          8,
          'Charles Martel',
          'CA',
          [370, 49.73, 55283, 32, 0.75, 1.09],
          [1050, 53.62, 63246, 35, 0.87, 1.34, 8.7],
          1,
          [77773, 19327, 12250, 990009, 0, 1800],
        ],
        [
          'Helm-Stuck',
          'K.R',
          0,
          9,
          'Fletcher',
          'DD',
          [223, 54.26, 44342, 35, 0.84, 1.28],
          [6847, 53.34, 58922, 34, 0.73, 1.11, 8.2],
          1,
          [15855, 15273, 34208, 531660, 0, 1085],
        ],
        [
          'Chart-Room',
          'A.T',
          0,
          8,
          'Benson',
          'DD',
          [201, 62.69, 47478, 36, 1.14, 1.79],
          [17190, 60.51, 60983, 36, 0.83, 1.3, 8.6],
          0,
          [43206, 21193, 44505, 568300, 2, 2064],
        ],
        [
          'Steel-Gull',
          'N.X',
          0,
          8,
          'Z-23',
          'DD',
          [251, 61.75, 43216, 36, 1, 1.57],
          [2597, 57.95, 65295, 38, 0.86, 1.39, 8.7],
          0,
          [68209, 23476, 85022, 521371, 3, 2986],
        ],
        [
          'Deep-Fathom',
          'A.T',
          0,
          10,
          'U-2501',
          'SS',
          [251, 63.35, 50957, 42, 1.04, 1.79],
          [712, 57.16, 57438, 36, 0.79, 1.23, 8.4],
          0,
          [23690, 18029, 7667, 252530, 1, 1337],
        ],
      ],
      [
        [
          'Bulk-Head',
          '',
          0,
          8,
          'Lexington',
          'CV',
          [491, 43.99, 71839, 71, 0.9, 3.08],
          [9598, 45.25, 55187, 34, 0.73, 1.11, 8.3],
          0,
          [63655, 63720, 43001, 116331, 0, 970],
        ],
        [
          'Old-Salt',
          '',
          0,
          10,
          'Kremlin',
          'BB',
          [139, 55.4, 106452, 38, 0.99, 1.6],
          [892, 53.03, 66415, 34, 0.92, 1.39, 8.3],
          0,
          [126229, 111204, 5689, 748010, 0, 1193],
        ],
        [
          'True-North',
          'O.W',
          1,
          10,
          'Vermont',
          'BB',
          [291, 51.89, 96005, 37, 0.82, 1.31],
          [1418, 52.68, 66630, 36, 0.89, 1.39, 8.1],
          1,
          [49683, 72847, 14533, 1895160, 0, 706],
        ],
        [
          'High-Tide',
          '',
          0,
          10,
          'Preussen',
          'BB',
          [245, 51.84, 80678, 37, 0.81, 1.29],
          [688, 48.26, 60293, 34, 0.79, 1.2, 8.7],
          0,
          [63300, 92020, 5725, 1002070, 0, 764],
        ],
        [
          'Hollow-Anchor',
          'O.W',
          1,
          8,
          'Monarch',
          'BB',
          [262, 63.74, 90186, 40, 1.23, 2.04],
          [738, 57.18, 74320, 39, 0.92, 1.51, 8.1],
          1,
          [127260, 39948, 11083, 2649090, 0, 1372],
        ],
        [
          'Hull-Zero',
          '',
          0,
          10,
          'Worcester',
          'CA',
          [278, 47.84, 56590, 31, 0.73, 1.06],
          [6654, 44.03, 48018, 33, 0.61, 0.91, 8.7],
          0,
          [30681, 46548, 7250, 774410, 0, 676],
        ],
        [
          'Quartz-Flag',
          '',
          0,
          9,
          'Ibuki',
          'CA',
          [354, 56.5, 71774, 33, 0.79, 1.18],
          [1007, 55.21, 64396, 33, 0.86, 1.28, 8.8],
          0,
          [87534, 50299, 31295, 523280, 1, 1412],
        ],
        [
          'Anchor-Drop',
          'D.K',
          0,
          8,
          'Charles Martel',
          'CA',
          [262, 59.54, 69171, 34, 0.9, 1.36],
          [2145, 58.28, 65443, 39, 0.86, 1.41, 8.5],
          1,
          [75198, 30021, 16673, 1131589, 0, 1133],
        ],
        [
          'Sleepy-Bosun',
          '9.K',
          2,
          10,
          'Daring',
          'DD',
          [588, 48.81, 38287, 34, 0.76, 1.14],
          [11255, 52.12, 51206, 36, 0.72, 1.12, 8.3],
          0,
          [19453, 23842, 53315, 683970, 0, 719],
        ],
        [
          'Lantern-Room',
          'V.Q',
          0,
          10,
          'Shimakaze',
          'DD',
          [48, 56.25, 43456, 35, 1, 1.55],
          [14283, 57.87, 59982, 34, 0.77, 1.17, 8.1],
          0,
          [45416, 26674, 80388, 261250, 1, 1277],
        ],
        [
          'Copper-Flag',
          '9.K',
          2,
          8,
          'Benson',
          'DD',
          [453, 43.71, 30757, 32, 0.61, 0.9],
          [7392, 43.87, 41346, 39, 0.58, 0.95, 8.2],
          0,
          [16088, 23101, 52266, 692440, 0, 782],
        ],
        [
          'Storm-Heron',
          'A.B',
          0,
          10,
          'Balao',
          'SS',
          [480, 67.08, 57624, 43, 0.95, 1.65],
          [19312, 64.21, 69415, 36, 0.96, 1.5, 8.1],
          0,
          [61870, 16106, 35236, 301369, 3, 1775],
        ],
      ],
    ];
    // [win, ship, map, time, day, own result: damage, kills, sunk, spotting, XP, division]
    const LOG = [
      [1, 'Des Moines', 'Islands of Ice', '22:31', 0, null],
      [1, 'Yamato', 'Two Brothers', '22:13', 0, [151851, 1, 0, 9395, 2184, 2]],
      [1, 'Yamato', 'Okinawa', '21:55', 0, [89542, 1, 0, 20281, 1654, 1]],
      [0, 'Shimakaze', 'Hotspot', '21:36', 0, [56511, 0, 1, 55907, 1225, 2]],
      [1, 'Zao', 'Northern Lights', '21:18', 0, [98773, 2, 0, 27734, 2338, 1]],
      [0, 'Montana', 'Trap', '20:58', 0, [107153, 0, 0, 1289, 1061, 2]],
      [1, 'Des Moines', 'Shatter', '20:40', 0, [104325, 3, 0, 7190, 2566, 1]],
      [1, 'Yamato', 'Sleeping Giant', '20:22', 0, [130124, 1, 0, 13776, 2046, 2]],
      [0, 'Gearing', 'Islands of Ice', '20:06', 0, [41636, 0, 0, 77961, 1086, 1]],
      [1, 'Gearing', 'Sleeping Giant', '23:06', 1, [88135, 3, 0, 82561, 3228, 2]],
      [0, 'Gearing', 'Trap', '22:42', 1, null],
      [1, 'Yamato', 'Two Brothers', '22:12', 1, null],
      [0, 'Bismarck', 'Hotspot', '21:42', 1, null],
      [1, 'Amagi', 'Shatter', '21:12', 1, null],
      [1, 'Hakuryu', 'Okinawa', '23:12', 2, null],
      [0, 'Cleveland', 'Northern Lights', '22:42', 2, null],
      [1, 'Kagero', 'Sleeping Giant', '22:12', 2, null],
      [1, 'Yamato', 'Islands of Ice', '21:42', 2, null],
      [0, 'Zao', 'Two Brothers', '23:06', 3, null],
      [1, 'Montana', 'Hotspot', '22:36', 3, null],
      [1, 'Shimakaze', 'Trap', '22:06', 3, null],
      [0, 'Yamato', 'Okinawa', '21:36', 3, null],
      [1, 'Des Moines', 'Trap', '22:48', 4, null],
      [0, 'Gearing', 'Shatter', '22:18', 4, null],
      [1, 'Zao', 'Hotspot', '21:48', 4, null],
    ];
    const DAYS = [
      ['今日', '12.05'],
      ['昨日', '12.04'],
      ['12.03', '12.03'],
      ['12.01', '12.01'],
      ['11.29', '11.29'],
    ];
    const SH = {
      CV: { 10: 'Hakuryu,Midway,Audacious', 8: 'Lexington,Shokaku,Implacable' },
      BB: {
        10: 'Yamato,Montana,Kremlin,Preussen,Conqueror,Vermont,Schlieffen,Thunderer',
        9: 'Iowa,Izumo,Musashi,Alsace,Lion,Jean Bart,Missouri',
        8: 'Amagi,Bismarck,Richelieu,Monarch,North Carolina,Tirpitz,Vanguard,Massachusetts',
      },
      CA: {
        10: 'Des Moines,Zao,Hindenburg,Worcester,Minotaur,Moskva,Henri IV,Venezia',
        9: 'Buffalo,Ibuki,Roon,Neptune,Seattle,Saint-Louis',
        8: 'Cleveland,Baltimore,Mogami,Admiral Hipper,Atago,Charles Martel,Chapayev,Edinburgh',
      },
      DD: {
        10: 'Shimakaze,Gearing,Daring,Khabarovsk,Z-52,Harugumo,Halland',
        9: 'Fletcher,Yugumo,Z-46,Jutland,Tashkent,Kitakaze',
        8: 'Benson,Kagero,Z-23,Lightning,Akizuki,Cossack',
      },
      SS: { 10: 'Balao,U-2501,Thrasher', 8: 'Salmon,U-190,Sturdy' },
    };
    const A = 'Grey,Salt,Iron,North,Quiet,Rusty,Blue,Late,Foggy,Brass,Copper,Dusk,Slow,Amber,Frost,Tidal,Cedar,Pale,Lone,Moss,Zinc,Rain,Cobalt,Paper'.split(
      ',',
    );
    const N = 'Buoy,Gull,Lamp,Keel,Kite,Anchor,Bell,Rope,Oar,Crate,Heron,Pier,Cabin,Reef,Whale,Spray,Chart,Radar,Deck,Crab,Sonar,Tide,Drum,Hatch'.split(',');
    const TG = 'F.O.G,N.K,V.Q,9.K,K.R,A.T,N.X,O.W,D.K,A.B,T.7,B.2,L.M,P.N,Q.5,R.V,U.F,W.J,4.E,6.T,Z.3,M.O.P,T.E.A,J.2,C.U,G.N,Y.8,5.P,H.L,E.G.G'.split(',');
    const PB = {
      B: [
        [0, 1, 6, 99073, 0, 1, 1861, 36.1, null, 2308, 1, 45, '20:07'],
        [0, 1, 10, 54113, 1, 0, 55051, 29.1, 21.4, 1845, 1, 20, '20:22'],
        [0, 0, 0, 66055, 0, 0, 26016, 36.5, null, 871, 1, 0, '20:47'],
        [1, 0, 6, 73830, 0, 1, 12388, 26.0, null, 896, 1, 45, '20:02'],
        [1, 0, 2, 53198, 0, 1, 49954, 25.9, 22.8, 1110, 2, 0, '20:19'],
        [1, 1, 3, 94157, 0, 0, 22701, 27.7, null, 2035, 1, 20, '20:43'],
        [1, 1, 0, 73805, 0, 1, 24391, 25.5, null, 1924, 1, 0, '21:01'],
        [1, 1, 16, 130502, 2, 1, 20557, 22.3, null, 2193, 1, 10, '21:25'],
        [1, 1, 11, 56100, 1, 1, 17101, 40.1, null, 1621, 1, 45, '21:42'],
        [1, 0, 2, 30718, 2, 1, 61155, 24.1, 19.0, 1158, 1, 0, '22:00'],
        [1, 1, 15, 66975, 0, 1, 56824, 39.4, 10.8, 2310, 2, 0, '22:17'],
        [1, 1, 8, 75114, 0, 1, 55275, 35.7, null, 1784, 2, 0, '22:32'],
        [2, 0, 0, 27984, 1, 0, 6177, 36.1, null, 954, 1, 10, '20:06'],
        [2, 1, 1, 144407, 0, 0, 10820, 28.3, null, 1697, 3, 20, '20:21'],
        [2, 0, 6, 74887, 1, 0, 8228, 24.8, null, 1180, 1, 0, '20:45'],
        [3, 0, 14, 54277, 1, 1, 14701, 40.2, null, 1109, 1, 10, '20:04'],
        [3, 1, 2, 46826, 1, 1, 55720, 40.8, 23.2, 2056, 2, 45, '20:24'],
        [3, 1, 1, 65043, 0, 0, 13441, 31.6, null, 1573, 1, 30, '20:47'],
        [3, 1, 7, 103290, 3, 0, 4145, 27.3, null, 1935, 3, 30, '21:01'],
        [3, 0, 15, 35535, 2, 0, 56777, 31.0, 19.5, 946, 1, 10, '21:20'],
        [4, 0, 11, 49174, 0, 1, 1280, 34.2, null, 1132, 2, 0, '20:02'],
        [4, 0, 12, 43783, 1, 0, 1342, 31.8, null, 1038, 1, 0, '20:24'],
        [4, 1, 14, 48008, 0, 1, 20653, 35.9, null, 1666, 2, 20, '20:44'],
        [4, 1, 2, 23505, 0, 0, 46803, 40.9, 7.9, 2021, 2, 30, '20:59'],
        [4, 1, 1, 84120, 0, 1, 1482, 40.6, null, 1661, 1, 0, '21:21'],
        [5, 1, 15, 34086, 1, 1, 53709, 28.7, 17.3, 1581, 1, 0, '20:05'],
        [5, 1, 0, 69752, 1, 1, 22960, 24.2, null, 2230, 1, 0, '20:27'],
        [5, 1, 6, 132578, 0, 1, 19312, 33.0, null, 2339, 1, 10, '20:44'],
        [5, 0, 11, 59158, 0, 1, 5421, 33.3, null, 1053, 1, 0, '21:06'],
        [5, 0, 0, 74201, 0, 0, 6165, 28.2, null, 1212, 2, 0, '21:21'],
        [5, 0, 6, 88725, 2, 0, 6715, 31.4, null, 1015, 3, 10, '21:41'],
        [5, 1, 15, 72843, 2, 1, 46509, 40.6, 13.9, 1875, 1, 0, '22:01'],
        [6, 1, 14, 90984, 1, 1, 20182, 40.3, null, 1729, 1, 45, '20:02'],
        [6, 0, 11, 98836, 1, 0, 13168, 39.8, null, 1151, 1, 10, '20:23'],
        [6, 0, 11, 69363, 0, 0, 5357, 40.9, null, 1033, 2, 30, '20:39'],
        [6, 1, 0, 102379, 0, 1, 23561, 33.7, null, 2145, 1, 10, '21:02'],
        [6, 1, 3, 85681, 0, 1, 5976, 26.8, null, 1909, 1, 30, '21:24'],
        [6, 0, 1, 37189, 1, 0, 19576, 35.1, null, 1228, 3, 10, '21:41'],
        [6, 1, 4, 81866, 1, 1, 1303, 30.8, null, 2168, 1, 45, '21:54'],
        [6, 0, 8, 51456, 0, 0, 43511, 39.3, null, 864, 2, 30, '22:21'],
        [6, 0, 12, 85167, 0, 0, 16705, 32.3, null, 821, 3, 0, '22:36'],
        [7, 0, 11, 80291, 0, 1, 1341, 35.7, null, 1240, 2, 30, '20:07'],
        [7, 1, 0, 97430, 2, 1, 13542, 40.1, null, 2129, 1, 0, '20:26'],
        [7, 0, 1, 55020, 0, 0, 6110, 33.8, null, 819, 1, 30, '20:44'],
        [7, 1, 9, 80540, 3, 1, 30265, 29.6, null, 2053, 1, 10, '20:58'],
        [7, 0, 2, 28685, 2, 1, 46524, 29.1, 5.1, 1113, 1, 20, '21:24'],
        [8, 1, 2, 73242, 1, 1, 48214, 23.2, 8.7, 2231, 1, 20, '20:02'],
        [8, 1, 11, 122954, 1, 0, 4702, 24.5, null, 1535, 1, 0, '20:28'],
        [8, 0, 7, 82004, 0, 1, 14982, 26.5, null, 1194, 2, 0, '20:39'],
        [8, 1, 10, 79516, 1, 1, 55529, 24.9, 23.0, 2102, 1, 30, '20:58'],
        [8, 0, 0, 80527, 1, 1, 12613, 35.3, null, 969, 1, 0, '21:21'],
        [8, 1, 14, 74282, 1, 1, 2718, 35.7, null, 1826, 1, 45, '21:41'],
        [8, 1, 15, 51675, 1, 0, 54085, 36.1, 11.9, 1602, 1, 0, '21:57'],
        [9, 1, 1, 30515, 0, 1, 14103, 28.6, null, 1885, 1, 20, '20:06'],
        [9, 1, 2, 44365, 0, 0, 53553, 23.4, 21.4, 2262, 2, 0, '20:27'],
        [9, 0, 2, 37640, 0, 0, 57951, 26.5, 13.6, 814, 1, 0, '20:38'],
        [9, 1, 8, 78160, 0, 1, 31134, 24.2, null, 2091, 1, 10, '21:00'],
        [9, 0, 9, 68434, 2, 0, 23743, 26.4, null, 835, 2, 30, '21:21'],
        [10, 0, 7, 80255, 0, 1, 20561, 40.9, null, 1010, 1, 0, '20:03'],
        [10, 1, 14, 70969, 0, 1, 10697, 22.1, null, 1572, 3, 10, '20:21'],
        [10, 1, 0, 12264, 1, 0, 10430, 28.7, null, 1600, 1, 0, '20:45'],
        [11, 1, 0, 48631, 1, 1, 20500, 31.5, null, 2188, 1, 0, '20:06'],
        [11, 0, 4, 45038, 0, 1, 1994, 25.7, null, 1113, 3, 10, '20:22'],
        [11, 0, 5, 47276, 4, 0, 56037, 32.3, 22.4, 1069, 3, 0, '20:47'],
        [11, 1, 0, 58226, 0, 0, 16224, 29.2, null, 2054, 3, 0, '21:01'],
        [11, 0, 8, 126946, 2, 1, 17358, 24.6, null, 1017, 1, 45, '21:22'],
        [11, 0, 2, 42046, 0, 0, 55423, 23.6, 12.6, 1059, 1, 0, '21:35'],
        [11, 0, 5, 39501, 0, 1, 66327, 38.8, 21.7, 832, 1, 10, '22:02'],
        [12, 1, 0, 73050, 0, 0, 39415, 22.5, null, 1642, 3, 30, '20:00'],
        [12, 1, 9, 81398, 2, 1, 12051, 29.3, null, 1631, 1, 0, '20:21'],
        [12, 1, 1, 74114, 0, 0, 12178, 32.3, null, 2151, 1, 0, '20:39'],
        [13, 1, 0, 104382, 1, 1, 24435, 40.0, null, 2043, 1, 20, '20:06'],
        [13, 0, 1, 78313, 2, 1, 20679, 33.8, null, 873, 1, 0, '20:27'],
        [13, 1, 6, 90114, 1, 0, 9289, 30.3, null, 1887, 1, 0, '20:45'],
        [13, 0, 13, 50108, 0, 0, 14379, 36.6, null, 1221, 2, 10, '21:04'],
        [13, 0, 5, 55825, 2, 1, 62704, 23.0, 23.6, 814, 2, 0, '21:23'],
        [13, 1, 8, 72965, 1, 0, 48254, 37.6, null, 1779, 2, 0, '21:38'],
        [13, 0, 3, 74983, 0, 0, 3462, 39.3, null, 827, 2, 10, '21:59'],
        [14, 1, 1, 118067, 1, 1, 2995, 25.2, null, 1604, 3, 0, '20:03'],
        [14, 0, 10, 39430, 0, 1, 42638, 32.1, 5.8, 889, 3, 0, '20:20'],
        [14, 1, 5, 45488, 1, 1, 49041, 28.0, 4.5, 1786, 2, 20, '20:45'],
        [14, 0, 5, 34749, 0, 1, 43674, 33.0, 22.7, 1050, 1, 20, '20:59'],
        [14, 1, 10, 40515, 0, 1, 61956, 31.9, 9.7, 1586, 1, 45, '21:21'],
        [15, 1, 6, 148105, 3, 0, 1314, 40.4, null, 1532, 3, 0, '20:01'],
        [15, 1, 0, 143571, 1, 0, 31038, 28.7, null, 2205, 3, 20, '20:28'],
        [15, 0, 5, 33592, 0, 0, 52663, 28.5, 19.7, 990, 1, 30, '20:44'],
        [16, 0, 3, 62287, 0, 1, 7898, 34.9, null, 944, 1, 0, '20:08'],
        [16, 0, 8, 80154, 1, 1, 39524, 27.6, null, 1158, 2, 0, '20:21'],
        [17, 1, 3, 135693, 1, 1, 22534, 34.5, null, 2007, 3, 45, '21:48'],
        [17, 0, 5, 36376, 0, 1, 43715, 26.4, 13.7, 1068, 1, 0, '22:18'],
        [17, 1, 0, 95778, 3, 0, 20845, 28.3, null, 1880, 1, 0, '22:48'],
        [18, 0, 1, 79430, 1, 1, 23173, 30.2, null, 946, 1, 30, '21:36'],
        [18, 1, 2, 70223, 2, 1, 44219, 40.1, 6.8, 1964, 1, 0, '22:06'],
        [18, 1, 4, 139493, 1, 1, 22334, 39.1, null, 2283, 2, 45, '22:36'],
        [18, 0, 3, 88814, 2, 0, 1742, 34.8, null, 850, 1, 0, '23:06'],
        [19, 1, 1, 82051, 0, 1, 24016, 30.4, null, 1795, 1, 30, '21:42'],
        [19, 1, 10, 86460, 1, 1, 45602, 38.5, 21.4, 1832, 1, 0, '22:12'],
        [19, 0, 9, 82477, 2, 1, 27304, 34.9, null, 1134, 1, 0, '22:42'],
        [19, 1, 8, 77968, 0, 1, 46442, 24.2, null, 2030, 1, 0, '23:12'],
        [20, 1, 7, 107241, 3, 0, 2721, 40.0, null, 1581, 3, 30, '21:12'],
        [20, 0, 6, 85094, 0, 1, 16663, 36.3, null, 887, 1, 10, '21:42'],
        [20, 1, 1, 175049, 0, 1, 27910, 36.6, null, 1595, 1, 0, '22:12'],
        [20, 0, 5, 18871, 2, 1, 64292, 30.2, 8.4, 1243, 1, 30, '22:42'],
        [20, 1, 5, 88135, 3, 0, 82561, 19.6, 16.7, 3228, 2, 30, '23:06'],
        [21, 0, 5, 41636, 0, 0, 77961, 46.6, 0.0, 1086, 1, 0, '20:06'],
        [21, 1, 1, 130124, 1, 0, 13776, 30.5, null, 2046, 2, 0, '20:22'],
        [21, 1, 0, 104325, 3, 0, 7190, 31.9, null, 2566, 1, 0, '20:40'],
        [21, 0, 4, 107153, 0, 0, 1289, 39.4, null, 1061, 2, 0, '20:58'],
        [21, 1, 3, 98773, 2, 0, 27734, 35.2, null, 2338, 1, 20, '21:18'],
        [21, 0, 2, 56511, 0, 1, 55907, 35.4, 21.4, 1225, 2, 10, '21:36'],
        [21, 1, 1, 89542, 1, 0, 20281, 27.1, null, 1654, 1, 10, '21:55'],
        [21, 1, 1, 151851, 1, 0, 9395, 35.8, null, 2184, 2, 0, '22:13'],
        [21, 1, 0, 84857, 1, 0, 16981, 24.5, null, 1965, 1, 20, '22:31'],
      ],
      S: [
        'Des Moines',
        'Yamato',
        'Shimakaze',
        'Zao',
        'Montana',
        'Gearing',
        'Bismarck',
        'Amagi',
        'Hakuryu',
        'Cleveland',
        'Kagero',
        'Kremlin',
        'Hindenburg',
        'Conqueror',
        'Henri IV',
        'Halland',
        'Venezia',
      ],
      M: [
        ['CA', 'US', '10'],
        ['BB', 'JP', '10'],
        ['DD', 'JP', '10'],
        ['CA', 'JP', '10'],
        ['BB', 'US', '10'],
        ['DD', 'US', '10'],
        ['BB', 'DE', '8'],
        ['BB', 'JP', '8'],
        ['CV', 'JP', '10'],
        ['CA', 'US', '8'],
        ['DD', 'JP', '8'],
        ['BB', 'RU', '10'],
        ['CA', 'DE', '10'],
        ['BB', 'UK', '10'],
        ['CA', 'FR', '10'],
        ['DD', 'EU', '10'],
        ['CA', 'IT', '10'],
      ],
      D: [
        '11/6',
        '11/7',
        '11/9',
        '11/10',
        '11/11',
        '11/13',
        '11/17',
        '11/19',
        '11/20',
        '11/21',
        '11/22',
        '11/23',
        '11/24',
        '11/25',
        '11/26',
        '11/27',
        '11/28',
        '11/29',
        '12/1',
        '12/3',
        '12/4',
        '12/5',
      ],
    };
    return (this.kt = { T0, LOG, DAYS, SH, A, N, TG, PB });
  }
  // sample data for one past battle, always the same for the same battle
  make(b) {
    const K = this.kit();
    if (b === 0) return K.T0;
    let q = b * 48271 + 977;
    const R = () => {
      q = (q + 0x6d2b79f5) | 0;
      let t = Math.imul(q ^ (q >>> 15), 1 | q);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    for (let j = 0; j < 9; j++) R();
    const G = (m, s) => m + s * Math.sqrt(-2 * Math.log(1 - R())) * Math.cos(6.2832 * R());
    const cl = (v, a, z) => Math.min(z, Math.max(a, v)),
      I = (n) => Math.floor(R() * n),
      r2 = (v) => Math.round(v * 100) / 100;
    const [win, own, , , , me] = K.LOG[b];
    let ty, tr;
    for (const c in K.SH)
      for (const t in K.SH[c])
        if (K.SH[c][t].split(',').includes(own)) {
          ty = c;
          tr = +t;
        }
    const cv = ty === 'CV' || R() < 0.4 ? 1 : 0,
      ss = R() < 0.35 ? 1 : 0,
      dd = 3 + I(2),
      bb = 3 + I(3 - cv - ss + (dd < 4 ? 1 : 0)),
      n = { CV: cv, BB: bb, CA: 12 - cv - ss - dd - bb, DD: dd, SS: ss };
    const tiers = {};
    for (const c in n) {
      tiers[c] = Array.from({ length: n[c] }, () => (c === 'CV' || c === 'SS' ? (R() < 0.6 ? 10 : 8) : 8 + I(3)));
      if (c === ty) tiers[c][0] = tr;
      tiers[c].sort((x, y) => y - x);
    }
    const D = { CV: 84, BB: 88, CA: 68, DD: 43, SS: 50 },
      SV = { CV: 72, BB: 38, CA: 34, DD: 35, SS: 42 },
      HP = { CV: 52, BB: 84, CA: 46, DD: 20, SS: 17 },
      SP = { CV: 52, BB: 9, CA: 15, DD: 44, SS: 14 },
      PO = { CV: 130, BB: 1300, CA: 780, DD: 500, SS: 270 };
    const names = new Set();
    const team = (ally) => {
      const P = [];
      for (const c in n) {
        const used = [];
        tiers[c].forEach((t) => {
          const mine = ally && c === ty && t === tr && !P.some((p) => p.me),
            pool = K.SH[c][t].split(',').filter((x) => !used.includes(x) && x !== own);
          const ship = mine ? own : pool[I(pool.length)];
          used.push(ship);
          let nm;
          do nm = K.A[I(24)] + '-' + K.N[I(24)];
          while (names.has(nm));
          names.add(nm);
          P.push({ me: mine, n: mine ? 'Test-Captain' : nm, g: mine ? 'X.LS' : R() < 0.7 ? K.TG[I(30)] : '', v: 0, t, sh: ship, y: c });
        });
      }
      const div = (v, first) => {
        const x = first ?? P.findIndex((p) => !p.me && !p.v && R() < 0.25);
        if (x < 0) return;
        const f = P.filter((p, j) => j !== x && !p.v && !p.me),
          o = f[I(f.length)];
        P[x].v = o.v = v;
        if (!P[x].g) P[x].g = K.TG[I(30)];
        o.g = P[x].g;
      };
      const mi = P.findIndex((p) => p.me);
      if (mi >= 0 && me && me[5] === 2) div(1, mi);
      else if (R() < 0.75) div(1);
      if (R() < 0.4) div(2);
      P.forEach((p) => {
        const k = (p.t - 8) * 0.13 + 0.86,
          w = p.me ? cl(G(57.5, 2), 54, 62) : cl(G(54, 5.6), 41, 70),
          sv = Math.round(cl(G(SV[p.y] + (w - 54) * 0.2, 2), 28, 82)),
          kl = r2(cl(G(0.93 + (w - 54) * 0.02, 0.1), 0.5, 1.45));
        p.s = [30 + Math.round(R() * R() * 900), r2(w), Math.round(D[p.y] * 1000 * k * (1 + (w - 54) * 0.017) * G(1, 0.06)), sv, kl, r2(kl / (1 - sv / 100))];
        const cw = r2(p.me ? 56.34 - b * 0.004 : cl(G(54, 3.9) + (w - 54) * 0.35, 42, 68)),
          cb = p.me ? 4810 - b : Math.round(cl(Math.exp(G(7.9, 1.1)), 130, 23000)),
          cd = p.me ? 64453 - b * 21 : Math.round(62500 * (1 + (cw - 54) * 0.02) * G(1, 0.06)),
          cs = p.me ? 33 : Math.round(cl(G(36, 2), 31, 41)),
          ck = r2((cd / 74000) * (0.92 + R() * 0.14));
        p.c = [cb, cw, cd, cs, p.me ? 0.88 : ck, p.me ? 1.31 : r2(ck / (1 - cs / 100)), p.me ? 8.4 : (81 + I(8)) / 10];
      });
      return P;
    };
    const ally = team(true),
      foe = team(false),
      W = win ? ally : foe,
      Z = win ? foe : ally;
    const res = (P, won) => {
      let sunk = won ? 4 + I(4) : 9 + I(4);
      P.forEach((p) => {
        p.a = 1;
      });
      const self = P.find((p) => p.me);
      if (self && me && me[2]) {
        self.a = 0;
        sunk--;
      }
      const o = P.filter((p) => !(p.me && me))
        .map((p) => [R(), p])
        .sort((x, y) => x[0] - y[0]);
      o.slice(0, sunk).forEach((x) => {
        x[1].a = 0;
      });
      P.forEach((p) => {
        const d = Math.round(cl(D[p.y] * 1000 * G(won ? 1.08 : 0.8, 0.33), 6200 + R() * 9000, 148000 + R() * 26000));
        p.r = [
          d,
          Math.round(HP[p.y] * 1000 * (p.a ? 0.08 + R() * 0.65 : G(1, 0.1))),
          Math.round(SP[p.y] * 1000 * Math.exp(G(-0.15, 0.6))),
          Math.round(PO[p.y] * 1000 * cl(G(1, 0.4), 0.2 + R() * 0.15, 1.9 + R() * 0.3)),
          0,
          0,
        ];
        if (p.me && me) {
          p.r[0] = me[0];
          p.r[2] = me[3];
          p.r[4] = me[1];
        }
      });
    };
    res(W, true);
    res(Z, false);
    const kills = (P, V) => {
      let k = V.filter((p) => !p.a).length - (P.some((p) => p.me) && me ? me[1] : 0);
      const o = P.filter((p) => !(p.me && me)),
        tot = o.reduce((x, p) => x + p.r[0], 0);
      while (k-- > 0) {
        let x = R() * tot,
          j = 0;
        while (j < o.length - 1 && (x -= o[j].r[0]) > 0) j++;
        o[j].r[4]++;
      }
    };
    kills(W, Z);
    kills(Z, W);
    [
      [W, 1.4],
      [Z, 0.92],
    ].forEach(([P, m]) =>
      P.forEach((p) => {
        p.r[5] = p.me && me ? me[4] : Math.round(cl(((p.r[0] / (D[p.y] * 1000)) * 620 + p.r[4] * 210 + p.r[2] * 0.006 + 260) * m, 320, 3100));
      }),
    );
    return [ally, foe].map((P) => P.map((p) => [p.n, p.g, p.me ? 9 + p.v : p.v, p.t, p.sh, p.y, p.s, p.c, p.a, p.r]));
  }
  // career totals of one player under a filter; each player keeps the same made-up habits
  sift(c, y, key, f) {
    let q = key * 7919 + 131;
    const R = () => {
      q = (q + 0x6d2b79f5) | 0;
      let t = Math.imul(q ^ (q >>> 15), 1 | q);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    for (let j = 0; j < 7; j++) R();
    const G = (s) => s * Math.sqrt(-2 * Math.log(1 - R())) * Math.cos(6.2832 * R()),
      Y = ['DD', 'CA', 'BB', 'CV', 'SS'],
      own = Y.indexOf(y);
    const T = [0.24, 0.3, 0.33, 0.05, 0.06].map((w, k) => ({
      w: w * (0.5 + R()) + (k === own ? 1 + R() * 0.7 : 0),
      v: G(3.4),
      m: [0.62, 0.97, 1.22, 1.15, 0.68][k] * (0.93 + R() * 0.14),
      s: [-2, -1, 2, 30, 5][k],
      on: f.au[2] ? k === own : f.st[k],
    }));
    const lo = f.au[1] ? 8 : f.lo,
      hi = f.au[1] ? 10 : f.hi;
    const Z = [0.01, 0.01, 0.02, 0.03, 0.05, 0.08, 0.09, 0.2, 0.17, 0.28, 0.06].map((w, k) => ({
      w: w * (0.6 + R() * 0.8),
      v: (7 - k) * 0.3 + G(0.8),
      m: 0.35 + (k + 1) * 0.075,
      n: k + 1,
      on: k + 1 >= lo && k + 1 <= hi,
    }));
    const P = [
        [0.62, -1.3],
        [0.24, 2.2],
        [0.14, 3.8],
      ].map(([w, v], k) => ({ w: w * (0.6 + R() * 0.8), v: v + G(0.6), on: !f.pl || f.pl === k + 1 })),
      rk = [0.05 + R() * 0.06, G(2)];
    const av = (A, k, sel) => {
        const B = sel ? A.filter((x) => x.on) : A,
          w = B.reduce((x, o) => x + o.w, 0);
        return k ? B.reduce((x, o) => x + o.w * o[k], 0) / w : w;
      },
      sh = (A) => av(A, '', 1) / av(A, '', 0),
      dl = (A, k) => av(A, k, 1) - av(A, k, 0),
      r2 = (v) => Math.round(v * 100) / 100,
      rank = f.bt === 1 && !f.au[0];
    const dv = dl(T, 'v') + dl(Z, 'v') + dl(P, 'v') + (rank ? rk[1] : 0),
      n = Math.max(1, Math.round(c[0] * sh(T) * sh(Z) * sh(P) * (rank ? rk[0] : 1))),
      w = r2(Math.min(74, Math.max(36, c[1] + dv)));
    const dm = Math.round(((((c[2] * av(T, 'm', 1)) / av(T, 'm', 0)) * av(Z, 'm', 1)) / av(Z, 'm', 0)) * (1 + dv * 0.012)),
      s = Math.round(Math.min(82, Math.max(24, c[3] + dl(T, 's') + dv * 0.2))),
      k = r2(Math.max(0.3, c[4] * (1 + dv * 0.022)));
    return [n, w, dm, s, k, r2(k / (1 - s / 100)), Math.round(Math.min(hi, Math.max(lo, c[6] + dl(Z, 'n'))) * 10) / 10];
  }
  view(b, F) {
    const id = b + JSON.stringify(F),
      std = this.plain(F);
    if (this.memo[id]) return this.memo[id];
    const C = {
      CV: 'M0 0h7.7v3H0zM0 3.9h7.7V7H0zM8.4 0h2L14 3.5 10.4 7h-2z',
      BB: 'M0 0h5.6L3 7H0zM6.4 0h2.2L5.8 7H3.6zM9.3 0h1.2L14 3.5 10.5 7h-4z',
      CA: 'M0 0h7.2L4.1 7H0zM8.1 0h2.5L14 3.5 10.6 7H5z',
      DD: 'M0 0l14 3.5L0 7z',
      SS: 'M0 0h1.6v7H0zM3 .6l11 2.9L3 6.4z',
    };
    const S =
        'M2 20a2.4 2.4 0 002 1 2.4 2.4 0 002-1 2.4 2.4 0 012-1 2.4 2.4 0 012 1 2.4 2.4 0 002 1 2.4 2.4 0 002-1 2.4 2.4 0 012-1 2.4 2.4 0 012 1 2.4 2.4 0 002 1 2.4 2.4 0 002-1M4 18l-1-5h18l-2 4M5 13V7h8l4 6M7 7V3H6',
      f = (v) => v.toLocaleString('en-US'),
      p2 = (v) => v.toFixed(2) + '%',
      bn = (v, n) => (n < 500 ? 0 : v < 49 ? 1 : v < 52 ? 2 : v < 57 ? 3 : v < 60 ? 4 : 5);
    const raw = std
      ? this.make(b)
      : this.make(b).map((P, x) =>
          P.map((p, j) => {
            const o = p.slice();
            o[7] = this.sift(p[7], p[5], b * 40 + x * 20 + j + 1, F);
            return o;
          }),
        );
    const T = raw.map((P) =>
      P.map((p, j) => {
        const [n, g, v, t, sh, y, s, c, a, r] = p;
        return {
          c: 'k' + j + (v >= 9 ? ' me' : '') + (c[1] >= 60 && c[0] >= 500 ? ' top' : '') + (a ? '' : ' sunk'),
          v: 'v' + (v % 9),
          g: g && '[' + g + ']',
          gc: g ? 'cg' : 'no',
          n,
          y: 't' + y,
          p: C[y],
          h: sh,
          tr: t,
          sb: f(s[0]),
          sw: p2(s[1]),
          swc: 'c' + bn(s[1], 999),
          sd: f(s[2]),
          ss: s[3] + '%',
          sk: s[4],
          sx: s[5],
          ct: c[6].toFixed(1),
          cb: f(c[0]),
          cw: p2(c[1]),
          cwc: 'c' + bn(c[1], c[0]),
          cd: f(c[2]),
          cs: c[3] + '%',
          ck: c[4],
          cx: c[5],
          a: a ? S : S + 'M3 3l18 18',
          rd: f(r[0]),
          rt: f(r[1]),
          rs: f(r[2]),
          rp: f(r[3]),
          rk: r[4],
          rx: f(r[5]),
        };
      }),
    );
    const avg = raw.map((P) => [1, 2, 5].map((k) => P.reduce((x, p) => x + p[7][k], 0) / 12));
    if (b === 0 && std) {
      avg[0] = [54.9, 64248, 1.47];
      avg[1] = [52.67, 60221, 1.38];
    }
    const donut = (P, cx) => {
      const n = [0, 0, 0, 0, 0, 0];
      P.forEach((p) => n[bn(p[7][1], p[7][0])]++);
      let a = -Math.PI / 2;
      const o = {};
      n.forEach((k, j) => {
        if (!k) {
          o['p' + j] = 'M0 0';
          o['n' + j] = '';
          o['x' + j] = o['y' + j] = 0;
          return;
        }
        const z = a + Math.min(k / 12, 0.9999) * 2 * Math.PI,
          P2 = (r, w) => (cx + r * Math.cos(w)).toFixed(2) + ' ' + (110 + r * Math.sin(w)).toFixed(2),
          B = z - a > Math.PI ? 1 : 0,
          m = (a + z) / 2;
        o['p' + j] = `M${P2(46.3, a)} A46.3 46.3 0 ${B} 1 ${P2(46.3, z)} L${P2(27.2, z)} A27.2 27.2 0 ${B} 0 ${P2(27.2, a)}Z`;
        o['n' + j] = k;
        o['x' + j] = (cx + 36.7 * Math.cos(m)).toFixed(1);
        o['y' + j] = (114.2 + 36.7 * Math.sin(m)).toFixed(1);
        a = z;
      });
      return o;
    };
    const g2 = (v) => String(Math.round(v * 100) / 100),
      sg = (v, s) => (v > 0 ? '+' : '') + s,
      D = avg[0].map((x, k) => x - avg[1][k]),
      cc = (v) => 'df' + (v < -0.004 ? ' dn' + '_' : '');
    const dv = (P, k) => (P.some((p) => p[2] % 9 === k) ? 'on' : '');
    return (this.memo[id] = {
      A: T[0],
      E: T[1],
      dA: donut(raw[0], 138),
      dE: donut(raw[1], 382),
      a1: dv(raw[0], 1),
      a2: dv(raw[0], 2),
      e1: dv(raw[1], 1),
      e2: dv(raw[1], 2),
      q: {
        a0: g2(avg[0][0]),
        e0: g2(avg[1][0]),
        d0: sg(D[0], g2(D[0])),
        c0: cc(D[0]),
        a1: f(Math.round(avg[0][1])),
        e1: f(Math.round(avg[1][1])),
        d1: sg(D[1], f(Math.round(D[1]))),
        c1: cc(D[1]),
        a2: g2(avg[0][2]),
        e2: g2(avg[1][2]),
        d2: sg(D[2], g2(D[2])),
        c2: cc(D[2]),
      },
    });
  }
  go(b, k, auto) {
    if (!auto) clearTimeout(this.t);
    const last = this.kit().LOG.length - 1;
    this.setState((s) => ({ i: 5, d: null, b: Math.min(last, Math.max(0, b)), s: s.s + 1, k }));
  }
  // a short unattended demo; any click stops it
  play(steps) {
    clearTimeout(this.t);
    const run = (j) => {
      if (j < steps.length)
        this.t = setTimeout(() => {
          steps[j][1]();
          run(j + 1);
        }, steps[j][0]);
    };
    run(0);
  }
  calm() {
    return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion:reduce)').matches;
  }
  apply(f) {
    this.setState((s) => ({ f, d: null, h: '', s: s.s + 1, k: 'F' }));
  }
  // pointer for the unattended demos: glides to an element, then presses it
  at(sel) {
    if (!this.el) return;
    const r = this.el.getBoundingClientRect(),
      z = r.width / this.el.offsetWidth || 1,
      ph = this.small() && !this.lay,
      A = [...this.el.querySelectorAll(sel)],
      L = ph ? A.filter((e) => e.closest('.zm')) : [],
      t = (L.length ? L : A)
        .map((e) => e.getBoundingClientRect())
        .filter((q) => q.width > 1)
        [ph ? 'pop' : 'shift']();
    if (t) this.setState({ cu: { x: Math.round((t.left + t.width * 0.55 - r.left) / z), y: Math.round((t.top + t.height * 0.6 - r.top) / z) } });
  }
  // where the pointer waits before it first shows
  home() {
    const e = this.el,
      v = e && e.querySelector('.vp');
    if (!v) return;
    const r = e.getBoundingClientRect(),
      z = r.width / e.offsetWidth || 1,
      q = v.getBoundingClientRect();
    this.lp = 'transform:translate(' + Math.round((q.left + q.width * 0.62 - r.left) / z) + 'px,' + Math.round((q.top + q.height * 0.62 - r.top) / z) + 'px)';
  }
  rest() {
    clearTimeout(this.t);
    this.setState({ on: false, cu: null, h: '', ch: -1 });
  }
  demo(k, part) {
    const T = (ms, sel) => [ms, () => this.at(sel)],
      K = (ms, fn) => [
        ms,
        () => {
          this.setState((s) => ({ ck: s.ck + 1 }));
          fn();
        },
      ],
      Q = (fn) => this.setState((s) => ({ q: { ...s.q, ...fn(s.q) } })),
      W = (o) => this.setState((s) => ({ w: { ...s.w, ...o } })),
      E = (fn) => this.setState((s) => ({ e: { ...s.e, ...fn(s.e) } })),
      again = (ms) => [ms, () => this.demo(k)];
    if (k === 5 && !this.calm()) this.play([1500, 1900, 1900].map((t) => [t, () => this.go(this.state.b + 1, 'P', true)]));
    if (k === 6) {
      const n = this.none(),
        st = (...au) => ({ ...n, au }),
        all = st(1, 1, 1);
      if (this.calm()) {
        this.setState({ f: all, g: all });
        return;
      }
      this.play([
        [1500, () => this.setState({ h: 'f' })],
        [380, () => this.setState({ d: 'f', g: n, h: '' })],
        [1300, () => this.setState({ g: st(1, 0, 0) })],
        [550, () => this.setState({ g: st(1, 1, 0) })],
        [550, () => this.setState({ g: all })],
        [1300, () => this.setState({ h: 'a' })],
        [420, () => this.apply(all)],
      ]);
    }
    if (k === 3) {
      this.home();
      this.setState({ on: true, cu: null, ck: 0, d: null, b: 0, k: '', q: this.q0() });
      this.play([
        T(1100, '.da'),
        K(760, () => this.setState({ d: 'a' })),
        T(1700, '[data-q=dm]'),
        K(740, () => Q((q) => this.tog(q, 1))),
        T(1900, '[data-q=bb]'),
        K(720, () => Q((q) => ({ D: { ...q.D, st: [0, 0, 1, 0, 0] } }))),
        T(420, '[data-q=ap]'),
        K(740, () => Q((q) => this.draw(q, { F: q.D }))),
        T(2200, '[data-q=li]'),
        K(760, () => Q(() => ({ v: 1 }))),
        T(1700, '.q_w.lk'),
        K(820, () => this.setState((s) => ({ d: null, b: 1, s: s.s + 1, k: 'J' }))),
        [900, () => this.setState({ cu: null })],
        again(2200),
      ]);
    }
    if (k === 4) {
      this.home();
      const v = this.small();
      this.setState({ on: true, cu: null, ck: 0, w: this.w0() });
      this.play([
        T(1000, '.pip'),
        K(780, () => W({ ph: 1 })),
        T(1200, '[data-w=pin]'),
        K(740, () => W({ p: 1, ph: 2 })),
        [700, () => this.setState({ cu: null })],
        [1500, () => W({ n: 9, f: 1 })],
        ...(v ? [] : [T(2300, '[data-w=rot]'), K(760, () => W({ o: 1, f: 0 }))]),
        T(v ? 2300 : 1600, '[data-w=log]'),
        K(760, () => W({ l: 1, f: 0 })),
        T(2800, '[data-w=cls]'),
        K(760, () => W({ l: 0 })),
        [700, () => this.setState({ cu: null })],
        again(2000),
      ]);
    }
    if (k === 7) {
      this.home();
      const om = (j, v) => () => E((e) => ({ om: e.om.map((z, i) => (i === j ? v : z)) })),
        tx = (d) => () => E((e) => ({ tx: Math.min(17, Math.max(11, e.tx + d)) })),
        rw = (d) => () => E((e) => ({ rw: Math.min(28, Math.max(20, e.rw + d)) })),
        ch = (n) => () => this.setState({ ch: n }),
        x3 = (fn, n = 3) => Array.from({ length: n }, () => K(330, fn));
      const A = [[500, ch(0)], T(700, '[data-e=o1]'), K(780, om(1, 1)), T(1300, '[data-e=o3]'), K(780, om(3, 1))],
        A2 = [T(1500, '[data-e=o3]'), K(780, om(3, 0)), T(900, '[data-e=o1]'), K(780, om(1, 0))],
        B = [[1300, ch(1)], T(700, '[data-e=tp]'), ...x3(tx(0.5), 4)],
        C = [[1300, ch(2)], T(500, '[data-e=rp]'), ...x3(rw(1))];
      if (part === undefined) {
        this.setState({ on: true, cu: null, ck: 0, ch: -1, e: this.e0() });
        this.play([
          T(900, '[data-e=ly]'),
          K(780, () => E(() => ({ ed: 1 }))),
          ...A,
          ...B,
          ...C,
          [1200, ch(3)],
          T(950, '[data-e=cm]'),
          K(800, () => {
            this.setState({ ch: -1 });
            E(() => ({ ed: 0 }));
          }),
          [700, () => this.setState({ cu: null })],
          again(2600),
        ]);
      } else {
        this.setState({ on: true, cu: null, ck: 0, ch: part, e: { ...this.e0(), ed: 1 } });
        this.play([
          ...[
            [...A, ...A2],
            [...B, T(1500, '[data-e=tm]'), ...x3(tx(-0.5), 4)],
            [...C, T(1500, '[data-e=rm]'), ...x3(rw(-1))],
          ][part],
          [1200, () => this.rest()],
        ]);
      }
    }
  }
  draw(q, o) {
    return { ...o, sq: q.sq + 1, pg: 0, ind: q.ind.map((x) => (x ? q.sq + 1 : 0)) };
  }
  tog(q, k) {
    const ind = q.ind.map((x, j) => (j === k ? (x ? 0 : q.sq + 1) : x));
    return ind.some(Boolean) ? { ind, sq: q.sq + 1 } : {};
  }
  prog(q) {
    const P = this.kit().PB,
      TY = ['DD', 'CA', 'BB', 'CV', 'SS'],
      NA = ['JP', 'US', 'RU', 'DE', 'UK', 'FR', 'IT', 'EU'],
      f = q.F,
      D = q.D,
      c = (v, n = 0) => v.toLocaleString('en-US', { minimumFractionDigits: n, maximumFractionDigits: n });
    const R = P.B.map((r, i) => [...r, i]).filter((r) => {
        const m = P.M[r[2]];
        return (
          (!f.pl || r[10] === f.pl) &&
          +m[2] >= f.lo &&
          +m[2] <= f.hi &&
          (!f.st.some(Boolean) || f.st[TY.indexOf(m[0])]) &&
          (!f.na.some(Boolean) || f.na[NA.indexOf(m[1])]) &&
          (f.sh < 0 || r[2] === f.sh)
        );
      }),
      n = R.length;
    const B = q.base
        ? [4697, 2646, 4697 * 64200, 4697 * 0.87, 4697 * 0.64, 4697 * 21000, 4697 * 28.4, 940 * 13.1, 940, 4697 * 13]
        : [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      Z = [];
    R.forEach((r) => {
      B[0]++;
      B[1] += r[1];
      B[2] += r[3];
      B[3] += r[4];
      B[4] += r[5];
      B[5] += r[6];
      B[6] += r[7];
      if (r[8] !== null) {
        B[7] += r[8];
        B[8]++;
      }
      B[9] += r[11];
      Z.push([
        (B[1] / B[0]) * 100,
        B[2] / B[0],
        B[3] / B[0],
        B[3] / Math.max(1, B[4]),
        ((B[0] - B[4]) / B[0]) * 100,
        B[5] / B[0],
        B[6] / B[0],
        B[8] ? B[7] / B[8] : 0,
        B[9] / B[0],
      ]);
    });
    const pct = [1, 0, 0, 0, 1, 0, 1, 1, 0],
      dg = [2, 0, 2, 2, 2, 0, 1, 1, 1],
      C = ['#10e6ff', '#ff6a3d', '#ffd21a', '#1cf59b', '#1795ad', '#ce93d8', '#ffa03a', '#6fc3b0', '#a5d6a7'],
      NM = ['WIN RATE', 'AVG DAMAGE', 'AVG KILLS', 'K/D RATIO', 'SURVIVAL RATE', 'AVG SPOTTING', 'MAIN BATTERY HIT%', 'TORPEDO HIT%', 'AVG CAP POINTS'];
    const nice = (v) => {
      const e = Math.pow(10, Math.floor(Math.log10(v || 1)));
      return [1, 1.2, 1.6, 2, 2.4, 3.2, 4, 6, 8, 10].map((x) => x * e).find((x) => x >= v) || v;
    };
    // monotone curve through the points
    const mono = (p) => {
      if (p.length === 1) return 'M0 ' + p[0][1].toFixed(1) + 'H1000';
      const N = p.length,
        s = [],
        t = [];
      for (let i = 0; i < N - 1; i++) s.push((p[i + 1][1] - p[i][1]) / (p[i + 1][0] - p[i][0]));
      for (let i = 0; i < N; i++) {
        const a = s[i - 1] ?? s[0],
          b = s[i] ?? s[N - 2];
        t.push(i === 0 || i === N - 1 ? (i ? a : b) : a * b <= 0 ? 0 : Math.sign(a) * Math.min(Math.abs(a), Math.abs(b), Math.abs(a + b) / 4) * 2);
      }
      let o = 'M' + p[0].map((v) => v.toFixed(1)).join(' ');
      for (let i = 1; i < N; i++) {
        const h = (p[i][0] - p[i - 1][0]) / 3;
        o += 'C' + [p[i - 1][0] + h, p[i - 1][1] + t[i - 1] * h, p[i][0] - h, p[i][1] - t[i] * h, p[i][0], p[i][1]].map((v) => v.toFixed(1)).join(' ');
      }
      return o;
    };
    const o = {
      C: !q.v,
      L: !!q.v,
      n,
      nd: n ? 'no' : '',
      ln: [],
      xl: [],
      yl: [],
      yr: [],
      rt: '',
      sm: [],
      pl: String(D.pl),
      sh: String(D.sh),
      ships: P.S.map((s, k) => ({ k: String(k), n: s })),
      lo: D.lo,
      hi: D.hi,
      tr: D.lo === 1 && D.hi === 11 ? 'All' : 'T' + D.lo + '-T' + D.hi,
      top: D.lo > 6 ? 'up' : '',
      same: JSON.stringify(D) === JSON.stringify(f),
      b0: q.base ? '' : 'on',
      b1: q.base ? 'on' : '',
      v0: q.v ? '' : 'on',
      v1: q.v ? 'on' : '',
    };
    const px = (v) => 'calc(var(--z)*' + (5 + (197 * (v - 1)) / 10).toFixed(1) + ')';
    o.ha = 'left:' + px(D.lo);
    o.hb = 'left:' + px(D.hi);
    o.bar = o.ha + ';width:calc(var(--z)*' + (19.7 * (D.hi - D.lo)).toFixed(1) + ')';
    D.st.forEach((x, k) => {
      o['t' + k] = x ? 'on' : '';
    });
    D.na.forEach((x, k) => {
      o['a' + k] = x ? 'on' : '';
    });
    q.ind.forEach((x, k) => {
      o['i' + k] = x ? 'on' : '';
    });
    const tick = (m, k) =>
      [0, 1, 2, 3, 4].map((j) => ({ t: m >= 1000 ? String((m * j) / 4) : String(+((m * j) / 4).toFixed(2)), s: 'top:' + (100 - j * 25) + '%' }));
    if (n) {
      q.ind.forEach((x, k) => {
        if (!x) return;
        const m = pct[k] ? 100 : nice(Math.max(...Z.map((z) => z[k])));
        o.ln.push({ k: 'r' + (x % 2), c: '--c:' + C[k], d: mono(Z.map((z, i) => [n > 1 ? (i / (n - 1)) * 1000 : 0, 1000 - (z[k] / m) * 1000])) });
        if (pct[k]) {
          if (!o.yl.length) o.yl = tick(100);
        } else if (!o.rt) {
          o.rt = 'ax2';
          o.yr = tick(m);
        }
      });
      let l = -9,
        ls = -99;
      R.forEach((r, i) => {
        if (i && R[i - 1][0] === r[0]) return;
        const x = n > 1 ? (i / (n - 1)) * 100 : 0;
        if (x - l < (o.rt ? 2.9 : 2.6) || x > 99.2) return;
        l = x;
        const b = x - ls > 13;
        if (b) ls = x;
        o.xl.push({ t: P.D[r[0]], s: 'left:' + x.toFixed(2) + '%', k: b ? '' : 'mn' });
      });
    }
    const E = Z[n - 1] || C.map(() => 0),
      M = Z[Math.floor(n * 0.8)] || E,
      full = n === 113 && !q.base ? [1.8, 3382, 0.077, 0.281, 6.8] : [];
    NM.forEach((t, k) => {
      const d = full[k] ?? E[k] - M[k],
        u = d >= 0,
        p = pct[k] ? '%' : '';
      o.sm.push({
        t,
        c: '--c:' + C[k],
        v: n ? c(E[k], dg[k]) + p : '-',
        d: n ? (u ? '+' : '-') + c(Math.abs(d), pct[k] ? 2 : dg[k] ? 3 : 0) + p : '',
        a: n ? (u ? '' : 'dn_q') : 'no',
        p: u ? 'M22 7l-8.5 8.5-5-5L2 17M16 7h6v6' : 'M22 17l-8.500-8.500-5 5L2 7M16 17h6v-6',
      });
    });
    const pn = Math.max(1, Math.ceil(n / 10)),
      pg = Math.min(q.pg, pn - 1),
      pz = (v) => String(v).padStart(2, '0');
    o.rw = R.slice()
      .reverse()
      .slice(pg * 10, pg * 10 + 10)
      .map((r) => {
        const id = r[13],
          m = P.M[r[2]],
          d = P.D[r[0]].split('/').map(pz).join('.');
        return {
          i: id + 1,
          k: id === 112 ? 'nw' : id >= 88 ? 'lk' : '',
          x: id === 112 || id < 88,
          go: () => this.go(112 - id, 'J'),
          d,
          h: r[12],
          t: m[2],
          y: m[0],
          s: P.S[r[2]],
          w: r[1] ? 'W' : 'L',
          wc: r[1] ? 'wn' : 'ls_',
          p: ['', 'Solo', 'Div2', 'Div3'][r[10]],
          dm: c(r[3]),
          ki: r[4],
          de: r[5],
          sp: c(r[6]),
          mb: r[7].toFixed(1) + '%',
          tp: r[8] === null ? '-' : r[8].toFixed(1) + '%',
          xp: c(r[9]),
        };
      });
    const to = (p) => () => this.setState((s) => ({ q: { ...s.q, pg: Math.min(pn - 1, Math.max(0, p)) } })),
      nb = Array.from({ length: Math.min(5, pn) }, (_, j) => Math.max(0, Math.min(pn - 5, pg - 2)) + j);
    o.pr = n ? pg * 10 + 1 + '-' + Math.min(n, pg * 10 + 10) + ' / ' + n : '0 / 0';
    o.pc = pg + 1 + ' / ' + pn;
    o.pg = [{ t: '‹', k: '', go: to(pg - 1) }, ...nb.map((j) => ({ t: String(j + 1), k: j === pg ? 'on' : '', go: to(j) })), { t: '›', k: '', go: to(pg + 1) }];
    return o;
  }
  wid(w) {
    const { LOG } = this.kit(),
      own = [84857, 1],
      n = w.z ? 0 : w.n,
      B = LOG.slice(9 - w.n, 9)
        .slice(0, n || 0)
        .map((x) => ({ w: x[0], s: x[1], m: x[2], h: x[3], d: (x[5] || own)[0], q: (x[5] || own)[1] })),
      wn = B.filter((x) => x.w).length,
      c = (v) => Math.round(v).toLocaleString('en-US');
    let st = 0;
    while (st < B.length && B[st].w === B[0].w) st++;
    const wr = n ? (wn / n) * 100 : 0,
      dm = n ? B.reduce((a, x) => a + x.d, 0) / n : 0,
      sg = (v, t) => (v >= 0 ? '▲' : '▼') + t,
      L = B.map((x) => ({ k: x.w ? '' : 'gl', s: x.s.toUpperCase(), h: x.h, m: x.m, d: c(x.d), q: x.q }));
    return {
      on: w.ph > 0,
      c: w.o ? 'wV' : 'wH',
      f: w.f ? 'f_' : '',
      n,
      wl: wn + 'W-' + (n - wn) + 'L',
      st: st > 1 ? st + (B[0].w ? ' WIN STREAK' : ' LOSE STREAK') : '',
      wr: n ? wr.toFixed(1) : '0.0',
      dm: c(dm),
      dc: n ? (wr >= 56.4 ? '' : 'mi_') : 'no',
      d1: sg(wr - 56.4, Math.abs(wr - 56.4).toFixed(1) + 'pt'),
      d2: sg(dm - 74300, c(Math.abs(dm - 74300))),
      g: B.map((x, j) => ({ k: (x.w ? 'gw' : 'gl') + (w.f && !j ? ' nw_' : '') })),
      lo: !!w.l,
      l1: L.slice(0, 5),
      l2: L.slice(5),
      r1: '1-5',
      r2: '6-' + n,
      rg: '1-' + n + ' / ' + n,
      p: w.p ? 'on' : '',
    };
  }
  // where every block of the app sits for the current layout (app pixels)
  plan(e) {
    const r = this.ux,
      ed = e.ed,
      on = e.om.map((x) => !x),
      W = [520, 336, 260],
      B = [];
    let y = 8;
    B[0] = [270, y, 1620, on[0] ? 46 : 32];
    if (on[0] || ed) y += B[0][3] + 7;
    const any = on[1] || on[2] || on[3],
      h = any ? 178 : 32;
    let x = 270;
    [1, 2, 3].forEach((j) => {
      B[j] = [x, y, on[j] ? W[j - 1] : 243, on[j] ? 178 : 32];
      if (on[j]) x += W[j - 1] + 16;
      else if (ed) x += 257;
    });
    if (any || ed) y += h + 15;
    const th = 54 + 12 * e.rw;
    [4, 5].forEach((j) => {
      B[j] = [270, y, on[j] || !ed ? 1620 : 243, on[j] ? th : 32];
      if (on[j]) y += th + 19;
      else if (ed) y += 51;
    });
    const css =
      '--y0:' +
      r(B[0][1]) +
      ';--yr:' +
      r(B[1][1]) +
      ';--dl:' +
      r(B[1][0] - 270) +
      ';--cl:' +
      r(B[2][0] - 270) +
      ';--sl:' +
      r(B[3][0]) +
      ';--ya:' +
      r(B[4][1]) +
      ';--ye:' +
      r(B[5][1]) +
      ';--th:' +
      r(th) +
      ';--rw:' +
      r(e.rw) +
      ';--tx:' +
      r(e.tx);
    const NM = ['HEADER', 'CHART', 'COMPARE', 'PROGRESS', 'ALLY', 'ENEMY'],
      flip = (j) => () => this.setState((s) => ({ e: { ...s.e, om: s.e.om.map((z, i) => (i === j ? 1 - z : z)) } }));
    return {
      css,
      on: !!ed,
      m: B.map((b, j) => ({
        n: 'MOD-0' + (j + 1) + ' · ' + NM[j],
        e: 'o' + j,
        v: on[j],
        o: !on[j],
        t: on[j] && j > 3,
        k: on[j] ? 'e' + j : 'om_',
        go: flip(j),
        s: 'left:' + r(b[0] - 4) + ';top:' + r(b[1] - (j ? 5 : 4)) + ';width:' + r(b[2] + 8) + ';height:' + r(b[3] + 9),
      })),
      tx: e.tx.toFixed(1),
      rw: String(e.rw),
      x0: e.tx <= 11,
      x1: e.tx >= 17,
      r0: e.rw <= 20,
      r1: e.rw >= 28,
      fo: e.fo ? 'ON' : 'OFF',
      fk: e.fo ? 'on' : '',
      c0: this.state.ch === 0 ? 'on' : '',
      c1: this.state.ch === 1 ? 'on' : '',
      c2: this.state.ch === 2 ? 'on' : '',
    };
  }
  render() {
    return view(this, this.renderVals());
  }
  renderVals() {
    const { LOG, DAYS } = this.kit(),
      ux = this.ux,
      S = this.state,
      lay = this.lay,
      i = lay ? 0 : (S.i ?? this.props.mode ?? 0),
      d = S.d,
      b = i === 5 || i === 3 ? S.b : 0,
      live = i < 2 || i === 6,
      F = this.state.f,
      g = this.state.g,
      std = this.plain(F),
      last = LOG.length - 1;
    const L = LOG[b],
      dy = DAYS[L[4]],
      v = {
        ...this.view(b, F),
        cls:
          'm' +
          i +
          ' c' +
          'AABBCBA'[i] +
          (live ? '' : ' aft_') +
          (L[0] ? '' : ' lose') +
          (std ? '' : ' fx') +
          (F.au.some(Boolean) ? ' fa' : '') +
          (this.state.h ? ' h_' + this.state.h : '') +
          (this.state.k ? ' s' + (this.state.s % 2) + ' k' + this.state.k : ''),
        mA: d === 'a',
        mF: d === 'f',
      };
    v.lA = v.mA && this.small();
    v.lF = v.mF && this.small();
    if (d) v.cls += d === 'f' ? ' of_' : ' og_';
    v.lay = lay;
    v.std = !lay;
    v.root = this.root;
    if (i === 3 && b) v.cls += ' jb';
    if (i === 4) v.cls += ' ph' + S.w.ph + (S.w.o ? ' wv_' : '');
    if (lay) v.cls = 'mx_ lay cA' + (S.e.ed ? ' ed' : '') + S.e.om.map((x, j) => (x ? ' o' + j : '')).join('') + (S.ch >= 0 ? ' cam' + S.ch : '');
    v.LY = lay ? this.plan(S.e) : { on: false, css: '' };
    v.css = v.LY.css;
    v.Q = d === 'a' ? this.prog(S.q) : {};
    v.W = i === 4 ? this.wid(S.w) : { on: false };
    if (S.cu) this.lp = 'transform:translate(' + S.cu.x + 'px,' + S.cu.y + 'px)';
    v.cc = 'pzc' + (S.cu ? ' on' : '') + (S.ck ? ' p' + (S.ck % 2) : '');
    v.cs = this.lp || '';
    v.z_ = !lay;
    v.cls += ' tD';
    // phone navigation
    const CG = [
        ['戦闘中', [0, 1, 6]],
        ['戦闘後', [2, 5, 3]],
        ['いつでも', [4]],
      ],
      NM = { 0: '戦闘開始', 1: 'チーム比較', 6: '戦績フィルタ', 2: '戦闘結果', 5: '過去の戦闘', 3: '戦績推移', 4: 'ウィジェット' },
      OD = [0, 1, 6, 2, 5, 3, 4];
    v.GP = CG.map(([n, a]) => ({
      n,
      on: a.includes(i),
      go: () => {
        if (!a.includes(i)) v['g' + a[0]]();
      },
    }));
    v.ALL = OD.map((k) => ({ n: NM[k], on: k === i, q: k === 6 || k === 3 ? 'b_' : k === 4 ? 'l_' : '', go: () => v['g' + k]() }));
    if (typeof requestAnimationFrame === 'function') {
      this.gi = (n) => v['g' + OD[n]]();
      requestAnimationFrame(() => this.rib(OD.indexOf(i)));
    }
    v.hush = (e) => {
      if (this.state.on && e.target.closest && e.target.closest('.vp,.md,.zm,.wz')) {
        this.own = true;
        this.rest();
      }
    };
    for (let k = 0; k < 7; k++) {
      v['m' + k] = i === k;
      v['g' + k] = () => {
        clearTimeout(this.t);
        this.setState({
          i: k,
          d: null,
          b: 0,
          k: '',
          h: '',
          f: this.none(),
          g: this.none(),
          on: false,
          cu: null,
          q: this.q0(),
          w: k === 4 && this.calm() ? { ...this.w0(), ph: 2, n: 9, p: 1 } : this.w0(),
        });
        if (!this.calm() || k > 4) this.demo(k);
      };
    }
    ['A', 'B', 'C'].forEach((c, k) => {
      v['u' + k] = 'AABBCBA'[i] === c;
    });
    const own = L[1],
      ty = v.A.find((r) => r.c.includes(' me')).y;
    v.H = { map: L[2].toUpperCase(), ship: own, ty: ty.slice(1), bc: 'bd ' + ty, at: '2026.' + dy[1] + ' ' + L[3], rs: L[0] ? 'VICTORY' : 'DEFEAT' };
    v.nP = b >= last;
    v.nN = b === 0;
    const now = () => (this.state.i === 5 ? this.state.b : 0);
    v.prev = () => this.go(now() + 1, 'P');
    v.latest = () => this.go(0, 'L');
    v.next = () => this.go(now() - 1, 'N');
    const lg = [];
    let y = live ? 6 : 5.5,
      at = 0;
    const row = (x, k, live2) => {
      if (k === b) at = y;
      y += live2 ? 45 : 43;
      return {
        g: true,
        d: false,
        c: (live2 ? 'ib ' : x[0] ? 'w ' : 'x ') + (k === b ? 'cur' : ''),
        a: x[1].toUpperCase(),
        m: x[2],
        t: live2 ? '' : 'RANDOM',
        tc: live2 ? 'no' : 'ty',
        qc: live2 ? 'ql' : 'no',
        h: x[3] + (live2 ? '~' : ''),
        q: live2 ? 'IN BATTLE' : '',
        go: live2 ? v.g0 : () => this.go(k, 'J'),
      };
    };
    if (live) lg.push(row(LOG[0], 0, true));
    let day = -1;
    LOG.forEach((x, k) => {
      if (x[4] !== day && !(live && k === 0)) {
        day = x[4];
        const g = LOG.filter((z, j) => z[4] === day && !(live && j === 0));
        lg.push({ d: true, g: false, a: DAYS[day][0], b: g.length + '戦', w: g.filter((z) => z[0]).length + '勝' });
        y += 24;
      }
      if (!(live && k === 0)) lg.push(row(x, k));
    });
    v.lg = lg;
    v.y1 = 'transform: translateY(' + ux(-Math.max(0, Math.min(y, at + 110) - 994)) + ')';
    v.y2 = 'transform: translateY(' + ux(-Math.max(0, Math.min(at - 52, y - 168))) + ')';
    v.oA = () => {
      clearTimeout(this.t);
      this.setState({ i: 3, d: 'a', b: 0, on: false, cu: null });
    };
    const qs = (fn) => (e) => this.setState((s) => ({ q: { ...s.q, ...fn(s.q, e) } })),
      dr = (fn) => qs((q, e) => ({ D: { ...q.D, ...fn(q.D, e) } })),
      fl = (a, k) => a.map((z, j) => (j === k ? 1 - z : z));
    v.q_pl = dr((D, e) => ({ pl: +e.target.value }));
    v.q_sh = dr((D, e) => ({ sh: +e.target.value }));
    v.q_lo = dr((D, e) => ({ lo: Math.min(D.hi, +e.target.value) }));
    v.q_hi = dr((D, e) => ({ hi: Math.max(D.lo, +e.target.value) }));
    for (let k = 0; k < 9; k++) {
      if (k < 5) v['q_t' + k] = dr((D) => ({ st: fl(D.st, k) }));
      if (k < 8) v['q_a' + k] = dr((D) => ({ na: fl(D.na, k) }));
      v['q_i' + k] = qs((q) => this.tog(q, k));
    }
    v.q_ap = qs((q) => this.draw(q, { F: q.D }));
    v.q_b0 = qs((q) => this.draw(q, { base: 0 }));
    v.q_b1 = qs((q) => this.draw(q, { base: 1 }));
    v.q_v0 = qs((q) => this.draw(q, { v: 0 }));
    v.q_v1 = qs(() => ({ v: 1, pg: 0 }));
    const ws = (fn) => () => this.setState((s) => ({ w: { ...s.w, f: 0, ...fn(s.w) } }));
    v.pip = i === 4 ? ws((w) => (w.ph ? { ...this.w0(), n: 9 } : { ph: 1, n: 9 })) : v.g4;
    v.w_ro = ws((w) => ({ o: 1 - w.o }));
    v.w_pi = ws((w) => ({ p: 1 - w.p, ph: w.p ? 1 : 2 }));
    v.w_cl = ws(() => ({ ...this.w0(), n: 9 }));
    v.w_lo = ws((w) => ({ l: w.z ? 0 : 1 - w.l }));
    v.w_re = ws(() => ({ z: 1, l: 0 }));
    const es = (fn) => () => this.setState((s) => ({ e: { ...s.e, ...fn(s.e) } }));
    v.e_on = es((e) => ({ ed: 1 - e.ed }));
    v.e_cm = es(() => ({ ed: 0 }));
    v.e_tm = es((e) => ({ tx: Math.max(11, e.tx - 0.5) }));
    v.e_tp = es((e) => ({ tx: Math.min(17, e.tx + 0.5) }));
    v.e_rm = es((e) => ({ rw: Math.max(20, e.rw - 1) }));
    v.e_rp = es((e) => ({ rw: Math.min(28, e.rw + 1) }));
    v.e_fo = es((e) => ({ fo: 1 - e.fo }));
    [0, 1, 2].forEach((k) => {
      v['e_c' + k] = () => {
        this.own = true;
        clearTimeout(this.t);
        this.demo(7, k);
      };
    });
    const stop = (fn) => (e) => {
        clearTimeout(this.t);
        fn(e);
      },
      set = (p) => stop(() => this.setState((s) => ({ h: '', g: { ...s.g, ...(typeof p === 'function' ? p(s.g) : p) } })));
    v.oF = stop(() => this.setState((s) => ({ i, d: 'f', g: s.f, h: '' })));
    const Y = ['DD', 'CA', 'BB', 'CV', 'SS'],
      cap = (f) => ({
        t0: f.au[0] || !f.bt ? 'PVP' : 'RANK',
        k0: f.au[0] ? 'ax' : 'cx_',
        tp: ['', 'SOLO', 'DIV2', 'DIV3'][f.pl],
        kp: f.pl ? 'cx_' : 'no',
        t1: f.au[1] ? 'T8-10' : f.lo === f.hi ? 'T' + f.lo : 'T' + f.lo + '-' + f.hi,
        k1: f.au[1] ? 'ax' : 'cx_',
        t2: f.au[2] ? 'AUTO' : f.st.every(Boolean) ? 'ALL' : Y.filter((y, k) => f.st[k]).join('/'),
        k2: f.au[2] ? 'ax' : 'cx_',
      });
    v.C = cap(F);
    const lo = g.au[1] ? 8 : g.lo,
      hi = g.au[1] ? 10 : g.hi,
      all = g.st.every(Boolean),
      X = {
        lo,
        hi,
        tr: 'T' + lo + ' - T' + hi,
        all: all && !g.au[2] ? 'on' : '',
        bar: 'left:' + ux(42 + (lo - 1) * 58.8) + ';width:' + ux((hi - lo) * 58.8) + '',
        ha: 'left:' + ux(42 + (lo - 1) * 58.8) + '',
        hb: 'left:' + ux(42 + (hi - 1) * 58.8) + '',
        top: lo > 6 ? 'rg up' : 'rg',
      };
    [0, 1, 2].forEach((k) => {
      X['a' + k] = g.au[k] ? 'on' : '';
      X['p' + k] = !!g.au[k];
      X['s' + k] = g.au[k] ? 'pn au' : 'pn';
      v['fa' + k] = set((o) => ({ au: o.au.map((z, j) => (j === k ? 1 - z : z)) }));
    });
    X.s0 = g.au[0] ? 'fr_ au' : 'fr_';
    [0, 1].forEach((k) => {
      X['b' + k] = (g.au[0] ? 0 : g.bt) === k ? 'on' : '';
      v['fb' + k] = set({ bt: k });
    });
    [0, 1, 2, 3].forEach((k) => {
      X['q' + k] = g.pl === k ? 'on' : '';
      v['fq' + k] = set({ pl: k });
    });
    Y.forEach((y, k) => {
      X['t' + k] = g.st[k] ? 'on' : '';
      v['ft' + k] = set((o) => {
        const st = o.st.map((z, j) => (j === k ? 1 - z : z));
        return st.some(Boolean) ? { st } : {};
      });
    });
    v.fta = set({ st: [1, 1, 1, 1, 1] });
    v.fre = set(this.none());
    v.flo = (e) => set((o) => ({ lo: Math.min(o.hi, +e.target.value) }))(e);
    v.fhi = (e) => set((o) => ({ hi: Math.max(o.lo, +e.target.value) }))(e);
    v.fap = stop(() => this.apply(this.state.g));
    v.X = X;
    v.cl = stop(() => this.setState({ d: null, h: '' }));
    return v;
  }
}
