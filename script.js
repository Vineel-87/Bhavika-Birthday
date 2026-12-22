/**
 * Bhavika's Birthday Letter — Pink Envelope Experience
 * ----------------------------------------------------
 * Flow:
 *   1. Full-screen closed envelope.
 *   2. Click envelope → envelope fades → full-sheet letter unfolds.
 *   3. "Send a Smile"   → floating penguins / hearts burst.
 *   4. "One More Note"  → reveals a gentle extra note.
 *   5. Seen indicator   → flips when she opens the note / scrolls to it.
 */

(function () {
  'use strict';

  // ---- DOM refs ----
  const envelopeStage  = document.getElementById('envelopeStage');
  const letterStage    = document.getElementById('letterStage');
  const envelope       = document.getElementById('envelope');
  const smileBtn       = document.getElementById('smileBtn');
  const noteBtn        = document.getElementById('noteBtn');
  const hiddenNote     = document.getElementById('hiddenNote');
  const seenNote       = document.getElementById('seenNote');
  const seenText       = seenNote.querySelector('.seen-text');
  const letterPaper    = document.getElementById('letterPaper');

  // ---- Emoji pools ----
  const SMILE_EMOJIS = ['💗', '🐧', '✨', '💕', '🌸', '🐧', '💖', '⭐'];
  const CARD_EMOJIS  = ['💗', '🐧', '✨', '🌸'];

  // ---- State ----
  let letterOpened = false;
  let seenTriggered = false;

  // ============================================================
  // Utility: spawn a floating particle
  // ============================================================
  function spawnParticle(emoji, x, y, opts = {}) {
    const el = document.createElement('span');
    el.className = 'floating-particle';
    el.textContent = emoji;

    const size  = opts.size  ?? (Math.random() * 22 + 18);
    const rise  = opts.rise  ?? (Math.random() * 110 + 120);
    const drift = opts.drift ?? (Math.random() * 70 - 35);
    const life  = opts.life  ?? 2300;

    el.style.left = x + 'px';
    el.style.top  = y + 'px';
    el.style.fontSize = size + 'px';
    el.style.opacity = '0.95';
    el.style.transform = 'translate(0, 0) rotate(0deg)';

    document.body.appendChild(el);

    requestAnimationFrame(() => {
      el.style.transform =
        `translate(${drift}px, -${rise}px) rotate(${Math.random() * 40 - 20}deg)`;
      el.style.opacity = '0';
    });

    setTimeout(() => el.remove(), life + 100);
  }

  // ============================================================
  // Open envelope → reveal letter
  // ============================================================
  function openLetter() {
    if (letterOpened) return;
    letterOpened = true;

    // Flip the flap upward
    const flap = envelope.querySelector('.envelope-flap');
    if (flap) flap.style.transform = 'rotateX(180deg)';

    // Fade out envelope stage
    envelopeStage.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
    envelopeStage.style.opacity = '0';
    envelopeStage.style.transform = 'scale(0.94) translateY(-24px)';

    setTimeout(() => {
      envelopeStage.classList.add('hidden');
      letterStage.classList.remove('hidden');
      letterStage.setAttribute('aria-hidden', 'false');

      // Scroll to top so the paper opens from the top
      window.scrollTo({ top: 0, behavior: 'auto' });

      // Small celebratory burst near the top of the paper
      const rect = letterPaper.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + 60;

      for (let i = 0; i < 10; i++) {
        spawnParticle(
          SMILE_EMOJIS[Math.floor(Math.random() * SMILE_EMOJIS.length)],
          cx + (Math.random() - 0.5) * 200,
          cy + (Math.random() - 0.5) * 50,
          { size: 18, rise: 130, drift: 0, life: 1800 }
        );
      }
    }, 450);
  }

  // Envelope click + keyboard
  envelope.addEventListener('click', openLetter);
  envelope.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openLetter();
    }
  });

  // ============================================================
  // Mark as seen
  // ============================================================
  function markAsSeen() {
    if (seenTriggered || !letterOpened) return;
    seenTriggered = true;

    seenNote.classList.add('seen');
    seenText.textContent = 'Seen 👀 — Vineel knows you opened it';

    const rect = seenNote.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    for (let i = 0; i < 6; i++) {
      spawnParticle(
        SMILE_EMOJIS[Math.floor(Math.random() * SMILE_EMOJIS.length)],
        cx + (Math.random() - 0.5) * 120,
        cy + (Math.random() - 0.5) * 40,
        { size: 18, rise: 100, drift: 0, life: 1500 }
      );
    }
  }

  // ============================================================
  // "Send a Smile"
  // ============================================================
  smileBtn.addEventListener('click', () => {
    const rect = smileBtn.getBoundingClientRect();
    const ox = rect.left + rect.width / 2;
    const oy = rect.top + rect.height / 2;

    for (let i = 0; i < 12; i++) {
      spawnParticle(
        SMILE_EMOJIS[Math.floor(Math.random() * SMILE_EMOJIS.length)],
        ox + (Math.random() - 0.5) * 70,
        oy + (Math.random() - 0.5) * 30
      );
    }

    const original = smileBtn.innerHTML;
    smileBtn.innerHTML = '🐧 Smile Sent!';
    setTimeout(() => { smileBtn.innerHTML = original; }, 1300);
  });

  // ============================================================
  // "One More Note"
  // ============================================================
  noteBtn.addEventListener('click', () => {
    const isShown = hiddenNote.classList.toggle('show');
    noteBtn.innerHTML = isShown ? '📩 Close Note' : '📩 One More Note';

    if (isShown) {
      hiddenNote.scrollIntoView({ behavior: 'smooth', block: 'center' });
      markAsSeen();

      const rect = hiddenNote.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;

      for (let i = 0; i < 7; i++) {
        spawnParticle(
          SMILE_EMOJIS[Math.floor(Math.random() * SMILE_EMOJIS.length)],
          cx + (Math.random() - 0.5) * 180,
          cy + (Math.random() - 0.5) * 80,
          { size: 20, rise: 140, drift: 0, life: 1800 }
        );
      }
    }
  });

  // ============================================================
  // Paper click → tiny particle burst
  // ============================================================
  letterPaper.addEventListener('click', (e) => {
    if (e.target.closest('button')) return;

    for (let i = 0; i < 3; i++) {
      spawnParticle(
        CARD_EMOJIS[Math.floor(Math.random() * CARD_EMOJIS.length)],
        e.clientX + (Math.random() - 0.5) * 24,
        e.clientY + (Math.random() - 0.5) * 24,
        { size: 20, rise: 80, drift: (Math.random() - 0.5) * 50, life: 1300 }
      );
    }
  });

  // ============================================================
  // Auto-mark as seen when she scrolls to the bottom
  // ============================================================
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            markAsSeen();
          }
        });
      },
      { threshold: 0.6 }
    );
    observer.observe(seenNote);
  }

})();