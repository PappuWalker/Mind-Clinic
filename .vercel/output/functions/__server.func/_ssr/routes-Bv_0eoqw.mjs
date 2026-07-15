import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { a as Quote, c as Leaf, d as Clock, f as Calendar, i as ShieldCheck, l as Heart, m as ArrowRight, n as Sun, o as Phone, p as Brain, r as Sparkles, s as MapPin, t as Users, u as GraduationCap } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-Bv_0eoqw.js
var import_jsx_runtime = require_jsx_runtime();
var mind_clinic_logo_default = "/assets/mind-clinic-logo-BDLQnEIP.jpeg";
var hero_therapy_default = "/assets/hero-therapy-Dw71PTOK.jpeg";
var dr_razack_default = "/assets/dr-razack-pMnAeEt_.jpeg";
var PHONE = "+91 88079 14268";
var PHONE_TEL = "+918807914268";
var ADDRESS = "Satya Kamalam flats, 2nd floor, No. 43, Bunder Garden 1st Street, Perambur, Chennai 600011";
var GMAPS_EMBED = "https://www.google.com/maps?q=Satya+Kamalam+flats+No+43+Bunder+Garden+1st+Street+Perambur+Chennai+600011&output=embed";
var GMAPS_DIR = "https://www.google.com/maps/dir/?api=1&destination=Satya+Kamalam+flats+No+43+Bunder+Garden+1st+Street+Perambur+Chennai+600011";
function Landing() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background text-foreground overflow-x-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Nav, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrustStrip, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Services, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(About, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Approach, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Testimonials, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FAQ, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CTA, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
}
function Nav() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: "sticky top-0 z-50 backdrop-blur-xl bg-background/70 border-b border-border/60",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-5 sm:px-8 h-18 py-3 flex items-center justify-between gap-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: "#top",
					className: "flex items-center gap-3 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: mind_clinic_logo_default,
						alt: "Mind Clinic logo",
						width: 44,
						height: 44,
						className: "h-11 w-11 shrink-0"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 leading-tight",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-display text-xl font-semibold tracking-tight truncate",
							children: "Mind Clinic"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[11px] uppercase tracking-[0.18em] text-muted-foreground",
							children: "Counselling · Chennai"
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#services",
							className: "hover:text-foreground transition-colors",
							children: "Services"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#about",
							className: "hover:text-foreground transition-colors",
							children: "About"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#approach",
							className: "hover:text-foreground transition-colors",
							children: "Approach"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#faq",
							className: "hover:text-foreground transition-colors",
							children: "FAQ"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: `tel:${PHONE_TEL}`,
						className: "hidden sm:inline-flex items-center gap-2 text-sm font-medium text-foreground/80 hover:text-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4" }),
							" ",
							PHONE
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "#book",
						className: "inline-flex items-center gap-2 rounded-full bg-foreground text-background px-4 sm:px-5 py-2.5 text-sm font-semibold hover:bg-foreground/90 transition-all shadow-soft",
						children: ["Book ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
					})]
				})
			]
		})
	});
}
function Hero() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "top",
		className: "relative isolate",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": true,
				className: "absolute inset-0 -z-10 bg-grain"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": true,
				className: "absolute -z-10 top-20 -left-24 h-72 w-72 rounded-full bg-teal/30 blur-3xl animate-gentle-pulse",
				style: { backgroundColor: "color-mix(in oklab, var(--teal) 35%, transparent)" }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": true,
				className: "absolute -z-10 top-40 right-0 h-80 w-80 rounded-full blur-3xl animate-gentle-pulse",
				style: {
					backgroundColor: "color-mix(in oklab, var(--magenta) 25%, transparent)",
					animationDelay: "1.5s"
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mx-auto max-w-7xl px-5 sm:px-8 pt-14 sm:pt-20 pb-16 sm:pb-24",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-16 items-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center gap-2 rounded-full border border-border bg-card/70 backdrop-blur px-4 py-1.5 text-xs font-medium text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "h-2 w-2 rounded-full bg-leaf animate-pulse",
								style: { backgroundColor: "var(--leaf)" }
							}), "Accepting new clients · In-person & online"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "mt-6 font-display text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-7xl font-medium tracking-tight",
							children: [
								"A gentle space ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								"to feel ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "italic text-gradient-brand",
									children: "heard"
								}),
								",",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								"understood, and whole."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-6 max-w-xl text-lg text-muted-foreground leading-relaxed",
							children: [
								"Compassionate, evidence-based counselling psychology in Perambur, Chennai with",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-foreground font-medium",
									children: "Dr. M. Abdul Razack, M.Sc (Coun Psych)., M.A., M.Phil., Ph.D."
								}),
								" ",
								"— helping you navigate stress, anger, anxiety, relationships, trauma and everything in between."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 flex flex-wrap gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "#book",
								className: "group inline-flex items-center gap-2 rounded-full bg-foreground text-background px-6 py-3.5 text-sm font-semibold shadow-soft hover:shadow-glow transition-all",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "h-4 w-4" }),
									" Book an appointment",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4 transition-transform group-hover:translate-x-1" })
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: `tel:${PHONE_TEL}`,
								className: "inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3.5 text-sm font-semibold hover:bg-accent transition-colors",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4" }),
									" Call ",
									PHONE
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
										className: "h-4 w-4",
										style: { color: "var(--teal)" }
									}), " 100% confidential"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, {
										className: "h-4 w-4",
										style: { color: "var(--purple)" }
									}), " M.Sc (Coun Psych) · M.A · M.Phil · Ph.D."]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
										className: "h-4 w-4",
										style: { color: "var(--magenta)" }
									}), " Same-week sessions"]
								})
							]
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative aspect-[4/5] rounded-[2.2rem] overflow-hidden shadow-soft ring-1 ring-black/5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: hero_therapy_default,
									alt: "Warm, softly lit therapy room with plants and comfortable seating",
									width: 1600,
									height: 1400,
									className: "h-full w-full object-cover"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "absolute -left-4 sm:-left-10 top-10 bg-card rounded-2xl shadow-soft border border-border/60 p-4 pr-5 flex items-center gap-3 animate-float-slow",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: mind_clinic_logo_default,
									alt: "",
									width: 40,
									height: 40,
									className: "h-10 w-10"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-semibold",
										children: "8+ years"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-muted-foreground text-xs",
										children: "of clinical practice"
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "absolute -right-3 sm:-right-8 bottom-8 bg-card rounded-2xl shadow-soft border border-border/60 p-4 max-w-[15rem] animate-float-slow",
								style: { animationDelay: "1.2s" },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Leaf, {
										className: "h-3.5 w-3.5",
										style: { color: "var(--leaf)" }
									}), " Today"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-1 font-display text-lg font-medium leading-tight",
									children: "Your first step feels lighter than you'd think."
								})]
							})
						]
					})]
				})
			})
		]
	});
}
function TrustStrip() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "border-y border-border/60 bg-card/50",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto max-w-7xl px-5 sm:px-8 py-8 grid grid-cols-2 md:grid-cols-4 gap-6",
			children: [
				{
					n: "1,000+",
					l: "Sessions delivered"
				},
				{
					n: "8+ yrs",
					l: "Clinical experience"
				},
				{
					n: "Ph.D.",
					l: "Counselling Psychology"
				},
				{
					n: "4.1",
					l: "Client-rated care"
				}
			].map((it) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-center md:text-left",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "font-display text-2xl sm:text-3xl font-semibold",
					children: it.n
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-xs sm:text-sm text-muted-foreground mt-1",
					children: it.l
				})]
			}, it.l))
		})
	});
}
function Services() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "services",
		className: "mx-auto max-w-7xl px-5 sm:px-8 py-24 sm:py-32",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-2xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-xs uppercase tracking-[0.22em] text-muted-foreground",
					children: "What we offer"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "mt-3 font-display text-4xl sm:text-5xl font-medium tracking-tight",
					children: [
						"Therapy tailored to ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "italic text-gradient-brand",
							children: "where you are"
						}),
						"."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-muted-foreground text-lg",
					children: "Every person's story is different. Sessions are shaped around your goals, your pace, and what feels right for you."
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5",
			children: [
				{
					icon: Brain,
					tone: "teal",
					title: "Stress & Anxiety",
					body: "Reduce racing thoughts and reclaim calm through proven cognitive and mindfulness-based techniques tailored to your needs."
				},
				{
					icon: Heart,
					tone: "magenta",
					title: "Anger Management",
					body: "Understand your triggers and build healthier ways to express and channel anger without letting it control you."
				},
				{
					icon: Users,
					tone: "purple",
					title: "Depression & Mood",
					body: "Move through low moods with support, structure and skills that gently rebuild energy and hope."
				},
				{
					icon: Sparkles,
					tone: "leaf",
					title: "Family & Relationships",
					body: "Improve communication, resolve conflict, and build deeper trust — for couples, families and relationships of all kinds."
				},
				{
					icon: Sun,
					tone: "heart",
					title: "Trauma & Recovery",
					body: "Trauma-informed care in a safe, unhurried environment focused on your pace, your safety and your healing."
				},
				{
					icon: ShieldCheck,
					tone: "teal",
					title: "Personal Growth & Life Transitions",
					body: "Clarify values, build confidence and navigate career changes, grief, parenthood or any big life moment."
				}
			].map(({ icon: Icon, tone, title, body }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "group relative rounded-3xl border border-border/70 bg-card p-7 hover:shadow-soft transition-all hover:-translate-y-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-12 w-12 rounded-2xl grid place-items-center mb-5 transition-transform group-hover:scale-110",
						style: {
							backgroundColor: `color-mix(in oklab, var(--${tone}) 18%, transparent)`,
							color: `var(--${tone})`
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-6 w-6" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-xl font-semibold",
						children: title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted-foreground leading-relaxed",
						children: body
					})
				]
			}, title))
		})]
	});
}
function About() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "about",
		className: "relative",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto max-w-7xl px-5 sm:px-8 py-24 sm:py-32",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid lg:grid-cols-2 gap-14 items-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-soft ring-1 ring-black/5 max-w-md",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: dr_razack_default,
								alt: "Dr. M. Abdul Razack, Counselling Psychologist",
								width: 1e3,
								height: 1200,
								loading: "lazy",
								className: "h-full w-full object-cover"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							"aria-hidden": true,
							className: "absolute -bottom-6 -right-2 sm:-right-8 h-40 w-40 rounded-full blur-3xl -z-10",
							style: { backgroundColor: "color-mix(in oklab, var(--purple) 30%, transparent)" }
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							"aria-hidden": true,
							className: "absolute -top-6 -left-6 h-32 w-32 rounded-full blur-3xl -z-10",
							style: { backgroundColor: "color-mix(in oklab, var(--leaf) 30%, transparent)" }
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs uppercase tracking-[0.22em] text-muted-foreground",
						children: "Meet your therapist"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-3 font-display text-4xl sm:text-5xl font-medium tracking-tight",
						children: "Dr. M. Abdul Razack"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 text-muted-foreground",
						children: "M.Sc (Coun Psych)., M.A., M.Phil., Ph.D. — Counselling Psychologist"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 text-lg leading-relaxed text-foreground/85",
						children: "For over 8 years, Dr. Razack has helped individuals, couples and families across Perambur and Chennai find clarity, resilience and meaning. His approach blends warmth with evidence-based methods drawn from CBT, ACT, humanistic and mindfulness traditions."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-muted-foreground leading-relaxed",
						children: "Specializing in stress, anger, depression, anxiety, trauma and family relationships — you'll find no judgement here, just steady, thoughtful conversation that meets you exactly where you are."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-8 grid sm:grid-cols-2 gap-3",
						children: [
							"Doctorate in Counselling Psychology",
							"Trauma-informed practice",
							"CBT, ACT & mindfulness-based",
							"Individuals, couples & families",
							"Stress, anger & anxiety specialist",
							"Perambur, Chennai"
						].map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-start gap-2 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-1.5 h-2 w-2 rounded-full shrink-0",
								style: { backgroundColor: "var(--teal)" }
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: x })]
						}, x))
					})
				] })]
			})
		})
	});
}
function Approach() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "approach",
		className: "relative bg-card/60 border-y border-border/60",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-5 sm:px-8 py-24 sm:py-32",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-2xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-xs uppercase tracking-[0.22em] text-muted-foreground",
					children: "How it works"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "mt-3 font-display text-4xl sm:text-5xl font-medium tracking-tight",
					children: [
						"Simple, warm, and at ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "italic text-gradient-brand",
							children: "your pace"
						}),
						"."
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-14 grid md:grid-cols-3 gap-6",
				children: [
					{
						n: "01",
						title: "Reach out",
						body: "Call or book online. A short, no-pressure conversation to understand what you're looking for."
					},
					{
						n: "02",
						title: "First session",
						body: "We talk. You share what feels comfortable, we co-create a direction that fits your goals."
					},
					{
						n: "03",
						title: "Ongoing care",
						body: "Weekly or fortnightly sessions, with practical tools you can use between meetings."
					}
				].map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative rounded-3xl bg-background border border-border/70 p-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-display text-5xl font-semibold",
							style: { color: [
								"var(--teal)",
								"var(--purple)",
								"var(--magenta)"
							][i] },
							children: s.n
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-4 font-display text-xl font-semibold",
							children: s.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted-foreground leading-relaxed",
							children: s.body
						})
					]
				}, s.n))
			})]
		})
	});
}
function Testimonials() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto max-w-7xl px-5 sm:px-8 py-24 sm:py-32",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-2xl",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-xs uppercase tracking-[0.22em] text-muted-foreground",
				children: "In their words"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
				className: "mt-3 font-display text-4xl sm:text-5xl font-medium tracking-tight",
				children: [
					"Small shifts, ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "italic text-gradient-brand",
						children: "real change"
					}),
					"."
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-12 grid md:grid-cols-3 gap-5",
			children: [
				{
					q: "I finally felt heard without being judged. Dr. Razack gave me tools I still use every day.",
					a: "— A., 32"
				},
				{
					q: "Kind, patient and deeply insightful. My anxiety no longer runs my mornings.",
					a: "— S., 27"
				},
				{
					q: "Our marriage found its footing again. We're grateful for the safe space to talk honestly.",
					a: "— R. & P."
				}
			].map((t, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
				className: "rounded-3xl border border-border/70 bg-card p-7 flex flex-col justify-between",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Quote, {
						className: "h-6 w-6",
						style: { color: [
							"var(--teal)",
							"var(--magenta)",
							"var(--purple)"
						][i] }
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("blockquote", {
						className: "mt-4 font-display text-lg leading-snug text-foreground/90",
						children: [
							"\"",
							t.q,
							"\""
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
						className: "mt-6 text-sm text-muted-foreground",
						children: t.a
					})
				]
			}, i))
		})]
	});
}
function FAQ() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "faq",
		className: "mx-auto max-w-4xl px-5 sm:px-8 py-24 sm:py-32",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "text-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-xs uppercase tracking-[0.22em] text-muted-foreground",
				children: "Questions"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-3 font-display text-4xl sm:text-5xl font-medium tracking-tight",
				children: "Good to know before you start"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-12 divide-y divide-border/70 rounded-3xl border border-border/70 bg-card",
			children: [
				{
					q: "How do I book my first session?",
					a: "Call +91 88079 14268 or use the booking form below. We'll confirm a time that works for you, usually within the same week."
				},
				{
					q: "Do you offer online sessions?",
					a: "Yes. Sessions are available both in-person at our Chennai clinic and securely online, wherever you are."
				},
				{
					q: "How long is each session?",
					a: "Standard sessions are 50 minutes. Couples and first sessions may run a little longer — we'll let you know in advance."
				},
				{
					q: "Is what I share confidential?",
					a: "Absolutely. Everything discussed remains private, in line with professional ethical guidelines. You are always in control of your story."
				}
			].map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
				className: "group p-6 sm:p-7 open:bg-accent/40 transition-colors",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
					className: "flex items-center justify-between cursor-pointer list-none font-display text-lg font-medium",
					children: [f.q, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "ml-4 h-8 w-8 grid place-items-center rounded-full border border-border shrink-0 transition-transform group-open:rotate-45",
						"aria-hidden": true,
						children: "+"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-muted-foreground leading-relaxed",
					children: f.a
				})]
			}, i))
		})]
	});
}
function CTA() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "book",
		className: "mx-auto max-w-7xl px-5 sm:px-8 pb-24 sm:pb-32",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative overflow-hidden rounded-[2.5rem] p-8 sm:p-14 lg:p-20 shadow-soft",
			style: { background: "linear-gradient(135deg, color-mix(in oklab, var(--teal) 22%, var(--cream)) 0%, color-mix(in oklab, var(--purple) 18%, var(--cream)) 55%, color-mix(in oklab, var(--magenta) 20%, var(--cream)) 100%)" },
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"aria-hidden": true,
					className: "absolute -top-24 -right-24 h-72 w-72 rounded-full blur-3xl animate-gentle-pulse",
					style: { backgroundColor: "color-mix(in oklab, var(--magenta) 40%, transparent)" }
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"aria-hidden": true,
					className: "absolute -bottom-32 -left-24 h-80 w-80 rounded-full blur-3xl animate-gentle-pulse",
					style: {
						backgroundColor: "color-mix(in oklab, var(--teal) 40%, transparent)",
						animationDelay: "1s"
					}
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative grid lg:grid-cols-[1.2fr_1fr] gap-12 items-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center gap-2 rounded-full bg-background/60 backdrop-blur px-4 py-1.5 text-xs font-medium",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {
								className: "h-3.5 w-3.5",
								style: { color: "var(--heart)" }
							}), " Reaching out is the first step"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.05]",
							children: [
								"You don't have to ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								"carry it alone."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-5 max-w-lg text-foreground/80 text-lg leading-relaxed",
							children: "Book a confidential session with Dr. M. Abdul Razack. We'll get back to you within one business day."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 flex flex-wrap gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: `tel:${PHONE_TEL}`,
								className: "inline-flex items-center gap-2 rounded-full bg-foreground text-background px-6 py-3.5 text-sm font-semibold shadow-soft hover:shadow-glow transition-all",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4" }),
									" Call ",
									PHONE
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: `https://wa.me/${PHONE_TEL.replace("+", "")}`,
								target: "_blank",
								rel: "noreferrer",
								className: "inline-flex items-center gap-2 rounded-full border border-foreground/20 bg-background/70 backdrop-blur px-6 py-3.5 text-sm font-semibold hover:bg-background transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "h-4 w-4" }), " Message on WhatsApp"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 grid sm:grid-cols-2 gap-4 max-w-lg",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactRow, {
								icon: MapPin,
								label: "Visit us",
								value: ADDRESS
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactRow, {
								icon: Clock,
								label: "Hours",
								value: "Mon – Sat · 10am – 8pm"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: GMAPS_DIR,
								target: "_blank",
								rel: "noreferrer",
								className: "inline-flex items-center gap-1.5 text-sm text-foreground/70 hover:text-foreground underline underline-offset-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-3.5 w-3.5" }), " Get directions on Google Maps"]
							})
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: (e) => {
							e.preventDefault();
							const f = e.currentTarget;
							const data = new FormData(f);
							const name = data.get("name");
							const msg = data.get("msg");
							const body = encodeURIComponent(`Hi Dr. Razack,\n\nMy name is ${name}.\n\n${msg}\n\nThank you.`);
							window.location.href = `https://wa.me/${PHONE_TEL.replace("+", "")}?text=${body}`;
						},
						className: "relative rounded-3xl bg-background/85 backdrop-blur-xl border border-border/60 p-6 sm:p-8 shadow-soft",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-display text-2xl font-medium",
								children: "Request a callback"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground mt-1",
								children: "Share a few details — we'll be in touch shortly."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-5 space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										name: "name",
										label: "Your name",
										placeholder: "Priya",
										required: true
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										name: "phone",
										label: "Phone or email",
										placeholder: "+91 · your@email.com",
										required: true
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-medium text-muted-foreground",
										children: "What's on your mind?"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										name: "msg",
										rows: 3,
										placeholder: "A short note about what you'd like to talk about…",
										className: "mt-1.5 w-full rounded-2xl border border-border bg-card px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring/60 transition",
										required: true
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "submit",
										className: "w-full inline-flex items-center justify-center gap-2 rounded-full bg-foreground text-background px-5 py-3.5 text-sm font-semibold hover:bg-foreground/90 transition",
										children: ["Send request ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-muted-foreground text-center pt-1",
										children: "Your details stay private. We reply within one business day."
									})
								]
							})
						]
					})]
				})
			]
		})
	});
}
function ContactRow({ icon: Icon, label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-start gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "h-10 w-10 shrink-0 grid place-items-center rounded-2xl bg-background/70 border border-border/60",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4" })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-[11px] uppercase tracking-widest text-muted-foreground",
				children: label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-sm font-medium leading-snug",
				children: value
			})]
		})]
	});
}
function Field({ name, label, placeholder, required }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
		className: "text-xs font-medium text-muted-foreground",
		children: label
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		name,
		placeholder,
		required,
		className: "mt-1.5 w-full rounded-2xl border border-border bg-card px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring/60 transition"
	})] });
}
function Footer() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "border-t border-border/60 bg-card/50",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-5 sm:px-8 py-14 grid gap-10 md:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "md:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: mind_clinic_logo_default,
							alt: "",
							width: 44,
							height: 44,
							className: "h-11 w-11"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-display text-xl font-semibold",
							children: "Mind Clinic"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs uppercase tracking-[0.18em] text-muted-foreground",
							children: "Counselling · Chennai"
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 text-sm text-muted-foreground max-w-md leading-relaxed",
						children: "A warm, confidential counselling practice led by Dr. M. Abdul Razack, Ph.D. — helping people across Chennai find clarity and calm."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs uppercase tracking-widest text-muted-foreground mb-4",
						children: "Visit"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-sm leading-relaxed",
						children: ADDRESS
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: GMAPS_DIR,
						target: "_blank",
						rel: "noreferrer",
						className: "mt-2 inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground underline underline-offset-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-3 w-3" }), " Open in Google Maps"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 overflow-hidden rounded-2xl border border-border/60",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
							src: GMAPS_EMBED,
							width: "100%",
							height: "160",
							style: { border: 0 },
							loading: "lazy",
							referrerPolicy: "no-referrer-when-downgrade",
							title: "Mind Clinic location on Google Maps"
						})
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs uppercase tracking-widest text-muted-foreground mb-4",
						children: "Contact"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: `tel:${PHONE_TEL}`,
						className: "block text-sm hover:underline",
						children: PHONE
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: `https://wa.me/${PHONE_TEL.replace("+", "")}`,
						target: "_blank",
						rel: "noreferrer",
						className: "block text-sm text-muted-foreground hover:text-foreground mt-1",
						children: "WhatsApp"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "#book",
						className: "block text-sm text-muted-foreground hover:text-foreground mt-1",
						children: "Book online"
					})
				] })
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "border-t border-border/60",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-7xl px-5 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					"© ",
					(/* @__PURE__ */ new Date()).getFullYear(),
					" Mind Clinic · Dr. M. Abdul Razack. All rights reserved."
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: "Crafted with care in Chennai." })]
			})
		})]
	});
}
//#endregion
export { Landing as component };
