/* jshint esversion: 6 */

import {
    SVG
} from "../libgui/modules.js";

import {
    main
} from './modules.js';

var minSize = 1000;

export const builder = {};

builder.generations = 0;
builder.drawAll = false;

// scaling: SVGScale corresponds to the unit in a drawing
var SVGScale = 1;

builder.init = function() {
    const gui = main.gui;
    gui.add({
        type: 'number',
        params: builder,
        property: 'generations',
        min: 0,
        step: 1,
        onChange: function() {
            main.create();
            main.draw();
        }
    }).add({
        type: 'boolean',
        params: builder,
        property: 'drawAll',
        onChange: function() {
            main.create();
            main.draw();
        }
    });
};

const sines = [];
const cosines = [];
const tau = 1.618;

for (let n = 0; n < 10; n++) {
    sines.push(Math.sin(Math.PI / 5 * (n + 0.5)));
    cosines.push(Math.cos(Math.PI / 5 * (n + 0.5)));
}

builder.draw = function(generation, size, centerX, centerY) {
    const sizeTau2 = size / tau / tau;

    if (generation >= builder.generations) {
        if ((generation === builder.generations) || (builder.drawAll)) {
            SVG.createPolygon([size * cosines[0]+centerX, size * sines[0] + centerY,
                sizeTau2 * cosines[1] + centerX, sizeTau2 * sines[1] + centerY,
                size * cosines[2] + centerX, size * sines[2] + centerY,
                sizeTau2 * cosines[3] + centerX, sizeTau2 * sines[3] + centerY,
                size * cosines[4] + centerX, size * sines[4] + centerY,
                sizeTau2 * cosines[5] + centerX, sizeTau2 * sines[5] + centerY,
                size * cosines[6] + centerX, size * sines[6] + centerY,
                sizeTau2 * cosines[7] + centerX, sizeTau2 * sines[7] + centerY,
                size * cosines[8] + centerX, size * sines[8] + centerY,
                sizeTau2 * cosines[9] + centerX, sizeTau2 * sines[9] + centerY
            ]);
        }
    } else {
        builder.draw(generation + 2, -sizeTau2, centerX, centerY);
        let r = 2 * sizeTau2 * sines[1];
        for (let n = 0; n < 10; n += 2) {
            builder.draw(generation + 2, sizeTau2, r * cosines[n]+centerX, r * sines[n]+centerY);
        }
        r=(1/tau/tau+1/tau/tau/tau)*size;
                for (let n = 1; n < 10; n += 2) {
            builder.draw(generation + 3, sizeTau2/tau, r * cosines[n]+centerX, r * sines[n]+centerY);
        }

    }
};