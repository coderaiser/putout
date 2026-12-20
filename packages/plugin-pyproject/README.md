# @putout/plugin-pyproject [![NPM version][NPMIMGURL]][NPMURL]

[NPMIMGURL]: https://img.shields.io/npm/v/@putout/plugin-pyproject.svg?style=flat&longCache=true
[NPMURL]: https://npmjs.org/package/@putout/plugin-pyproject "npm"

🐊[**Putout**](https://github.com/coderaiser/putout) plugin helps to change `pyproject.toml`.

## Install

```
npm i @putout/plugin-pyproject -D
```

## Rules

All rules are disabled by default, because they need options.

- ✅ [set-version](#set-version);
- ✅ [add-dependency](#add-dependency);
- ✅ [update-dependency](#update-dependency);
- ✅ [remove-dependency](#remove-dependency);
- ✅ [get-value](#get-value);

## Config

```json
{
    "plugins": ["pyproject"],
    "rules": {
        "pyproject/set-version": ["on", {
            "version": "1.0.0"
        }]
    }
}
```

## set-version

Sets `project.version`. Does nothing when `version` is dynamic.

```diff
 [project]
-version = "0.5.4"
+version = "0.5.5"
```

Options:

```json
{
    "version": "0.5.5"
}
```

## add-dependency

Adds a requirement when no array of the file has a dependency with the same name.

Missing tables and keys are created.

```diff
 [project]
-dependencies = ["ruff>=0.6"]
+dependencies = ["ruff>=0.6", "libcst>=1.9"]
```

Options:

```json
{
    "name": "libcst",
    "version": "1.9",
    "exact": false,
    "dev": false,
    "group": ""
}
```

Where the requirement goes:

| Option  | Place                                |
|---------|--------------------------------------|
| none    | `project.dependencies`               |
| `dev`   | `dependency-groups.dev`              |
| `group` | `dependency-groups.<group>`          |

With `exact` the requirement is `==`, otherwise `>=`.

## update-dependency

Updates the version of a requirement in `project.dependencies` and `dependency-groups`.
Keeps the operator (`>=`, `~=`, `==`), extras and markers.

```diff
-dependencies = ["libcst>=1.9", "colorama>=0.4; sys_platform == 'win32'"]
+dependencies = ["libcst>=1.10", "colorama>=0.4; sys_platform == 'win32'"]
```

Options:

```json
{
    "name": "libcst",
    "version": "1.10",
    "exact": false
}
```

## remove-dependency

Removes a requirement from all arrays.

```diff
-dependencies = ["libcst>=1.9", "ruff>=0.6"]
+dependencies = ["ruff>=0.6"]
```

Options:

```json
{
    "name": "libcst"
}
```

## get-value

Does not change the file. Reports a value found by the path as a JSON string, so it can be read from `places`.

```js
const {places} = putout(source, {
    fix: false,
    rules: {
        'pyproject/get-value': ['on', {
            path: ['project', 'name'],
        }],
    },
});

JSON.parse(places[0].message);

// returns
'splin';
```

Options:

```json
{
    "path": ["project", "name"]
}
```

Nothing is reported when the path is absent.

## License

MIT
