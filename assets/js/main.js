const $ = (s) => document.querySelector(s);
const still = matchMedia("(prefers-reduced-motion:reduce)").matches;

document.addEventListener("pointermove", (e) => {
  const c = e.target.closest(".card");
  if (!c) return;
  const r = c.getBoundingClientRect();
  c.style.setProperty("--x", e.clientX - r.left + "px");
  c.style.setProperty("--y", e.clientY - r.top + "px");
});

const links = [...document.querySelectorAll("nav a")];

/* Menu of mobile */
{
  /* mobile menu: closes on link, outside tap or Escape */
  function setMenu(open) {
    $("#menu").classList.toggle("open", open);
    $("#burger").classList.toggle("open", open);
    $("#burger").setAttribute("aria-expanded", open);
  }
  $("#burger").onclick = () => setMenu(!$("#menu").classList.contains("open"));
  addEventListener("click", (e) => {
    if (e.target.closest("nav a") || !e.target.closest("nav,#burger"))
      setMenu(false);
  });
  addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenu(false);
  });
}

/* typing effect */
{
  const words = [
    "WordPress websites",
    "Shopify stores",
    "React interfaces",
    "smooth animations",
    "mobile apps",
  ];
  if (!matchMedia("(prefers-reduced-motion:reduce)").matches) {
    let w = 0,
      n = words[0].length,
      d = -1;
    (function tick() {
      const s = words[w];
      n += d;
      $("#type").textContent = s.slice(0, n);
      let t = d < 0 ? 45 : 90;
      if (d > 0 && n === s.length) {
        d = -1;
        t = 1600;
      } else if (n === 0) {
        d = 1;
        w = (w + 1) % words.length;
      }
      setTimeout(tick, t);
    })();
  }
}

/* Counters */
{
  /* counters (the year is left as is) */
  if (!still) {
    const co = new IntersectionObserver((es) =>
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        co.unobserve(e.target);
        const el = e.target,
          to = +el.dataset.to,
          t0 = performance.now();
        (function f(t) {
          const k = Math.min((t - t0) / 1400, 1);
          el.textContent = Math.round(to * (1 - (1 - k) ** 3));
          if (k < 1) requestAnimationFrame(f);
        })(t0);
      }),
    );
    document.querySelectorAll("[data-to]").forEach((el) => {
      if (+el.dataset.to < 1000) co.observe(el);
    });
  }
}

/* Slide left ot right */
{
  const tech = [
    "WordPress",
    "Shopify",
    "React.js",
    "JavaScript",
    "Shopify Liquid",
    "React Native",
    "Figma to HTML",
  ];
  $("#mq").innerHTML = [...tech, ...tech]
    .map((t) => `<span>${t}</span>`)
    .join("");
}

/**
 * code editor: [class, text]
 * tokens typed one character at a time
 */
{
  const q = (t) => ["s", `'${t}'`],
    line = (key, ...v) => [["p", "  " + key], ["", ": "], ...v, ["", ",\n"]];
  const list = (a) => [
    ["", "["],
    ...a.flatMap((t, i) => (i ? [["", ", "], q(t)] : [q(t)])),
    ["", "]"],
  ];
  const tokens = [
    ["k", "const "],
    ["", "developer = {\n"],
    ...line("name", q("Abdul Wahab")),
    ...line("role", q("Frontend Developer")),
    ...line("city", q("Rawalpindi")),
    ...line("pervious company", q("99 Technologies")),
    ...line("stack", ...list(["HTML", "CSS", "JavaScript", "React", "Liuqid"])),
    ...line("platforms", ...list(["WordPress", "Shopify", "Sample Site"])),
    ...line("freelancingSince", ["n", "2020"]),
    ["", "};"],
  ];
  const ed = $("#editor"),
    total = tokens.reduce((a, t) => a + t[1].length, 0);
  function paint(n) {
    ed.textContent = "";
    for (const [c, t] of tokens) {
      if (n <= 0) break;
      const e = document.createElement("span");
      e.className = c;
      e.textContent = t.slice(0, n);
      ed.append(e);
      n -= t.length;
    }
  }

  if (still) paint(total);
  else
    new IntersectionObserver(
      (es, o) => {
        if (!es[0].isIntersecting) return;
        o.disconnect();
        let n = 0;
        const id = setInterval(() => {
          paint(++n);
          if (n >= total) clearInterval(id);
        }, 18);
      },
      { threshold: 0.3 },
    ).observe(ed);
}

/**
 * What I Work With,
 * Bars setcion
 */
{
  $("#bars").innerHTML = [
    ["Figma / PSD / XD to HTML & CSS", 95],
    ["WordPress", 80],
    ["Shopify Liquid", 80],
    ["JavaScript", 80],
  ]
    .map(
      ([n, v]) =>
        `<div class="skill"><div><span>${n}</span><b>${v}%</b></div><div class="track"><i style="--w:${v}%"></i></div></div>`,
    )
    .join("");
}

/* Selected Projects */
{
  /* name, category, id on the existing details page, image */
  const P = [
    /**
     * Shopify
     */
    ["Shopify", "Skinautic", "skinautic.com/", ""],
    /**
     * Wordpress
     */
    ["WordPress", "99 Technologies", "99technologies.com/", ""],
    ["WordPress", "Minnesota Computer", "minnesotacomputers.us/", ""],
    ["WordPress", "Blue Ribbon", "blueribbonmeatsmn.com/", ""],
    ["WordPress", "Stemeta", "dev.stemeta.ai/", ""],
    ["WordPress", "Rupani Foundation USA", "rupanifoundationusa.org/", ""],
    /**
     * React
     */
    ["React", "Talkloop.ai", "talkloop.ai/", ""],
    ["React", "Aardbeving Adviesbureau", "aardbeving-adviesbureau.nl/", ""],
    ["React", "Feed Flow", "feed-flow.io/", ""],
    [
      "React",
      "Hover Box",
      "reactjs-small-project.vercel.app/Hover%20Box",
      "Hover-box.png",
    ],
    ["React", "Calculator", "reactjs-small-project.vercel.app/Calculator", ""],
    ["React", "Todo List", "reactjs-small-project.vercel.app/Todo%20List", ""],
    /**
     * web
     */
    [
      "Web",
      "Oliomama",
      "oliomama.vercel.app/B2B/Shipping/",
      "oliomama_logo.jpg",
    ],
    ["Web", "Kit Gaming", "kit-gaming.vercel.app/", "kitgaming_logo.png"],
    [
      "Web",
      "Sundown Studio",
      "sundown-studio-gamma.vercel.app/",
      "sundown%20studio.png",
    ],
    [
      "Web",
      "Crazy Slider Effects",
      "crazy-slider-effects.vercel.app/",
      "crazy%20slider%20effects.png",
    ],
    ["Web", "Animation Set", "animation-set.vercel.app/", ""],
    ["Web", "Funbook", "funbook.vercel.app/Login", "funbook_logo.jpg"],

    // ["ShadiPedia", "App", 0, "shadipedia_logo.jpg"],
    // ["Try Kar Lo", "App", 2, "Try_kar_lo_logo.jpg"],
    // ["Auctionare", "App", 4, "Auctionare_logo.jpg"],
  ];
  $("#projects").innerHTML = P.map(([c, n, id, img], i) => {
    const h = 125 + ((i * 23) % 65),
      ini = n
        .split(" ")
        .map((w) => w[0])
        .slice(0, 2)
        .join("");
    return `<a class="card proj ${c === "App" ? "app" : ""}" data-c="${c}" style="--h:${h};animation-delay:${(i % 6) * 70}ms" href="https://${id}" target="_blank" rel="noopener">
    <div class="thumb">
        <em>${String(i + 1).padStart(2, "0")}</em>
        <div class="device">
            <div class="chrome"><i></i><i></i><i></i></div>
            <div class="screen">
            ${ini}
            ${img ? `<img loading="lazy" src="assets/img/portfolio/${img}" alt="" onerror="this.remove()">` : ""}
            </div>
        </div>
        <span class="view">View project ↗</span>
    </div>
    <div class="body">
        <div>
            <span class="pill">${c}</span>
            <h3>${n}</h3>
        </div>
        <span class="arrow">↗</span>
    </div></a>`;
  }).join("");

  $("#filters").innerHTML = ["All", "Web", "WordPress", "React", "Shopify"]
    .map(
      (f, i) =>
        `<button type="button" class="btn ${i ? "" : "on"}">${f}</button>`,
    )
    .join("");
  $("#filters").onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    document
      .querySelectorAll("#filters button")
      .forEach((x) => x.classList.toggle("on", x === b));
    document
      .querySelectorAll(".proj")
      .forEach(
        (p) =>
          (p.hidden = b.textContent !== "All" && p.dataset.c !== b.textContent),
      );
    $("#projects").scrollTo({ left: 0 });
    ends();
  };

  /* project slider */
  const row = $("#projects"),
    step = (d) =>
      row.scrollBy({ left: d * row.clientWidth * 0.9, behavior: "smooth" });
  function ends() {
    $("#meter").style.transform =
      `scaleX(${Math.min(1, (row.scrollLeft + row.clientWidth) / row.scrollWidth)})`;
    $("#prev").disabled = row.scrollLeft < 5;
    $("#next").disabled =
      row.scrollLeft > row.scrollWidth - row.clientWidth - 5;
  }
  $("#prev").onclick = () => step(-1);
  $("#next").onclick = () => step(1);
  row.addEventListener("scroll", ends, { passive: true });
  addEventListener("resize", ends);
  ends();
}

/**
 * Services
 * How I can Help
 */
{
  $("#serv").innerHTML = [
    [
      "🧩",
      "WordPress",
      "Business and portfolio websites you can manage yourself.",
    ],
    ["🛍️", "Shopify", "Online stores and custom Liquid theme work."],
    ["⚛️", "React.js", "Interactive web interfaces and small web apps."],
    ["🎨", "Frontend", "Figma, PSD or XD designs turned into HTML and CSS."],
    ["🗄️", "MERN & PHP", "Full stack and server side features."],

    [
      "🌐",
      "Frontend UI Implementation",
      "I will design and code a fast, mobile-friendly one-page website",
    ],
  ]
    .map(
      ([i, t, d]) =>
        `<div class="card reveal"><div style="font-size:2rem">${i}</div><h3>${t}</h3><p>${d}</p></div>`,
    )
    .join("");
}

/* second banner */
{
  const say = ["Design", "✦", "Develop", "✦", "Animate", "✦", "Launch", "✦"];
  $("#mq2").innerHTML = [...say, ...say, ...say, ...say]
    .map((t) => `<span>${t}</span>`)
    .join("");
  $("#top").onclick = () => scrollTo({ top: 0, behavior: "smooth" });
  addEventListener(
    "scroll",
    () => $("#top").classList.toggle("show", scrollY > 600),
    { passive: true },
  );
}

/* Certificate */
{
  const C = "assets/img/certificate/";
  /**
   * ["name","URL"]
   */
  $("#certs").innerHTML = [
    [
      "HackerRank",
      [
        ["JavaScript (Basic)", "hackerRank/javascript_basic%20certificate.PNG"],
        [
          "Problem Solving (Basic)",
          "hackerRank/problem_solving_basic%20certificate.PNG",
        ],
        [
          "Problem Solving (Intermediate)",
          "hackerRank/problem_solving_intermediate%20certificate.PNG",
        ],
      ],
    ],
    [
      "Coursera",
      [
        [
          "Front-End Development",
          "coursera/Introduction%20to%20Front-End%20Development%20Certificate.PNG",
        ],
        [
          "Programming with JavaScript",
          "coursera/Programmingwith%20JavaScript%20Certificate.PNG",
        ],
        ["Server side JavaScript", "coursera/Server%20side%20JavaScript.PNG"],
        [
          "REST APIs with Node.js",
          "coursera/Building%20REST%20APIs%20Using%20Node%20js.PNG",
        ],
        ["React Basics", "coursera/React%20Basics.PNG"],
        ["Advanced React", "coursera/Advanced%20React.PNG"],
      ],
    ],
    [
      "Great Learning",
      [
        [
          "Front End Development: HTML",
          "greatlearning/Front%20End%20Development%20-%20HTML.jpg",
        ],
      ],
    ],
  ]
    .map(
      ([h, l]) =>
        `<div class="card reveal"><h3>${h}</h3>${l.map(([n, u]) => `<a href="${C + u}" target="_blank" rel="noopener">${n} ↗</a>`).join("")}</div>`,
    )
    .join("");
}

/* Form */
{
  $("#form").onsubmit = (e) => {
    e.preventDefault();
    location.href = `mailto:wahab.mughal.work@gmail.com?subject=${encodeURIComponent($("#subject").value)}&body=${encodeURIComponent($("#msg").value + "\n\nFrom: " + $("#name").value)}`;
  };
}

/**
 * background,
 * 3D tilt, mouse only,
 * particle network
 */
{
  /* 3D tilt, mouse only */
  if (!still && matchMedia("(hover:hover)").matches)
    document.querySelectorAll(".proj,#serv .card").forEach((c) => {
      c.classList.add("tilt");
      c.addEventListener("pointermove", (e) => {
        const r = c.getBoundingClientRect(),
          x = (e.clientX - r.left) / r.width - 0.5,
          y = (e.clientY - r.top) / r.height - 0.5;
        c.style.transform = `perspective(700px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) translateY(-4px)`;
      });
      c.addEventListener("pointerleave", () => (c.style.transform = ""));
    });

  /* particle network */
  if (!still) {
    const cv = $("#net"),
      x = cv.getContext("2d");
    let W,
      H,
      pts = [],
      m = { x: -999, y: -999 };
    const size = () => {
      W = cv.width = innerWidth;
      H = cv.height = innerHeight;
      pts = Array.from({ length: Math.min(80, ((W * H) / 16000) | 0) }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        u: (Math.random() - 0.5) * 0.4,
        v: (Math.random() - 0.5) * 0.4,
      }));
    };
    const line = (a, b, d, max) => {
      if (d < max) {
        x.strokeStyle = `rgba(34,197,94,${(1 - d / max) * 0.5})`;
        x.beginPath();
        x.moveTo(a.x, a.y);
        x.lineTo(b.x, b.y);
        x.stroke();
      }
    };
    size();
    addEventListener("resize", size);
    addEventListener(
      "pointermove",
      (e) => (m = { x: e.clientX, y: e.clientY }),
    );
    (function draw() {
      x.clearRect(0, 0, W, H);
      pts.forEach((p, i) => {
        p.x = (p.x + p.u + W) % W;
        p.y = (p.y + p.v + H) % H;
        x.fillStyle = "rgba(94,234,212,.6)";
        x.beginPath();
        x.arc(p.x, p.y, 1.6, 0, 7);
        x.fill();
        for (let j = i + 1; j < pts.length; j++)
          line(p, pts[j], Math.hypot(p.x - pts[j].x, p.y - pts[j].y), 120);
        line(p, m, Math.hypot(p.x - m.x, p.y - m.y), 170);
      });
      requestAnimationFrame(draw);
    })();
  }
}

/* Scroll up */
{
  function scroll() {
    const h = document.documentElement;
    $("#bar").style.transform =
      `scaleX(${h.scrollTop / (h.scrollHeight - h.clientHeight) || 0})`;
    let cur = links[0];
    links.forEach((a) => {
      if (
        $(a.getAttribute("href")).getBoundingClientRect().top <
        innerHeight * 0.4
      )
        cur = a;
    });
    links.forEach((a) => a.classList.toggle("on", a === cur));
  }
  addEventListener("scroll", scroll, { passive: true });
  scroll();
}

/* section show in screen */
{
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.12 },
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
}

/* End of the website ( year ) */
$("#yr").textContent = new Date().getFullYear();
