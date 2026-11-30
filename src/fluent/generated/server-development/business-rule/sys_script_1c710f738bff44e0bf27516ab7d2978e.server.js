(function setRequestDefaults(current) {
    current.setValue('status', 'draft');
    current.setValue('requested_by', gs.getUserID());
})(current);
