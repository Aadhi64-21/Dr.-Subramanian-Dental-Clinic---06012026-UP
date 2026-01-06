var APP_DATA = {
  "scenes": [
    {
      "id": "0-reception",
      "name": "Reception",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 0.9138126599488581
      },
      "linkHotspots": [
        {
          "yaw": -0.3244431411249984,
          "pitch": 0.021100876173111516,
          "rotation": 4.71238898038469,
          "target": "1-waiting"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-waiting",
      "name": "Waiting",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 0.9138126599488581
      },
      "linkHotspots": [
        {
          "yaw": 1.2466614690221043,
          "pitch": 0.027594427552578793,
          "rotation": 3.141592653589793,
          "target": "0-reception"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-dental-op-01",
      "name": "Dental op 01",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 0.9138126599488581
      },
      "linkHotspots": [
        {
          "yaw": 0.19664417352865549,
          "pitch": -0.06312693721679175,
          "rotation": 3.141592653589793,
          "target": "3-dental-op-02"
        },
        {
          "yaw": -0.1683140807321557,
          "pitch": -0.05885298059456545,
          "rotation": 0,
          "target": "4-dental-op-03"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-dental-op-02",
      "name": "Dental op 02",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.5968641857804187,
          "pitch": -0.07094457603654547,
          "rotation": 1.5707963267948966,
          "target": "4-dental-op-03"
        },
        {
          "yaw": 0.019524622374040845,
          "pitch": -0.027325868615200477,
          "rotation": 3.141592653589793,
          "target": "2-dental-op-01"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-dental-op-03",
      "name": "Dental op 03",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.993652223541897,
          "pitch": 0.04650081831282904,
          "rotation": 3.141592653589793,
          "target": "3-dental-op-02"
        },
        {
          "yaw": -2.252030150382131,
          "pitch": 0.11127098833994253,
          "rotation": 0,
          "target": "2-dental-op-01"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
