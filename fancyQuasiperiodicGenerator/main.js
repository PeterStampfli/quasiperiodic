/* jshint esversion: 6 */

import {
    SVG,
    ParamGui,
    BooleanButton
} from "../libgui/modules.js";

import {
    builder,
    examples
} from './modules.js';

export const main = {};

// data for drawing
main.background = true;
main.backgroundColor = '#0000ff';
main.drawFill = true;
main.drawStroke = true;
main.markerSize = 0.1;
main.drawMarker = false;
main.markerColor = '#4444aa';
main.lineWidth = 1;
main.lineColor = '#888888';
main.inflate = false;
main.outlineWidth = 8;
main.outlineColor = '#888888';
main.drawInitialStroke = true;
main.dots = true;
main.drawDots = false;
main.dotSize = 0.1;
main.weave = false;
main.drawWeave = true;
main.fullWeave=true;
main.weaveColorIn = '#ffffff';
main.weaveWidthIn = 5;
main.weaveColorOut = '#000000';
main.weaveWidthOut = 9;
main.truchet=true;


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
    type: "button",
    buttonText: "--- HELP ---",
    onClick: function() {
        window.location = "https://geometricolor.wordpress.com/2022/04/16/generating-quasiperiodic-tilings-and-fractals-i-the-browser-app/";
    }
});

// after the canvas gui comes the gui that defines the tiling/fractal
builder.init();

// finally the gui that determines drawing styles
gui.add({
    type: 'boolean',
    params: main,
    property: 'inflate',
    onChange: function() {
        main.create();
        main.draw();
    }
}).addHelp('If off, then the image size does not change, tiles become smaller for higher generations. If on, then the tile size stays constant and the image size increases for higher generations.');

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

// outline
main.outlineColorController = gui.add({
    type: 'color',
    params: main,
    property: 'outlineColor',
    labelText: 'outline',
    onChange: function() {
        main.draw();
    }
});
main.outlineColorController.addHelp('Choose the color for the outline of the initial tile shape.');
main.outlineSizeController = gui.add({
    type: 'number',
    params: main,
    property: 'outlineWidth',
    min: 0.1,
    step: 0.1,
    labelText: 'width',
    onChange: function() {
        main.draw();
    }
});
main.OutlineOnOffController = main.outlineSizeController.add({
    type: 'boolean',
    params: main,
    property: 'drawInitialStroke',
    labelText: '',
    onChange: function() {
        main.draw();
    }
});
main.OutlineOnOffController.addHelp('Switch the outline of initial shape on or off, and choose size, in pixels.');


// marker
main.markerColorController = gui.add({
    type: 'color',
    params: main,
    property: 'markerColor',
    labelText: 'marker',
    onChange: function() {
        main.draw();
    }
});
main.markerColorController.addHelp('Markers define the orientation of tiles. Particularly for asymmetric inflation rules. Here you can choose the color.');

main.markerSizeController = gui.add({
    type: 'number',
    params: main,
    property: 'markerSize',
    min: 0,
    step: 0.01,
    labelText: 'size',
    onChange: function() {
        main.draw();
    }
});

main.markerSizeController.add({
    type: 'boolean',
    params: main,
    property: 'drawMarker',
    labelText: '',
    onChange: function() {
        main.draw();
    }
});
main.markerSizeController.addHelp('Switch markers off or on and choose their size.');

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

gui.add({
    type: 'boolean',
    params: main,
    property: 'truchet',
    onChange: function() {
        main.draw();
    }
});

// decorative lines determine color of stroke, only if there are decorative lines
main.decoLineColor = '#000000';
main.decoLineWidth = 2;
main.drawDecoLine = true;
main.fillDecoLine = false;

main.decoLineColorController = gui.add({
    type: 'color',
    params: main,
    property: 'decoLineColor',
    labelText: 'deco',
    onChange: function() {
        main.draw();
    }
});
// determine width of deco line stroke, switch stroke on/off, switch fill on/off, fill using color of tile
// then switch fill of tile off 
main.decoLineSizeController = gui.add({
    type: 'number',
    params: main,
    property: 'decoLineWidth',
    min: 0.0,
    step: 0.01,
    labelText: 'line width',
    onChange: function() {
        main.draw();
    }
});
main.decoLineController = gui.add({
    type: 'boolean',
    params: main,
    property: 'drawDecoLine',
    labelText: 'line',
    onChange: function() {
        main.draw();
    }
});

main.decoLineController.add({
    type: 'boolean',
    params: main,
    property: 'fillDecoLine',
    labelText: 'fill',
    onChange: function() {
        main.draw();
    }
});

// line fragments for weaving
main.drawDecoLines = false;
main.decoLinesEndRound = false;

main.decoLinesController = gui.add({
    type: 'boolean',
    params: main,
    property: 'drawDecoLines',
    labelText: 'lines',
    onChange: function() {
        main.draw();
    }
});
main.decoLinesController.add({
    type: 'boolean',
    params: main,
    property: 'decoLinesEndRound',
    labelText: 'round end',
    onChange: function() {
        main.draw();
    }
});

// decorative arcs, determine color of stroke, only if there are decorative lines
main.decoArcColor = '#000000';
main.decoArcWidth = 2;
main.drawDecoArc = true;
main.fillDecoArc = true;

main.decoArcController = gui.add({
    type: 'boolean',
    params: main,
    property: 'drawDecoArc',
    labelText: 'arc',
    onChange: function() {
        main.draw();
    }
});

main.decoArcController.add({
    type: 'boolean',
    params: main,
    property: 'fillDecoArc',
    labelText: 'fill',
    onChange: function() {
        main.draw();
    }
});

main.weaveColorInController = gui.add({
    type: 'color',
    params: main,
    property: 'weaveColorIn',
    labelText: 'weave in',
    onChange: function() {
        main.draw();
    }
});

main.weaveWidthInController = gui.add({
    type: 'number',
    params: main,
    property: 'weaveWidthIn',
    min: 0,
    step: 0.01,
    labelText: 'width',
    onChange: function() {
        main.draw();
    }
});

main.weaveColorOutController = gui.add({
    type: 'color',
    params: main,
    property: 'weaveColorOut',
    labelText: 'weave out',
    onChange: function() {
        main.draw();
    }
});

main.weaveWidthOutController = gui.add({
    type: 'number',
    params: main,
    property: 'weaveWidthOut',
    min: 0,
    step: 0.01,
    labelText: 'width',
    onChange: function() {
        main.draw();
    }
});

main.weaveWidthOutController.add({
    type: 'boolean',
    params: main,
    property: 'drawWeave',
    labelText: 'draw',
    onChange: function() {
        main.draw();
    }
});

main.weaveWidthOutController.add({
    type: 'boolean',
    params: main,
    property: 'fullWeave',
    labelText: 'full',
    onChange: function() {
        main.draw();
    }
});

//----------------------------------------------------------------------------

// the gui for choosing the tiling fractal
examples.init(gui);

//examples.selectionController.setValueOnly("Theo's seven-fold");

// setup of the definition of a new tiling
main.newStructure = function() {
    builder.defineTiling(examples.current);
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
    if (builder.drawGeneration > builder.maxGeneration) {
        builder.drawGenController.setValueOnly(builder.maxGeneration);
    }
    builder.draw();
    SVG.terminate();
};

SVG.draw = main.draw;

main.newStructure();

main.create();
main.draw();