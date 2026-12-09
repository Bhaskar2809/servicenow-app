// Scripted REST API resource script
// Suggested setup: API name "Hello API", API ID "hello", resource "GET /greet" (relative path /greet)
// Full URL: https://<instance>.service-now.com/api/<namespace>/hello/greet?name=Bhaskar
(function process(/*RESTAPIRequest*/ request, /*RESTAPIResponse*/ response) {
    var util = new HelloIncidentUtil();
    var name = request.queryParams.name;

    var body = {
        message: util.greet(name ? name[0] : ''),
        active_incidents: util.countActiveIncidents(),
        recent_incidents: util.recentIncidents(5)
    };

    response.setStatus(200);
    response.setContentType('application/json');
    response.getStreamWriter().writeString(JSON.stringify(body));
})(request, response);
