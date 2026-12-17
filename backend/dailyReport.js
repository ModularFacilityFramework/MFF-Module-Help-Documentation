// Help & documentation's part of core's daily report (core v0.1.379): problem
// reports on help pages, edits saved to the wiki in MFF, and the writing of the
// documentation to the wiki. Counts only: no names and no message text. Open
// problem reports and a failed writing stay until somebody deals with them;
// with none of these and nothing done that day, the answer is null.
const counted = (count, one, many) => `${count} ${count === 1 ? one : many}`;

module.exports = function buildDailyReport({ pool, writer }) {
  return async ({ from, to }) => {
    const [[reports], [edits], wiki] = await Promise.all([
      pool.query(
        `SELECT COALESCE(SUM(created_at >= ?), 0) AS added, COALESCE(SUM(handled_at IS NULL), 0) AS waiting
         FROM help_feedback WHERE kind = 'problem' AND created_at < ?`,
        [from, to]
      ),
      pool.query('SELECT COUNT(*) AS saved FROM help_wiki_edits WHERE saved_at >= ? AND saved_at < ?', [from, to]),
      writer.enabled() ? writer.status() : {}
    ]);
    const added = Number(reports.added);
    const waiting = Number(reports.waiting);
    const saved = Number(edits.saved);

    const { last, lastFailure } = wiki;
    const failed = last?.failed?.length || 0;
    const finished = new Date(last?.finishedAt || 0);
    const written = finished >= from && finished < to ? last.created + last.written + last.moved + last.deleted : 0;

    const said = [];
    if (added) said.push(`${counted(added, 'problem was', 'problems were')} reported on help pages`);
    if (waiting) said.push(`${counted(waiting, 'problem report is', 'problem reports are')} waiting`);
    if (lastFailure) said.push('the documentation could not be written to the wiki');
    else if (failed) said.push(`the last writing of the documentation to the wiki had ${counted(failed, 'failure', 'failures')}`);
    else if (written) said.push(`${counted(written, 'documentation page was', 'documentation pages were')} changed on the wiki`);
    if (saved) said.push(`${counted(saved, 'wiki edit was', 'wiki edits were')} saved in MFF`);
    if (!said.length) return null;

    const needs = [];
    if (waiting) {
      needs.push({
        text: `Deal with the ${waiting === 1 ? 'problem report' : `${waiting} problem reports`} on the Feedback tab of Help & documentation.`,
        link: { label: 'Help & documentation', path: '/help' }
      });
    }
    if (lastFailure || failed) {
      needs.push({
        text: 'See what failed on the Wiki tab of Help & documentation, then press Write again.',
        link: { label: 'Help & documentation', path: '/help' }
      });
    }

    const sentence = `${said.join('; ')}.`;
    return {
      light: lastFailure || failed ? 'problem' : (waiting ? 'watch' : 'ok'),
      sentence: sentence.charAt(0).toUpperCase() + sentence.slice(1),
      needs
    };
  };
};
