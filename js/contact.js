/* ==========================================================================
   Contact Section Loader, 3D Desk-Unfold Scroll & FormSubmit AJAX
   ========================================================================== */

(() => {
  const mount = document.getElementById('contactMount');
  if (!mount) return;

  fetch('sections/contact.html')
    .then((res) => {
      if (!res.ok) throw new Error('Failed to load contact.html');
      return res.text();
    })
    .then((html) => {
      mount.innerHTML = html;
      initContactSection();
    })
    .catch((err) => {
      console.error(err);
    });

  function initContactSection() {
    const section = document.getElementById('contact');
    const unfold = document.getElementById('contactUnfold');
    const manilaTime = document.getElementById('manilaTime');
    const copyBtn = document.getElementById('copyEmailBtn');

    const objBtns = Array.from(document.querySelectorAll('.obj-btn'));
    const objInput = document.getElementById('objectiveInput');
    const form = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    const statusEl = document.getElementById('formStatus');

    // 1. Live Manila (GMT+8) Clock
    function updateManilaClock() {
      if (!manilaTime) return;
      const now = new Date();
      const formatted = new Intl.DateTimeFormat('en-PH', {
        timeZone: 'Asia/Manila',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      }).format(now);
      manilaTime.textContent = formatted;
    }
    updateManilaClock();
    setInterval(updateManilaClock, 15000);

    // 2. Copy Direct Email Button
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText('jedramos246@gmail.com').then(() => {
          copyBtn.textContent = 'Copied ✓';
          setTimeout(() => {
            copyBtn.textContent = 'Copy';
          }, 2000);
        });
      });
    }

    // 3. Objective Selector Pills + Live Contract Ticket Sync
    const liveClient = document.getElementById('liveClientName');
    const liveTopic = document.getElementById('liveTopicName');
    const liveState = document.getElementById('liveTicketState');
    const nameInput = document.getElementById('senderName');

    if (nameInput && liveClient) {
      nameInput.addEventListener('input', () => {
        liveClient.textContent = nameInput.value.trim() || 'TBD';
      });
    }

    objBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        objBtns.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        const val = btn.dataset.obj || 'General Inquiry';
        if (objInput) objInput.value = val;
        if (liveTopic) liveTopic.textContent = val;
      });
    });

    // 4. 3D Desk-Unfold Scroll Transition (Work -> Contact, zero fade-in/out)
    let curP = 0;
    let targetP = 0;

    function updateScroll() {
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      targetP = Math.max(0, Math.min(1, (vh - rect.top) / (vh * 0.65)));
    }

    function animateUnfold() {
      if (window.innerWidth <= 760) {
        if (unfold) unfold.style.transform = '';
        return;
      }
      if (unfold) {
        curP += (targetP - curP) * 0.14;
        const rotX = (1 - curP) * -16;
        const scale = 0.94 + curP * 0.06;
        unfold.style.transform = `perspective(1400px) rotateX(${rotX.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
      }
      requestAnimationFrame(animateUnfold);
    }

    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll);
    updateScroll();
    animateUnfold();

    // 5. Custom Witty SweetAlert Modal + High-Res PNG Receipt Generator
    const witAlert = document.getElementById('witAlert');
    const witAlertStamp = document.getElementById('witAlertStamp');
    const witAlertTitle = document.getElementById('witAlertTitle');
    const witAlertMsg = document.getElementById('witAlertMsg');
    const witAlertDownload = document.getElementById('witAlertDownload');
    const witAlertClose = document.getElementById('witAlertClose');

    let lastReceiptData = null;

    function showWitAlert({ stamp, titleHtml, message, receiptData = null }) {
      if (!witAlert) return;
      lastReceiptData = receiptData;
      if (witAlertStamp) witAlertStamp.textContent = stamp;
      if (witAlertTitle) witAlertTitle.innerHTML = titleHtml;
      if (witAlertMsg) witAlertMsg.textContent = message;
      if (witAlertDownload) witAlertDownload.hidden = !receiptData;
      witAlert.classList.add('is-open');
      witAlert.setAttribute('aria-hidden', 'false');
    }

    function closeWitAlert() {
      if (!witAlert) return;
      witAlert.classList.remove('is-open');
      witAlert.setAttribute('aria-hidden', 'true');
    }

    // Generate & download a crisp 900x1240 PNG Receipt
    function downloadStyledReceipt(data) {
      if (!data) return;
      const canvas = document.createElement('canvas');
      const W = 900;
      const H = 1240;
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');

      // Warm Beige Studio Desk Backdrop
      ctx.fillStyle = '#E8E0D2';
      ctx.fillRect(0, 0, W, H);

      // Subtle Desk Shadow
      const rx = 90, ry = 70, rw = W - 180, rh = H - 140;
      ctx.save();
      ctx.shadowColor = 'rgba(17, 17, 16, 0.16)';
      ctx.shadowBlur = 48;
      ctx.shadowOffsetY = 20;
      ctx.fillStyle = '#FAF8F4';
      ctx.fillRect(rx, ry, rw, rh);
      ctx.restore();

      // Serrated Sawtooth Top & Bottom Edges
      ctx.fillStyle = '#FAF8F4';
      const toothW = 18;
      const toothH = 10;
      for (let x = rx; x < rx + rw; x += toothW) {
        ctx.beginPath();
        ctx.moveTo(x, ry);
        ctx.lineTo(x + toothW / 2, ry - toothH);
        ctx.lineTo(x + toothW, ry);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(x, ry + rh);
        ctx.lineTo(x + toothW / 2, ry + rh + toothH);
        ctx.lineTo(x + toothW, ry + rh);
        ctx.closePath();
        ctx.fill();
      }

      const pad = 54;
      const left = rx + pad;
      const right = rx + rw - pad;
      const innerW = rw - pad * 2;
      let y = ry + 62;

      // Top Header
      ctx.fillStyle = '#111110';
      ctx.font = '600 18px "IBM Plex Mono", monospace';
      ctx.fillText('JED STUDIO // BRIEF RECEIPT', left, y);

      ctx.fillStyle = '#6E685F';
      ctx.font = '400 16px "IBM Plex Mono", monospace';
      ctx.textAlign = 'right';
      const refId = `#JED-${String(Date.now()).slice(-4)}`;
      ctx.fillText(refId, right, y);
      ctx.textAlign = 'left';

      y += 20;
      ctx.fillStyle = '#6E685F';
      ctx.font = '400 14px "IBM Plex Mono", monospace';
      ctx.fillText(`NEGROS OCCIDENTAL (GMT+8) · ${data.timestamp}`, left, y);

      // Dashed Divider
      const drawDash = (yy) => {
        ctx.save();
        ctx.strokeStyle = 'rgba(17, 17, 16, 0.25)';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([6, 6]);
        ctx.beginPath();
        ctx.moveTo(left, yy);
        ctx.lineTo(right, yy);
        ctx.stroke();
        ctx.restore();
      };

      y += 28;
      drawDash(y);
      y += 66;

      // Big Editorial Title
      ctx.fillStyle = '#111110';
      ctx.font = 'italic 58px "Instrument Serif", Georgia, serif';
      ctx.fillText('Brief Received.', left, y);

      y += 38;
      drawDash(y);
      y += 38;

      // Sender Details Helper
      const drawPair = (label, val) => {
        ctx.fillStyle = '#6E685F';
        ctx.font = '500 15px "IBM Plex Mono", monospace';
        ctx.fillText(label, left, y);

        ctx.fillStyle = '#111110';
        ctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'right';
        const clipped = val.length > 34 ? val.slice(0, 32) + '…' : val;
        ctx.fillText(clipped, right, y);
        ctx.textAlign = 'left';
        y += 38;
      };

      drawPair('CLIENT', data.name);
      drawPair('REPLY TO', data.email);
      drawPair('OBJECTIVE', data.objective);

      // Wrapped Brief Message
      ctx.fillStyle = '#6E685F';
      ctx.font = '500 15px "IBM Plex Mono", monospace';
      ctx.fillText('THE BRIEF', left, y);
      y += 28;

      ctx.fillStyle = '#111110';
      ctx.font = 'italic 24px "Instrument Serif", Georgia, serif';
      const words = `"${data.message}"`.split(/\s+/);
      let line = '';
      let lineCount = 0;
      for (let i = 0; i < words.length; i++) {
        const test = line ? `${line} ${words[i]}` : words[i];
        if (ctx.measureText(test).width > innerW && line) {
          ctx.fillText(line, left, y);
          line = words[i];
          y += 32;
          lineCount++;
          if (lineCount >= 3) break;
        } else {
          line = test;
        }
      }
      if (line && lineCount < 3) {
        ctx.fillText(line, left, y);
        y += 32;
      }

      y += 16;
      drawDash(y);
      y += 38;

      // Witty 3-for-1 Included Items
      const items = [
        ['1× Graphic Eye', 'INCLUDED'],
        ['1× UI / UX Brain', 'INCLUDED'],
        ['1× Full-Stack + AI Engine', 'INCLUDED'],
        ['Handoff Drama', '$0.00'],
        ['Expected Reply', '< 4 HOURS'],
      ];
      items.forEach(([k, v]) => {
        ctx.fillStyle = '#111110';
        ctx.font = '400 17px "IBM Plex Mono", monospace';
        ctx.fillText(k, left, y);
        ctx.textAlign = 'right';
        ctx.fillStyle = '#6E685F';
        ctx.fillText(v, right, y);
        ctx.textAlign = 'left';
        y += 34;
      });

      y += 14;
      // Warm Beige Total Banner
      ctx.fillStyle = '#E8E0D2';
      ctx.fillRect(left, y, innerW, 82);

      ctx.fillStyle = '#6E685F';
      ctx.font = '500 14px "IBM Plex Mono", monospace';
      ctx.fillText('TOTAL HEADCOUNT', left + 22, y + 30);

      ctx.fillStyle = '#111110';
      ctx.font = '700 22px "IBM Plex Mono", monospace';
      ctx.fillText('3 Hires  ->  1× Jed', left + 22, y + 60);

      // Tilted Ink Stamp (matches selected objective, not "SIGNED")
      const stampMap = {
        'General Inquiry': 'INQUIRY ✓',
        'Contract Work': 'CONTRACT BRIEF ✓',
        'Collaboration': 'COLLAB LOGGED ✓',
        'Design Studio': 'STUDIO BRIEF ✓',
      };
      const stampText = stampMap[data.objective] || 'RECEIVED ✓';
      ctx.save();
      ctx.translate(right - 102, y + 41);
      ctx.rotate(-0.06);
      ctx.fillStyle = '#111110';
      ctx.fillRect(-92, -20, 184, 40);
      ctx.fillStyle = '#E8E0D2';
      ctx.font = '600 13px "IBM Plex Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(stampText, 0, 1);
      ctx.restore();

      // Barcode at Bottom
      const by = ry + rh - 105;
      drawDash(by - 24);
      let bx = left;
      const seed = [4, 2, 7, 3, 2, 6, 4, 2, 8, 3, 5, 2, 3, 7, 2, 4, 6, 3, 2, 5, 8, 2, 4, 3, 6, 2, 5, 3, 7, 2, 4, 5, 2, 6, 3, 4, 7, 2, 3, 6, 2, 5];
      let si = 0;
      ctx.fillStyle = '#111110';
      while (bx < right - 8) {
        const bw = seed[si % seed.length];
        const gap = seed[(si + 3) % seed.length] + 1;
        if (bx + bw <= right) ctx.fillRect(bx, by, bw, 46);
        bx += bw + gap;
        si++;
      }

      ctx.fillStyle = '#6E685F';
      ctx.font = '400 14px "IBM Plex Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('JEDRAMOS246@GMAIL.COM  ·  THANK YOU FOR HIRING SMART', W / 2, by + 72);

      // Trigger PNG Download
      const link = document.createElement('a');
      link.download = `jed-studio-receipt-${refId.slice(1).toLowerCase()}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    }

    if (witAlertDownload) {
      witAlertDownload.addEventListener('click', () => downloadStyledReceipt(lastReceiptData));
    }

    if (witAlertClose) witAlertClose.addEventListener('click', closeWitAlert);
    if (witAlert) {
      witAlert.addEventListener('click', (e) => {
        if (e.target === witAlert) closeWitAlert();
      });
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeWitAlert();
    });

    if (form) {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!submitBtn || !statusEl) return;

        const name = document.getElementById('senderName')?.value.trim();
        const email = document.getElementById('senderEmail')?.value.trim();
        const message = document.getElementById('senderMessage')?.value.trim();
        const objective = objInput?.value || 'General Inquiry';

        if (!name || !email || !message) return;

        submitBtn.disabled = true;
        statusEl.classList.remove('is-error');
        statusEl.textContent = 'DISPATCHING BRIEF...';

        const timestamp = new Intl.DateTimeFormat('en-PH', {
          timeZone: 'Asia/Manila',
          month: 'short',
          day: '2-digit',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date());

        try {
          const res = await fetch('https://formsubmit.co/ajax/jedramos246@gmail.com', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: JSON.stringify({
              name,
              email,
              objective,
              submitted_at: `${timestamp} (GMT+8 · Manila)`,
              message,
              _subject: `[Portfolio · ${objective}] New message from ${name}`,
            }),
          });

          if (!res.ok) throw new Error('Submission failed');

          statusEl.textContent = 'RECEIVED ✓ — Jed is already brewing coffee and reading your brief.';
          if (liveState) liveState.textContent = 'SENT ✓';
          if (liveClient) liveClient.textContent = 'TBD';

          const safeName = name.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

          showWitAlert({
            stamp: 'BRIEF SENT ✓',
            titleHtml: `Brief received, <em>${safeName}.</em>`,
            message: `Jed is already brewing iced coffee and reading your ${objective} note. Expect a reply at ${email} within 4 hours.`,
            receiptData: { name, email, objective, message, timestamp },
          });

          form.reset();
          objBtns.forEach((b, i) => b.classList.toggle('is-active', i === 0));
          if (objInput) objInput.value = 'General Inquiry';
        } catch (err) {
          statusEl.classList.add('is-error');
          statusEl.textContent = 'FAILED — Network hiccup. Email jedramos246@gmail.com directly.';
          showWitAlert({
            stamp: 'OOPS · 404',
            titleHtml: 'Well, that’s <em>awkward.</em>',
            message: 'The carrier pigeon tripped on a wire. Please email jedramos246@gmail.com directly instead.',
          });
        } finally {
          submitBtn.disabled = false;
        }
      });
    }
  }
})();

