const machines = [
  { name: 'Extruder Line 01', location: 'Plant A · Pune', vbox: 'VBX-24108', status: 'online', seen: 'Now' },
  { name: 'Press Molding 03', location: 'Plant A · Pune', vbox: 'VBX-24111', status: 'online', seen: 'Now' },
  { name: 'CNC Router 02', location: 'Plant B · Nashik', vbox: 'VBX-23888', status: 'warning-status', seen: '12 min ago' },
  { name: 'Assembly Cell 04', location: 'Plant B · Nashik', vbox: 'VBX-23894', status: 'online', seen: 'Now' },
  { name: 'Packaging Line 01', location: 'Plant C · Mumbai', vbox: 'VBX-23921', status: 'offline', seen: '2 hr ago' }
];
const tags = [
  ['Melt temperature', 'D100', '186.4 °C', 'Float', 'read'],
  ['Setpoint temperature', 'D120', '185 °C', 'Integer', 'write'],
  ['Line speed', 'D210', '42.8 m/min', 'Float', 'read'],
  ['Motor current', 'D225', '18.2 A', 'Float', 'read'],
  ['Line start', 'M10', 'ON', 'Boolean', 'write']
];
let commands = [
  ['16:42', 'Extruder Line 01', 'Setpoint temperature', '185 °C', 'Mehul Rawat', 'Completed'],
  ['15:06', 'Press Molding 03', 'Mold clamp reset', 'TRUE', 'Ananya Singh', 'Completed'],
  ['13:18', 'Extruder Line 01', 'Line speed limit', '45 m/min', 'Mehul Rawat', 'Completed']
];
const statusLabel = s => s === 'online' ? '● Online' : s === 'offline' ? '● Offline' : '● Unstable';
function render() {
  document.querySelector('#fleet-list').innerHTML = machines.slice(0, 4).map(m => `<div class="machine-row"><span class="machine-icon">◈</span><div><strong>${m.name}</strong><small>${m.location} · ${m.vbox}</small></div><span class="status ${m.status}">${statusLabel(m.status)}</span></div>`).join('');
  document.querySelector('#machines-table').innerHTML = machines.map(m => `<tr><td><strong>${m.name}</strong></td><td>${m.location}</td><td><code>${m.vbox}</code></td><td><span class="status ${m.status}">${statusLabel(m.status)}</span></td><td>${m.seen}</td><td>•••</td></tr>`).join('');
  document.querySelector('#tags-table').innerHTML = tags.map(t => `<tr><td><strong>${t[0]}</strong></td><td><code>${t[1]}</code></td><td class="tag-value">${t[2]}</td><td>${t[3]}</td><td><span class="${t[4]}-badge">${t[4] === 'write' ? 'WRITE ENABLED' : 'READ ONLY'}</span></td><td>${t[4] === 'write' ? '<button class="primary write-tag" data-tag="' + t[0] + '">Write</button>' : ''}</td></tr>`).join('');
  const row = c => `<tr><td>${c[0]}</td><td><strong>${c[1]}</strong></td><td>${c[2]}</td><td class="tag-value">${c[3]}</td><td>${c[4]}</td><td><span class="status online">● ${c[5]}</span></td></tr>`;
  document.querySelector('#commands-table').innerHTML = commands.map(row).join('');
  document.querySelector('#recent-commands').innerHTML = commands.slice(0,3).map(c => `<div class="command-row"><span class="command-circle">↗</span><div><strong>${c[2]} changed to ${c[3]}</strong><small>${c[1]} · ${c[4]}</small></div><time>${c[0]}</time></div>`).join('');
}
function showPage(id) { document.querySelectorAll('.page').forEach(p => p.classList.toggle('active-page', p.id === id)); document.querySelectorAll('.nav-item').forEach(a => a.classList.toggle('active', a.dataset.page === id)); const title = document.querySelector(`#${id} .page-intro h2`); document.querySelector('#page-title').textContent = id === 'dashboard' ? 'Good morning, Mehul.' : title?.textContent || 'Global SPS'; document.querySelector('#eyebrow').textContent = id.toUpperCase(); window.scrollTo(0, 0); }
document.querySelectorAll('[data-page]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); showPage(a.dataset.page); }));
document.querySelectorAll('[data-page-link]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); showPage(a.dataset.pageLink); }));
const dialog = document.querySelector('#command-dialog'); document.querySelectorAll('[data-open-command]').forEach(b => b.addEventListener('click', () => dialog.showModal()));
document.addEventListener('click', e => { if (e.target.matches('.write-tag')) { document.querySelector('#command-tag').value = e.target.dataset.tag; dialog.showModal(); } });
document.querySelector('#send-command').addEventListener('click', e => { e.preventDefault(); const reason = document.querySelector('#command-reason'); if (!reason.value.trim()) return reason.focus(); const tag = document.querySelector('#command-tag').value, value = document.querySelector('#command-value').value; commands.unshift(['Now', document.querySelector('#command-machine').value, tag, value, 'Mehul Rawat', 'Completed']); render(); dialog.close(); reason.value = ''; const toast = document.querySelector('#toast'); toast.textContent = 'Command sent and recorded in the audit log.'; toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 3500); });
render();
