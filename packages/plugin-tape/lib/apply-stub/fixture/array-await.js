const scripts = {
    coverage: async () => [
        `nyc ${await cutEnv('test', null, null, scripts)}`,
        env,
    ],
};
