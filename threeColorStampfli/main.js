/* jshint esversion: 6 */

import {
    SVG,
    ParamGui,
    BooleanButton
} from "../libgui/modules.js";

import {
    builder
} from './builder.js';

export const main = {};

// data for dstructure
main.sizeX = 20;
main.sizeY = 10;
main.length = 1;
main.tiling=2;

// data for drawing
main.background = false;
main.backgroundColor = '#0000ff';
main.drawFill = true;
main.drawStroke = true;

main.lineWidth = 0.05;
main.lineColor = '#888888';
main.inflate = false;

main.dots = true;
main.drawDots = true;
main.dotSize = 0.3;


// setting up the gui and the canvas
const gui = new ParamGui({
    name: 'quasiperiodic tilings',
    closed: false,
    booleanButtonWidth: 40
});
main.gui = gui;
BooleanButton.greenRedBackground();


SVG.makeGui(gui);
SVG.init(true);


gui.add({
    type: 'number',
    params: main,
    property: 'length',
    onChange: function() {
        main.create();
        main.draw();
    }
});

gui.add({
    type: 'number',
    params: main,
    property: 'sizeX',
    labelText: 'grid size x',
    step: 1,
    min: 5,
    onChange: function() {
        main.create();
        main.draw();
    }
}).add({
    type: 'number',
    params: main,
    property: 'sizeY',
    labelText: 'y',
    step: 1,
    min: 5,
    onChange: function() {
        main.create();
        main.draw();
    }
});

gui.add({
    type: 'selection',
    params: main,
    property: 'length',
    options: {
        '1': 1,
        'rt3': Math.sqrt(3),
        '1 / rt3': 1 / Math.sqrt(3)
    },
    onChange: function() {
        console.log('length',main.length);
        main.create();
        main.draw();
    }
});


gui.add({
    type: 'selection',
    params: main,
    property: 'tiling',
    options: {
        'stampfli': 1,
        'hexagon2': 2,
        'hexagon3': 3
    },
    onChange: function() {
        console.log('length',main.length);
        main.create();
        main.draw();
    }
});

// after the canvas gui comes the gui that defines the tiling/fractal
builder.init();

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
// background

gui.add({
        type: 'color',
        params: main,
        property: 'backgroundColor',
        labelText: 'background',
        onChange: function() {
            main.draw();
        }
    }).add({
        type: 'boolean',
        params: main,
        property: 'background',
        labelText: '',
        onChange: function() {
            main.draw();
        }
    })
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
    min: 0.0,
    step: 0.01,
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





main.dotSizeController = gui.add({
    type: 'number',
    params: main,
    property: 'dotSize',
    min: 0,
    step: 0.01,
    labelText: 'dot size',
    onChange: function() {
        main.draw();
    }
});

main.dotSizeController.add({
    type: 'boolean',
    params: main,
    property: 'drawDots',
    labelText: '',
    onChange: function() {
        main.draw();
    }
});


//----------------------------------------------------------------------------


//examples.selectionController.setValueOnly("Theo's seven-fold");

// setup of the definition of a new tiling
main.newStructure = function() {
    builder.defineTiling();
};

// create the tiling according to the existing definitions
main.create = function() {
    builder.create();
};

main.draw = function() {
    SVG.begin();
    SVG.groupAttributes = {
        transform: 'scale(1 -1)',
        fill: 'none',
        'stroke-width': main.lineWidth,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round'
    };

    builder.draw();
    SVG.terminate();
};

SVG.draw = main.draw;

main.newStructure();

main.create();
main.draw();