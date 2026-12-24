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
                "name": "Use Node.js ${{ matrix.node-version }}",
                "uses": "actions/setup-node@v7",
                "with": {
                    "node-version": "${{ matrix.node-version }}"
                }
            }, {
                "name": "Install Redrun",
                "run": "bun i redrun madrun -g --no-save"
            }, {
                "name": "Install",
                "run": "bun i --no-save"
            }, {
                "name": "Init Madrun",
                "run": "madrun --init"
            }, {
                "name": "Bootstrap",
                "run": "redrun bootstrap"
            }, {
                "name": "Lint AI",
                "uses": "coderaiser/ningen@v1"
            }, {
                "name": "Lint",
                "run": "redrun lint"
            }, {
                "name": "Coverage",
                "run": "redrun coverage report"
            }, {
                "name": "Coveralls",
                "uses": "coverallsapp/github-action@v2",
                "continue-on-error": true,
                "with": {
                    "github-token": "${{ secrets.GITHUB_TOKEN }}"
                }
            }]
        }
    }
});
