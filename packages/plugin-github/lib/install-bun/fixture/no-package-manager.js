__putout_processor_yaml({
    "name": "Strip signatures",
    "on": {
        "pull_request_target": {
            "types": [
                "opened",
                "edited"
            ]
        }
    },
    "permissions": {
        "contents": "read",
        "issues": "write"
    },
    "jobs": {
        "strip": {
            "runs-on": "ubuntu-latest",
            "steps": [
                {
                    "uses": "actions/checkout@v7"
                },
                {
                    "name": "Strip signatures",
                    "run": ".github/strip-signatures"
                }
            ]
        }
    }
});
