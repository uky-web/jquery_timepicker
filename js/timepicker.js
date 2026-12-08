(function ($, Drupal, drupalSettings, once) {
    'use strict';

    // Detect native HTML5 time input support without Modernizr.
    var input = document.createElement('input');
    input.setAttribute('type', 'time');

    var supportsTimeInput = input.type === 'time';

    Drupal.behaviors.jquery_timepicker = {
        attach: function (context, settings) {
            var config = drupalSettings.jquery_timepicker || {};

            if (config.force_enable || !supportsTimeInput) {
                var $timefields = $('input[type="time"]', context);

                $(once('timepicker-enabled', $timefields)).each(function () {
                    var $timefield = $(this);
                    $timefield.hide();

                    // Replace the actual time field with a picker-enabled text field.
                    var $replace = $('<input type="text" class="form-text" placeholder="9:00am" data-timepicker-replacement>');

                    $replace
                        .insertAfter($timefield)
                        .timepicker({
                            'step': 15,
                            'timeFormat': 'g:ia',
                            'scrollDefault': 'now'
                        })
                        .on('change', function () {
                            var $r = $(this);
                            var v = $r.val();
                            var $i = $r.prev();
                            var f = moment(v, 'h:mma').format('HH:mm:ss');

                            $i
                                .val(f)
                                .attr('value', f);
                        });

                    // On load.
                    var v = $timefield.val();

                    if (v) {
                        $replace.val(moment(v, 'HH:mm:ss').format('h:mma'));
                    }

                    // Propagate error.
                    if ($timefield.hasClass('error')) {
                        $replace.addClass('error');
                    }
                });
            }
        }
    };
})(jQuery, Drupal, drupalSettings, once);
