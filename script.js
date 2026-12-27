$(function () {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const navItems = [
    ["index.html", "Home"], ["about.html", "About"], ["education.html", "Education"],
    ["skills.html", "Skills"], ["projects.html", "Projects"], ["contact.html", "Contact"]
  ];

  const links = navItems.map(([href, label]) =>
    `<a href="${href}" class="${currentPage === href ? "active" : ""}" ${currentPage === href ? 'aria-current="page"' : ""}>${label}</a>`
  ).join("");

  $("#site-header").html(`
    <header class="site-header"><div class="container nav-wrap">
      <a class="brand" href="index.html">SAMRUDH<span>.</span></a>
      <button class="menu-toggle" type="button" aria-label="Toggle navigation" aria-expanded="false">☰</button>
      <nav class="nav-links" aria-label="Main navigation">${links}</nav>
    </div></header>
  `);

  $("#site-footer").html(`
    <footer class="site-footer"><div class="container footer-wrap">
      <span>© <span id="year"></span> SAMRUDH MR</span>
      <span>Designed and built with HTML, CSS, JavaScript &amp; jQuery.</span>
    </div></footer>
  `);
  $("#year").text(new Date().getFullYear());

  $(".menu-toggle").on("click", function () {
    const isOpen = $(".nav-links").toggleClass("open").hasClass("open");
    $(this).attr("aria-expanded", isOpen ? "true" : "false").text(isOpen ? "✕" : "☰");
  });
  $(".nav-links a").on("click", function () {
    $(".nav-links").removeClass("open");
    $(".menu-toggle").attr("aria-expanded", "false").text("☰");
  });

  $("#contact-form").on("submit", function (event) {
    event.preventDefault();
    const sender = $("#sender-name").val().trim();
    const message = $("#sender-message").val().trim();
    if (!sender || !message) {
      $("#form-status").text("Please complete both fields.");
      return;
    }
    const subject = encodeURIComponent("Portfolio enquiry from " + sender);
    const body = encodeURIComponent(message + "\n\nFrom: " + sender);
    $("#form-status").text("Opening your email application...");
    window.location.href = "mailto:samrudhh30@gmail.com?subject=" + subject + "&body=" + body;
  });
});
