// Template with no value. `node retours/installer.mjs` writes the real retours-config.js (ignored by git)
// from retours/apps.json and retours/supabase.json. Never version retours-config.js, never put a key here.
window.RETOURS = {
    app: '<app-id>',
    url: 'https://<project>.supabase.co',
    cle: 'sb_publishable_…',
    theme: {}
};
