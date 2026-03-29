/* jshint esversion: 6 */

import {
    SVG,
    ColorInput
} from "../libgui/modules.js";

import {
    main
} from './main.js';

var minSize = 50;

export const builder = {};

const scale = 10;

const tileColors = ['#ffffff', '#000000'];


// scaling: SVGScale corresponds to the unit in a drawing
var SVGScale = 1;

builder.init = function() {
    const gui = main.gui;
};


// reading the definition of the tiling or fractal

builder.defineTiling = function() {
    const gui = main.gui;
    // initialize canvas dimensions 
    let centerX = 0;
    let centerY = 0;
    let range = 1;

    SVG.setMinViewWidthHeight(minSize, minSize);
    // SVGScale is number of SVG 'pixels' per logical unit
    SVGScale = minSize / range;
    const shiftX = 0.5 - centerX / range;
    const shiftY = 0.5 + centerY / range;
    SVG.setViewShifts(shiftX, shiftY);
};

//  making the structure
//=========================================================================
//list of corners with position and connection to other corners
const corners = [];

function stampfli() {
    // generating points=corners from kombinaton of 2 grids
    const rt3 = Math.sqrt(3);
    const rt32 = rt3 / 2
    const limitX = (1 - rt3 / 2) * main.length;
    const limitXY = 2 * limitX;
    const sizeY = main.sizeY;
    const sizeX = main.sizeX;
    const scaleFactor = 0.5 * scale;
    const indexShift = 2 * (sizeX + sizeY);
    for (let i1 = -sizeY; i1 <= sizeY; i1++) {
        const y1 = i1 * 1.5;
        const x1Offset = (i1 & 1) * rt32;
        for (let j1 = -sizeX; j1 <= sizeX; j1++) {
            const x1 = x1Offset + j1 * rt3;
            const i2 = Math.round(x1 * 0.666666);
            const i2Mod2 = i2 & 1;
            const j2 = Math.round(y1 / rt3 - 0.5 * i2Mod2);
            const x2 = i2 * 1.5;
            const y2 = j2 * rt3 + i2Mod2 * rt32;
            let dx = Math.abs(x1 - x2);
            let dy = Math.abs(y1 - y2);
            if (dy > dx) {
                const h = dx;
                dx = dy;
                dy = h;
            }
            if ((dx < limitX) && ((dx * rt3 + dy) < limitXY)) {
                let corner = {};
                corner.x = scaleFactor * (x1 + x2);
                corner.y = scaleFactor * (y1 + y2);
                corner.color = (i1 + j1 + i2 + j2 + indexShift) % 3;
                corner.connections = [];
                corners.push(corner);
            }

        }
    }
}

function hexagon3() {
    const rt3 = Math.sqrt(3);
    const rt32 = rt3 / 2
    const sizeY = main.sizeY;
    const sizeX = main.sizeX;
    for (let j1 = -sizeY; j1 <= sizeY; j1++) {
        const y1 = 1.5 * j1;
        const xShift = -rt32 * j1;

        for (let i1 = -sizeX; i1 <= sizeX; i1++) {
            const x1 = rt3 * i1 + xShift;

            let corner = {};
            corner.x = x1;
            corner.y = y1;
            corner.color = (i1 + j1 + sizeX + sizeY) % 3;
            corner.connections = [];
            corners.push(corner);
        }
    }
}

function hexagon2() {
    const rt3 = Math.sqrt(3);
    const rt32 = rt3 / 2
    const sizeY = main.sizeY;
    const sizeX = main.sizeX;
    for (let j1 = -sizeY; j1 <= sizeY; j1++) {
        const y1 = 1.5 * j1;
        const xShift = -rt32 * j1;

        for (let i1 = -sizeX; i1 <= sizeX; i1++) {
            const x1 = rt3 * i1 + xShift;

            let corner = {};
            corner.x = x1;
            corner.y = y1;
            corner.color = Math.min(1,(i1 + j1 + sizeX + sizeY) % 3);
            corner.connections = [];
            corners.push(corner);
        }
    }
}


builder.create = function() {
    corners.length = 0;

    switch (main.tiling) {
        case 1:
            stampfli();
            break;
        case 2:
            hexagon2();
            break;
                    case 3:
            hexagon3();
            break;

    }

    // determine minimum distance squared between corners
    let minSq = 1e100;
    const length = corners.length;
    for (let i = 0; i < length; i++) {
        const x1 = corners[i].x;
        const y1 = corners[i].y;



    }

};

// drawing the structure
//=======================================

// no final stroke: draw fill and stroke (for overprinting) together
builder.drawOverprintStroke = function(tile) {
    const protoTile = protoTiles[tile.name];
    if ('shape' in protoTile) {
        SVG.createPolygon(tile.cartesianShape, {
            stroke: protoTile.color,
            fill: protoTile.color
        });
    }
};

//find corner with given coordinates or create one
// color

function findCorner(x, y) {
    const length = corners.length;
    for (let i = 0; i < length; i++) {
        let corner = corners[i];
        if ((Math.abs(x - corner.x) < eps) && (Math.abs(y - corner.y) < eps)) {
            return corner;
        }
    }
    let corner = {};
    corners.push(corner);
    corner.x = x;
    corner.y = y;
    corner.connections = [];
    corner.color = -1;
    return corner;
}

function drawWalkThrough() {
    SVG.groupAttributes.stroke = main.lineColor;
    SVG.groupAttributes['stroke-width'] = main.lineWidth;
    SVG.createGroup(SVG.groupAttributes);
    const dotColors = ['#0000aa', '#ff2200', '#ffff00'];
    const cornersLength = corners.length;
    // draw connections
    for (let iFrom = 0; iFrom < cornersLength; iFrom++) {
        const fromCorner = corners[iFrom];
        const toCorners = fromCorner.connections;
        const toCornersLength = toCorners.length;
        for (let iTo = 0; iTo < toCornersLength; iTo++) {
            const toCorner = toCorners[iTo];
            SVG.createPolyline([fromCorner.x, fromCorner.y, toCorner.x, toCorner.y]);
        }
    }
    // draw corners as colored dots
    const fx = corners[0].x;
    const fy = corners[0].y;
    const tx = corners[0].connections[0].x;
    const ty = corners[0].connections[0].y;
    const radius = main.dotSize * Math.sqrt((tx - fx) * (tx - fx) + (ty - fy) * (ty - fy));
    for (let iCorner = 0; iCorner < cornersLength; iCorner++) {
        const corner = corners[iCorner];
        const color = dotColors[corner.color];
        SVG.createCircle(corner.x, corner.y, radius, {
            fill: color
        });
    }
}

builder.drawDots = function(generation) {
    SVG.groupAttributes.stroke = main.lineColor;
    SVG.groupAttributes['stroke-width'] = main.lineWidth;
    SVG.createGroup(SVG.groupAttributes);
    const dotColors = ['#0000dd', '#ff2200', '#ffff00'];
    const cornersLength = corners.length;
    // draw corners as colored dots
    const fx = corners[0].x;
    const fy = corners[0].y;
    //   const tx = corners[0].connections[0].x;
    //   const ty = corners[0].connections[0].y;
    //    const radius = main.dotSize * Math.sqrt((tx - fx) * (tx - fx) + (ty - fy) * (ty - fy));
    const radius = main.dotSize
    for (let iCorner = 0; iCorner < cornersLength; iCorner++) {
        const corner = corners[iCorner];
        const color = dotColors[corner.color];
        SVG.createCircle(corner.x, corner.y, radius, {
            fill: color
        });
    }
}

builder.draw = function() {
    if (main.background) {
        SVG.groupAttributes.fill = main.backgroundColor;
        SVG.groupAttributes.stroke = 'none';
        SVG.createGroup(SVG.groupAttributes);
        SVG.createBackground();
    }

    if (main.drawDots) {
        builder.drawDots();
    }

};