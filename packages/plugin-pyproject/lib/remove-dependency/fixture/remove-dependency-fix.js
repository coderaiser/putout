__putout_processor_toml({
    "project": {
        "dependencies": [
            "colorama>=0.4; sys_platform == 'win32'"
        ]
    },
    "dependency-groups": {
        "dev": ["ruff>=0.6", {
            "include-group": "test"
        }]
    }
});
