import { Exercise } from "@/types/exercise";

export const chapter2Exercises: Exercise[] = [
  {
    type: "multiple_choice",
    id: "2-mc-1",
    question: "Javaのプリミティブ型として正しいものをすべて選びなさい。",
    options: ["int", "String", "boolean", "double"],
    correctIndexes: [0, 2, 3],
    explanation:
      "`int`, `boolean`, `double` はプリミティブ型です。`String` は参照型（クラス）です。プリミティブ型は8種類: byte, short, int, long, float, double, boolean, char。",
  },
  {
    type: "multiple_choice",
    id: "2-mc-2",
    question: "`int` 型の範囲として正しいものはどれですか？",
    options: [
      "-128 ~ 127",
      "-32768 ~ 32767",
      "-2,147,483,648 ~ 2,147,483,647",
      "制限なし",
    ],
    correctIndexes: [2],
    explanation:
      "`int` は32ビット整数で、-2^31 ~ 2^31-1 の範囲です。-128~127 は `byte`、-32768~32767 は `short` の範囲です。",
  },
  {
    type: "fill_in_blank",
    id: "2-fb-1",
    description: "ローカル変数型推論を使って整数変数を宣言してください。",
    code: `____ number = 42;`,
    blanks: [{ id: "b1", acceptedAnswers: ["var"] }],
    explanation:
      "Java 10以降、`var` キーワードでローカル変数の型を推論できます。コンパイラが右辺の値から型を推測します。",
  },
  {
    type: "multiple_choice",
    id: "2-mc-3",
    question:
      "次のコードの結果はどうなりますか？\n```java\nint x = 10;\ndouble y = x;\nSystem.out.println(y);\n```",
    options: ["10", "10.0", "コンパイルエラー", "実行時エラー"],
    correctIndexes: [1],
    explanation:
      "`int` から `double` への変換は暗黙的な拡大変換（widening）が行われます。`10` は `10.0` として出力されます。",
  },
  {
    type: "fill_in_blank",
    id: "2-fb-2",
    description: "long型のリテラルを正しく記述してください。",
    code: `long bigNumber = 10000000000____;`,
    blanks: [{ id: "b1", acceptedAnswers: ["L", "l"] }],
    explanation:
      "`long` 型のリテラルには接尾辞 `L`（または `l`）が必要です。大文字 `L` が推奨されます（小文字 `l` は数字の `1` と紛らわしいため）。",
  },
  {
    type: "multiple_choice",
    id: "2-mc-4",
    question:
      "次のコードはコンパイルできますか？\n```java\nint a = 3.14;\n```",
    options: [
      "コンパイル成功（aは3になる）",
      "コンパイルエラー（型の不一致）",
      "コンパイル成功（aは3.14になる）",
      "実行時エラー",
    ],
    correctIndexes: [1],
    explanation:
      "`double` から `int` への変換は縮小変換（narrowing）であり、明示的なキャストが必要です。`int a = (int) 3.14;` とすればコンパイルできます。",
  },
  {
    type: "code_writing",
    id: "2-cw-1",
    description:
      "8種類のプリミティブ型すべての変数を宣言し、適切な値を代入してください。各変数を System.out.println で出力してください。",
    starterCode: `public class PrimitiveTypes {
    public static void main(String[] args) {
        // 8種類のプリミティブ型の変数を宣言してください

    }
}`,
    keywords: ["byte", "short", "int", "long", "float", "double", "boolean", "char"],
    sampleAnswer: `public class PrimitiveTypes {
    public static void main(String[] args) {
        byte b = 127;
        short s = 32000;
        int i = 2000000000;
        long l = 9000000000L;
        float f = 3.14f;
        double d = 3.141592653589;
        boolean bool = true;
        char c = 'A';

        System.out.println("byte: " + b);
        System.out.println("short: " + s);
        System.out.println("int: " + i);
        System.out.println("long: " + l);
        System.out.println("float: " + f);
        System.out.println("double: " + d);
        System.out.println("boolean: " + bool);
        System.out.println("char: " + c);
    }
}`,
    explanation:
      "Javaのプリミティブ型は8種類です。`long` には `L`、`float` には `f` の接尾辞が必要です。`char` はシングルクォーテーションで囲みます。",
  },
  {
    type: "multiple_choice",
    id: "2-mc-5",
    question: "`char` 型で扱える値はどれですか？（すべて選択）",
    options: ["'A'", "'\\n'", "'\\u0041'", "\"A\""],
    correctIndexes: [0, 1, 2],
    explanation:
      "`char` はシングルクォーテーションで囲んだ1文字、エスケープシーケンス、Unicode表記を扱えます。ダブルクォーテーションの `\"A\"` は `String` 型です。",
  },
  {
    type: "fill_in_blank",
    id: "2-fb-3",
    description: "明示的な型変換（キャスト）を使って double を int に変換してください。",
    code: `double pi = 3.14;
int intPi = (____)pi;`,
    blanks: [{ id: "b1", acceptedAnswers: ["int"] }],
    explanation:
      "縮小変換にはキャスト演算子 `(型名)` が必要です。小数部は切り捨てられ、`intPi` は `3` になります。",
  },
  {
    type: "multiple_choice",
    id: "2-mc-6",
    question: "次のうち、`var` が使えない場面はどれですか？",
    options: [
      "メソッド内のローカル変数",
      "forループの変数",
      "クラスのフィールド（インスタンス変数）",
      "try-with-resourcesの変数",
    ],
    correctIndexes: [2],
    explanation:
      "`var` はローカル変数でのみ使用可能です。クラスのフィールド、メソッドの引数、戻り値の型には使えません。",
  },
  // ======== 以下、追加問題 (15問) ========
  {
    type: "multiple_choice",
    id: "2-mc-7",
    question:
      "次のコードの出力結果はどうなりますか？\n```java\nString s1 = \"Hello\";\nString s2 = \"Hello\";\nString s3 = new String(\"Hello\");\nSystem.out.println(s1 == s2);\nSystem.out.println(s1 == s3);\n```",
    options: [
      "true と true",
      "true と false",
      "false と false",
      "false と true",
    ],
    correctIndexes: [1],
    explanation:
      "文字列リテラルはString Poolで共有されるため `s1 == s2` は `true` です。`new String()` は新しいオブジェクトを作成するため `s1 == s3` は `false` です。`==` は参照の比較であり、内容の比較には `equals()` を使います。",
  },
  {
    type: "multiple_choice",
    id: "2-mc-8",
    question:
      "次のコードの結果はどうなりますか？\n```java\nbyte b = 127;\nb++;\nSystem.out.println(b);\n```",
    options: ["128", "-128", "コンパイルエラー", "実行時エラー（オーバーフロー例外）"],
    correctIndexes: [1],
    explanation:
      "`byte` の最大値は127です。インクリメントするとオーバーフローが発生し、-128になります（2の補数表現）。Javaでは整数のオーバーフローで例外は発生しません。",
  },
  {
    type: "multiple_choice",
    id: "2-mc-9",
    question:
      "次のうち、コンパイルエラーになるものはどれですか？",
    options: [
      "float f = 3.14f;",
      "float f = 3.14;",
      "double d = 3.14;",
      "double d = 3.14f;",
    ],
    correctIndexes: [1],
    explanation:
      "`3.14` はデフォルトで `double` リテラルです。`float` 型の変数に代入するには、`3.14f` のように `f` 接尾辞をつけるか、`(float)3.14` とキャストする必要があります。`double` に `float` を代入するのは拡大変換なので問題ありません。",
  },
  {
    type: "multiple_choice",
    id: "2-mc-10",
    question:
      "次のコードの出力結果はどうなりますか？\n```java\nchar c = 'A';\nint num = c;\nSystem.out.println(num);\n```",
    options: ["A", "65", "コンパイルエラー", "0"],
    correctIndexes: [1],
    explanation:
      "`char` は内部的にUnicode値（符号なし16ビット整数）として保持されます。`'A'` のUnicode値は65です。`char` から `int` への変換は暗黙的な拡大変換が行われます。",
  },
  {
    type: "multiple_choice",
    id: "2-mc-11",
    question:
      "次のうち、正しいリテラルの記述をすべて選びなさい。",
    options: [
      "int hex = 0xFF;",
      "int bin = 0b1010;",
      "int oct = 077;",
      "int underscore = 1_000_000;",
    ],
    correctIndexes: [0, 1, 2, 3],
    explanation:
      "Javaでは16進数リテラル（`0x`）、2進数リテラル（`0b`）、8進数リテラル（先頭`0`）がサポートされています。Java 7以降、数値リテラル内でアンダースコア `_` を区切りとして使えます。",
  },
  {
    type: "multiple_choice",
    id: "2-mc-12",
    question:
      "次のコードはコンパイルできますか？\n```java\nvar x;\nx = 10;\n```",
    options: [
      "コンパイル成功し、xはint型になる",
      "コンパイルエラー（varは初期化が必要）",
      "コンパイル成功し、xはObject型になる",
      "実行時エラー",
    ],
    correctIndexes: [1],
    explanation:
      "`var` を使う場合、宣言と同時に初期化が必要です。初期化がないとコンパイラは型を推論できないため、コンパイルエラーになります。`var x = 10;` なら正しくコンパイルできます。",
  },
  {
    type: "multiple_choice",
    id: "2-mc-13",
    question:
      "次のコードの出力結果はどうなりますか？\n```java\nString str = null;\nSystem.out.println(str);\n```",
    options: [
      "空行が出力される",
      "null と表示される",
      "NullPointerException が発生する",
      "コンパイルエラー",
    ],
    correctIndexes: [1],
    explanation:
      "`System.out.println(null参照)` は文字列 `\"null\"` を出力します。`println` メソッド内で `String.valueOf()` が呼ばれ、nullの場合は `\"null\"` という文字列に変換されます。",
  },
  {
    type: "multiple_choice",
    id: "2-mc-14",
    question:
      "Javaのプリミティブ型のデフォルト値について、正しいものをすべて選びなさい。（クラスフィールドの場合）",
    options: [
      "int のデフォルト値は 0",
      "boolean のデフォルト値は false",
      "char のデフォルト値は '\\u0000'",
      "double のデフォルト値は null",
    ],
    correctIndexes: [0, 1, 2],
    explanation:
      "クラスフィールド（インスタンス変数・static変数）はデフォルト値で初期化されます。整数型は `0`、浮動小数点型は `0.0`、`boolean` は `false`、`char` は `'\\u0000'`（null文字）です。プリミティブ型のデフォルトは `null` にはなりません。なお、ローカル変数にはデフォルト値が設定されないため、初期化が必須です。",
  },
  {
    type: "fill_in_blank",
    id: "2-fb-4",
    description:
      "float型のリテラルを正しく記述してください。",
    code: `float temperature = 36.5____;`,
    blanks: [{ id: "b1", acceptedAnswers: ["f", "F"] }],
    explanation:
      "`float` 型のリテラルには接尾辞 `f`（または `F`）が必要です。付けない場合、`36.5` は `double` リテラルとして扱われ、`float` への代入でコンパイルエラーになります。",
  },
  {
    type: "fill_in_blank",
    id: "2-fb-5",
    description:
      "定数（変更不可の変数）を宣言するキーワードを入力してください。",
    code: `____ double PI = 3.14159;`,
    blanks: [{ id: "b1", acceptedAnswers: ["final"] }],
    explanation:
      "`final` キーワードを付けると、その変数は一度代入した後に値を変更できなくなります。定数名は慣例として大文字のスネークケース（例: `MAX_VALUE`）で記述します。",
  },
  {
    type: "fill_in_blank",
    id: "2-fb-6",
    description:
      "アンダースコアを使って読みやすい数値リテラルを記述してください。100万を表します。",
    code: `int million = 1____000____000;`,
    blanks: [
      { id: "b1", acceptedAnswers: ["_"] },
      { id: "b2", acceptedAnswers: ["_"] },
    ],
    explanation:
      "Java 7以降、数値リテラル内でアンダースコア `_` を桁区切りとして使用できます。ただし、先頭・末尾・小数点の隣・接尾辞（L, f）の前には使えません。",
  },
  {
    type: "fill_in_blank",
    id: "2-fb-7",
    description:
      "String型の変数を宣言し、文字列の長さを取得するメソッドを呼び出してください。",
    code: `String message = "Hello, Java!";
int len = message.____();`,
    blanks: [{ id: "b1", acceptedAnswers: ["length"] }],
    explanation:
      "`String` クラスの `length()` メソッドで文字列の長さ（文字数）を取得できます。配列の場合は `length`（フィールド、括弧なし）であることに注意してください。",
  },
  {
    type: "code_writing",
    id: "2-cw-2",
    description:
      "int型の変数 `a = 256` を byte型にキャストして結果を出力するプログラムを書いてください。また、なぜその結果になるのかコメントで説明してください。",
    starterCode: `public class CastDemo {
    public static void main(String[] args) {
        int a = 256;
        // ここにコードを書いてください

    }
}`,
    keywords: ["byte", "cast", "System.out.println"],
    sampleAnswer: `public class CastDemo {
    public static void main(String[] args) {
        int a = 256;
        // byte型にキャスト（下位8ビットのみ残る）
        byte b = (byte) a;
        // 256は2進数で100000000（9ビット）
        // byteは8ビットなので下位8ビット00000000 = 0になる
        System.out.println("int: " + a);
        System.out.println("byte: " + b);
    }
}`,
    explanation:
      "`int` を `byte` にキャストすると、下位8ビットだけが残ります。256の2進表現は `100000000` で、下位8ビットは `00000000`（= 0）です。縮小変換ではデータの損失が発生する可能性があります。",
  },
  {
    type: "code_writing",
    id: "2-cw-3",
    description:
      "文字列「Java」と整数 17 と文字列「Silver」を結合して「Java17Silver」と出力するプログラムを書いてください。さらに、数値同士の加算結果も表示してください（例: 10 + 20 = 30）。文字列連結の優先順位に注意すること。",
    starterCode: `public class StringConcat {
    public static void main(String[] args) {
        // ここにコードを書いてください

    }
}`,
    keywords: ["System.out.println", "+"],
    sampleAnswer: `public class StringConcat {
    public static void main(String[] args) {
        System.out.println("Java" + 17 + "Silver");
        System.out.println("10 + 20 = " + (10 + 20));
    }
}`,
    explanation:
      "文字列 + 数値は文字列連結になります。`\"Java\" + 17` は `\"Java17\"`、さらに `+ \"Silver\"` で `\"Java17Silver\"` になります。算術加算を行うには `(10 + 20)` のように括弧で囲む必要があります。",
  },
  {
    type: "code_writing",
    id: "2-cw-4",
    description:
      "各プリミティブ型のラッパークラスを使って、文字列から数値に変換するプログラムを書いてください。\"123\" を int に、\"3.14\" を double に、\"true\" を boolean に変換して出力してください。",
    starterCode: `public class WrapperDemo {
    public static void main(String[] args) {
        String intStr = "123";
        String doubleStr = "3.14";
        String boolStr = "true";
        // ここにコードを書いてください

    }
}`,
    keywords: ["Integer.parseInt", "Double.parseDouble", "Boolean.parseBoolean", "System.out.println"],
    sampleAnswer: `public class WrapperDemo {
    public static void main(String[] args) {
        String intStr = "123";
        String doubleStr = "3.14";
        String boolStr = "true";

        int i = Integer.parseInt(intStr);
        double d = Double.parseDouble(doubleStr);
        boolean b = Boolean.parseBoolean(boolStr);

        System.out.println("int: " + i);
        System.out.println("double: " + d);
        System.out.println("boolean: " + b);
    }
}`,
    explanation:
      "各プリミティブ型にはラッパークラス（Integer, Double, Boolean等）があり、`parseXxx()` メソッドで文字列からプリミティブ型に変換できます。不正な文字列の場合は `NumberFormatException` がスローされます。",
  },
];
