/* jshint esversion: 6 */

import {
    SVG,
    ParamGui,
    BooleanButton
} from "../libgui/modules.js";

import {
    builder
} from './modules.js';

export const main = {};

// data for drawing
main.drawFill = true;
main.drawStroke = true;
main.fillColor = '#00ff00';
main.lineWidth = 5;
main.lineColor = '#000000';

// setting up the gui and the canvas
const gui = new ParamGui({
    name: 'pentagrams',
    closed: false,
    booleanButtonWidth: 40
});
main.gui = gui;
BooleanButton.greenRedBackground();


SVG.makeGui(gui);
SVG.init(true);

// after the canvas gui comes the gui that defines the tiling/fractal
builder.init();

gui.add({
    type: 'color',
    params: main,
    property: 'fillColor',
    onChange: function() {
        main.draw();
    }
})

main.drawFillController = gui.add({
    type: 'boolean',
    params: main,
    property: 'drawFill',
    labelText: 'draw fill',
    onChange: function() {
        main.draw();
    }
});
main.drawFillController.addHelp('Switches the area color of tiles on and off. You can choose the "color of tiles" in the submenue at the bottom.');

// stroke
gui.add({
    type: 'color',
    params: main,
    property: 'lineColor',
    labelText: 'stroke',
    onChange: function() {
        main.draw();
    }
}).addHelp('Choose the color of the surrounding lines of tiles.');

gui.add({
    type: 'number',
    params: main,
    property: 'lineWidth',
    min: 0.1,
    step: 0.1,
    labelText: 'width',
    onChange: function() {
        main.draw();
    }
}).add({
    type: 'boolean',
    params: main,
    property: 'drawStroke',
    labelText: '',
    onChange: function() {
        main.draw();
    }
}).addHelp('You can switch the surrounding line of tiles on and off. You can set its width in pixel.');



// create the tiling according to the existing definitions
main.create = function() {};

main.draw = function() {
    let fillAttribute = main.drawFill ? main.fillColor : 'none';
    let strokeAttribut = main.drawStroke ? main.lineColor : 'none';
    SVG.begin();
    SVG.groupAttributes = {
        transform: 'scale(1 -1)',
        fill: fillAttribute,
        stroke: strokeAttribut,
        'stroke-width': main.lineWidth,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round'
    };
    SVG.createGroup(SVG.groupAttributes);
    console.log(SVG.groupAttributes);


    const size = 200;
    builder.draw(0, size, 0, 0);
    SVG.terminate();
};

SVG.draw = main.draw;


main.create();
main.draw();