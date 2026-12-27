__putout_processor_yaml({
    "permissions": {
        "contents": "write"
    }
});

__putout_processor_yaml({
    "name":  "Node CI",
    "permissions": {
    }
});

__putout_processor_yaml({
    "name":  "Node CI",
    "jobs": {
        "build": {
            "runs-on": "ubuntu-latest",
            "steps": [{
                "uses": "EndBug/add-and-commit@v10"
            }]
        }
    }
});

__putout_processor_yaml({
});