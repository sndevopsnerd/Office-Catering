(function updateRequestTotal(current) {
    var requestId = current.getValue('request');
    if (!requestId) {
        return;
    }

    var total = 0;
    var lineItems = new GlideRecord('x_803913_office_0_line_item');
    lineItems.addQuery('request', requestId);
    lineItems.query();
    while (lineItems.next()) {
        total += parseFloat(lineItems.getValue('line_total')) || 0;
    }

    var request = new GlideRecord('x_803913_office_0_request');
    if (request.get(requestId)) {
        request.setValue('total_cost', total.toFixed(2));
        request.update();
    }
})(current);
