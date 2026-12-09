var HelloIncidentUtil = Class.create();
HelloIncidentUtil.prototype = {
    initialize: function () {},

    /**
     * Returns a greeting string.
     */
    greet: function (name) {
        var who = name && String(name).trim() ? String(name).trim() : 'world';
        return 'Hello, ' + who + '!';
    },

    /**
     * Returns the number of active incidents, optionally filtered by priority (1-5).
     */
    countActiveIncidents: function (priority) {
        var ga = new GlideAggregate('incident');
        ga.addActiveQuery();
        if (priority) {
            ga.addQuery('priority', priority);
        }
        ga.addAggregate('COUNT');
        ga.query();
        return ga.next() ? parseInt(ga.getAggregate('COUNT'), 10) : 0;
    },

    /**
     * Returns the most recent active incidents as plain objects.
     */
    recentIncidents: function (limit) {
        var results = [];
        var gr = new GlideRecord('incident');
        gr.addActiveQuery();
        gr.orderByDesc('sys_created_on');
        gr.setLimit(limit || 5);
        gr.query();
        while (gr.next()) {
            results.push({
                number: gr.getValue('number'),
                short_description: gr.getValue('short_description'),
                priority: gr.getValue('priority')
            });
        }
        return results;
    },

    type: 'HelloIncidentUtil'
};
