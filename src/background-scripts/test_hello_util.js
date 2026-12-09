// Run in System Definition > Scripts - Background (use a non-production instance)
// Quick check that the HelloIncidentUtil script include works.
var util = new HelloIncidentUtil();
gs.info(util.greet('ServiceNow'));
gs.info('Active incidents: ' + util.countActiveIncidents());
gs.info('Recent: ' + JSON.stringify(util.recentIncidents(3)));
