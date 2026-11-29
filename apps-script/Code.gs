/**
 * Collecte anonyme des statistiques des cours interactifs IHEC.
 * À coller dans Extensions > Apps Script d'un Google Sheet vide, puis :
 *   1) Remplacer CLE_TABLEAU_DE_BORD par un mot de passe de votre choix.
 *   2) Déployer > Nouveau déploiement > Application Web
 *      - Exécuter en tant que : Moi      - Qui a accès : Tout le monde
 *   3) Copier l'URL ".../exec" dans analytics-config.js (dépôt GitHub).
 */
const CLE_TABLEAU_DE_BORD = 'CHANGEZ-MOI';
const COLS = ['ts', 'course', 'part', 'uid', 'sid', 'type', 'spread', 'chapter', 'label', 'ok', 'n', 'extra', 'dev'];
const MAX_EVENTS_PAR_ENVOI = 200;

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName('events');
  if (!sh) {
    sh = ss.insertSheet('events');
    sh.appendRow(COLS);
    sh.setFrozenRows(1);
  }
  return sh;
}

// Réception des événements envoyés par les livres (POST, texte brut JSON)
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    const data = JSON.parse(e.postData.contents);
    const events = (data.events || []).slice(0, MAX_EVENTS_PAR_ENVOI);
    if (events.length) {
      const rows = events.map(ev => COLS.map(c => {
        const v = ev[c];
        return v === undefined || v === null ? '' : (typeof v === 'string' && /^[=+\-@]/.test(v) ? "'" + v : v);
      }));
      const sh = sheet_();
      sh.getRange(sh.getLastRow() + 1, 1, rows.length, COLS.length).setValues(rows);
    }
    return ContentService.createTextOutput('ok');
  } catch (err) {
    return ContentService.createTextOutput('err');
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

// Lecture par le tableau de bord (GET ?action=read&key=...)
function doGet(e) {
  const p = (e && e.parameter) || {};
  const out = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
  if (p.action !== 'read') return out({ ok: true, service: 'ihec-analytics' });
  if (!p.key || p.key !== CLE_TABLEAU_DE_BORD) return out({ ok: false, error: 'cle' });
  const sh = sheet_();
  const last = sh.getLastRow();
  if (last < 2) return out({ ok: true, cols: COLS, rows: [] });
  const values = sh.getRange(2, 1, last - 1, COLS.length).getValues();
  const rows = values.map(r => r.map((v, i) => (v instanceof Date ? v.toISOString() : v)));
  return out({ ok: true, cols: COLS, rows: rows });
}
