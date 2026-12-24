__putout_processor_yaml({
    "name": "Node CI",
    "on": ["push"],
    "jobs": {
        "build": {
            "runs-on": "ubuntu-latest",
            "steps": [
            {
                "uses": "actions/checkout@v7"
            },
            {
                "uses": "coderaiser/ningen@v1"
            },
            {
                "name": "Lint",
                "run": "redrun fix:lint"
            }
            ]
        }
    }
});
