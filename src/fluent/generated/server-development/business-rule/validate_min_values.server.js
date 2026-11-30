(function validateMinValues(current) {
    var fields = { guest_count: 'Number of Guests', budget: 'Budget' };
    for (var name in fields) {
        var raw = current.getValue(name);
        var value = Number(raw);
        if (raw === null || raw === '' || isNaN(value) || value % 1 !== 0 || value < 1) {
            gs.addErrorMessage(fields[name] + ' must be a whole number of at least 1.');
            current.setAbortAction(true);
            return;
        }
    }
})(current);
