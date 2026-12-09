// Business Rule
// Table: Incident | When: before | Insert: true | Update: false
// Condition: short_description is empty
// Sets a default short description when none was provided.
(function executeRule(current, previous /*null when async*/) {
    if (current.short_description.nil()) {
        current.short_description = 'New incident - details to follow';
        gs.addInfoMessage('A default short description was added.');
    }
})(current, previous);
