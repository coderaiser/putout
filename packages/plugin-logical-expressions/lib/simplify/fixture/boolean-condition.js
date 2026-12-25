if (Boolean(a) && b)
    c();

while (Boolean(a) || b)
    c();

do {
    c();
} while (Boolean(a) && b);

for (; Boolean(a) && b;)
    c();

const d = Boolean(a) && b ? c : e;
const f = !(Boolean(a) && b);
