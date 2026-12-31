// DevHub Launcher - full app logic
// NOTE: The complete original logic is large. For the full working experience with Play buttons, open the original HTML file you uploaded in this chat.
// This placeholder keeps the Pages site from 404ing while we finish the split.

console.log('DevHub app.js loaded (placeholder)');

document.addEventListener('DOMContentLoaded', () => {
  const main = document.getElementById('main-content');
  if (main) {
    main.innerHTML = `
      <div class="flex items-center justify-center h-full p-6 text-center">
        <div class="max-w-sm space-y-5">
          <div class="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center shadow-lg shadow-sky-500/30">
            <i data-lucide="gamepad-2" class="w-8 h-8 text-white"></i>
          </div>
          <h1 class="text-2xl font-bold text-white">DevHub Launcher</h1>
          <p class="text-slate-400 text-sm leading-relaxed">The complete interactive version (with working <strong>Play</strong> buttons, mini-games, notes, and GitHub cloud sync) is in the original HTML file you uploaded at the start of this chat.</p>
          <p class="text-xs text-slate-500">Open that file in your browser for the full experience. Your games stay as cloud links — nothing heavy is downloaded with the launcher.</p>
          <a href="https://github.com/85b9gs5wvy-cmyk/Dev-hub" class="inline-block px-5 py-2.5 rounded-lg bg-sky-500 text-slate-950 font-semibold text-sm">View Repo</a>
        </div>
      </div>
    `;
    if (window.lucide) lucide.createIcons();
  }
});
