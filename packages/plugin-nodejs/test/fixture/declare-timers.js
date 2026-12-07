await setTimeout(1000);

for await (const tick of setInterval(1000))
    console.log(tick);
