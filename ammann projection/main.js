/* jshint esversion: 6 */

import {
    SVG,
    ParamGui,
    BooleanButton
} from "../libgui/modules.js";

const main = {};

// data for dstructure
main.sizeX = 50;
main.sizeY = 50;
main.length = 1;

main.tiling = 4;

// data for drawing

main.drawFill = true;
main.drawStroke = true;

main.lineWidth = 0.05;
main.lineColor = '#888888';
main.inflate = false;

main.dots = true;
main.drawDots = true;
main.dotSize = 0.3;

const ammannColors = ['#0000ff', '#ff0000', '#00ff00'];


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
    property: 'sizeX',
    labelText: 'grid size x',
    step: 1,
    min: 5,
    onChange: function() {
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
        main.draw();
    }
});

gui.add({
    type: 'selection',
    params: main,
    property: 'tiling',
    options: {
        'square': 1,
        'rotated square': 2,
        'ambePoints': 3,
        'deco': 4
    },
    onChange: function() {
        main.draw();
    }
});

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

gui.add({
    type: 'color',
    params: ammannColors,
    property: 0,
    labelText: 'color 0',
    onChange: function() {
        main.draw();
    }
});

gui.add({
    type: 'color',
    params: ammannColors,
    property: 1,
    labelText: 'color 1',
    onChange: function() {
        main.draw();
    }
});

gui.add({
    type: 'color',
    params: ammannColors,
    property: 2,
    labelText: 'color 2',
    onChange: function() {
        main.draw();
    }
});


//----------------------------------------------------------------------------

// setup canvas

// scaling: SVGScale corresponds to the unit in a drawing
var SVGScale = 1;

// initialize canvas dimensions 
let minSize = 20;
let centerX = 0;
let centerY = 0;
let range = 1;

SVG.setMinViewWidthHeight(minSize, minSize);
// SVGScale is number of SVG 'pixels' per logical unit
SVGScale = minSize / range;
const shiftX = 0.5 - centerX / range;
const shiftY = 0.5 + centerY / range;
SVG.setViewShifts(shiftX, shiftY);

function square() {
    SVG.groupAttributes.stroke = main.lineColor;
    SVG.groupAttributes['stroke-width'] = main.lineWidth;
    SVG.groupAttributes.fill = 'none';
    SVG.createGroup(SVG.groupAttributes);
    const dotColors = ['#ff0000', '#0000ff'];
    const sizeY = main.sizeY;
    const sizeX = main.sizeX;
    const radius = main.dotSize;
    for (let j = -sizeY; j <= sizeY; j++) {
        for (let i = -sizeX; i <= sizeX; i++) {
            const color = dotColors[(i + j) & 1];
            SVG.createCircle(i, j, radius, {
                fill: color,
                stroke: 'none'
            });
            SVG.createPolyline([i - 0.5, j - 0.5, i + 0.5, j - 0.5, i + 0.5, j + 0.5]);
        }
    }
}

function squareLattice() {
    SVG.groupAttributes.stroke = main.lineColor;
    SVG.groupAttributes['stroke-width'] = main.lineWidth;
    SVG.groupAttributes.fill = 'none';
    SVG.createGroup(SVG.groupAttributes);
    const dotColors = ['#ff0000', '#0000ff'];
    const sizeY = main.sizeY;
    const sizeX = main.sizeX;
    const radius = main.dotSize;
    for (let j = -sizeY; j <= sizeY; j++) {
        for (let i = -sizeX; i <= sizeX; i++) {
            SVG.createPolyline([i - 0.5, j - 0.5, i + 0.5, j - 0.5, i + 0.5, j + 0.5]);
        }
    }
}

function rotatedSquare() {
    SVG.groupAttributes.stroke = '#00bb00';
    SVG.groupAttributes['stroke-width'] = main.lineWidth;
    SVG.groupAttributes.fill = 'none';
    SVG.createGroup(SVG.groupAttributes);
    const dotColors = ['#dddd00', '#00dddd'];
    const sizeY = main.sizeY;
    const sizeX = main.sizeX;
    const radius = main.dotSize;
    const rt05 = Math.sqrt(0.5);
    for (let j = -sizeY; j <= sizeY; j++) {
        for (let i = -sizeX; i <= sizeX; i++) {

            const color = dotColors[(i + j) & 1];
            const x = rt05 * (i + j);
            const y = rt05 * (i - j)
            SVG.createCircle(x, y, radius, {
                fill: color,
                stroke: 'none'
            });
            SVG.createPolyline([x - rt05, y, x, y + rt05, x + rt05, y]);
        }
    }
}

function rotatedSquareLattice() {
    SVG.groupAttributes.stroke = '#00bb00';
    SVG.groupAttributes['stroke-width'] = main.lineWidth;
    SVG.groupAttributes.fill = 'none';
    SVG.createGroup(SVG.groupAttributes);
    const dotColors = ['#dddd00', '#00dddd'];
    const sizeY = main.sizeY;
    const sizeX = main.sizeX;
    const radius = main.dotSize;
    const rt05 = Math.sqrt(0.5);
    for (let j = -sizeY; j <= sizeY; j++) {
        for (let i = -sizeX; i <= sizeX; i++) {
            const color = dotColors[(i + j) & 1];
            const x = rt05 * (i + j);
            const y = rt05 * (i - j)
            SVG.createPolyline([x - rt05, y, x, y + rt05, x + rt05, y]);
        }
    }
}

function ambePoints() {
    SVG.groupAttributes.stroke = 'none';
    SVG.groupAttributes['stroke-width'] = main.lineWidth;
    SVG.groupAttributes.fill = 'none';
    SVG.createGroup(SVG.groupAttributes);
    const sizeY = main.sizeY;
    const sizeX = main.sizeX;
    const radius = main.dotSize;
    const rt05 = Math.sqrt(0.5);
    for (let j = -sizeY; j <= sizeY; j++) {
        for (let i = -sizeX; i <= sizeX; i++) {
            const x = rt05 * (i + j);
            const y = rt05 * (i - j);
            const m = Math.floor(x + 0.5);
            const n = Math.floor(y + 0.5);
            let dx = Math.abs(m - x);
            let dy = Math.abs(n - y);
            if (dy > dx) {
                let h = dx;
                dx = dy;
                dy = h;
            }
            if ((dx < (rt05 - 0.5)) && ((dx + dy) < (1 - rt05))) {
                const xm = (x + m) / 2; // yes: got new corner point 
                const ym = (y + n) / 2;
                const color = ammannColors[((i + j) & 1) + ((m + n) & 1)];
                SVG.createCircle(xm, ym, radius, {
                    fill: color
                });
            }
        }
    }
}

const corners = [];

function makeCorners() {
    const sizeY = main.sizeY;
    const sizeX = main.sizeX;
    const radius = main.dotSize;
    const rt05 = Math.sqrt(0.5);
    corners.length = 0;
    for (let j = -sizeY; j <= sizeY; j++) {
        for (let i = -sizeX; i <= sizeX; i++) {
            const x = rt05 * (i + j);
            const y = rt05 * (i - j);
            const m = Math.floor(x + 0.5);
            const n = Math.floor(y + 0.5);
            let dx = Math.abs(m - x);
            let dy = Math.abs(n - y);
            if (dy > dx) {
                let h = dx;
                dx = dy;
                dy = h;
            }
            if ((dx < (rt05 - 0.5)) && ((dx + dy) < (1 - rt05))) {
                const xm = (x + m) / 2; // yes: got new corner point 
                const ym = (y + n) / 2;
                const corner = {};
                corners.push(corner);
                corner.x = xm;
                corner.y = ym;
                corner.colorIndex = ((i + j) & 1) + ((m + n) & 1);
                corner.connections = [];
                corner.polygon = [];
            }
        }
    }
}

function makeConnections() {
    const length = corners.length;
    // determine square of minimum lenght between corners
    let mindis2 = 1e10;
    for (let i = 0; i < length; i++) {
        const xi = corners[i].x;
        const yi = corners[i].y;
        for (let j = i + 1; j < length; j++) {
            const dx = corners[j].x - xi;
            const dy = corners[j].y - yi;
            mindis2 = Math.min(mindis2, dx * dx + dy * dy);
        }
    }
    // square of distance between corners
    const dis2 = mindis2 / (2 - Math.sqrt(2));
    const eps = 0.01;
    // connections including angles, connections are objects with corners and angles
    for (let i = 0; i < length; i++) {
        const cornerI = corners[i];
        const xi = cornerI.x;
        const yi = cornerI.y;
        for (let j = i + 1; j < length; j++) {
            const cornerJ = corners[j];
            const dx = cornerJ.x - xi;
            const dy = cornerJ.y - yi;
            if (Math.abs(dx * dx + dy * dy - dis2) < eps) {
                const connectionIJ = {};
                cornerI.connections.push(connectionIJ);
                connectionIJ.corner = cornerJ;
                connectionIJ.angle = Math.atan2(dy, dx);
                const connectionJI = {};
                cornerJ.connections.push(connectionJI);
                connectionJI.corner = cornerI;
                connectionJI.angle = Math.atan2(-dy, -dx);
            }
        }
    }
    // sort connections according to angles
    for (let i = 0; i < length; i++) {
        const cornerI = corners[i];
        cornerI.connections.sort(function(a, b) {
            return a.angle - b.angle;
        });
    }
}

function makePolygons() {
    const length = corners.length;
    // determine square of minimum lenght between corners
    const eps = 0.1;
    const radius = main.dotSize;
    SVG.groupAttributes.stroke = 'none';
    SVG.groupAttributes['stroke-width'] = main.lineWidth;
    SVG.groupAttributes.fill = '#000000';
    SVG.createGroup(SVG.groupAttributes);
    for (let i = 0; i < length; i++) {
        const cornerI = corners[i];
        const xi = cornerI.x;
        const yi = cornerI.y;
        const polygon = cornerI.polygon;
        polygon.length = 0;
        const connections = cornerI.connections;
        const nConn = connections.length;
        for (var j = 0; j < nConn; j++) {
            const connection1 = connections[j];
            const connection2 = (j + 1 < nConn) ? connections[j + 1] : connections[0];
            let dAngle = connection2.angle - connection1.angle;
            if (dAngle < 0) {
                dAngle += 2 * Math.PI;
            }
            const corner1 = connection1.corner;
            const dx1 = corner1.x - xi;
            const dy1 = corner1.y - yi;
            const corner2 = connection2.corner;
            const dx2 = corner2.x - xi;
            const dy2 = corner2.y - yi;
            if (Math.abs(dAngle - 0.25 * Math.PI) < eps) {
                // corner at sharp angle of rhombus
                polygon.push(xi + 0.292911 * (dx1 + dx2), yi + 0.292911 * (dy1 + dy2));
            } else if (Math.abs(dAngle - 0.5 * Math.PI) < eps) {
                // corner of square -> center
                polygon.push(xi + 0.5 * (dx1 + dx2), yi + 0.5 * (dy1 + dy2));
            } else if (Math.abs(dAngle - 0.75 * Math.PI) < eps) {
                polygon.push(xi + 0.292911 * dx2 + 0.707089 * dx1, yi + 0.292911 * dy2 + 0.707089 * dy1);
                polygon.push(xi + 0.292911 * dx1 + 0.707089 * dx2, yi + 0.292911 * dy1 + 0.707089 * dy2);
            } else {
                // border
                polygon.push(xi, yi);
            }
        }
    }
}

function drawTiling() {
    SVG.groupAttributes.stroke = main.lineColor;
    SVG.groupAttributes['stroke-width'] = main.lineWidth;
    SVG.groupAttributes.fill = 'none';
    SVG.createGroup(SVG.groupAttributes);
    const nCorners = corners.length;
    for (let i = 0; i < nCorners; i++) {
        const corner = corners[i];
        const xi = corner.x;
        const yi = corner.y;
        const connections = corner.connections;
        const nConn = connections.length;
        const coordinates = [xi, yi, xi, yi];
        for (let j = 0; j < nConn; j++) {
            const connectedCorner = connections[j].corner;
            coordinates[2] = connectedCorner.x;
            coordinates[3] = connectedCorner.y;
            SVG.createPolyline(coordinates);
        }
    }
}

function drawDots() {
    SVG.groupAttributes.stroke = main.lineColor;
    SVG.groupAttributes['stroke-width'] = main.lineWidth;
    SVG.groupAttributes.fill = 'none';
    SVG.createGroup(SVG.groupAttributes);
    const radius = main.dotSize;
    const nCorners = corners.length;
    for (let i = 0; i < nCorners; i++) {
        const corner = corners[i];
        const xi = corner.x;
        const yi = corner.y;
        const color = ammannColors[corner.colorIndex];
        SVG.createCircle(xi, yi, radius, {
            fill: color
        });
    }
}


function drawPolygons(colorX) {
    SVG.groupAttributes.stroke = main.lineColor;
    SVG.groupAttributes['stroke-width'] = main.lineWidth;
    SVG.groupAttributes.fill = ammannColors[colorX];
    SVG.createGroup(SVG.groupAttributes);
    const nCorners = corners.length;
    for (let i = 0; i < nCorners; i++) {
        const corner = corners[i];
        if (corner.colorIndex === colorX) {
            SVG.createPolygon(corner.polygon);
        }
    }
}

main.draw = function() {
    SVG.begin();
    SVG.groupAttributes = {
        transform: 'scale(1 -1)',
        fill: 'none',
        'stroke-width': main.lineWidth,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round'
    };

    switch (main.tiling) {
        case 1:
            square();
            break;
        case 2:
            rotatedSquare();
            break;
        case 3:
            rotatedSquareLattice();
            squareLattice();
            ambePoints();
            break;
        case 4:
            makeCorners();
            makeConnections();
            drawDots();
            makePolygons();
            drawTiling();
            drawPolygons(0);
            drawPolygons(1);
            drawPolygons(2);
            break;
    }


    SVG.terminate();
};

SVG.draw = main.draw;


main.draw();