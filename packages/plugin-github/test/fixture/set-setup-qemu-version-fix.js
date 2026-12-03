__putout_processor_yaml({
    "name": "Node CI",
    "permissions": {
        "contents": "write"
    },
    "on": [
        "push",
        "pull_request"
    ],
    "jobs": {
        "build": {
            "runs-on": "ubuntu-latest",
            "steps": [{
                "uses": "actions/checkout@v7"
            }, {
                "uses": "oven-sh/setup-bun@v2",
                "with": {
                    "bun-version": "latest"
                }
            }, {
                "name": "Set up QEMU",
                "uses": "docker/setup-qemu-action@v4",
                "with": {
                    "node-version": "${{ matrix.node-version }}"
                }
            }, {
                "name": "Build and push base-image",
                "uses": "docker/build-push-action@v7",
                "with": {
                    "context": "."
                }
            }]
        }
    }
});
