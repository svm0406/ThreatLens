document.addEventListener('DOMContentLoaded', () => {
  const body = document.getElementById('terminalBody');
  if (!body) return;

  const lines = [
    '10.0.2.5:54306 -> 10.0.2.4:80   ET SCAN Nmap Scripting Engine User-Agent Detected',
    '10.0.2.5:60996 -> 10.0.2.4:8180 ET SCAN Nmap Scripting Engine User-Agent Detected',
    '10.0.2.5:817   -> 10.0.2.4:111  GPL RPC portmap listing TCP 111',
    '10.0.2.5:40704 -> 10.0.2.4:21   CUSTOM FTP Brute Force - Repeated Password Attempts'
  ];

  function appendLine(text, isAlert) {
    const row = document.createElement('div');
    row.className = 'terminal__line' + (isAlert ? ' terminal__line--alert' : '');
    row.textContent = text;
    body.appendChild(row);
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion) {
    lines.forEach((line, i) => appendLine(line, i === lines.length - 1));
    return;
  }

  let i = 0;
  function next() {
    if (i >= lines.length) return;
    appendLine(lines[i], i === lines.length - 1);
    i++;
    if (i < lines.length) setTimeout(next, 650);
  }
  setTimeout(next, 400);
});
