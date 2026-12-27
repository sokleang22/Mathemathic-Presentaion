// Educational simulation in JavaScript. This is NOT C++ compilation.
function run(id, n) {
  var p = P[id],
    s = [],
    out = "",
    v = {};
  if (!Number.isInteger(n) || n < p.min || n > p.max)
    return { error: "សូមបញ្ចូលចំនួនគត់ពី " + p.min + " ដល់ " + p.max };
  function add(line, node, msg, x) {
    Object.assign(v, x);
    s.push({ line, node, msg: msg || p.explain[line], vars: { ...v }, out });
  }
  add(2, 0);
  if (id === "f") {
    var f = 1n;
    add(4, 1, "", { n });
    add(5, 2, "", { fact: "1", i: 1 });
    for (var i = 1; i <= n; i++) {
      add(6, 3, i + " <= " + n + " ពិត", { i, iteration: i });
      var old = f;
      f *= BigInt(i);
      add(7, 4, "fact = " + old + " × " + i + " = " + f, { fact: String(f) });
      add(6, 5, "i++ → " + (i + 1), { i: i + 1 });
    }
    add(6, 3, "Condition មិនពិត ចេញពី Loop");
    out = "Factorial = " + f;
    add(9, 6);
  } else {
    var C = [];
    add(5, 1, "", { rows: n });
    add(7, 2, "", { i: 0 });
    for (var r = 0; r < n; r++) {
      add(7, 3, r + " < " + n + " ពិត", { i: r });
      C[r] = [];
      out += " ".repeat(n - r - 1);
      add(9, 4, "", { j: 0 });
      for (var j = 0; j <= r; j++) {
        add(9, 5, j + " <= " + r + " ពិត", { j });
        var edge = j === 0 || j === r;
        C[r][j] = edge ? 1 : C[r - 1][j - 1] + C[r - 1][j];
        out += C[r][j] + " ";
        add(
          edge ? 10 : 11,
          6,
          "C[" +
            r +
            "][" +
            j +
            "] = " +
            (edge
              ? "1 (ធាតុខាងចុង)"
              : C[r - 1][j - 1] + " + " + C[r - 1][j] + " = " + C[r][j]),
          { value: C[r][j] },
        );
        add(9, 7, "j++", { j: j + 1 });
      }
      add(9, 5, "ចប់ row " + r);
      out += "\n";
      add(14, 8, "", { i: r + 1 });
    }
    add(7, 3, "Condition មិនពិត");
    add(14, 9, "បង្ហាញត្រីកោណ");
  }
  add(id === "f" ? 10 : 16, p.nodes.length - 1);
  return { out, steps: s };
}
