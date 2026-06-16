
  let h = 0, m = 0, s = 0;
  let timer = null;

  function update() {
    s++;

    if (s === 60) {
      s = 0;
      m++;
    }

    if (m === 60) {
      m = 0;
      h++;
    }

    document.getElementById("h").innerText = String(h).padStart(2, '0');
    document.getElementById("m").innerText = String(m).padStart(2, '0');
    document.getElementById("s").innerText = String(s).padStart(2, '0');
  }

  function start() {
    if (!timer) {
      timer = setInterval(update, 1000);
    }
  }

  function stop() {
    clearInterval(timer);
    timer = null;
  }
