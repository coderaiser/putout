__putout_processor_toml({
    "project": {
        "name": "splin",
        "dependencies": ["libcst>=1.9", "rich>=13"],
        "urls": {
            "Repository": "https://github.com/coderaiser/splin"
        }
    },
    "tool": {
        "poe": {
            "tasks": {
                "test": "pytest",
                "fix:lint": {
                    "sequence": ["a", "b"]
                }
            }
        }
    }
});
