__putout_processor_yaml({
    "name": "Node CI",
    "permissions": {
        "contents": "write"
    },
    "jobs": {
        "build": {
            "runs-on": "ubuntu-latest",
            "steps": [
                {
                    "uses": "actions/checkout@v7"
                },
                {
                    "uses": "EndBug/add-and-commit@v10"
                }
            ]
        }
    }
});

__putout_processor_yaml({
    "name": "Node CI",
    "permissions": {},
    "jobs": {
        "build": {
            "runs-on": "ubuntu-latest",
            "steps": [
                {
                    "uses": "actions/checkout@v7"
                },
                {
                    "uses": "EndBug/add-and-commit@v10"
                }
            ]
        }
    }
});

__putout_processor_yaml({
    "name": "Node CI",
    "jobs": {
        "build": {
            "runs-on": "ubuntu-latest",
            "steps": [
                {
                    "uses": "actions/checkout@v7"
                },
                {
                    "uses": "EndBug/add-and-commit@v10"
                }
            ]
        }
    }
});

__putout_processor_yaml({});
