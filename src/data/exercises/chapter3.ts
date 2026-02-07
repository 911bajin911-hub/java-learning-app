import { Exercise } from "@/types/exercise";

export const chapter3Exercises: Exercise[] = [
  {
    type: "multiple_choice",
    id: "3-mc-1",
    question:
      "次のコードの出力結果は何ですか？\n```java\nint a = 10;\nint b = 3;\nSystem.out.println(a / b);\n```",
    options: ["3", "3.33", "3.0", "コンパイルエラー"],
    correctIndexes: [0],
    explanation:
      "整数同士の除算は整数除算となり、小数部は切り捨てられます。`10 / 3` は `3` です。`3.33` を得るには `10.0 / 3` のように少なくとも一方を浮動小数点にします。",
  },
  {
    type: "multiple_choice",
    id: "3-mc-2",
    question: "`%` 演算子（剰余）の結果として正しいものは？ `17 % 5`",
    options: ["2", "3", "3.4", "5"],
    correctIndexes: [0],
    explanation:
      "`17 % 5` は17を5で割った余りです。17 = 5 × 3 + 2 なので、結果は `2` です。",
  },
  {
    type: "fill_in_blank",
    id: "3-fb-1",
    description: "三項演算子を使って、数値が正の場合は\"positive\"、そうでなければ\"non-positive\"と表示するコードを完成させてください。",
    code: `int num = 5;
String result = num > 0 ____ "positive" ____ "non-positive";`,
    blanks: [
      { id: "b1", acceptedAnswers: ["?"] },
      { id: "b2", acceptedAnswers: [":"] },
    ],
    explanation:
      "三項演算子は `条件 ? 真の場合の値 : 偽の場合の値` の形式です。if-elseの簡略版として使えます。",
  },
  {
    type: "multiple_choice",
    id: "3-mc-3",
    question:
      "次の論理演算の結果は？ `true && false || true`",
    options: ["true", "false", "コンパイルエラー", "undefined"],
    correctIndexes: [0],
    explanation:
      "演算子の優先順位は `&&` が `||` より高いです。まず `true && false` → `false`、次に `false || true` → `true` となります。",
  },
  {
    type: "multiple_choice",
    id: "3-mc-4",
    question:
      "`&&` と `&` の違いとして正しいものはどれですか？",
    options: [
      "`&&` は短絡評価、`&` はビット演算のみ",
      "`&&` は短絡評価、`&` は短絡評価しない（両方評価）",
      "違いはない",
      "`&` は論理演算に使えない",
    ],
    correctIndexes: [1],
    explanation:
      "`&&` は短絡評価（左辺がfalseなら右辺を評価しない）を行います。`&` はboolean同士でも使えますが、常に両辺を評価します。",
  },
  {
    type: "fill_in_blank",
    id: "3-fb-2",
    description: "instanceof 演算子を使って変数 obj が String 型かどうか判定してください。",
    code: `Object obj = "Hello";
if (obj ____ String) {
    System.out.println("文字列です");
}`,
    blanks: [{ id: "b1", acceptedAnswers: ["instanceof"] }],
    explanation:
      "`instanceof` 演算子はオブジェクトが特定の型のインスタンスかどうかを確認します。結果は `boolean` 値です。",
  },
  {
    type: "code_writing",
    id: "3-cw-1",
    description:
      "2つの整数 a=15, b=4 に対して、加算、減算、乗算、除算（整数）、剰余の結果をそれぞれ出力するプログラムを書いてください。",
    starterCode: `public class Operators {
    public static void main(String[] args) {
        int a = 15;
        int b = 4;
        // 各演算の結果を出力してください

    }
}`,
    keywords: ["+", "-", "*", "/", "%", "System.out.println"],
    sampleAnswer: `public class Operators {
    public static void main(String[] args) {
        int a = 15;
        int b = 4;
        System.out.println("加算: " + (a + b));
        System.out.println("減算: " + (a - b));
        System.out.println("乗算: " + (a * b));
        System.out.println("除算: " + (a / b));
        System.out.println("剰余: " + (a % b));
    }
}`,
    explanation:
      "整数同士の除算 `15 / 4` は `3`（切り捨て）、剰余 `15 % 4` は `3` です。文字列連結時に `(a + b)` と括弧をつけないと、文字列連結として処理されるので注意。",
  },
  {
    type: "multiple_choice",
    id: "3-mc-5",
    question:
      "次のコードの出力は？\n```java\nint x = 5;\nSystem.out.println(x++);\nSystem.out.println(x);\n```",
    options: ["5と6", "6と6", "5と5", "6と7"],
    correctIndexes: [0],
    explanation:
      "`x++` は後置インクリメントです。式の評価時にはインクリメント前の値（5）が使われ、その後 x が 6 になります。",
  },
  {
    type: "fill_in_blank",
    id: "3-fb-3",
    description: "ビット左シフト演算子を使って、変数 x の値を2倍にしてください。",
    code: `int x = 8;
int doubled = x ____ 1;  // 結果: 16`,
    blanks: [{ id: "b1", acceptedAnswers: ["<<"] }],
    explanation:
      "左ビットシフト `<<` は各ビットを左に移動します。1ビット左シフトは2倍に相当します。`8 << 1` = `16`。",
  },
  {
    type: "multiple_choice",
    id: "3-mc-6",
    question: "次のうち、比較演算子として正しいものをすべて選びなさい。",
    options: ["==", "!=", "=", ">="],
    correctIndexes: [0, 1, 3],
    explanation:
      "`==`（等しい）、`!=`（等しくない）、`>=`（以上）は比較演算子です。`=` は代入演算子であり、比較には使えません。",
  },
  // ======== 以下、追加問題 (15問) ========
  {
    type: "multiple_choice",
    id: "3-mc-7",
    question:
      "次のコードの出力結果はどうなりますか？\n```java\nint x = 5;\nSystem.out.println(++x);\nSystem.out.println(x);\n```",
    options: ["5と6", "6と6", "5と5", "6と7"],
    correctIndexes: [1],
    explanation:
      "`++x` は前置インクリメントです。まず x が6にインクリメントされ、その値（6）が式の結果として使われます。後置の `x++`（既存問題）との違いを理解することが重要です。",
  },
  {
    type: "multiple_choice",
    id: "3-mc-8",
    question:
      "次のコードの出力結果はどうなりますか？\n```java\nint a = 5;\nint b = 2;\nSystem.out.println(a % -b);\nSystem.out.println(-a % b);\n```",
    options: [
      "1 と -1",
      "-1 と 1",
      "1 と 1",
      "-1 と -1",
    ],
    correctIndexes: [0],
    explanation:
      "Javaの剰余演算子 `%` の結果の符号は被除数（左辺）の符号に従います。`5 % -2` は `1`（5は正）、`-5 % 2` は `-1`（-5は負）になります。",
  },
  {
    type: "multiple_choice",
    id: "3-mc-9",
    question:
      "次のコードの出力結果はどうなりますか？\n```java\nint x = 10;\nint y = 0;\nboolean result = (y != 0) && (x / y > 2);\nSystem.out.println(result);\n```",
    options: [
      "true",
      "false",
      "ArithmeticException が発生",
      "コンパイルエラー",
    ],
    correctIndexes: [1],
    explanation:
      "`&&` は短絡評価を行います。`y != 0` が `false` なので、右辺の `x / y > 2` は評価されません。そのためゼロ除算は発生せず、結果は `false` です。`&` を使った場合は右辺も評価されるため、ArithmeticExceptionが発生します。",
  },
  {
    type: "multiple_choice",
    id: "3-mc-10",
    question:
      "次のコードの出力結果はどうなりますか？\n```java\nSystem.out.println(\"結果: \" + 3 + 4);\nSystem.out.println(3 + 4 + \"円\");\n```",
    options: [
      "結果: 34 と 34円",
      "結果: 7 と 7円",
      "結果: 34 と 7円",
      "コンパイルエラー",
    ],
    correctIndexes: [2],
    explanation:
      "`+` 演算子は左から順に評価されます。1行目: `\"結果: \" + 3` → `\"結果: 3\"` → `+ 4` → `\"結果: 34\"`（文字列連結）。2行目: `3 + 4` → `7` → `+ \"円\"` → `\"7円\"`（先に算術加算が行われる）。",
  },
  {
    type: "multiple_choice",
    id: "3-mc-11",
    question:
      "次のビット演算の結果は？ `5 & 3`",
    options: ["1", "7", "5", "3"],
    correctIndexes: [0],
    explanation:
      "ビットAND `&` は各ビットの論理積をとります。5は `101`、3は `011` なので、`101 & 011` = `001` = `1` です。",
  },
  {
    type: "multiple_choice",
    id: "3-mc-12",
    question:
      "次のビット演算の結果は？ `5 | 3`",
    options: ["1", "7", "5", "3"],
    correctIndexes: [1],
    explanation:
      "ビットOR `|` は各ビットの論理和をとります。5は `101`、3は `011` なので、`101 | 011` = `111` = `7` です。",
  },
  {
    type: "multiple_choice",
    id: "3-mc-13",
    question:
      "次のコードの出力結果はどうなりますか？\n```java\nint a = 10;\na += 5;\na -= 3;\na *= 2;\nSystem.out.println(a);\n```",
    options: ["24", "20", "14", "30"],
    correctIndexes: [0],
    explanation:
      "複合代入演算子を順に評価します。`a += 5` → `a = 15`、`a -= 3` → `a = 12`、`a *= 2` → `a = 24`。複合代入演算子 `+=` は `a = a + 5` と同等です。",
  },
  {
    type: "multiple_choice",
    id: "3-mc-14",
    question:
      "次のコードの結果はどうなりますか？\n```java\nbyte b = 10;\nb = b + 1;\n```",
    options: [
      "b は 11 になる",
      "コンパイルエラー（型の不一致）",
      "実行時エラー",
      "b は 10 のまま",
    ],
    correctIndexes: [1],
    explanation:
      "`b + 1` の結果は `int` 型に拡大されます。`int` を `byte` に代入するにはキャストが必要です。`b = (byte)(b + 1)` とするか、`b += 1` を使います。`+=` 演算子は暗黙的にキャストを行うため、こちらはコンパイルエラーになりません。",
  },
  {
    type: "fill_in_blank",
    id: "3-fb-4",
    description:
      "ビットXOR演算子を使って、5と3のXOR結果を計算してください。",
    code: `int a = 5;
int b = 3;
int result = a ____ b;  // 結果: 6`,
    blanks: [{ id: "b1", acceptedAnswers: ["^"] }],
    explanation:
      "ビットXOR `^` は各ビットが異なる場合に1になります。5は `101`、3は `011` なので、`101 ^ 011` = `110` = `6` です。XORは暗号化やスワップなどで使われます。",
  },
  {
    type: "fill_in_blank",
    id: "3-fb-5",
    description:
      "符号なし右シフト演算子を使って、-1を右に1ビットシフトしてください。",
    code: `int x = -1;
int result = x ____ 1;  // 結果: 2147483647 (Integer.MAX_VALUE)`,
    blanks: [{ id: "b1", acceptedAnswers: [">>>"] }],
    explanation:
      "符号なし右シフト `>>>` は符号ビットに関係なく左側を0で埋めます。`-1` は全ビットが1（`11111...1`）で、`>>> 1` すると `01111...1` = `2147483647`（Integer.MAX_VALUE）になります。`>>` は算術右シフトで符号ビットで埋めます。",
  },
  {
    type: "fill_in_blank",
    id: "3-fb-6",
    description:
      "複合代入演算子を使って、変数 x の値を 3 で割った余りを x に代入してください。",
    code: `int x = 17;
x ____ 3;  // x は 2 になる`,
    blanks: [{ id: "b1", acceptedAnswers: ["%="] }],
    explanation:
      "`x %= 3` は `x = x % 3` と同じ意味です。`17 % 3` = `2` なので、x は 2 になります。複合代入演算子には `+=`, `-=`, `*=`, `/=`, `%=`, `&=`, `|=`, `^=`, `<<=`, `>>=`, `>>>=` があります。",
  },
  {
    type: "fill_in_blank",
    id: "3-fb-7",
    description:
      "ビット反転（NOT）演算子を使って変数 x の全ビットを反転してください。",
    code: `int x = 0;
int result = ____x;  // 結果: -1`,
    blanks: [{ id: "b1", acceptedAnswers: ["~"] }],
    explanation:
      "ビット反転演算子 `~` は全ビットを反転します。`~0` は全ビットが1、つまり2の補数表現で `-1` になります。一般に `~n = -(n+1)` です。",
  },
  {
    type: "code_writing",
    id: "3-cw-2",
    description:
      "2つの整数変数 a と b の値を、第3の変数を使わずに入れ替えるプログラムを書いてください。XOR演算子を使用してください。入れ替え前と後の値を出力すること。",
    starterCode: `public class XorSwap {
    public static void main(String[] args) {
        int a = 10;
        int b = 25;
        System.out.println("入れ替え前: a=" + a + ", b=" + b);
        // ここにXORを使ったスワップコードを書いてください

        System.out.println("入れ替え後: a=" + a + ", b=" + b);
    }
}`,
    keywords: ["^=", "^"],
    sampleAnswer: `public class XorSwap {
    public static void main(String[] args) {
        int a = 10;
        int b = 25;
        System.out.println("入れ替え前: a=" + a + ", b=" + b);
        a ^= b;
        b ^= a;
        a ^= b;
        System.out.println("入れ替え後: a=" + a + ", b=" + b);
    }
}`,
    explanation:
      "XOR演算の性質 `x ^ x = 0` と `x ^ 0 = x` を利用したスワップです。`a ^= b` → aにa^bを格納、`b ^= a` → bに元のaを取得、`a ^= b` → aに元のbを取得。一時変数が不要ですが、同じ変数に対して使うと0になるので注意。",
  },
  {
    type: "code_writing",
    id: "3-cw-3",
    description:
      "整数 n を受け取り、以下をすべてビット演算で判定・計算するプログラムを書いてください。\n1. n が偶数かどうか（ビットANDで判定）\n2. n を2倍にする（左シフトで計算）\n3. n を4で割る（右シフトで計算）\nn = 20 として結果を出力してください。",
    starterCode: `public class BitOperations {
    public static void main(String[] args) {
        int n = 20;
        // ここにコードを書いてください

    }
}`,
    keywords: ["&", "<<", ">>", "System.out.println"],
    sampleAnswer: `public class BitOperations {
    public static void main(String[] args) {
        int n = 20;
        // 偶数判定: 最下位ビットが0なら偶数
        boolean isEven = (n & 1) == 0;
        System.out.println(n + "は偶数: " + isEven);
        // 2倍: 左に1ビットシフト
        int doubled = n << 1;
        System.out.println(n + "の2倍: " + doubled);
        // 4で割る: 右に2ビットシフト
        int quartered = n >> 2;
        System.out.println(n + " / 4 = " + quartered);
    }
}`,
    explanation:
      "ビット演算は算術演算より高速です。`n & 1` で最下位ビットを取得し偶奇判定、`n << k` で 2^k 倍、`n >> k` で 2^k で割る（切り捨て）ことができます。これらはパフォーマンスが重要な場面で使われます。",
  },
  {
    type: "code_writing",
    id: "3-cw-4",
    description:
      "3つの整数変数 a, b, c を宣言し、三項演算子をネスト（入れ子）して3つの中で最大の値を求めるプログラムを書いてください。a=15, b=28, c=12 とし、結果を出力してください。",
    starterCode: `public class MaxOfThree {
    public static void main(String[] args) {
        int a = 15, b = 28, c = 12;
        // ここに三項演算子を使ったコードを書いてください

    }
}`,
    keywords: ["?", ":", "System.out.println"],
    sampleAnswer: `public class MaxOfThree {
    public static void main(String[] args) {
        int a = 15, b = 28, c = 12;
        int max = (a > b) ? ((a > c) ? a : c) : ((b > c) ? b : c);
        System.out.println("最大値: " + max);
    }
}`,
    explanation:
      "三項演算子をネストすることで、複数の値の比較を1つの式で行えます。まず a と b を比較し、大きい方と c を比較します。可読性を考慮して、複雑な場合は if-else を使うべきですが、試験ではネストされた三項演算子の読解力が問われます。",
  },
];
