var P = {
  f: {
    title: "Exercise 03: Factorial",
    intro:
      "Factorial គឺជាផលគុណនៃចំនួនគត់ពី 1 ដល់ n ប្រើក្នុងការរាប់ Permutation។",
    problem: "បញ្ចូលចំនួនគត់ n (0–20) រួចគណនា n! ។",
    math: "n! = 1 × 2 × … × n\n0! = 1\n5! = 120",
    algo: [
      "ទទួល Input n",
      "កំណត់ fact = 1, i = 1",
      "ពិនិត្យ Condition i <= n",
      "fact = fact × i",
      "បង្កើន i រួចធ្វើ Loop ម្តងទៀត",
      "បង្ហាញ fact",
    ],
    pseudo:
      "READ n\nfact ← 1\nFOR i ← 1 TO n\n  fact ← fact × i\nEND FOR\nPRINT fact",
    summary:
      "Loop គុណលទ្ធផលចាស់ជាមួយ i ម្តងមួយ។ ពេល n = 0 Loop មិនដំណើរការ ដូច្នេះ fact = 1។",
    practice: "គណនា 7! ដោយដៃ រួចផ្ទៀងផ្ទាត់ជាមួយ Simulator។",
    def: 5,
    min: 0,
    max: 20,
    code: `#include <iostream>
using namespace std;
int main() {
    int n;
    cin >> n;
    unsigned long long fact = 1;
    for (int i = 1; i <= n; i++) {
        fact = fact * i;
    }
    cout << "Factorial = " << fact << endl;
    return 0;
}`,
    explain: [
      "បញ្ចូល Library សម្រាប់ Input/Output",
      "ប្រើ namespace std",
      "Function main គឺជាចំណុចចាប់ផ្តើម",
      "ប្រកាស Variable n",
      "អានតម្លៃ n",
      "កំណត់ fact = 1",
      "Loop ពី i = 1 ដល់ n",
      "គុណ fact ជាមួយ i",
      "បញ្ចប់ Loop",
      "បង្ហាញលទ្ធផល",
      "បញ្ចប់កម្មវិធី",
      "ចប់ Function main",
    ],
    nodes: [
      ["o", "Start"],
      ["io", "Input n"],
      ["r", "fact = 1, i = 1"],
      ["d", "i <= n ?"],
      ["r", "fact = fact * i"],
      ["r", "i++"],
      ["io", "Output fact"],
      ["o", "End"],
    ],
    back: [5, 3],
    exit: [3, 6],
  },
  p: {
    title: "Exercise 07: Pascal's Triangle",
    intro:
      "Pascal’s Triangle ជាត្រីកោណលេខ ដែលប្រើក្នុង Combination និង Binomial Theorem។",
    problem: "បញ្ចូលចំនួន rows (1–15) រួចបង្ហាញត្រីកោណ។",
    math: "C(i,0) = C(i,i) = 1\nC(i,j) = C(i-1,j-1) + C(i-1,j)",
    algo: [
      "ទទួល Input rows",
      "Outer Loop សម្រាប់ row i",
      "Inner Loop សម្រាប់ column j",
      "ធាតុដំបូង និងចុងក្រោយ = 1",
      "ធាតុកណ្តាល = ផលបូកពីរធាតុពី row មុន",
      "បង្ហាញ row",
    ],
    pseudo:
      "READ rows\nFOR i ← 0 TO rows-1\n  FOR j ← 0 TO i\n    IF j=0 OR j=i: C[i][j] ← 1\n    ELSE C[i][j] ← C[i-1][j-1] + C[i-1][j]\n    PRINT C[i][j]",
    summary: "Nested Loop បង្កើត row និង column ដោយប្រើតម្លៃពី row មុន។",
    practice: "រកធាតុកណ្តាលនៃ row ទី 7 (i = 6)។",
    def: 5,
    min: 1,
    max: 15,
    code: `#include <iostream>
#include <string>
using namespace std;
int main() {
    int rows;
    cin >> rows;
    long long C[15][15];
    for (int i = 0; i < rows; i++) {
        cout << string(rows - i - 1, ' ');
        for (int j = 0; j <= i; j++) {
            if (j == 0 || j == i) C[i][j] = 1;
            else C[i][j] = C[i-1][j-1] + C[i-1][j];
            cout << C[i][j] << ' ';
        }
        cout << endl;
    }
    return 0;
}`,
    explain: [
      "Library Input/Output",
      "Library string",
      "ប្រើ namespace std",
      "Function main",
      "ប្រកាស rows",
      "អាន rows (1–15)",
      "Array ទុកតម្លៃ",
      "Outer Loop សម្រាប់ rows",
      "បោះ space ដើម្បីតម្រឹម",
      "Inner Loop សម្រាប់ columns",
      "ធាតុខាងចុង = 1",
      "ធាតុកណ្តាល = ផលបូកពី row មុន",
      "បង្ហាញតម្លៃ",
      "ចប់ Inner Loop",
      "ចុះបន្ទាត់",
      "ចប់ Outer Loop",
      "បញ្ចប់កម្មវិធី",
      "ចប់ main",
    ],
    nodes: [
      ["o", "Start"],
      ["io", "Input rows"],
      ["r", "i = 0"],
      ["d", "i < rows ?"],
      ["r", "j = 0"],
      ["d", "j <= i ?"],
      ["r", "set C[i][j]"],
      ["r", "j++"],
      ["r", "i++"],
      ["io", "Output triangle"],
      ["o", "End"],
    ],
    back: [7, 5, 8, 3],
    exit: [5, 8, 3, 9],
  },
};
