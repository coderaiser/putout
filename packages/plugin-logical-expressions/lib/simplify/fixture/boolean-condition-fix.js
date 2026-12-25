if (a && b)
    c();

while (a || b)
    c();

do {
    c();
} while (a && b);

for (; a && b;)
    c();

const d = a && b ? c : e;
const f = !(a && b);
