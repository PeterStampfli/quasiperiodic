export const twoColorPenroseRhombus = {
    "name": "2 color Penrose rhombus",
    "dots": true,

    "range": 3,
    "center": [0, 0],

    "order": 10,
    "inflation": 2.618,
    "maxGeneration": 5,

    "drawGeneration": 3,

    "initial": "five-fold center",

    "tiles": {
        "narrowLeft": {
            "shape": [
                [],
                [0, 0, 1],
                [0, 0, 1, -1]
            ],
            "overprint": [
                [],
                [0, 0, 1, -1]
            ],
            "border": [],
            "marker": [0.15],
            "color": "#0000cc",
            "substitution": [{
                "name": "wideLeft",
                "origin": [],
                "orientation": 0
            }, {
                "name": "wideRight",
                "origin": [0, 1, 1],
                "orientation": 8
            }, {
                "name": "wideLeft2",
                "origin": [0, 1, 1, 1],
                "orientation": 7
            }, {
                "name": "narrow2",
                "origin": [0, 1],
                "orientation": 4
            }]
        },
        "narrowRight": {
            "shape": [
                [],
                [0, 0, 0, -1],
                [0, 0, 1, -1]
            ],
            "overprint": [
                [],
                [0, 0, 1, -1]
            ],
            "border": [],
            "marker": [0.15],
            "color": "#0000cc",
            "substitution": [{
                "name": "wideLeft",
                "origin": [0, 0, 0, -1, -1],
                "orientation": 2
            }, {
                "name": "wideRight2",
                "origin": [0, 0, -1, -1, -1],
                "orientation": 3
            }, {
                "name": "wideRight",
                "origin": [0],
                "orientation": 0
            }, {
                "name": "narrow2",
                "origin": [0, 0, 0, 0, -1],
                "orientation": 6
            }]
        },
        "narrow": {
            "shape": [
                [],
                [0, 0, 0, -1],
                [0, 0, 1, -1],
                [0, 0, 1]
            ],
            "color": "#0000cc",
            "composition": [{
                "name": "narrowLeft"
            }, {
                "name": "narrowRight",
                "orientation": 0
            }],
            "marker": [0.15]
        },
        "wideLeft": {
            "shape": [
                [],
                [0, 1],
                [0, 1, 0, 0, -1]
            ],
            "overprint": [
                [],
                [0, 1, 0, 0, -1]
            ],
            "angle": 1,
            "border": [],
            "marker": [0.15],
            "color": "#ffff80",
            "substitution": [{
                "name": "wideRight",
                "origin": [1, 1, 1, 0, -1],
                "orientation": 9
            }, {
                "name": "narrowRight2",
                "origin": [1, 1, 1, -1, -1],
                "orientation": 5
            }, {
                "name": "wide2",
                "origin": [1, 1, 1],
                "orientation": 8
            }, {
                "name": "wideRight",
                "origin": [],
                "orientation": 1
            }, {
                "name": "wideLeft2",
                "origin": [1]
            }, {
                "name": "narrow",
                "origin": [1, 1],
                "orientation": 4
            }]
        },
        "wideRight": {
            "shape": [
                [],
                [0, 0, 0, 0, -1],
                [0, 1, 0, 0, -1]
            ],
            "overprint": [
                [],
                [0, 1, 0, 0, -1]
            ],
            "angle": 1,
            "border": [],
            "marker": [0.15],
            "color": "#ffff80",
            "substitution": [{
                "name": "wideLeft",
                "origin": [],
                "orientation": 9
            }, {
                "name": "wideRight2",
                "origin": [1]
            }, {
                "name": "narrow",
                "origin": [1, 0, 0, 0, -1],
                "orientation": 6
            }, {
                "name": "wide2",
                "origin": [1, 0, 0, -1, -1],
                "orientation": 2
            }, {
                "name": "narrowLeft2",
                "origin": [1, 1, 1, -1, -1],
                "orientation": 5
            }, {
                "name": "wideLeft",
                "origin": [1, 1, 0, -1, -1],
                "orientation": 1
            }]
        },
        "wide": {
            "shape": [
                [],
                [0, 0, 0, 0, -1],
                [0, 1, 0, 0, -1],
                [0, 1]
            ],
            "color": "#ffff80",
            "composition": [{
                "name": "wideLeft"
            }, {
                "name": "wideRight",
                "orientation": 0
            }],
            "marker": [0.15]
        },
        "narrowLeft2": {
            "type": 2,
            "shape": [
                [],
                [0, 0, 1],
                [0, 0, 1, -1]
            ],
            "overprint": [
                [],
                [0, 0, 1, -1]
            ],
            "border": [],
            "marker": [0.15],
            "color": "#ffaa99",
            "substitution": [{
                "name": "wideLeft2",
                "origin": [],
                "orientation": 0
            }, {
                "name": "wideRight2",
                "origin": [0, 1, 1],
                "orientation": 8
            }, {
                "name": "wideLeft",
                "origin": [0, 1, 1, 1],
                "orientation": 7
            }, {
                "name": "narrow",
                "origin": [0, 1],
                "orientation": 4
            }]
        },
        "narrowRight2": {
            "type": 2,
            "shape": [
                [],
                [0, 0, 0, -1],
                [0, 0, 1, -1]
            ],
            "overprint": [
                [],
                [0, 0, 1, -1]
            ],
            "border": [],
            "marker": [0.15],
            "color": "#ffaa99",
            "substitution": [{
                "name": "wideLeft2",
                "origin": [0, 0, 0, -1, -1],
                "orientation": 2
            }, {
                "name": "wideRight",
                "origin": [0, 0, -1, -1, -1],
                "orientation": 3
            }, {
                "name": "wideRight2",
                "origin": [0],
                "orientation": 0
            }, {
                "name": "narrow",
                "origin": [0, 0, 0, 0, -1],
                "orientation": 6
            }]
        },
        "narrow2": {
            "type": 2,
            "shape": [
                [],
                [0, 0, 0, -1],
                [0, 0, 1, -1],
                [0, 0, 1]
            ],
            "color": "#ffaa99",
            "composition": [{
                "name": "narrowLeft2"
            }, {
                "name": "narrowRight2",
                "orientation": 0
            }],
            "marker": [0.15]
        },
        "wideLeft2": {
            "type": 2,
            "shape": [
                [],
                [0, 1],
                [0, 1, 0, 0, -1]
            ],
            "overprint": [
                [],
                [0, 1, 0, 0, -1]
            ],
            "angle": 1,
            "border": [],
            "marker": [0.15],
            "color": "#00bb00",
            "substitution": [{
                "name": "wideRight2",
                "origin": [1, 1, 1, 0, -1],
                "orientation": 9
            }, {
                "name": "narrowRight",
                "origin": [1, 1, 1, -1, -1],
                "orientation": 5
            }, {
                "name": "wide",
                "origin": [1, 1, 1],
                "orientation": 8
            }, {
                "name": "wideRight2",
                "origin": [],
                "orientation": 1
            }, {
                "name": "wideLeft",
                "origin": [1]
            }, {
                "name": "narrow2",
                "origin": [1, 1],
                "orientation": 4
            }]
        },
        "wideRight2": {
            "type": 2,
            "shape": [
                [],
                [0, 0, 0, 0, -1],
                [0, 1, 0, 0, -1]
            ],
            "overprint": [
                [],
                [0, 1, 0, 0, -1]
            ],
            "angle": 1,
            "border": [],
            "marker": [0.15],
            "color": "#00bb00",
            "substitution": [{
                "name": "wideLeft2",
                "origin": [],
                "orientation": 9
            }, {
                "name": "wideRight",
                "origin": [1]
            }, {
                "name": "narrow2",
                "origin": [1, 0, 0, 0, -1],
                "orientation": 6
            }, {
                "name": "wide",
                "origin": [1, 0, 0, -1, -1],
                "orientation": 2
            }, {
                "name": "narrowLeft",
                "origin": [1, 1, 1, -1, -1],
                "orientation": 5
            }, {
                "name": "wideLeft2",
                "origin": [1, 1, 0, -1, -1],
                "orientation": 1
            }]
        },
        "wide2": {
            "type": 2,
            "shape": [
                [],
                [0, 0, 0, 0, -1],
                [0, 1, 0, 0, -1],
                [0, 1]
            ],
            "color": "#00bb00",
            "composition": [{
                "name": "wideLeft2"
            }, {
                "name": "wideRight2",
                "orientation": 0
            }],
            "marker": [0.15]
        },
        "five-fold center": {
            "shape": [
                [0, 1],
                [0, 1, 0, 1],
                [0, 0, 0, 1],
                [0, 0, 0, 1, 0, 1],
                [0, 0, 0, 0, 0, 1],
                [0, 0, 0, 0, 0, 1, 0, 1],
                [0, 0, 0, 0, 0, 0, 0, 1],
                [0, 0, 0, 0, 0, 0, 0, 1, 0, 1],
                [0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
                [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1]
            ],
            "color": "#ff00ff",
            "composition": [{
                "name": "wide"
            }, {
                "name": "wide",
                "orientation": 2
            }, {
                "name": "wide",
                "orientation": 4
            }, {
                "name": "wide",
                "orientation": 6
            }, {
                "name": "wide",
                "orientation": 8
            }]
        }
    }
};
twoColorPenroseRhombus.JSONText=JSON.stringify(twoColorPenroseRhombus, null, 2);