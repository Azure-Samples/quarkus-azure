/*global app */

(function (app) {

    'use strict';

    var validVisibilities = ['all', 'active', 'completed'];

    function onHashChange() {
        var visibility = window.location.hash.replace(/^#\/?/, '');
        if (validVisibilities.indexOf(visibility) !== -1) {
            app._instance.ctx.$data.visibility = visibility;
        } else {
            window.location.hash = '';
            app._instance.ctx.$data.visibility = 'all';
        }
    }

    window.addEventListener('hashchange', onHashChange);
    onHashChange();

})(app);
