__putout_processor_yaml({
    "permissions": {
        "contents": "write"
    }
});

__putout_processor_yaml({
    "name": "Node CI",
    "permissions": {}
});

__putout_processor_yaml({
    "name": "Node CI",
    "permissions": {
        "contents": "write"
    },
    "jobs": {
        "build": {
            "runs-on": "ubuntu-latest",
            "steps": [{
                "uses": "EndBug/add-and-commit@v10",
                "continue-on-error": true
            }]
        }
    }
});

__putout_processor_yaml({});
