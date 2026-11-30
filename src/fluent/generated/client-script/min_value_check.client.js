function onSubmit() {
    var fields = { guest_count: 'Number of Guests', budget: 'Budget' };
    var valid = true;
    for (var name in fields) {
        var raw = g_form.getValue(name);
        var value = Number(raw);
        if (raw === '' || isNaN(value) || value % 1 !== 0 || value < 1) {
            g_form.showFieldMsg(name, fields[name] + ' must be a whole number of at least 1.', 'error');
            valid = false;
        } else {
            g_form.hideFieldMsg(name, true);
        }
    }
    return valid;
}
