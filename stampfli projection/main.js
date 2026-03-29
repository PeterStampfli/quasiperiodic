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
main.length = 0.2;

main.tiling = 4;

main.max = 1;

// data for drawing

main.drawFill = true;
main.drawStroke = true;

main.lineWidth = 0.05;
main.lineColor = '#888888';
main.inflate = false;

main.dots = true;
main.drawDots = true;
main.dotSize = 0.5;

const stampfliColors = ['#000000', '#0000ff', '#ff0000'];

// setting up the gui and the canvas
const gui = new ParamGui({
    name: 'stampfli projection',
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
        'hexagon': 1,
        'rotated hexagon': 2,
        'projection': 3,
        'deco': 4
    },
    onChange: function() {
        main.draw();
    }
});

gui.add({
    type: 'number',
    params: main,
    property: 'max',
    step: 1,
    min: 0,
    onChange: function() {
        main.draw();
    }
})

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
    params: stampfliColors,
    property: 0,
    labelText: 'color 0',
    onChange: function() {
        main.draw();
    }
});

gui.add({
    type: 'color',
    params: stampfliColors,
    property: 1,
    labelText: 'color 1',
    onChange: function() {
        main.draw();
    }
});

gui.add({
    type: 'color',
    params: stampfliColors,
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
let minSize = 50;
let centerX = 0;
let centerY = 0;
let range = 10;

SVG.setMinViewWidthHeight(minSize, minSize);
// SVGScale is number of SVG 'pixels' per logical unit
SVGScale = minSize / range;
const shiftX = 0.5 - centerX / range;
const shiftY = 0.5 + centerY / range;
SVG.setViewShifts(shiftX, shiftY);

function hexagon() {
    SVG.groupAttributes.stroke = main.lineColor;
    SVG.groupAttributes['stroke-width'] = main.lineWidth;
    SVG.groupAttributes.fill = 'none';
    SVG.createGroup(SVG.groupAttributes);
    const max = main.max;
    const rt3 = Math.sqrt(3);
    const rt32 = rt3 / 2
    const sizeY = main.sizeY - main.sizeY % 3;
    const sizeX = main.sizeX - main.sizeX % 3;
    const dotColors = ['#ff0000', '#0000ff'];
    const radius = main.dotSize;
    for (let j1 = -sizeY; j1 <= sizeY; j1++) {
        const y1 = 1.5 * j1;
        const xShift = -rt32 * j1;
        for (let i1 = -sizeX; i1 <= sizeX; i1++) {
            const x1 = rt3 * i1 + xShift;
            //    SVG.createPolygon([x1 - rt32, y1 - 0.5, x1, y1 - 1, x1 + rt32, y1 - 0.5, x1 + rt32, y1 + 0.5, x1, y1 + 1, x1 - rt32, y1 +  0.5]);
            SVG.createPolyline([x1 - rt32, y1 - 0.5, x1, y1 - 1, x1 + rt32, y1 - 0.5, x1 + rt32, y1 + 0.5]);
            const color = dotColors[Math.min(max, (i1 + j1 + sizeX + sizeY) % 3)];
            SVG.createCircle(x1, y1, radius, {
                fill: color,
                stroke: 'none'
            });
        }
    }
}

function hexagonLattice() {
    SVG.groupAttributes.stroke = main.lineColor;
    SVG.groupAttributes['stroke-width'] = main.lineWidth;
    SVG.groupAttributes.fill = 'none';
    SVG.createGroup(SVG.groupAttributes);
    const rt3 = Math.sqrt(3);
    const rt32 = rt3 / 2
    const sizeY = main.sizeY - main.sizeY % 3;
    const sizeX = main.sizeX - main.sizeX % 3;
    const dotColors = ['#ff0000', '#0000ff'];
    const radius = main.dotSize;
    for (let j1 = -sizeY; j1 <= sizeY; j1++) {
        const y1 = 1.5 * j1;
        const xShift = -rt32 * j1;
        for (let i1 = -sizeX; i1 <= sizeX; i1++) {
            const x1 = rt3 * i1 + xShift;
            //    SVG.createPolygon([x1 - rt32, y1 - 0.5, x1, y1 - 1, x1 + rt32, y1 - 0.5, x1 + rt32, y1 + 0.5, x1, y1 + 1, x1 - rt32, y1 +  0.5]);
            SVG.createPolyline([x1 - rt32, y1 - 0.5, x1, y1 - 1, x1 + rt32, y1 - 0.5, x1 + rt32, y1 + 0.5]);
        }
    }
}


function rotatedHexagon() {
    SVG.groupAttributes.stroke = main.lineColor;
    SVG.groupAttributes['stroke-width'] = main.lineWidth;
    SVG.groupAttributes.fill = 'none';
    SVG.createGroup(SVG.groupAttributes);
    const max = main.max;
    const rt3 = Math.sqrt(3);
    const rt32 = rt3 / 2
    const sizeY = main.sizeY - main.sizeY % 3;
    const sizeX = main.sizeX - main.sizeX % 3;
    const dotColors = ['#dddd00', '#00dddd'];
    const radius = main.dotSize;
    for (let j1 = -sizeY; j1 <= sizeY; j1++) {
        const x1 = 1.5 * j1;
        const yShift = -rt32 * j1;
        for (let i1 = -sizeX; i1 <= sizeX; i1++) {
            const y1 = rt3 * i1 + yShift;
            //    SVG.createPolygon([x1 - rt32, y1 - 0.5, x1, y1 - 1, x1 + rt32, y1 - 0.5, x1 + rt32, y1 + 0.5, x1, y1 + 1, x1 - rt32, y1 +  0.5]);
            SVG.createPolyline([x1 - 1, y1, x1 - 0.5, y1 - rt32, x1 + 0.5, y1 - rt32, x1 + 1, y1]);
            const color = dotColors[Math.min(max, (i1 + j1 + sizeX + sizeY) % 3)];
            SVG.createCircle(x1, y1, radius, {
                fill: color,
                stroke: 'none'
            });
        }
    }
}

function rotatedHexagonLattice() {
    SVG.groupAttributes.stroke = '#0000ff';
    SVG.groupAttributes['stroke-width'] = main.lineWidth;
    SVG.groupAttributes.fill = 'none';
    SVG.createGroup(SVG.groupAttributes);
    const rt3 = Math.sqrt(3);
    const rt32 = rt3 / 2
    const sizeY = main.sizeY - main.sizeY % 3;
    const sizeX = main.sizeX - main.sizeX % 3;
    const dotColors = ['#dddd00', '#00dddd'];
    const radius = main.dotSize;
    for (let j1 = -sizeY; j1 <= sizeY; j1++) {
        const x1 = 1.5 * j1;
        const yShift = -rt32 * j1;
        for (let i1 = -sizeX; i1 <= sizeX; i1++) {
            const y1 = rt3 * i1 + yShift;
            //    SVG.createPolygon([x1 - rt32, y1 - 0.5, x1, y1 - 1, x1 + rt32, y1 - 0.5, x1 + rt32, y1 + 0.5, x1, y1 + 1, x1 - rt32, y1 +  0.5]);
            SVG.createPolyline([x1 - 1, y1, x1 - 0.5, y1 - rt32, x1 + 0.5, y1 - rt32, x1 + 1, y1]);
        }
    }
}

function stampfliPoints() {
    SVG.groupAttributes.stroke = main.lineColor;
    SVG.groupAttributes['stroke-width'] = main.lineWidth;
    SVG.groupAttributes.fill = 'none';
    SVG.createGroup(SVG.groupAttributes);
    const max = main.max;
    const rt3 = Math.sqrt(3);
    const rt32 = rt3 / 2
    const sizeY = main.sizeY - main.sizeY % 3;
    const sizeX = main.sizeX - main.sizeX % 3;
    const dotColors = ['#000000', '#0000ff', '#ff0000', '#00ff00', '#00ffff'];
    const radius = main.dotSize;
    const limitX = (1 - rt3 / 2);
    const limitXY = 2 * limitX;
    for (let j1 = -sizeY; j1 <= sizeY; j1++) {
        const y1 = 1.5 * j1;
        const xShift = -rt32 * j1;
        for (let i1 = -sizeX; i1 <= sizeX; i1++) {
            const x1 = rt3 * i1 + xShift;

            const i2 = Math.floor(x1 / 1.5 + 0.5);
            const j2 = Math.floor((y1 + rt32 * i2) / rt3 + 0.5);
            const x2 = 1.5 * i2;
            const y2 = rt3 * j2 - rt32 * i2

            let dx = Math.abs(x1 - x2);
            let dy = Math.abs(y1 - y2);
            if (dy > dx) {
                const h = dx;
                dx = dy;
                dy = h;
            }
            if ((dx < limitX) && ((dx * rt3 + dy) < limitXY)) {
                const xm = 0.5 * (x1 + x2);
                const ym = 0.5 * (y1 + y2);
                const color = dotColors[(Math.min(max, (i1 + j1 + 3000) % 3) + Math.min(max, (i2 + j2 + 3000) % 3)) % 3];
                SVG.createCircle(xm, ym, radius, {
                    fill: color,
                    stroke: 'none'
                });
            }
        }
    }
}

const corners = [];

function makeCorners() {
    const max = main.max;
    const rt3 = Math.sqrt(3);
    const rt32 = rt3 / 2
    const sizeY = main.sizeY - main.sizeY % 3;
    const sizeX = main.sizeX - main.sizeX % 3;
    const limitX = (1 - rt3 / 2);
    const limitXY = 2 * limitX;
    corners.length = 0;
    for (let j1 = -sizeY; j1 <= sizeY; j1++) {
        const y1 = 1.5 * j1;
        const xShift = -rt32 * j1;
        for (let i1 = -sizeX; i1 <= sizeX; i1++) {
            const x1 = rt3 * i1 + xShift;
            const i2 = Math.floor(x1 / 1.5 + 0.5);
            const j2 = Math.floor((y1 + rt32 * i2) / rt3 + 0.5);
            const x2 = 1.5 * i2;
            const y2 = rt3 * j2 - rt32 * i2
            let dx = Math.abs(x1 - x2);
            let dy = Math.abs(y1 - y2);
            if (dy > dx) {
                const h = dx;
                dx = dy;
                dy = h;
            }
            if ((dx < limitX) && ((dx * rt3 + dy) < limitXY)) {
                const xm = 0.5 * (x1 + x2);
                const ym = 0.5 * (y1 + y2);
                const corner = {};
                corners.push(corner);
                corner.x = xm;
                corner.y = ym;
                corner.colorIndex = (Math.min(max, (i1 + j1 + 3000) % 3) + Math.min(max, (i2 + j2 + 3000) % 3)) % 3;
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
    const dis2 = mindis2 / (2 - Math.sqrt(3));
    // required min distance between midpoints of lines and next corner
    mindis2 = 0.02 * dis2;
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


                // test if corner too close to midpoint
                const mx = 0.5 * (xi + cornerJ.x);
                const my = 0.5 * (yi + cornerJ.y);
                let ok = true;
                for (let k = 0; k < length; k++) {
                    const cornerK = corners[k];
                    const dmx = cornerK.x - mx;
                    const dmy = cornerK.y - my;
                    if (dmx * dmx + dmy * dmy < mindis2) {
                        ok = false;
                        break;
                    }
                }
                if (ok) {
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
    }
    // sort connections according to angles
    for (let i = 0; i < length; i++) {
        const cornerI = corners[i];
        cornerI.connections.sort(function(a, b) {
            return a.angle - b.angle;
        });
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
        const color = stampfliColors[corner.colorIndex];
        SVG.createCircle(xi, yi, radius, {
            fill: color
        });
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
            if (Math.abs(dAngle - 0.1666 * Math.PI) < eps) {
                // corner at sharp angle of rhombus
                polygon.push(xi + 0.267949 * (dx1 + dx2), yi + 0.267949 * (dy1 + dy2));
            } else if (Math.abs(dAngle - 0.33333 * Math.PI) < eps) {
                // corner of triangle -> center
                polygon.push(xi + 0.33333 * (dx1 + dx2), yi + 0.33333 * (dy1 + dy2));
            } else if (Math.abs(dAngle - 0.5 * Math.PI) < eps) {
                // corner of triangle -> center
                polygon.push(xi + 0.5 * (dx1 + dx2), yi + 0.5 * (dy1 + dy2));
            } else if (Math.abs(dAngle - 0.83333 * Math.PI) < eps) {
                polygon.push(xi + 0.267949 * dx2 + 0.73205 * dx1, yi + 0.267949 * dy2 + 0.73205 * dy1);
                polygon.push(xi + 0.267949 * dx1 + 0.73205 * dx2, yi + 0.267949 * dy1 + 0.73205 * dy2);
            } else {
                // border
                polygon.push(xi, yi);
            }
        }
    }
}

function drawPolygons(colorX) {
    SVG.groupAttributes.stroke = main.lineColor;
    SVG.groupAttributes['stroke-width'] = main.lineWidth;
    SVG.groupAttributes.fill = stampfliColors[colorX];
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
            hexagon();
            break;
        case 2:
            rotatedHexagon();
            break;
        case 3:
            hexagonLattice();
            rotatedHexagonLattice();
            stampfliPoints();
            break;
        case 4:
            makeCorners();
            makeConnections();
            drawTiling();
            drawDots();
            makePolygons();
            drawPolygons(0);
            drawPolygons(1);
            drawPolygons(2);
            drawTiling();
            break;
    }
    SVG.terminate();
};

SVG.draw = main.draw;


main.draw();