// Who reads text marked for staff: "Staff only" wiki pages, staff blocks and
// staff help pages. The same staff as core's help (docs/help/README.md). This
// is who reads which text, not page access: that is core's Access page only.
const STAFF_ROLES = ['developer', 'administrator', 'facility_manager', 'facility_staff'];

const isStaff = user => (user?.roles || []).some(role => STAFF_ROLES.includes(role));

module.exports = { STAFF_ROLES, isStaff };
