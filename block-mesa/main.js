wps = [{
					n: 'Crowbar',
					c: 'red',
					bc: 'transparent',
					s: 30,
					sp: 0,
					dl: 15,
					dm: 25,
					cnt: 1,
					rng: 100,
					isM: 1
				}, {
					n: 'Glock',
					c: '#444',
					bc: 'gold',
					s: 4,
					sp: 18,
					dl: 12,
					dm: 6,
					cnt: 1,
					rng: 400,
					at: '9mm',
					ac: 1,
					modes: ['Semi', 'Burst']
				}, {
					n: '.357',
					c: 'silver',
					bc: 'yellow',
					s: 5,
					sp: 30,
					dl: 40,
					dm: 40,
					cnt: 1,
					rng: 800,
					at: '357',
					ac: 1,
					sec: 'zoom'
				}, {
					n: 'MP5',
					c: '#666',
					bc: 'yellow',
					s: 3,
					sp: 22,
					dl: 5,
					dm: 5,
					cnt: 1,
					rng: 400,
					at: '9mm',
					ac: 1,
					sec: 'nade'
				}, {
					n: 'SPAS12',
					c: 'gray',
					bc: 'orange',
					s: 3,
					sp: 15,
					dl: 40,
					dm: 5,
					cnt: 6,
					spr: 0.4,
					rng: 250,
					at: 'shell',
					ac: 1,
					sec: 'dbl'
				}, {
					n: 'Crossbow',
					c: 'black',
					bc: 'lime',
					s: 4,
					sp: 40,
					dl: 50,
					dm: 80,
					cnt: 1,
					rng: 800,
					at: 'bolt',
					ac: 1,
					sec: 'zoom'
				}, {
					n: 'RPG',
					c: 'darkgreen',
					bc: 'black',
					s: 8,
					sp: 15,
					dl: 60,
					dm: 0,
					cnt: 1,
					rng: 999,
					at: 'rkt',
					ac: 1,
					rpg: 1,
					exp: 1,
					life: 100,
					sec: 'guide'
				}, {
					n: 'Tau',
					c: 'orange',
					bc: 'yellow',
					s: 5,
					sp: 45,
					dl: 20,
					dm: 18,
					cnt: 1,
					rng: 900,
					at: 'nrg',
					ac: 2,
					recoil: 6,
					sec: 'chg'
				}, {
					n: 'Gluon',
					c: 'blue',
					bc: 'cyan',
					s: 6,
					sp: 25,
					dl: 5,
					dm: 4.5,
					cnt: 1,
					rng: 600,
					at: 'nrg',
					ac: 1,
					wav: 1
				}, {
					n: 'Hivehand',
					c: 'maroon',
					bc: 'red',
					s: 4,
					sp: 10,
					dl: 15,
					dm: 6,
					cnt: 1,
					rng: 600,
					home: 1,
					life: 300
				}, {
					n: 'Frag',
					c: 'green',
					bc: 'darkgreen',
					s: 6,
					sp: 12,
					dl: 40,
					dm: 0,
					cnt: 1,
					at: 'nade',
					ac: 1,
					grav: 1,
					bnce: 1,
					life: 150,
					exp: 1
				}, {
					n: 'Satchel',
					c: 'brown',
					bc: 'tan',
					s: 6,
					sp: 10,
					dl: 30,
					dm: 0,
					cnt: 1,
					at: 'sat',
					ac: 1,
					grav: 1,
					sat: 1,
					sec: 'det',
					life: 9999
				}, {
					n: 'Snark',
					c: 'red',
					bc: 'red',
					s: 4,
					sp: 15,
					dl: 20,
					dm: 0,
					cnt: 1,
					at: 'snk',
					ac: 1,
					grav: 1,
					bnce: 1,
					snk: 1,
					life: 200,
					exp: 1
				}, {
					n: 'Trip',
					c: 'cyan',
					bc: 'cyan',
					s: 4,
					sp: 20,
					dl: 30,
					dm: 0,
					cnt: 1,
					at: 'trip',
					ac: 1,
					trip: 1,
					life: 9999
				}];
				cats = [
					[0],
					[1, 2],
					[3, 4, 5],
					[6, 7, 8, 9],
					[10, 11, 12, 13]
				];
				keys = {};
				ens = [];
				blt = [];
				bangs = [];
				lvl = {};
				sc = 0;
				LI = 0;
				T = 64;
				satchel = null;
				p = {
					x: 100,
					y: 100,
					vx: 0,
					vy: 0,
					w: 30,
					h: 54,
					wi: 0,
					cd: 0,
					scd: 0,
					ang: 0,
					g: 0,
					hp: 100,
					ht: 0,
					air: 1000,
					maxAir: 1000,
					zoom: 0,
					burst: 0,
					guide: 0,
					am: {},
					onPlat: 0
				};
				maps = [
					["0,10,1,10", "2,10,14,1,300", "4,14,60,12", "4,15,60,12", "4,16,60,12", "4,17,60,12", "4,18,60,12", "4,19,60,12", "4,13,25,1", "5,13,25,1", "8,18,15,1", "8,10,25,1", "14,15,1,1", "14,14,1,1", "14,13,1,1", "12,13,3,1", "0,9,56,1", "1,9,55,1"],
					["0,14,1,5", "5,14,2,25", "4,13,40,1", "4,12,40,1", "4,11,40,1", "4,10,40,1", "5,10,1,2", "8,10,1,1", "12,8,1,2", "16,6,1,2", "20,12,1,5", "20,11,40,1", "20,10,40,1", "20,9,40,1", "20,8,40,1", "21,8,1,3", "10,8,6", "14,6,9", "2,12,51,1", "3,12,3", "6,14,25,1"],
					["0,20,1,3", "3,20,40,1", "3,19,40,1", "3,18,40,1", "3,17,40,1", "3,16,40,1", "4,16,1,2", "8,16,1,1", "12,14,1,2", "16,14,40,1", "16,13,40,1", "16,12,40,1", "16,11,40,1", "15,11,1,1", "10,11,1,1", "5,11,1,1", "2,10,54,1", "8,14,52,1", "18,11,3"],
					["0,5,1,3", "3,5,1,5", "10,5,1,2", "12,5,40,1", "12,6,40,1", "12,7,40,1", "12,8,40,1", "12,9,40,1", "12,10,40,1", "10,10,1,5", "8,12,2,20", "16,10,1,5", "18,9,40,1", "18,8,40,1", "18,7,40,1", "18,6,40,1", "19,6,1,5", "24,5,3", "6,4,56,1", "14,9,55,1", "20,4,13"],
					["0,20,1,110", "20,5,10,1", "50,6,10,1", "75,5,10,1", "95,14,1,15", "111,14,1,1", "111,15,1,1", "111,16,1,1", "111,17,1,1", "111,18,1,1", "111,19,1,1", "98,18,52,1", "100,18,51,1", "102,18,56,1", "108,18,3,1"],
					["0,20,1,60", "15,5,10,1", "25,8,10,1", "35,6,10,1", "45,14,1,1,6", "55,14,1,1,6", "45,14,1,11", "47,19,53,1", "48,19,53,1", "50,19,4,1", "52,19,25,1", "53,19,3,1", "10,19,25,1", "20,19,25,1", "30,19,25,1"],
					["0,10,1,5", "5,10,25,1", "6,10,25,1,3", "7,9,25,1", "7,8,25,1", "8,10,25,1", "12,10,25,1,4", "15,10,5,1", "18,8,5,1", "20,10,1,5", "24,8,3,1"],
					["0,20,1,5", "4,20,40,1", "4,19,40,1", "4,18,40,1", "4,17,40,1", "4,16,40,1", "4,15,40,1", "4,14,40,1", "4,13,40,1", "4,12,40,1", "4,11,40,1", "4,10,40,1", "6,10,1,5", "8,9,11,1", "12,12,1,2", "15,15,1,2", "18,18,3,1"],
					["0,10,1,3", "3,10,1,30", "10,9,9,1", "15,9,9,1", "20,9,9,1", "25,9,9,1", "30,8,3,1"],
					["0,10,1,5", "6,10,60,20", "6,11,60,20", "6,12,60,20", "10,12,15,1", "20,12,15,1", "27,10,1,5", "28,9,3,1"],
					["0,15,1,3", "3,15,2,20", "10,5,12,1", "15,15,1,2", "18,15,1,2", "22,14,3,1"],
					["0,10,1,3", "5,10,1,1", "8,10,1,1", "11,10,1,1", "14,10,1,1", "17,10,1,1", "20,10,1,1", "6,9,8,1", "9,9,7,1", "12,9,7,1", "15,9,8,1", "22,9,3,1"],
					["0,10,1,5", "5,10,1,20", "8,9,11,1", "12,9,11,1", "16,9,11,1", "20,9,11,1", "24,9,3,1"],
					["0,15,1,5", "6,15,1,20", "10,14,8,1", "15,14,8,1", "20,14,7,1", "24,14,7,1", "28,14,3,1"],
					["0,15,1,10", "10,15,1,10", "12,5,13,1", "20,14,4,1", "21,14,3,1"],
					["0,10,1,5", "6,10,14,1,300", "10,10,14,1,300", "14,10,14,1,300", "18,10,1,5", "20,9,3,1"]
				];

				function I() {
					c = document.getElementById('c');
					x = c.getContext('2d');
					window.onresize = () => {
						W = c.width = window.innerWidth;
						H = c.height = window.innerHeight;
					};
					onresize();
					bind('btnL', 'arrowleft');
					bind('btnR', 'arrowright');
					bind('btnU', 'arrowup');
					bind('btnD', 'arrowdown');
					bind('btnJ', ' ');
					bind('btnA', 'c');
					bind('btnS', 'v');
					bind('btnUse', 'e');
					let sL = prompt("Level (0-" + (maps.length - 1) + "):", "0");
					LI = parseInt(sL) || 0;
					if (LI < 0 || LI >= maps.length) LI = 0;
					LD(LI);
					setInterval(L, 20)
				}

				function bind(id, k) {
					b = document.getElementById(id);
					b.addEventListener('touchstart', e => {
						e.preventDefault();
						keys[k] = 1;
						b.style.borderColor = 'white'
					}, {
						passive: false
					});
					b.addEventListener('touchend', e => {
						e.preventDefault();
						keys[k] = 0;
						b.style.borderColor = id == 'btnUse' ? 'yellow' : id == 'btnA' ? 'red' : id == 'btnS' ? 'cyan' : id == 'btnJ' ? 'lime' : 'rgba(255,165,0,0.5)'
					}, {
						passive: false
					});
					b.addEventListener('mousedown', e => {
						keys[k] = 1;
						b.style.borderColor = 'white'
					});
					b.addEventListener('mouseup', e => {
						keys[k] = 0;
						b.style.borderColor = id == 'btnUse' ? 'yellow' : id == 'btnA' ? 'red' : id == 'btnS' ? 'cyan' : id == 'btnJ' ? 'lime' : 'rgba(255,165,0,0.5)'
					})
				}

				function sC(c) {
					g = cats[c];
					curr = g.indexOf(p.wi);
					if (curr == -1) p.wi = g[0];
					else {
						ni = curr + 1;
						if (ni >= g.length) ni = 0;
						p.wi = g[ni];
					}
					p.zoom = 0;
					p.guide = 0;
					uB()
				}

				function uB() {
					let lbs = ['Melee', 'Sidearm', 'Assault', 'Exper', 'Exp'];
					for (i = 0; i < 5; i++) {
						b = document.getElementById('b' + i);
						g = cats[i];
						sel = g.indexOf(p.wi) != -1;
						b.style.border = sel ? '1px solid lime' : '1px solid orange';
						b.style.color = sel ? 'lime' : 'orange';
						if (sel) b.innerText = wps[p.wi].n;
						else b.innerText = lbs[i];
					}
				}

				function uST() {
					let wp = wps[p.wi];
					let am = '-';
					if (wp.at) am = p.am[wp.at];
					document.getElementById('hpVal').innerText = Math.floor(p.hp);
					document.getElementById('amVal').innerText = am;
					document.getElementById('wpName').innerText = wp.n.toUpperCase();
					let ob = document.getElementById('o2Bar');
					let of = document.getElementById('o2Fill');
					if (p.air < p.maxAir) {
						ob.style.display = 'block'; of .style.width = (p.air / p.maxAir * 100) + '%'
					} else {
						ob.style.display = 'none'
					}
				}

				function showMsg(t) {
					m = document.getElementById('msg');
					m.innerText = t;
					m.style.display = 'block';
					setTimeout(() => m.style.display = 'none', 1500)
				}

				function LD(n) {
					ens = [];
					lvl = {};
					blt = [];
					bangs = [];
					p.hp = 100;
					p.ht = 0;
					p.zoom = 0;
					p.maxAir = 1000;
					p.air = 1000;
					p.onPlat = 0;
					if (n == 0 || !p.am['9mm']) p.am = {
						'9mm': 50,
						'357': 6,
						'shell': 8,
						'bolt': 5,
						'rkt': 3,
						'nrg': 30,
						'nade': 2,
						'sat': 2,
						'snk': 2,
						'trip': 2
					};
					satchel = null;
					uST();
					d = maps[n];
					for (m of d) {
						s = m.split(',');
						t = parseInt(s[2]);
						r = s[3] ? parseInt(s[3]) : 1;
						bx = parseInt(s[0]);
						by = parseInt(s[1]);
						for (j = 0; j < r; j++) {
							if (t >= 6 && t < 40) {
								let h = 10,
									w = 40,
									ht = 50,
									c = '#d2b48c',
									fly = 0,
									boss = 0,
									nm = '',
									min = 0,
									max = 0;
								if (t == 6) {
									h = 40;
									c = '#5D4037'
								}
								if (t == 7) {
									h = 40;
									c = '#2ECC71'
								}
								if (t == 8) {
									h = 50;
									c = '#555'
								}
								if (t == 9) {
									h = 30;
									w = 30;
									ht = 30;
									c = 'gold'
								}
								if (t == 10) {
									h = 150;
									w = 120;
									ht = 50;
									c = '#3e2723';
									boss = 1;
									nm = 'APACHE';
									fly = 1
								}
								if (t == 11) {
									h = 60;
									w = 60;
									ht = 30;
									c = '#d7ccc8'
								}
								if (t == 12) {
									h = 400;
									w = 80;
									ht = 50;
									c = '#556b2f';
									boss = 1;
									nm = 'OSPREY'
								}
								if (t == 13) {
									h = 250;
									w = 80;
									ht = 40;
									c = '#444';
									fly = 1;
									boss = 1;
									nm = 'GUNSHIP'
								}
								if (t == 14) {
									h = 9999;
									w = 90;
									ht = 15;
									c = '#777';
									fly = 1;
									min = (by) * T;
									max = min + (parseInt(s[4] || 300))
								}
								if (t == 15) {
									h = 150;
									w = 100;
									ht = 40;
									c = '#004d40';
									fly = 1;
									nm = 'ICHTHYOSAUR'
								}
								if (t == 25) {
									h = 30;
									w = 40;
									ht = 40;
									c = '#8d6e63'
								}
								ens.push({
									x: (bx + j) * T,
									y: by * T,
									vx: 0,
									vy: 0,
									min: min,
									max: max,
									hp: h,
									mh: h,
									w: w,
									h: ht,
									type: t,
									cd: 0,
									c: c,
									chg: 0,
									g: 0,
									fly: fly,
									boss: boss,
									nm: nm,
									state: 0
								})
							} else {
								lvl[(bx + j) + ',' + by] = t;
								if (t == 2) lvl[(bx + j) + ',' + (by + 1)] = 1;
							}
						}
					}
					p.x = 100;
					p.y = 100;
					p.vy = 0;
					p.ang = 0;
					uB()
				}
				document.onkeydown = e => {
					k = e.key.toLowerCase();
					keys[k] = 1;
					let n = parseInt(e.key);
					if (n >= 1 && n <= 5) sC(n - 1)
				};
				document.onkeyup = e => keys[e.key.toLowerCase()] = 0;

				function gT(nx, ny) {
					tx = Math.floor(nx / T);
					ty = Math.floor(ny / T);
					return lvl[tx + ',' + ty] || 0
				}

				function hit(nx, ny) {
					let t = gT(nx, ny);
					return t == 1
				}

				function spawnLoot(x, y) {
					let r = Math.random();
					let t = 50;
					if (r < 0.3) t = 4;
					else if (r < 0.5) t = 51;
					else if (r < 0.6) t = 52;
					else if (r < 0.7) t = 56;
					else if (r < 0.8) t = 54;
					else t = 55;
					let tx = Math.floor(x / T),
						ty = Math.floor(y / T);
					if (!lvl[tx + ',' + ty]) lvl[tx + ',' + ty] = t;
				}

				function EXP(bx, by, d, r, killSrc, ign) {
					bangs.push({
						x: bx,
						y: by,
						r: r,
						a: 1
					});
					for (let en of ens) {
						if (en == ign) continue;
						let cx = en.x + en.w / 2,
							cy = en.y + en.h / 2;
						if (Math.hypot(cx - bx, cy - by) < r && !en.dead) {
							if (killSrc || (en.x != bx && en.y != by)) {
								en.hp -= d;
								en.vx = (cx - bx) * 0.1;
								en.vy = -5;
								if (en.hp <= 0) {
									en.dead = true;
									if (en.type == 25) {
										EXP(en.x + 20, en.y + 20, 10, 30, false, null);
										spawnLoot(en.x, en.y)
									}
									sc += 100
								}
							}
						}
					}
					ens = ens.filter(e => !e.dead);
					if (Math.hypot(p.x - bx, p.y - by) < r) dmg(d);
				}

				function dmg(v) {
					if (p.ht <= 0) {
						p.hp -= v;
						p.ht = 30;
						uST();
						if (p.hp <= 0) LD(LI)
					}
				}

				function L() {
					x.fillStyle = '#101010';
					x.fillRect(0, 0, W, H);
					let inW = gT(p.x + 15, p.y + 25) == 60;
					if (inW) {
						p.air--;
						if (p.air <= 0) {
							if (p.air % -20 == 0) dmg(5)
						}
						uST();
						p.vx *= 0.93;
						p.vy *= 0.9;
						if (keys.arrowleft) p.vx -= 0.5;
						if (keys.arrowright) p.vx += 0.5;
						if (keys.arrowup) p.vy -= 0.8;
						if (keys.arrowdown) p.vy += 0.8;
						if (keys[' ']) p.vy -= 1.5;
						p.vy += 0.1;
						p.g = 1;
					} else {
						if (p.air < p.maxAir) {
							p.air += 2;
							uST()
						}
						p.vx = (keys.arrowright ? 8 : 0) - (keys.arrowleft ? 8 : 0);
						p.vy += 0.8;
						if (p.vy > 12) p.vy = 12;
					}
					p.x += p.vx;
					if (hit(p.x, p.y) || hit(p.x + p.w, p.y) || hit(p.x, p.y + p.h - 1) || hit(p.x + p.w, p.y + p.h - 1)) p.x -= p.vx;
					let onL = gT(p.x + 15, p.y + 25) == 40;
					if (onL) {
						p.g = 1;
						if (keys.arrowup) p.vy = -4;
						else if (keys.arrowdown) p.vy = 4;
						else p.vy = 1;
						if (keys[' ']) p.vy = -12;
					}
					p.y += p.vy;
					if (!onL && !inW && !p.onPlat) p.g = 0;
					p.onPlat = 0;
					if (hit(p.x, p.y) || hit(p.x + p.w, p.y) || hit(p.x, p.y + p.h) || hit(p.x + p.w, p.y + p.h)) {
						p.y -= p.vy;
						if (p.vy > 0) p.g = 1;
						p.vy = 0
					}
					if (keys[' '] && p.g && !onL && !inW) p.vy = -17;
					if (p.y > 3000) LD(LI);
					let CT = gT(p.x + 15, p.y + 20);
					let CTX = Math.floor((p.x + 15) / T),
						CTY = Math.floor((p.y + 20) / T);
					if (gT(p.x + 15, p.y + 40) == 2) dmg(2);
					if (CT == 4 && p.hp < 100) {
						p.hp = Math.min(100, p.hp + 25);
						delete lvl[CTX + ',' + CTY];
						showMsg("MEDKIT");
						uST()
					}
					if (CT >= 50 && CT < 60) {
						let a = 0;
						if (CT == 51) {
							p.am['9mm'] += 30;
							p.am['357'] += 6;
							a = 1;
							showMsg("9MM AMMO")
						}
						if (CT == 52) {
							p.am['shell'] += 12;
							a = 1;
							showMsg("SHELLS")
						}
						if (CT == 53) {
							p.am['rkt'] += 2;
							a = 1;
							showMsg("ROCKETS")
						}
						if (CT == 54) {
							p.am['nrg'] += 20;
							a = 1;
							showMsg("CELLS")
						}
						if (CT == 55) {
							p.am['bolt'] += 5;
							a = 1;
							showMsg("BOLTS")
						}
						if (CT == 56) {
							p.am['nade'] += 2;
							p.am['sat'] += 1;
							a = 1;
							showMsg("EXPLOSIVES")
						}
						if (a) {
							delete lvl[CTX + ',' + CTY];
							uST()
						}
					}
					if (CT == 3) {
						LI++;
						if (LI >= maps.length) {
							alert('YOU WIN! Score: ' + sc);
							LI = 0;
							sc = 0
						}
						LD(LI);
					}
					if (p.ht > 0) p.ht--;
					let cs = p.zoom ? 0.6 : 1;
					cx = p.x - (W / 2) / cs;
					cy = p.y - (H / 2) / cs;
					let vw = W / cs,
						vh = H / cs;
					if (keys.arrowup) p.ang -= 0.08;
					if (keys.arrowdown) p.ang += 0.08;
					let f = Math.cos(p.ang) >= 0 ? 1 : -1;
					gx = p.x - cx + 15;
					gy = p.y - cy + 25;
					x.save();
					x.scale(cs, cs);
					x.translate(gx, gy);
					x.scale(f, 1);
					if (p.ht > 0 && Math.floor(Date.now() / 50) % 2 == 0) x.globalAlpha = 0.5;
					x.translate(-15, -25);
					x.fillStyle = '#ffcc99';
					x.fillRect(5, 0, 20, 15);
					x.fillStyle = 'black';
					x.fillRect(7, 5, 16, 4);
					x.fillStyle = '#e67e22';
					x.fillRect(0, 15, 30, 25);
					x.fillStyle = '#333';
					x.fillRect(5, 40, 8, 14);
					x.fillRect(17, 40, 8, 14);
					x.restore();
					wp = wps[p.wi];
					x.save();
					x.scale(cs, cs);
					x.translate(gx, gy);
					x.rotate(p.ang);
					x.fillStyle = 'rgba(255,255,255,0.3)';
					if (p.wi == 0) x.fillRect(0, -20, wp.rng, 40);
					else if (!wp.sat && !wp.grav && !wp.trip && !wp.home) x.fillRect(0, -1, 800, 2);
					x.fillStyle = wp.c;
					if (p.wi == 0) {
						x.fillRect(0, -3, 25, 4);
						x.fillRect(22, -3, 4, 10)
					} else {
						if (wp.rpg) {
							x.fillRect(0, -4, 40, 8);
							x.fillStyle = 'olive';
							x.fillRect(25, -6, 10, 12);
							if (p.guide) x.fillStyle = 'red';
							x.beginPath();
							x.arc(30, -2, 2, 0, 6.28);
							x.fill()
						} else if (wp.n == 'Tau') {
							x.fillRect(0, -3, 30, 6);
							x.fillStyle = 'orange';
							x.fillRect(5, -6, 10, 12)
						} else if (wp.n == 'Gluon') {
							x.fillStyle = 'blue';
							x.fillRect(0, -4, 30, 8);
							x.fillStyle = 'cyan';
							x.beginPath();
							x.arc(10, 0, 8, 0, 6.28);
							x.fill()
						} else if (wp.n == 'Hivehand') {
							x.fillStyle = 'maroon';
							x.fillRect(0, -5, 20, 10);
							x.fillStyle = 'red';
							x.beginPath();
							x.arc(15, 0, 6, 0, 6.28);
							x.fill()
						} else if (wp.n == 'Crossbow') {
							x.fillRect(0, -2, 35, 4);
							x.fillStyle = 'silver';
							x.fillRect(20, -10, 2, 20)
						} else {
							x.fillRect(0, -3, 20, 6);
							if (wp.n == 'SPAS12') x.fillRect(0, 2, 15, 4);
							if (wp.n == '.357') {
								x.fillStyle = 'silver';
								x.fillRect(0, -5, 25, 4);
								x.fillRect(0, -2, 10, 6)
							}
						}
					}
					x.restore();
					if (p.cd > 0) p.cd--;
					if (p.scd > 0) p.scd--;
					if (keys['v'] && p.scd == 0) {
						keys['v'] = 0;
						if (wp.sec == 'nade') {
							if (p.am['nade'] >= 1) {
								p.am['nade']--;
								uST();
								blt.push({
									x: p.x + 15,
									y: p.y + 25,
									vx: Math.cos(p.ang) * 10,
									vy: Math.sin(p.ang) * 10 - 4,
									c: 'darkgreen',
									s: 6,
									dm: 0,
									o: 0,
									grav: 1,
									bnce: 1,
									life: 60,
									exp: 1
								});
								p.scd = 50;
								showMsg("GRENADE!");
							} else showMsg("NO AMMO");
						} else if (wp.sec == 'zoom') {
							p.zoom = !p.zoom;
							showMsg(p.zoom ? "ZOOM ON" : "ZOOM OFF");
							p.scd = 20;
						} else if (wp.sec == 'dbl') {
							if (p.am['shell'] >= 2) {
								p.am['shell'] -= 2;
								uST();
								for (let k = 0; k < 12; k++) {
									let fa = p.ang + (Math.random() * 0.8) - 0.4;
									blt.push({
										x: p.x + 15,
										y: p.y + 25,
										vx: Math.cos(fa) * wp.sp,
										vy: Math.sin(fa) * wp.sp,
										c: wp.bc,
										s: wp.s,
										dm: wp.dm,
										o: 0,
										life: 25
									});
								}
								p.vx -= Math.cos(p.ang) * 15;
								p.vy -= Math.sin(p.ang) * 15;
								p.scd = 50;
								showMsg("DOUBLE BLAST");
							} else showMsg("NO AMMO");
						} else if (wp.sec == 'guide') {
							p.guide = !p.guide;
							showMsg(p.guide ? "GUIDE ON" : "GUIDE OFF");
							p.scd = 20;
						} else if (wp.sec == 'chg') {
							if (p.am['nrg'] >= 10) {
								p.am['nrg'] -= 10;
								uST();
								blt.push({
									x: p.x + 15,
									y: p.y + 25,
									vx: Math.cos(p.ang) * 50,
									vy: Math.sin(p.ang) * 50,
									c: 'orange',
									s: 20,
									dm: 50,
									life: 10,
									o: 0
								});
								p.vx -= Math.cos(p.ang) * 25;
								p.vy -= Math.sin(p.ang) * 25;
								p.scd = 100;
								showMsg("OVERCHARGE");
							} else showMsg("NO AMMO");
						} else if (wp.sec == 'det') {
							if (satchel) {
								satchel.life = 1;
								satchel = null;
								p.scd = 20;
								showMsg("DETONATED!");
							} else showMsg("NO SATCHEL");
						} else if (wp.modes) {
							p.burst = !p.burst;
							showMsg(p.burst ? "BURST" : "SEMI");
							p.scd = 20;
						}
					}
					if (keys['c'] && p.cd == 0) {
						if (wp.at && p.am[wp.at] < wp.ac) {
							showMsg("CLICK");
							p.cd = 15;
							keys['c'] = 0;
						} else {
							if (wp.at) p.am[wp.at] -= wp.ac;
							uST();
							let dl = wp.dl;
							if (p.burst) dl = 5;
							if (wp.n == 'Gluon') dl = 3;
							p.cd = dl;
							if (wp.recoil && !wp.sec) {
								p.vx -= Math.cos(p.ang) * wp.recoil;
								p.vy -= Math.sin(p.ang) * wp.recoil;
							}
							if (wp.isM) {
								let ma = p.ang;
								let hx = p.x + 15 + Math.cos(ma) * 40,
									hy = p.y + 25 + Math.sin(ma) * 40;
								EXP(hx, hy, wp.dm, 50, true, null);
								x.strokeStyle = 'white';
								x.lineWidth = 3;
								x.beginPath();
								x.moveTo(p.x + 15, p.y + 25);
								x.lineTo(hx, hy);
								x.stroke();
							} else {
								cnt = wp.cnt;
								spr = wp.spr || 0;
								if (p.burst) spr = 0.2;
								for (j = 0; j < cnt; j++) {
									off = (j - (cnt - 1) / 2) * (spr / cnt);
									if (cnt == 1) off = 0;
									fa = p.ang + off + (Math.random() * 0.05);
									let nb = {
										x: p.x + 15,
										y: p.y + 25,
										vx: Math.cos(fa) * wp.sp,
										vy: Math.sin(fa) * wp.sp,
										c: wp.bc,
										s: wp.s,
										dm: wp.dm,
										o: 0,
										grav: wp.grav,
										bnce: wp.bnce,
										stk: wp.stk,
										snk: wp.snk,
										trip: wp.trip,
										life: wp.life || 100,
										exp: wp.exp,
										rpg: wp.rpg,
										home: wp.home,
										wav: wp.wav,
										sat: wp.sat,
										canDet: false
									};
									blt.push(nb);
									if (wp.sat) {
										satchel = nb;
										p.cd = 30
									}
								}
							}
						}
					}
					for (e of ens) {
						dist = p.x - e.x;
						ydist = p.y - e.y;
						if (gT(e.x + e.w / 2, e.y + e.h) == 2) {
							e.hp -= 0.5;
							x.fillStyle = 'lime';
							x.fillRect(e.x - cx, e.y - cy, e.w, e.h);
							if (e.hp <= 0) {
								e.dead = true;
								sc += 50;
							}
						}
						if (!e.fly && e.type != 25) {
							e.vy += 0.9;
							e.y += e.vy;
							e.g = 0;
							if (hit(e.x, e.y + e.h) || hit(e.x + e.w, e.y + e.h)) {
								e.y -= e.vy;
								e.vy = 0;
								e.g = 1
							}
						}
						let hasFloor = (e.vx > 0 ? hit(e.x + e.w, e.y + e.h + 10) : hit(e.x, e.y + e.h + 10));
						if (!hasFloor && e.g && e.type != 5 && e.type != 25) {
							e.vx *= -1;
							e.x += e.vx;
						}
						if (e.type == 5) {
							if (hit(e.x + e.vx, e.y)) e.vx *= -1;
							if (Math.abs(dist) < 300 && e.cd <= 0) {
								e.vy = -12;
								e.vx = dist > 0 ? 6 : -6;
								e.cd = 60
							}
							e.x += e.vx;
							e.vx *= 0.9
						}
						if (e.type == 6) {
							if (Math.abs(dist) < 500) {
								let d = dist > 0 ? 1 : -1;
								if (hit(e.x + (d * 20), e.y)) {
									if (e.g && !hit(e.x + (d * 20), e.y - 64)) e.vy = -15
								} else {
									if (hit(e.x + (d * 10), e.y + e.h + 10)) e.x += d * 2
								}
							}
						}
						if (e.type == 7) {
							if (Math.abs(dist) < 600 && e.cd <= 0 && e.chg <= 0) {
								e.chg = 40;
							}
							if (e.chg > 0) {
								e.chg--;
								x.strokeStyle = 'lime';
								x.beginPath();
								for (let k = 0; k < 4; k++) {
									let ra = Math.random() * 6.28;
									let rr = e.chg + 10;
									let ex = e.x + 20 - cx;
									let ey = e.y + 25 - cy;
									x.moveTo(ex + Math.cos(ra) * rr, ey + Math.sin(ra) * rr);
									x.lineTo(ex, ey);
								}
								x.stroke();
								if (e.chg <= 0) {
									ea = Math.atan2(p.y - e.y, p.x - e.x);
									blt.push({
										x: e.x,
										y: e.y + 10,
										vx: Math.cos(ea) * 6,
										vy: Math.sin(ea) * 6,
										c: 'lime',
										s: 8,
										dm: 1,
										o: 1
									});
									e.cd = 80
								}
							} else if (e.cd > 20 && Math.abs(dist) < 250) {
								let d = dist > 0 ? -3 : 3;
								if (hit(e.x + d, e.y + e.h + 10)) e.x += d;
								if (hit(e.x, e.y)) e.x -= d;
							}
						}
						if (e.type == 8) {
							if (Math.abs(dist) < 600) {
								let v = 0;
								if (Math.abs(dist) > 300) v = (dist > 0 ? 2 : -2);
								else if (Math.abs(dist) < 150) v = (dist > 0 ? -2 : 2);
								if (v != 0 && hit(e.x + (v > 0 ? e.w : 0), e.y + e.h + 10)) e.vx = v;
								else e.vx = 0;
								if (e.cd <= 0 && Math.abs(dist) < 400) {
									ea = Math.atan2(p.y - e.y, p.x - e.x);
									blt.push({
										x: e.x,
										y: e.y + 10,
										vx: Math.cos(ea) * 14,
										vy: Math.sin(ea) * 14,
										c: 'white',
										s: 3,
										dm: 1,
										o: 1
									});
									e.cd = 30;
								}
							}
							e.x += e.vx;
							if (hit(e.x, e.y) || hit(e.x + e.w, e.y)) e.x -= e.vx;
						}
						if (e.type == 9) {
							if (e.chg > 0) {
								e.chg--;
								x.fillStyle = `rgba(255,255,0,${e.chg/60})`;
								x.beginPath();
								x.arc(e.x + 15 - cx, e.y + 15 - cy, 150 - e.chg * 1.5, 0, 6.28);
								x.fill();
								if (e.chg == 0) {
									EXP(e.x + 15, e.y + 15, 30, 150, false, e);
									e.cd = 120
								}
							} else {
								if (Math.abs(dist) < 120 && e.cd <= 0) {
									e.chg = 60;
								} else {
									if (Math.abs(dist) < 600) {
										let d = dist > 0 ? 6 : -6;
										if (hit(e.x + (d > 0 ? e.w : 0), e.y + e.h + 10)) e.x += d;
									}
									if (hit(e.x, e.y) || hit(e.x + e.w, e.y)) e.x -= (dist > 0 ? 6 : -6);
								}
							}
						}
						if (e.type == 10) {
							let tx = p.x + (dist > 0 ? -200 : 200);
							let ty = p.y - 250;
							e.x += (tx - e.x) * 0.03;
							e.y += (ty - e.y) * 0.03;
							if (Math.abs(dist) < 900 && e.cd <= 0) {
								let ea = Math.atan2((p.y + 20) - (e.y + 50), (p.x + 15) - (e.x + 60));
								ea += (Math.random() - 0.5) * 0.2;
								blt.push({
									x: e.x + 60,
									y: e.y + 50,
									vx: Math.cos(ea) * 12,
									vy: Math.sin(ea) * 12,
									c: 'yellow',
									s: 3,
									dm: 5,
									o: 1,
									life: 60
								});
								e.cd = 6;
							}
						}
						if (e.type == 11) {
							if (Math.abs(dist) < 600) {
								if (Math.abs(dist) < 80) {
									if (e.cd <= 0) {
										dmg(25);
										e.cd = 40;
										x.fillStyle = 'tan';
										x.fillRect(e.x - cx - 20, e.y - cy, 100, e.h)
									}
								} else {
									if (e.cd <= 0) {
										let ea = Math.atan2(p.y - (e.y), p.x - e.x);
										let v = Math.min(Math.abs(dist) / 15, 15);
										blt.push({
											x: e.x + 20,
											y: e.y + 10,
											vx: Math.cos(ea) * v,
											vy: -8,
											c: 'lime',
											s: 6,
											dm: 15,
											o: 1,
											grav: 1,
											life: 100
										});
										e.cd = 80
									}
								}
							}
						}
						if (e.type == 12) {
							if (Math.abs(dist) < 600) {
								if (e.cd <= 0) {
									let d = dist > 0 ? 10 : -10;
									blt.push({
										x: e.x + (dist > 0 ? e.w : 0),
										y: e.y + 25,
										vx: d,
										vy: 0,
										c: 'black',
										s: 5,
										dm: 10,
										o: 1,
										exp: 1,
										life: 100
									});
									e.cd = 100;
								}
							}
						}
						if (e.type == 13) {
							let targetX = p.x;
							let targetY = p.y - 250;
							e.x += (targetX - e.x) * 0.02;
							e.y += (targetY - e.y) * 0.02;
							if (Math.abs(dist) < 400 && e.cd <= 0) {
								let ea = Math.atan2((p.y + 20) - (e.y + 40), (p.x + 15) - (e.x + 40));
								ea += (Math.random() - 0.5) * 0.3;
								blt.push({
									x: e.x + 40,
									y: e.y + 40,
									vx: Math.cos(ea) * 15,
									vy: Math.sin(ea) * 15,
									c: 'yellow',
									s: 3,
									dm: 5,
									o: 1
								});
								e.cd = 5;
							}
						}
						if (e.type == 14) {
							if (keys['e'] && Math.abs(dist) < 50 && Math.abs(ydist) < 60) {
								if (e.cd <= 0) {
									e.state = (e.state == 0 || e.state == 3) ? 1 : 3;
									e.cd = 30
								}
							}
							if (e.state == 1) {
								e.y -= 2;
								if (e.y <= e.min) {
									e.y = e.min;
									e.state = 2
								}
							}
							if (e.state == 3) {
								e.y += 2;
								if (e.y >= e.max) {
									e.y = e.max;
									e.state = 0
								}
							}
							if (p.x + p.w > e.x && p.x < e.x + e.w && p.y + p.h >= e.y - 5 && p.y + p.h <= e.y + 10) {
								if (p.vy >= 0) {
									p.y = e.y - p.h;
									if (e.state == 1) p.y -= 2;
									if (e.state == 3) p.y += 2;
									p.g = 1;
									p.onPlat = 1;
									p.vy = 0
								}
							}
						}
						if (e.type == 15) {
							let inW = gT(e.x + e.w / 2, e.y + e.h / 2) == 60;
							if (inW) {
								if (e.rt && e.rt > 0) {
									e.rt--;
									e.vx -= (dist > 0 ? 0.4 : -0.4);
									e.vy -= (ydist > 0 ? 0.4 : -0.4);
								} else {
									e.vx += (dist > 0 ? 0.2 : -0.2);
									e.vy += (ydist > 0 ? 0.2 : -0.2);
								}
								e.vx *= 0.95;
								e.vy *= 0.95;
								if (gT(e.x + e.w / 2 + e.vx * 10, e.y + e.h / 2) != 60) e.vx *= -1.5;
								if (gT(e.x + e.w / 2, e.y + e.h / 2 + e.vy * 10) != 60) e.vy *= -1.5;
							} else {
								e.vy += 0.5;
								e.vx *= 0.9;
								if (hit(e.x, e.y + e.h)) {
									e.y -= e.vy;
									e.vy = -4;
									e.vx = (Math.random() - 0.5) * 10
								}
							}
							e.x += e.vx;
							e.y += e.vy;
							if (Math.abs(dist) < 50 && Math.abs(ydist) < 50 && e.cd <= 0) {
								dmg(20);
								e.cd = 60;
								e.rt = 60
							}
						}
						if (e.cd > 0) e.cd--;
						let edx = e.x - cx;
						let edy = e.y - cy;
						if (edx > -200 && edx < vw + 200 && edy > -200 && edy < vh + 200) {
							x.fillStyle = e.c;
							if (e.type == 12) {
								x.fillRect(edx, edy + 20, e.w, 30);
								x.fillStyle = '#333';
								x.beginPath();
								x.arc(edx + 40, edy + 20, 15, 0, 3.14, 1);
								x.fill();
								x.fillRect(edx + 40, edy + 15, dist > 0 ? 40 : -40, 10);
							} else if (e.type == 13) {
								x.fillRect(edx, edy + 10, 60, 20);
								x.fillRect(edx - 20, edy + 15, 20, 5);
								x.strokeStyle = 'black';
								x.lineWidth = 2;
								x.beginPath();
								let ro = Math.sin(Date.now() / 50) * 40;
								x.moveTo(edx + 30 - ro, edy);
								x.lineTo(edx + 30 + ro, edy);
								x.stroke();
							} else if (e.type == 10) {
								x.fillStyle = '#3e2723';
								x.fillRect(edx + 20, edy + 20, 80, 30);
								x.fillRect(edx, edy + 25, 20, 10);
								x.fillRect(edx + 50, edy + 10, 10, 10);
								x.fillStyle = 'black';
								x.fillRect(edx + 30, edy + 30, 15, 15);
								x.fillRect(edx + 55, edy + 50, 10, 10);
								x.strokeStyle = 'black';
								x.lineWidth = 4;
								x.beginPath();
								let ro = Math.sin(Date.now() / 20) * 60;
								x.moveTo(edx + 55 - ro, edy + 10);
								x.lineTo(edx + 55 + ro, edy + 10);
								x.stroke();
							} else if (e.type == 25) {
								x.fillStyle = '#8d6e63';
								x.fillRect(edx, edy, e.w, e.h);
								x.fillStyle = '#5d4037';
								x.beginPath();
								x.moveTo(edx, edy);
								x.lineTo(edx + e.w, edy + e.h);
								x.moveTo(edx + e.w, edy);
								x.lineTo(edx, edy + e.h);
								x.stroke();
								x.strokeStyle = 'black';
								x.strokeRect(edx, edy, e.w, e.h);
							} else if (e.type == 14) {
								x.fillStyle = '#777';
								x.fillRect(edx, edy, e.w, e.h);
								x.fillStyle = 'yellow';
								x.fillRect(edx, edy, e.w, 4);
								x.fillRect(edx, edy + 11, e.w, 4);
							} else if (e.type == 15) {
								x.save();
								x.translate(edx + e.w / 2, edy + e.h / 2);
								let fDir = (e.vx >= 0) ? 1 : -1;
								x.scale(fDir, 1);
								x.fillStyle = '#004d40';
								x.beginPath();
								x.ellipse(0, 0, 60, 20, 0, 0, 6.28);
								x.fill();
								x.fillStyle = 'white';
								x.beginPath();
								x.moveTo(40, 5);
								x.lineTo(50, 10);
								x.lineTo(40, 15);
								x.fill();
								x.beginPath();
								x.moveTo(-40, 0);
								x.lineTo(-60, -10);
								x.lineTo(-60, 10);
								x.fill();
								x.restore();
							} else {
								x.fillRect(edx, edy, e.w, e.h);
							}
							x.fillStyle = '#0f0';
							x.fillRect(edx, edy - 8, e.w * (e.hp / e.mh), 4)
						}
						if (e.type != 11 && e.type != 9 && e.type != 25 && e.type != 14 && e.type != 15 && e.type != 10 && p.x < e.x + e.w && p.x + p.w > e.x && p.y < e.y + e.h && p.y + p.h > e.y) dmg(1)
					}
					ens = ens.filter(e => !e.dead);
					for (i = blt.length - 1; i >= 0; i--) {
						b = blt[i];
						if (b.trip) {
							if (!b.stuck) {
								b.x += b.vx;
								b.y += b.vy;
								if (hit(b.x, b.y)) {
									b.stuck = true;
									b.vx = 0;
									b.vy = 0;
								}
							} else {
								x.strokeStyle = 'cyan';
								x.lineWidth = 2;
								x.beginPath();
								x.moveTo(b.x - cx, b.y - cy);
								let tx = b.x,
									ty = b.y,
									dx = Math.cos(b.ang || 0),
									dy = Math.sin(b.ang || 0);
								if (dx == 0 && dy == 0) {
									dx = 1;
								}
								let beamHit = false;
								while (!hit(tx, ty) && Math.hypot(tx - b.x, ty - b.y) < 500) {
									tx += dx * 8;
									ty += dy * 8;
									if ((p.x < tx && p.x + p.w > tx && p.y < ty && p.y + p.h > ty) || ens.some(e => e.x < tx && e.x + e.w > tx && e.y < ty && e.y + e.h > ty)) {
										beamHit = true;
										break;
									}
								}
								x.lineTo(tx - cx, ty - cy);
								x.stroke();
								if (beamHit) {
									b.life = 0;
								}
							}
						} else {
							if (b.grav) b.vy += 0.5;
							if (b.rpg && p.guide) {
								let tg = ens[0],
									td = 9999;
								for (e of ens) {
									let dd = Math.hypot(e.x - b.x, e.y - b.y);
									if (dd < td) {
										td = dd;
										tg = e
									}
								}
								if (tg && td < 800) {
									let angle = Math.atan2(tg.y - b.y, tg.x - b.x);
									b.vx = Math.cos(angle) * 15;
									b.vy = Math.sin(angle) * 15;
								}
							}
							if (b.home || b.snk) {
								let tg = ens[0];
								if (b.o) tg = p;
								else {
									let td = 9999;
									for (e of ens) {
										let dd = Math.hypot(e.x - b.x, e.y - b.y);
										if (dd < td) {
											td = dd;
											tg = e
										}
									}
								}
								if (tg && (b.o || Math.hypot(tg.x - b.x, tg.y - b.y) < 400)) {
									let angle = Math.atan2(tg.y - b.y, tg.x - b.x);
									b.vx += Math.cos(angle) * 0.5;
									b.vy += Math.sin(angle) * 0.5;
									b.vx *= 0.95;
									b.vy *= 0.95;
								}
								if (hit(b.x + b.vx, b.y)) b.vx *= -0.9;
								if (hit(b.x, b.y + b.vy)) b.vy *= -0.9;
							}
							b.x += b.vx;
							b.y += b.vy;
							if (b.wav) {
								b.y += Math.sin(b.life) * 3
							}
							if (b.grav && hit(b.x, b.y)) {
								if (b.sat) {
									b.vy = 0;
									b.vx *= 0.5;
									if (Math.abs(b.vx) < 0.1) b.vx = 0;
									b.y -= hit(b.x, b.y) ? 2 : 0;
								} else if (b.stk) {
									b.vx = 0;
									b.vy = 0;
									b.y -= 2;
								} else if (b.bnce) {
									b.vx *= 0.8;
									b.vy *= -0.6;
									b.y -= 5;
								} else {
									b.life = 0;
								}
							}
						}
						if (b.life) {
							b.life--;
							if (b.life <= 0) {
								if (b.exp || b.sat || b.trip) EXP(b.x, b.y, 200, 100, true, null);
								if (b == satchel) satchel = null;
								blt.splice(i, 1)
							}
						}
						if (hit(b.x, b.y) && !b.stk && !b.bnce && !b.trip && !b.snk && !b.home && !b.sat) {
							if (b.rpg || b.exp) EXP(b.x, b.y, 180, 100, true, null);
							if (b == satchel) satchel = null;
							blt.splice(i, 1);
							continue;
						}
						x.fillStyle = b.c;
						x.beginPath();
						x.arc(b.x - cx, b.y - cy, b.s, 0, 6.28);
						x.fill();
						if (b.o == 1 && b.x > p.x && b.x < p.x + p.w && b.y > p.y && b.y < p.y + p.h) {
							dmg(b.dm || 15);
							if (b == satchel) satchel = null;
							blt.splice(i, 1);
							continue
						}
						if (Math.abs(b.x - p.x) > 1000) {
							if (b == satchel) satchel = null;
							blt.splice(i, 1);
							continue
						}
						if (!b.exp && !b.sat && !b.trip && !b.snk && b.o != 1) {
							for (j = ens.length - 1; j >= 0; j--) {
								e = ens[j];
								if (b.x > e.x - 15 && b.x < e.x + e.w + 15 && b.y > e.y - 15 && b.y < e.y + e.h + 15) {
									e.hp -= b.dm;
									x.fillStyle = 'pink';
									x.fillRect(e.x - cx, e.y - cy, e.w, e.h);
									if (b.rpg || b.exp) EXP(b.x, b.y, 180, 100, true, null);
									if (e.hp <= 0) {
										e.dead = true;
										if (e.type == 25) {
											EXP(e.x + 20, e.y + 20, 10, 30, false, null);
											spawnLoot(e.x, e.y)
										}
										sc += 100
									}
									if (!b.wav) {
										if (b == satchel) {
											satchel = null;
										}
										blt.splice(i, 1);
									}
									break;
								}
							}
						}
					}
					ens = ens.filter(e => !e.dead);
					for (let i = bangs.length - 1; i >= 0; i--) {
						let bg = bangs[i];
						x.globalAlpha = bg.a;
						x.fillStyle = 'orange';
						x.beginPath();
						x.arc(bg.x - cx, bg.y - cy, bg.r, 0, 6.28);
						x.fill();
						x.globalAlpha = 1;
						bg.a -= 0.1;
						if (bg.a <= 0) {
							bangs.splice(i, 1);
						}
					}
					for (k in lvl) {
						if (lvl[k] >= 5 && lvl[k] < 40) {
							continue;
						}
						[bx, by] = k.split(',');
						dx = bx * T - cx;
						dy = by * T - cy;
						if (dx > -T && dx < vw && dy > -T && dy < vh) {
							x.save();
							x.scale(cs, cs);
							if (lvl[k] == 3) {
								x.fillStyle = '#2ecc71';
								x.beginPath();
								x.arc(dx + 32, dy + 32, 20, 0, 7);
								x.fill()
							} else if (lvl[k] == 2) {
								x.fillStyle = 'rgba(0,255,0,0.6)';
								x.fillRect(dx, dy, T, T);
								x.fillStyle = 'rgba(100,255,100,0.8)';
								x.fillRect(dx, dy + 10, T, 5)
							} else if (lvl[k] == 40) {
								x.fillStyle = '#d35400';
								x.fillRect(dx, dy, 10, T);
								x.fillRect(dx + T - 10, dy, 10, T);
								for (let r = 0; r < T; r += 20) {
									x.fillRect(dx, dy + r, T, 5);
								}
							} else if (lvl[k] == 60) {
								x.fillStyle = 'rgba(0,100,255,0.4)';
								x.fillRect(dx, dy, T, T);
							} else if (lvl[k] == 4) {
								x.fillStyle = 'white';
								x.fillRect(dx + 10, dy + 20, 44, 30);
								x.fillStyle = 'red';
								x.fillRect(dx + 28, dy + 25, 8, 20);
								x.fillRect(dx + 22, dy + 31, 20, 8);
			} else if (lvl[k] >= 50) {
				x.fillStyle = lvl[k] == 51 ? 'gold' : lvl[k] == 52 ? 'red' : lvl[k] == 53 ? 'green' : lvl[k] == 54 ? 'blue' : lvl[k] == 55 ? 'grey' : 'orange';
				x.fillRect(dx + 16, dy + 24, 32, 24);
				x.fillStyle = 'rgba(0,0,0,0.5)';
				x.font = '16px bold sans-serif';
				x.fillText(lvl[k] == 51 ? '9' : lvl[k] == 52 ? 'S' : lvl[k] == 53 ? 'R' : lvl[k] == 54 ? 'E' : 'I', dx + 24, dy + 42)
			} else {
				x.fillStyle = '#555';
				x.fillRect(dx, dy, T, T);
				x.fillStyle = '#333';
				x.fillRect(dx + 5, dy + 5, T - 10, T - 10)
			}
			x.restore();
	    }
	}
	for (let e of ens) {
		if (e.boss) {
			x.fillStyle = 'rgba(0,0,0,0.7)';
			x.fillRect(W / 2 - 200, 30, 400, 20);
			x.fillStyle = 'red';
			x.fillRect(W / 2 - 198, 32, 396 * (e.hp / e.mh), 16);
			x.fillStyle = 'white';
			x.font = '16px bold monospace';
			x.fillText(e.nm, W / 2 - 20, 25);
			break;
		}
    }
}
I();
