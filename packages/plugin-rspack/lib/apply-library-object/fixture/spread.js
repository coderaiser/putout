const {stdout} = spawnSync(cliPath, [...args, '--show-config', '--no-server'], {
    encoding: 'utf8',
    env: {
        ...process.env,
        ...env,
        HOME: home,
    },
});
