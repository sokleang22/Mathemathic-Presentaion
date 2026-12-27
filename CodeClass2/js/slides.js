// Angkor University slides. Edit names and text here.
var AU=[
 [
  "ក្របមុខ",
  "<section id=\"cover\" data-transition=\"fade\"><div style=\"position:absolute;left:0;top:0;width:1920px;height:760px;background:#8d99c4\"><p style=\"position:absolute;left:1440px;top:40px;width:440px;color:#1c2557\">[ដាក់រូបសាលានៅទីនេះ]</p></div>\n<div class=\"logo\" style=\"left:810px;top:60px;width:300px;height:300px;border-radius:150px\"><p style=\"margin-top:120px\">Logo សាលា</p></div>\n<h1 style=\"position:absolute;left:0;top:400px;width:1920px;font-size:100px\">សាកលវិទ្យាល័យ អង្គរ</h1>\n<h1 style=\"position:absolute;left:0;top:590px;width:1920px;font-size:80px\">ANGKOR UNIVERSITY</h1>\n<div style=\"position:absolute;left:0;top:760px;width:1920px;height:320px;background:#253783;border-top:40px solid #4f64c0;box-sizing:border-box;display:flex;justify-content:space-around;align-items:center\"><h2 style=\"font-size:52px\">គុណភាព<br>QUALITY</h2><h2 style=\"font-size:52px\">ពុទ្ធិ<br>KNOWLEDGE</h2><h2 style=\"font-size:52px\">សីលធម៌<br>MORALITY</h2></div></section>",
  1
 ],
 [
  "ប្រធានបទ",
  "<section id=\"topic\" data-transition=\"fade\"><div class=\"top\"><h2>ប្រធានបទស្រាវជ្រាវ</h2></div><div class=\"logo\"><p>Logo</p></div><div class=\"box l\"><p>មុខវិជ្ជា C++ Programming</p><h3>Factorial និង Pascal's Triangle</h3><p>ស្វែងយល់ពី Algorithm, Loop និងកូដ C++ ម្តងមួយជំហាន</p></div><div class=\"box r\"><h3>ព័ត៌មានអ្នកបង្ហាញ</h3><p>សាស្ត្រាចារ្យ៖ [ឈ្មោះ]</p><p>សិស្សបង្ហាញ៖ [ឈ្មោះ]</p></div><div class=\"foot\"><p style=\"left:64px\">ទំព័រទី ២</p><p class=\"m\">គុណភាព ពុទ្ធិ សីលធម៌</p><p style=\"left:1530px\">www.angkor.edu.kh</p></div></section>",
  1
 ],
 [
  "Factorial",
  "<section id=\"fact\" data-transition=\"fade\"><div class=\"top\"><h2>Factorial គឺជាអ្វី?</h2></div><div class=\"logo\"><p>Logo</p></div><div class=\"box l\"><h3>និយមន័យ</h3><p>n! គឺជាផលគុណនៃចំនួនគត់ពី 1 ដល់ n</p><p class=\"big\">n! = 1 × 2 × … × n</p><p class=\"big\">5! = 120</p><p>ចំណាំ៖ 0! = 1</p></div><div class=\"box r\"><h3>Algorithm</h3><ul><li>ទទួល Input n</li><li>កំណត់ fact = 1</li><li>Loop i ពី 1 ដល់ n</li><li>គណនា fact = fact × i</li><li>បង្ហាញ fact</li></ul></div><div class=\"foot\"><p style=\"left:64px\">ទំព័រទី ៣</p><p class=\"m\">គុណភាព ពុទ្ធិ សីលធម៌</p><p style=\"left:1530px\">www.angkor.edu.kh</p></div></section>",
  1
 ],
 [
  "កូដ Factorial",
  "<section id=\"ftrace\" data-transition=\"fade\"><div class=\"top\"><h2>ការពន្យល់កូដ Factorial</h2></div><div class=\"logo\"><p>Logo</p></div><div class=\"box l\"><h3>C++ Code</h3><p class=\"code\">int&nbsp;n;<br>cin&nbsp;>>&nbsp;n;<br>unsigned&nbsp;long&nbsp;long&nbsp;fact&nbsp;=&nbsp;1;<br>for&nbsp;(int&nbsp;i&nbsp;=&nbsp;1;&nbsp;i&nbsp;&lt;=&nbsp;n;&nbsp;i++)&nbsp;{<br>&nbsp;&nbsp;&nbsp;&nbsp;fact&nbsp;=&nbsp;fact&nbsp;*&nbsp;i;<br>}<br>cout&nbsp;&lt;&lt;&nbsp;fact;</p><p>fact ត្រូវចាប់ផ្តើមពី 1 ព្រោះបើចាប់ពី 0 លទ្ធផលគុណនឹងស្មើ 0 ជានិច្ច</p></div><div class=\"box r\"><h3>ពេល n = 5</h3><ul><li>i = 1៖ 1 × 1 = 1</li><li>i = 2៖ 1 × 2 = 2</li><li>i = 3៖ 2 × 3 = 6</li><li>i = 4៖ 6 × 4 = 24</li><li>i = 5៖ 24 × 5 = 120</li><li>i = 6៖ Condition i &lt;= n មិនពិត ចេញពី Loop</li></ul></div><div class=\"foot\"><p style=\"left:64px\">ទំព័រទី ៤</p><p class=\"m\">គុណភាព ពុទ្ធិ សីលធម៌</p><p style=\"left:1530px\">www.angkor.edu.kh</p></div></section>",
  1
 ],
 [
  "Pascal's Triangle",
  "<section id=\"pascal\" data-transition=\"fade\"><div class=\"top\"><h2>Pascal's Triangle គឺជាអ្វី?</h2></div><div class=\"logo\"><p>Logo</p></div><div class=\"box l\"><h3>ច្បាប់បង្កើត</h3><ul><li>ធាតុដំបូង និងចុងក្រោយនៃ row ស្មើ 1</li><li>ធាតុកណ្តាល = ផលបូកពីរធាតុខាងលើ</li></ul><p class=\"big\">C(i,j) = C(i−1,j−1) + C(i−1,j)</p><p>ឧទាហរណ៍៖ C(4,2) = 3 + 3 = 6</p></div><div class=\"box r\"><h3>5 rows</h3><p class=\"big\">1</p><p class=\"big\">1   1</p><p class=\"big\">1   2   1</p><p class=\"big\">1   3   3   1</p><p class=\"big\">1   4   6   4   1</p></div><div class=\"foot\"><p style=\"left:64px\">ទំព័រទី ៥</p><p class=\"m\">គុណភាព ពុទ្ធិ សីលធម៌</p><p style=\"left:1530px\">www.angkor.edu.kh</p></div></section>",
  1
 ],
 [
  "កូដ Pascal",
  "<section id=\"pcode\" data-transition=\"fade\"><div class=\"top\"><h2>ការពន្យល់កូដ Pascal</h2></div><div class=\"logo\"><p>Logo</p></div><div class=\"box l\"><h3>Nested Loop</h3><p class=\"code\">long&nbsp;long&nbsp;C[15][15];<br>for&nbsp;(int&nbsp;i=0;&nbsp;i&lt;rows;&nbsp;i++)&nbsp;{<br>&nbsp;&nbsp;for&nbsp;(int&nbsp;j=0;&nbsp;j&lt;=i;&nbsp;j++)&nbsp;{<br>&nbsp;&nbsp;&nbsp;&nbsp;if&nbsp;(j==0&nbsp;||&nbsp;j==i)<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;C[i][j]&nbsp;=&nbsp;1;<br>&nbsp;&nbsp;&nbsp;&nbsp;else<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;C[i][j]&nbsp;=&nbsp;C[i-1][j-1]<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;+&nbsp;C[i-1][j];<br>&nbsp;&nbsp;&nbsp;&nbsp;cout&nbsp;&lt;&lt;&nbsp;C[i][j]&nbsp;&lt;&lt;&nbsp;\"&nbsp;\";<br>&nbsp;&nbsp;}<br>&nbsp;&nbsp;cout&nbsp;&lt;&lt;&nbsp;endl;<br>}</p></div><div class=\"box r\"><h3>ពន្យល់</h3><ul><li>rows ត្រូវនៅចន្លោះ 1 ដល់ 15</li><li>Outer Loop (i) គ្រប់គ្រង row</li><li>Inner Loop (j) គ្រប់គ្រង column</li><li>if ដាក់លេខ 1 នៅខាងចុង</li><li>else បូកតម្លៃពី row មុន</li><li>endl ចុះបន្ទាត់ថ្មី</li></ul></div><div class=\"foot\"><p style=\"left:64px\">ទំព័រទី ៦</p><p class=\"m\">គុណភាព ពុទ្ធិ សីលធម៌</p><p style=\"left:1530px\">www.angkor.edu.kh</p></div></section>",
  1
 ],
 [
  "សន្និដ្ឋាន",
  "<section id=\"sum\" data-transition=\"fade\"><div class=\"top\"><h2>សេចក្តីសន្និដ្ឋាន</h2></div><div class=\"logo\"><p>Logo</p></div><div class=\"box l\"><h3>អ្វីដែលបានរៀន</h3><ul><li>Factorial ប្រើ Loop មួយ</li><li>Pascal ប្រើ Nested Loop និង Array</li><li>Condition កំណត់ថា Loop ត្រូវបន្តឬឈប់</li></ul></div><div class=\"box r\"><h3>លំហាត់</h3><ul><li>គណនា 7!</li><li>សរសេរ row បន្ទាប់ពី 1 4 6 4 1</li><li>ហេតុអ្វី 0! = 1?</li></ul><p>អរគុណ! តើមានសំណួរទេ?</p></div><div class=\"foot\"><p style=\"left:64px\">ទំព័រទី ៧</p><p class=\"m\">គុណភាព ពុទ្ធិ សីលធម៌</p><p style=\"left:1530px\">www.angkor.edu.kh</p></div></section>",
  1
 ]
];
