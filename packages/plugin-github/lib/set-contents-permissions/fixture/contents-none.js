__putout_processor_yaml({
    "name": "hello",
    "permissions": {
        "contents": "none"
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
