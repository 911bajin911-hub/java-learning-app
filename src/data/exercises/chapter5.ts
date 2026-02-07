import { Exercise } from "@/types/exercise";

export const chapter5Exercises: Exercise[] = [
  {
    type: "multiple_choice",
    id: "5-mc-1",
    question:
      "次のコードの出力結果は何ですか？\n```java\nfor (int i = 0; i < 5; i++) {\n    if (i == 3) continue;\n    System.out.print(i);\n}\n```",
    options: ["01234", "0124", "0123", "012"],
    correctIndexes: [1],
    explanation:
      "`continue` 文は現在の反復をスキップし、次の反復に進みます。`i == 3` のとき `continue` が実行されるため、3 は出力されません。結果は \"0124\" です。`break` とは異なり、ループ自体は終了しません。",
  },
  {
    type: "multiple_choice",
    id: "5-mc-2",
    question:
      "次のコードの出力結果は何ですか？\n```java\nint i = 0;\ndo {\n    System.out.print(i + \" \");\n    i++;\n} while (i < 0);\n```",
    options: ["何も出力されない", "0", "0 ", "無限ループ"],
    correctIndexes: [2],
    explanation:
      "do-while文は条件の評価前に必ず1回はループ本体を実行します。最初の実行で \"0 \" が出力され、`i` が 1 になります。条件 `1 < 0` は false なのでループが終了します。while文との最大の違いは「最低1回は実行される」点です。",
  },
  {
    type: "multiple_choice",
    id: "5-mc-3",
    question:
      "次のコードについて正しい記述はどれですか？\n```java\nfor (int i = 0; i < 10; i++) {\n    for (int j = 0; j < 10; j++) {\n        if (j == 5) break;\n        System.out.print(j);\n    }\n}\n```",
    options: [
      "外側のループも内側のループも終了する",
      "内側のループのみ終了し、外側のループは継続する",
      "コンパイルエラーが発生する",
      "jが5のとき無限ループになる",
    ],
    correctIndexes: [1],
    explanation:
      "`break` 文はラベルなしの場合、最も内側のループのみを終了させます。内側のループで `j == 5` のとき break が実行されると内側のループは終了しますが、外側のループは通常通り継続します。外側のループも終了させたい場合はラベル付き break を使います。",
  },
  {
    type: "multiple_choice",
    id: "5-mc-4",
    question:
      "次のコードの出力結果は何ですか？\n```java\nouter:\nfor (int i = 0; i < 3; i++) {\n    for (int j = 0; j < 3; j++) {\n        if (i == 1 && j == 1) break outer;\n        System.out.print(i + \"\" + j + \" \");\n    }\n}\n```",
    options: [
      "00 01 02 10 11 12 20 21 22",
      "00 01 02 10",
      "00 01 02 10 11",
      "00 01 02",
    ],
    correctIndexes: [1],
    explanation:
      "ラベル付き `break outer` は `outer` ラベルが付いた外側のループ全体を終了させます。`i=0` のとき `j=0,1,2` が出力され（\"00 01 02 \"）、`i=1, j=0` で \"10 \" が出力されます。`i=1, j=1` で `break outer` が実行され、両方のループが終了します。",
  },
  {
    type: "multiple_choice",
    id: "5-mc-5",
    question:
      "次のコードはコンパイルできますか？\n```java\nfor (int i = 0, long j = 0; i < 5; i++) {\n    System.out.println(i + j);\n}\n```",
    options: [
      "コンパイルでき、正常に動作する",
      "コンパイルエラーが発生する",
      "実行時エラーが発生する",
      "無限ループになる",
    ],
    correctIndexes: [1],
    explanation:
      "for文の初期化部で複数の変数を宣言する場合、すべて同じ型でなければなりません。`int i = 0, long j = 0` は `int` と `long` の異なる型を宣言しているためコンパイルエラーです。`int i = 0, j = 0` のように同じ型なら問題ありません。",
  },
  {
    type: "fill_in_blank",
    id: "5-fb-1",
    description:
      "拡張for文（for-each文）を使って配列の全要素を出力するコードを完成させてください。",
    code: `String[] fruits = {"Apple", "Banana", "Cherry"};
for (String fruit ____ fruits) {
    System.out.println(fruit);
}`,
    blanks: [
      { id: "b1", acceptedAnswers: [":"] },
    ],
    explanation:
      "拡張for文（for-each文）は `for (型 変数名 : 配列またはIterable)` の構文で、コレクションや配列のすべての要素を順番に処理します。通常のfor文よりも簡潔で、インデックスの管理ミスを防げます。",
  },
  {
    type: "fill_in_blank",
    id: "5-fb-2",
    description:
      "while文を使って1から10までの合計を計算するコードを完成させてください。",
    code: `int sum = 0;
int i = 1;
____ (i <= 10) {
    sum ____ i;
    i++;
}
System.out.println(sum);`,
    blanks: [
      { id: "b1", acceptedAnswers: ["while"] },
      { id: "b2", acceptedAnswers: ["+="] },
    ],
    explanation:
      "`while` 文は条件がtrueの間ループを繰り返します。`sum += i` は `sum = sum + i` の省略形（複合代入演算子）です。このコードでは 1+2+3+...+10 = 55 が出力されます。",
  },
  {
    type: "fill_in_blank",
    id: "5-fb-3",
    description:
      "for文を使って文字列を逆順に出力するコードを完成させてください。",
    code: `String str = "Hello";
for (int i = str.length() - 1; i ____ 0; i____) {
    System.out.print(str.charAt(i));
}`,
    blanks: [
      { id: "b1", acceptedAnswers: [">="] },
      { id: "b2", acceptedAnswers: ["--"] },
    ],
    explanation:
      "文字列を逆順に出力するには、最後のインデックス（`length() - 1`）から 0 まで逆方向にループします。条件は `i >= 0`（0を含む）で、`i--` でデクリメントします。`charAt(i)` で指定インデックスの文字を取得します。",
  },
  {
    type: "code_writing",
    id: "5-cw-1",
    description:
      "ネストしたfor文を使って、以下のような直角三角形パターンを出力するプログラムを書いてください。\n```\n*\n**\n***\n****\n*****\n```\n5段の三角形を出力してください。",
    starterCode: `public class Triangle {
    public static void main(String[] args) {
        // ここにコードを書いてください

    }
}`,
    expectedOutput: "*\n**\n***\n****\n*****",
    keywords: ["for", "System.out.print", "System.out.println"],
    sampleAnswer: `public class Triangle {
    public static void main(String[] args) {
        for (int i = 1; i <= 5; i++) {
            for (int j = 0; j < i; j++) {
                System.out.print("*");
            }
            System.out.println();
        }
    }
}`,
    explanation:
      "外側のfor文で行数（1〜5）を制御し、内側のfor文で各行に出力する `*` の数を制御します。i行目にはi個の `*` を出力します。`System.out.print` で改行なしに `*` を出力し、内側のループ終了後に `System.out.println()` で改行します。",
  },
  {
    type: "code_writing",
    id: "5-cw-2",
    description:
      "while文を使って、正の整数nの各桁の合計（数字根）を計算するプログラムを書いてください。例：n=1234 の場合、1+2+3+4=10 を出力。",
    starterCode: `public class DigitSum {
    public static void main(String[] args) {
        int n = 1234;
        int sum = 0;
        // ここにwhile文を書いてください

        System.out.println(sum);
    }
}`,
    expectedOutput: "10",
    keywords: ["while", "%", "/"],
    sampleAnswer: `public class DigitSum {
    public static void main(String[] args) {
        int n = 1234;
        int sum = 0;
        while (n > 0) {
            sum += n % 10;
            n /= 10;
        }
        System.out.println(sum);
    }
}`,
    explanation:
      "`n % 10` で最後の桁を取得し、`n /= 10`（`n = n / 10` の省略形）で最後の桁を除去します。これを `n > 0` の間繰り返すことで、すべての桁の合計を計算できます。整数の除算では小数部が切り捨てられる性質を利用しています。",
  },
  // ===== ここから追加問題（15問） =====
  {
    type: "multiple_choice",
    id: "5-mc-6",
    question:
      "次のコードの出力結果は何ですか？\n```java\nfor (int i = 0; i < 3; i++) {\n    for (int j = 0; j < 3; j++) {\n        if (j == 1) continue;\n        System.out.print(i + \"\" + j + \" \");\n    }\n}\n```",
    options: [
      "00 02 10 12 20 22",
      "00 01 10 11 20 21",
      "00 10 20",
      "00 02 10 12 20 22 ",
    ],
    correctIndexes: [3],
    explanation:
      "ラベルなしの `continue` は最も内側のループの現在の反復のみをスキップします。`j == 1` のとき内側のループの残りの処理をスキップして `j = 2` に進みます。外側のループは影響を受けません。各 `i` について `j = 0` と `j = 2` のみ出力されるため、結果は \"00 02 10 12 20 22 \" です。",
  },
  {
    type: "multiple_choice",
    id: "5-mc-7",
    question:
      "次のコードの出力結果は何ですか？\n```java\nint count = 0;\nfor (int i = 0; i < 10; i++) {\n    if (i % 3 == 0) continue;\n    if (i % 5 == 0) break;\n    count++;\n}\nSystem.out.println(count);\n```",
    options: ["3", "4", "5", "6"],
    correctIndexes: [0],
    explanation:
      "ループの流れを追跡します。i=0: 0%3==0でcontinue。i=1: count=1。i=2: count=2。i=3: 3%3==0でcontinue。i=4: count=3。i=5: 5%5==0でbreak。ループ終了。countは3です。continueとbreakが混在する場合、各反復でどちらが先に評価されるかに注意が必要です。",
  },
  {
    type: "multiple_choice",
    id: "5-mc-8",
    question:
      "次のコードの出力結果は何ですか？\n```java\nint x = 10;\nwhile (x > 0) {\n    x -= 3;\n}\nSystem.out.println(x);\n```",
    options: ["0", "-2", "1", "-1"],
    correctIndexes: [1],
    explanation:
      "ループの各反復での x の値: 10→7→4→1→-2。x=1 のとき `1 > 0` は true なので、もう1回 `x -= 3` が実行され x=-2 になります。`-2 > 0` は false なのでループ終了。結果は -2 です。while文の条件はループ本体実行前に評価されるため、x が正確に 0 になるとは限りません。",
  },
  {
    type: "multiple_choice",
    id: "5-mc-9",
    question:
      "次のうち、無限ループになるコードはどれですか？（すべて選択）",
    options: [
      "for (;;) { break; }",
      "while (true) { }",
      "for (int i = 0; i >= 0; i++) { }",
      "do { } while (false);",
    ],
    correctIndexes: [1, 2],
    explanation:
      "選択肢1: `for(;;)` は無限ループですが、直後に `break` があるため1回で終了します。選択肢2: `while(true)` で `break` がないため無限ループです。選択肢3: `i` は 0 から始まり常に増加するため `i >= 0` は常に true です（ただし、int のオーバーフローで最終的には負の値になり終了しますが、実質的に無限ループです）。選択肢4: do-while で条件が false なので1回で終了します。",
  },
  {
    type: "multiple_choice",
    id: "5-mc-10",
    question:
      "次のコードの出力結果は何ですか？\n```java\nouter:\nfor (int i = 0; i < 3; i++) {\n    for (int j = 0; j < 3; j++) {\n        if (j == 1) continue outer;\n        System.out.print(i + \"\" + j + \" \");\n    }\n}\n```",
    options: [
      "00 01 02 10 11 12 20 21 22",
      "00 10 20",
      "00 10 20 ",
      "00 02 10 12 20 22",
    ],
    correctIndexes: [2],
    explanation:
      "ラベル付き `continue outer` は外側のループの次の反復に直接ジャンプします。各 `i` について、`j=0` で出力後、`j=1` で `continue outer` が実行され、内側のループの残り（j=2）をスキップして外側のループの次の `i` に進みます。結果は \"00 10 20 \" です。ラベル付き continue はラベル付き break と混同しやすいので注意が必要です。",
  },
  {
    type: "multiple_choice",
    id: "5-mc-11",
    question:
      "次のコードの出力結果は何ですか？\n```java\nint sum = 0;\nfor (int i = 1; i <= 100; i++) {\n    if (i % 2 != 0) continue;\n    sum += i;\n    if (sum > 20) break;\n}\nSystem.out.println(sum);\n```",
    options: ["20", "30", "12", "42"],
    correctIndexes: [1],
    explanation:
      "奇数はcontinueでスキップされるため、偶数のみが加算されます。i=2: sum=2。i=4: sum=6。i=6: sum=12。i=8: sum=20（20>20はfalse）。i=10: sum=30（30>20はtrue）でbreak。結果は30です。breakの条件判定は加算後に行われるため、sumが正確に20を超えた時点で終了します。",
  },
  {
    type: "multiple_choice",
    id: "5-mc-12",
    question:
      "次のコードの出力結果は何ですか？\n```java\nfor (int i = 0; i < 5; i++) {\n    switch (i) {\n        case 0: System.out.print(\"A\");\n        case 1: System.out.print(\"B\"); break;\n        case 2: System.out.print(\"C\"); break;\n        default: System.out.print(\"D\");\n    }\n}\n```",
    options: ["ABCDD", "ABBCDD", "ABCDD", "ABCDD "],
    correctIndexes: [1],
    explanation:
      "各反復を追跡します。i=0: case 0に一致し\"A\"を出力、breakがないのでcase 1にフォールスルーし\"B\"を出力、breakで終了。i=1: case 1で\"B\"、breakで終了。i=2: case 2で\"C\"、breakで終了。i=3: defaultで\"D\"。i=4: defaultで\"D\"。結果は \"ABBCDD\" です。switch文がループ内にある場合、switchのbreakはswitch文のみを抜けてループは継続します。",
  },
  {
    type: "multiple_choice",
    id: "5-mc-13",
    question:
      "次のfor文の初期化部分として正しいものはどれですか？（すべて選択）",
    options: [
      "for (int i = 0; i < 10; i++)",
      "for (int i = 0, j = 10; i < j; i++, j--)",
      "for (; ; )",
      "for (System.out.println(\"start\"); false; )",
    ],
    correctIndexes: [0, 1, 2, 3],
    explanation:
      "すべて正しい構文です。選択肢1は標準的なfor文。選択肢2は同じ型の変数を複数宣言し、更新部でカンマ演算子を使用。選択肢3は初期化・条件・更新すべてを省略した無限ループ。選択肢4は初期化部に文を記述し（出力が実行される）、条件がfalseなのでループ本体は1回も実行されません。for文の各部分は省略可能で、初期化と更新には任意の式を記述できます。",
  },
  {
    type: "fill_in_blank",
    id: "5-fb-4",
    description:
      "do-while文を使って、ユーザー入力をシミュレートするコードを完成させてください。valueが0になるまで繰り返します。",
    code: `int[] values = {3, 7, 1, 0, 5};
int index = 0;
int total = 0;
____ {
    total += values[index];
    index++;
} ____ (values[index - 1] != 0);
System.out.println(total);`,
    blanks: [
      { id: "b1", acceptedAnswers: ["do"] },
      { id: "b2", acceptedAnswers: ["while"] },
    ],
    explanation:
      "do-while文は `do { ... } while (条件);` の構文で、ループ本体を最低1回実行してから条件を評価します。この例では配列の要素を順に加算し、値が0になったらループを終了します。`values[index - 1]` は直前に読み取った値を参照しています。3+7+1+0=11 が出力されます。",
  },
  {
    type: "fill_in_blank",
    id: "5-fb-5",
    description:
      "for文の更新式でカンマ演算子を使い、2つの変数を同時に操作するコードを完成させてください。",
    code: `for (int i = 0, j = 10; i < j; i++____ j----) {
    System.out.print(i + " " + j + " | ");
}`,
    blanks: [
      { id: "b1", acceptedAnswers: [","] },
    ],
    explanation:
      "for文の更新式（第3部分）ではカンマ(`,`)で区切ることで複数の式を記述できます。`i++, j--` とすることで、各反復で i をインクリメントし j をデクリメントします。i=0,j=10 → i=1,j=9 → ... → i=5,j=5（i<jがfalseで終了）。初期化部と更新部でカンマが使えますが、条件部では使えません。",
  },
  {
    type: "fill_in_blank",
    id: "5-fb-6",
    description:
      "拡張for文を使って二次元配列のすべての要素を出力するコードを完成させてください。",
    code: `int[][] matrix = {{1, 2}, {3, 4}, {5, 6}};
for (int[] row ____ matrix) {
    for (int val ____ row) {
        System.out.print(val + " ");
    }
}`,
    blanks: [
      { id: "b1", acceptedAnswers: [":"] },
      { id: "b2", acceptedAnswers: [":"] },
    ],
    explanation:
      "二次元配列に対する拡張for文では、外側のループで各行（int[]型）を取得し、内側のループで各要素（int型）を取得します。`matrix` の型は `int[][]` なので、各要素は `int[]` 型です。拡張for文はネストして使うことで多次元配列を簡潔に処理できます。",
  },
  {
    type: "fill_in_blank",
    id: "5-fb-7",
    description:
      "ラベル付きbreak文を使って、ネストしたループから一度に抜け出すコードを完成させてください。",
    code: `int[][] data = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
int target = 5;
boolean found = false;
____:
for (int i = 0; i < data.length; i++) {
    for (int j = 0; j < data[i].length; j++) {
        if (data[i][j] == target) {
            found = true;
            ____ search;
        }
    }
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["search"] },
      { id: "b2", acceptedAnswers: ["break"] },
    ],
    explanation:
      "ラベル付きbreak文は `ラベル名: for (...) { ... break ラベル名; }` の構文で、指定されたラベルのループを終了させます。ネストしたループ内から外側のループまで一度に抜けたい場合に使用します。ラベルはループ文の直前に配置し、コロン(`:`)を付けます。",
  },
  {
    type: "code_writing",
    id: "5-cw-3",
    description:
      "FizzBuzzプログラムを書いてください。1から30まで繰り返し、以下のルールで出力してください：\n- 3と5の両方で割り切れる場合：\"FizzBuzz\"\n- 3で割り切れる場合：\"Fizz\"\n- 5で割り切れる場合：\"Buzz\"\n- それ以外：数値そのもの\n各出力はスペースで区切ってください。",
    starterCode: `public class FizzBuzz {
    public static void main(String[] args) {
        // ここにコードを書いてください

    }
}`,
    expectedOutput: "1 2 Fizz 4 Buzz Fizz 7 8 Fizz Buzz 11 Fizz 13 14 FizzBuzz 16 17 Fizz 19 Buzz Fizz 22 23 Fizz Buzz 26 Fizz 28 29 FizzBuzz",
    keywords: ["for", "if", "else", "%"],
    sampleAnswer: `public class FizzBuzz {
    public static void main(String[] args) {
        for (int i = 1; i <= 30; i++) {
            if (i > 1) System.out.print(" ");
            if (i % 3 == 0 && i % 5 == 0) {
                System.out.print("FizzBuzz");
            } else if (i % 3 == 0) {
                System.out.print("Fizz");
            } else if (i % 5 == 0) {
                System.out.print("Buzz");
            } else {
                System.out.print(i);
            }
        }
    }
}`,
    explanation:
      "FizzBuzzは定番のプログラミング問題です。重要なのは「3と5の両方で割り切れる」条件を最初に判定することです。もし `i % 3 == 0` を先に判定すると、15の倍数でも \"Fizz\" と出力されてしまいます。条件の順序が結果に影響する典型例です。`i % 15 == 0` を使っても同じ結果になります。",
  },
  {
    type: "code_writing",
    id: "5-cw-4",
    description:
      "素数判定プログラムを書いてください。2から50までの整数を調べ、素数のみをスペース区切りで出力してください。素数とは1とその数自身以外に約数を持たない2以上の整数です。効率のため、2からその数の平方根までを調べてください。",
    starterCode: `public class PrimeNumbers {
    public static void main(String[] args) {
        // ここにコードを書いてください

    }
}`,
    expectedOutput: "2 3 5 7 11 13 17 19 23 29 31 37 41 43 47",
    keywords: ["for", "if", "break", "boolean", "Math.sqrt"],
    sampleAnswer: `public class PrimeNumbers {
    public static void main(String[] args) {
        boolean first = true;
        for (int num = 2; num <= 50; num++) {
            boolean isPrime = true;
            for (int i = 2; i <= Math.sqrt(num); i++) {
                if (num % i == 0) {
                    isPrime = false;
                    break;
                }
            }
            if (isPrime) {
                if (!first) System.out.print(" ");
                System.out.print(num);
                first = false;
            }
        }
    }
}`,
    explanation:
      "素数判定では、2からその数の平方根までの数で割り切れるかを調べます。割り切れた時点で素数ではないと判定し、breakで内側のループを抜けます。`Math.sqrt(num)` で平方根を求めることで、全数チェックより効率的です。例えば36の約数は 2×18, 3×12, 4×9, 6×6 なので、√36=6 まで調べれば十分です。",
  },
  {
    type: "code_writing",
    id: "5-cw-5",
    description:
      "九九の表を出力するプログラムを書いてください。ネストしたfor文を使用し、以下のフォーマットで出力してください。各値は右寄せ3桁（printf使用可）で、行末に余分なスペースを入れないこと。\n出力例（最初の3行）：\n```\n  1  2  3  4  5  6  7  8  9\n  2  4  6  8 10 12 14 16 18\n  3  6  9 12 15 18 21 24 27\n```",
    starterCode: `public class MultiplicationTable {
    public static void main(String[] args) {
        // ここにコードを書いてください

    }
}`,
    expectedOutput: "（9x9の九九表）",
    keywords: ["for", "System.out.printf", "%3d"],
    sampleAnswer: `public class MultiplicationTable {
    public static void main(String[] args) {
        for (int i = 1; i <= 9; i++) {
            for (int j = 1; j <= 9; j++) {
                System.out.printf("%3d", i * j);
            }
            System.out.println();
        }
    }
}`,
    explanation:
      "ネストしたfor文で外側が行（i=1〜9）、内側が列（j=1〜9）を担当します。`System.out.printf(\"%3d\", i * j)` で3桁の右寄せフォーマットを使います。`%3d` は整数を3文字幅で右寄せ出力するフォーマット指定子です。各行の末尾で `println()` により改行します。printfはC言語スタイルのフォーマット出力で、桁揃えに便利です。",
  },
];
