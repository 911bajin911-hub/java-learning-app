import { Chapter } from "@/types/lesson";

export const chapter2: Chapter = {
  id: 2,
  title: "変数とデータ型",
  phase: 1,
  description: "データの種類と変数の使い方",
  sections: [
    {
      id: "2-1",
      title: "変数の宣言と初期化",
      content: `## 変数の宣言と初期化

変数はデータを格納するための名前付きの箱です。Javaでは変数を使う前に必ず**宣言**する必要があります。

### 変数の宣言

\`\`\`java
// 変数の宣言（型 変数名;）
int age;
String name;
double price;
\`\`\`

### 変数の初期化

\`\`\`java
// 宣言と同時に初期化
int age = 25;
String name = "太郎";
double price = 1980.5;

// 宣言後に初期化
int score;
score = 100;
\`\`\`

### 複数変数の宣言

\`\`\`java
// 同じ型の変数を1行で宣言できる
int x, y, z;
int a = 1, b = 2, c = 3;

// 注意：以下は x が int, y は宣言されない（コンパイルエラーではないが注意）
// int x, y は両方 int 型になる
int x = 10, y = 20;
\`\`\`

### ローカル変数の初期化ルール

**ローカル変数**（メソッド内で宣言された変数）は、使用する前に必ず初期化が必要です。

\`\`\`java
public class InitDemo {
    // インスタンス変数はデフォルト値が設定される
    int instanceVar;         // デフォルト値: 0
    String instanceStr;      // デフォルト値: null
    boolean instanceBool;    // デフォルト値: false

    public void method() {
        int localVar;
        // System.out.println(localVar); // コンパイルエラー！初期化されていない

        localVar = 10;
        System.out.println(localVar); // OK: 初期化済み
    }
}
\`\`\`

### 変数名の命名規則

Javaの変数名には以下のルールがあります。

- 先頭文字: 英字、\`_\`（アンダースコア）、\`$\`（ドルマーク）が使用可能
- 2文字目以降: 上記に加えて数字も使用可能
- **予約語**（\`int\`, \`class\`, \`for\` など）は使えない
- 大文字と小文字は区別される（\`name\` と \`Name\` は別の変数）

\`\`\`java
// 有効な変数名
int _count = 0;
int $price = 100;
int myAge = 25;
int MAX_SIZE = 100;

// 無効な変数名
// int 1st = 1;      // 数字で始まっている
// int my-name = ""; // ハイフンは使えない
// int class = 0;    // 予約語
\`\`\`

### 試験のポイント

- ローカル変数は**必ず初期化してから使用**すること
- インスタンス変数・クラス変数はデフォルト値が自動設定される
- 変数名に使える文字のルールを正確に覚えること`,
    },
    {
      id: "2-2",
      title: "プリミティブ型（8種類）",
      content: `## プリミティブ型（8種類）

Javaには8つのプリミティブ型（基本データ型）があります。
これらはオブジェクトではなく、値そのものをスタックメモリに格納します。

### 8つのプリミティブ型一覧

| 型名 | サイズ | 範囲 | デフォルト値 | 分類 |
|:---|:---|:---|:---|:---|
| \`byte\` | 8bit | -128 ~ 127 | 0 | 整数型 |
| \`short\` | 16bit | -32,768 ~ 32,767 | 0 | 整数型 |
| \`int\` | 32bit | -2^31 ~ 2^31-1 | 0 | 整数型 |
| \`long\` | 64bit | -2^63 ~ 2^63-1 | 0L | 整数型 |
| \`float\` | 32bit | IEEE 754 単精度 | 0.0f | 浮動小数点型 |
| \`double\` | 64bit | IEEE 754 倍精度 | 0.0d | 浮動小数点型 |
| \`char\` | 16bit | 0 ~ 65,535 (Unicode) | '\\u0000' | 文字型 |
| \`boolean\` | - | true / false | false | 論理型 |

### 整数型

\`\`\`java
byte b = 127;           // 8bit: -128 ~ 127
short s = 32000;        // 16bit
int i = 2_000_000_000;  // 32bit（整数リテラルのデフォルト型）
long l = 9_000_000_000L; // 64bit（L または l を付ける）

// int のリテラルは自動的に byte, short に代入可能（範囲内なら）
byte b2 = 100;   // OK: 100 は byte の範囲内
// byte b3 = 200; // コンパイルエラー: 200 は byte の範囲外
\`\`\`

### 浮動小数点型

\`\`\`java
float f = 3.14f;    // float には f/F を付ける必要がある
double d = 3.14;    // 小数リテラルのデフォルト型は double
double d2 = 3.14d;  // d/D は省略可能

// float に double リテラルは代入できない
// float f2 = 3.14;  // コンパイルエラー！ 3.14 は double 型
float f3 = 3.14f;    // OK
float f4 = (float) 3.14; // OK: キャスト
\`\`\`

### 文字型

\`\`\`java
char c1 = 'A';          // シングルクォートで囲む
char c2 = 65;           // 整数値でも指定可能（65 = 'A'）
char c3 = '\\u0041';     // Unicode エスケープ（'A'）
char c4 = '\\n';         // エスケープシーケンス（改行）

// char は符号なし整数（0 ~ 65535）として計算にも使える
char c5 = 'A';
int ascii = c5;          // 65
char c6 = (char)(c5 + 1); // 'B'
\`\`\`

### 論理型

\`\`\`java
boolean isActive = true;
boolean isFinished = false;

// Javaでは 0 や 1 を boolean として扱えない
// boolean b = 0;     // コンパイルエラー！
// boolean b = 1;     // コンパイルエラー！
// if (1) { }         // コンパイルエラー！（C言語との違い）
\`\`\`

### デフォルト値の確認

\`\`\`java
public class DefaultValues {
    // インスタンス変数にはデフォルト値が設定される
    byte b;       // 0
    short s;      // 0
    int i;        // 0
    long l;       // 0L
    float f;      // 0.0f
    double d;     // 0.0
    char c;       // '\\u0000'（空文字）
    boolean bool; // false

    public void printDefaults() {
        System.out.println("byte: " + b);       // 0
        System.out.println("short: " + s);      // 0
        System.out.println("int: " + i);        // 0
        System.out.println("long: " + l);       // 0
        System.out.println("float: " + f);      // 0.0
        System.out.println("double: " + d);     // 0.0
        System.out.println("char: [" + c + "]"); // [ ]
        System.out.println("boolean: " + bool); // false
    }
}
\`\`\`

### 試験のポイント

- 8つのプリミティブ型のサイズと範囲を暗記すること
- \`long\` リテラルの \`L\` サフィックス、\`float\` リテラルの \`f\` サフィックスは必須
- \`boolean\` に整数は代入できない（C/C++との違い）
- \`char\` は**符号なし**整数型であることに注意`,
    },
    {
      id: "2-3",
      title: "参照型",
      content: `## 参照型

参照型はオブジェクトへの参照（アドレス）を格納する型です。
プリミティブ型以外のすべての型は参照型に分類されます。

### 参照型の種類

- **クラス型**: \`String\`, \`Integer\`, ユーザー定義クラスなど
- **インターフェース型**: \`List\`, \`Comparable\` など
- **配列型**: \`int[]\`, \`String[]\` など
- **列挙型（enum）**: \`DayOfWeek\` など

### プリミティブ型と参照型の違い

\`\`\`java
// プリミティブ型: 変数に値そのものを格納
int a = 10;
int b = a;    // 値のコピー
b = 20;
System.out.println(a); // 10（a は変わらない）

// 参照型: 変数にオブジェクトへの参照を格納
int[] arr1 = {1, 2, 3};
int[] arr2 = arr1;  // 参照のコピー（同じオブジェクトを指す）
arr2[0] = 99;
System.out.println(arr1[0]); // 99（arr1 も変わる！）
\`\`\`

### メモリ上の違い

\`\`\`
プリミティブ型:
  スタック
  ┌─────┐
  │ a=10│  ← 値そのものがスタックに格納
  └─────┘

参照型:
  スタック          ヒープ
  ┌─────┐         ┌─────────────┐
  │ arr ────────→ │ [1, 2, 3]   │
  └─────┘         └─────────────┘
  ↑ 参照(アドレス)    ↑ 実際のオブジェクト
\`\`\`

### null

参照型の変数には \`null\` を代入できます。\`null\` は「何も参照していない」状態を表します。

\`\`\`java
String str = null;  // OK: 参照型に null は代入可能
// int num = null;  // コンパイルエラー: プリミティブ型に null は不可

// null の参照型に対してメソッドを呼ぶと NullPointerException
if (str != null) {
    System.out.println(str.length());
}
\`\`\`

### String型

\`String\` は参照型ですが、特別な扱いを受けるクラスです。

\`\`\`java
// リテラルで生成（文字列プールに格納される）
String s1 = "Hello";
String s2 = "Hello";
System.out.println(s1 == s2);      // true（同じ文字列プールの参照）
System.out.println(s1.equals(s2)); // true（内容が同じ）

// new で生成（ヒープに新しいオブジェクトを作成）
String s3 = new String("Hello");
System.out.println(s1 == s3);      // false（異なるオブジェクト）
System.out.println(s1.equals(s3)); // true（内容は同じ）
\`\`\`

### 参照の等価性と同値性

\`\`\`java
// == は参照の比較（同じオブジェクトかどうか）
// equals() は内容の比較（値が同じかどうか）

String a = new String("Java");
String b = new String("Java");

System.out.println(a == b);       // false（異なるオブジェクト）
System.out.println(a.equals(b));  // true（内容が同じ）
\`\`\`

### 試験のポイント

- プリミティブ型は「値」を保持し、参照型は「参照（アドレス）」を保持する
- \`null\` はプリミティブ型には代入できない
- \`==\` と \`equals()\` の違いを正確に理解すること
- 文字列プール（String Pool）の仕組みは頻出`,
    },
    {
      id: "2-4",
      title: "リテラル",
      content: `## リテラル

リテラルとは、ソースコード中に直接記述された値のことです。
Javaではさまざまな形式のリテラルを使用できます。

### 整数リテラル

\`\`\`java
// 10進数（そのまま記述）
int decimal = 42;

// 2進数（0b または 0B で始まる）
int binary = 0b101010;  // 42

// 8進数（0 で始まる）
int octal = 052;        // 42

// 16進数（0x または 0X で始まる）
int hex = 0x2A;         // 42

// long 型リテラル（L または l を付ける）
long bigNum = 100_000_000_000L;
\`\`\`

### 数値リテラルのアンダースコア区切り

Java 7以降、数値リテラルの桁区切りに \`_\`（アンダースコア）を使用できます。

\`\`\`java
// 読みやすさのためにアンダースコアを使用
int million = 1_000_000;
long creditCard = 1234_5678_9012_3456L;
float pi = 3.14_15_92f;
int binary = 0b1010_0101;

// アンダースコアを置けない場所
// int invalid1 = _100;     // 変数名として解釈される
// int invalid2 = 100_;     // 末尾はNG
// float invalid3 = 3._14;  // 小数点の直後はNG
// float invalid4 = 3_.14;  // 小数点の直前はNG
// int invalid5 = 0_x2A;    // プレフィックスの途中はNG
// long invalid6 = 100_L;   // サフィックスの直前はNG
\`\`\`

### 浮動小数点リテラル

\`\`\`java
double d1 = 3.14;       // 標準的な小数
double d2 = 3.14d;      // d/D サフィックス（省略可能）
double d3 = 314e-2;     // 指数表記（3.14と同じ）
double d4 = .5;         // 0.5と同じ

float f1 = 3.14f;       // f/F サフィックス（必須）
float f2 = 314e-2f;     // 指数表記 + float
\`\`\`

### 文字リテラルと文字列リテラル

\`\`\`java
// 文字リテラル（char型、シングルクォート）
char c1 = 'A';
char c2 = '\\n';        // エスケープシーケンス
char c3 = '\\u0041';    // Unicode（'A'）

// 文字列リテラル（String型、ダブルクォート）
String s1 = "Hello, Java!";
String s2 = "Line1\\nLine2"; // エスケープシーケンス含む
\`\`\`

### エスケープシーケンス

| シーケンス | 意味 |
|:---|:---|
| \`\\n\` | 改行 |
| \`\\t\` | タブ |
| \`\\\\\` | バックスラッシュ |
| \`\\"\` | ダブルクォート |
| \`\\'\` | シングルクォート |
| \`\\r\` | キャリッジリターン |
| \`\\uXXXX\` | Unicode文字 |

### テキストブロック（Java 13以降）

\`\`\`java
// 従来の複数行文字列
String old = "line 1\\n" +
             "line 2\\n" +
             "line 3\\n";

// テキストブロック（Java 13+）
String textBlock = """
        line 1
        line 2
        line 3
        """;

// テキストブロックのインデント制御
String html = """
        <html>
            <body>
                <p>Hello</p>
            </body>
        </html>
        """;
// 閉じの """ の位置がインデントの基準になる
\`\`\`

### boolean リテラルと null リテラル

\`\`\`java
boolean t = true;   // true リテラル
boolean f = false;  // false リテラル

String s = null;    // null リテラル（参照型のみ）
\`\`\`

### 試験のポイント

- 2進数(\`0b\`)、8進数(\`0\`)、16進数(\`0x\`)の各プレフィックスを覚えること
- アンダースコアを置ける場所・置けない場所のルールは頻出
- テキストブロックのインデント制御の仕組みを理解すること`,
    },
    {
      id: "2-5",
      title: "型変換（暗黙的・明示的）",
      content: `## 型変換（暗黙的・明示的）

異なる型同士の代入や演算を行う場合、型変換（キャスト）が必要になることがあります。
Javaの型変換には**暗黙的変換（拡大変換）**と**明示的変換（縮小変換）**があります。

### 暗黙的型変換（拡大変換・ワイドニング）

小さい型から大きい型への変換は自動的に行われます。データの損失がないためです。

\`\`\`java
// 拡大変換の方向:
// byte → short → int → long → float → double
//                  ↑
//         char ───┘

byte b = 10;
short s = b;    // byte → short（自動変換）
int i = s;      // short → int（自動変換）
long l = i;     // int → long（自動変換）
float f = l;    // long → float（自動変換）※精度が落ちる可能性あり
double d = f;   // float → double（自動変換）

char c = 'A';   // 65
int ci = c;     // char → int（自動変換）
\`\`\`

### 明示的型変換（縮小変換・ナローイング）

大きい型から小さい型への変換は明示的なキャストが必要です。

\`\`\`java
double d = 3.99;
int i = (int) d;        // 3（小数部が切り捨てられる）
System.out.println(i);  // 3

long l = 1000;
int j = (int) l;        // OK

int big = 130;
byte b = (byte) big;    // -126（オーバーフロー！）
// 130 のバイナリ: 10000010 → byte として解釈すると -126
\`\`\`

### 整数リテラルの代入

\`\`\`java
// int リテラルは、範囲内なら byte/short に直接代入可能
byte b1 = 100;     // OK: 100 は byte の範囲内
byte b2 = 127;     // OK: byte の最大値
// byte b3 = 128;  // コンパイルエラー: byte の範囲外

short s1 = 30000;  // OK: short の範囲内
// short s2 = 40000; // コンパイルエラー: short の範囲外
\`\`\`

### 演算時の自動型昇格

演算を行う際、オペランドは自動的に型が昇格（プロモーション）されます。

\`\`\`java
// ルール1: byte, short, char は演算時に int に昇格する
byte b1 = 10;
byte b2 = 20;
// byte b3 = b1 + b2;  // コンパイルエラー！ b1 + b2 は int 型
int result = b1 + b2;   // OK
byte b3 = (byte)(b1 + b2); // OK: 明示的キャスト

// ルール2: 一方が long なら、もう一方も long に昇格
int i = 10;
long l = 20L;
long sum = i + l;  // int + long → long

// ルール3: 一方が float なら、もう一方も float に昇格
int x = 10;
float f = 3.5f;
float fResult = x + f;  // int + float → float

// ルール4: 一方が double なら、もう一方も double に昇格
float f2 = 3.5f;
double d = 2.5;
double dResult = f2 + d;  // float + double → double
\`\`\`

### 複合代入演算子と暗黙的キャスト

\`\`\`java
byte b = 10;
// b = b + 5;    // コンパイルエラー！ b + 5 は int 型
b += 5;          // OK！ b = (byte)(b + 5) と同等
b++;             // OK！ 暗黙的キャストが行われる

short s = 100;
// s = s * 2;    // コンパイルエラー！
s *= 2;          // OK！ 暗黙的キャスト
\`\`\`

### 試験のポイント

- 拡大変換の方向（\`byte → short → int → long → float → double\`）を覚える
- \`byte + byte\` の結果は \`int\` になる（自動型昇格）
- 複合代入演算子（\`+=\`, \`*=\` 等）は暗黙的キャストを含む
- \`long → float\` は拡大変換だが精度が失われる可能性がある`,
    },
    {
      id: "2-6",
      title: "var（ローカル変数型推論）",
      content: `## var（ローカル変数型推論）

Java 10で導入された \`var\` を使うと、ローカル変数の型をコンパイラに推論させることができます。

### 基本的な使い方

\`\`\`java
// 従来の書き方
String message = "Hello";
int count = 42;
List<String> list = new ArrayList<>();

// var を使った書き方
var message = "Hello";         // String と推論される
var count = 42;                // int と推論される
var list = new ArrayList<String>(); // ArrayList<String> と推論される
\`\`\`

### var が使える場所

\`var\` は**ローカル変数**の宣言でのみ使用できます。

\`\`\`java
public class VarDemo {
    // var field = "NG";  // コンパイルエラー: フィールドには使えない

    // public var method() { } // コンパイルエラー: 戻り値型には使えない

    // public void method(var param) { } // コンパイルエラー: 引数には使えない

    public void validUsage() {
        // ローカル変数の宣言（OK）
        var name = "太郎";
        var age = 25;
        var scores = new int[]{90, 85, 70};

        // for文の変数（OK）
        for (var i = 0; i < 10; i++) {
            System.out.println(i);
        }

        // 拡張for文の変数（OK）
        var list = List.of("A", "B", "C");
        for (var item : list) {
            System.out.println(item);
        }

        // try-with-resources の変数（OK）
        try (var reader = new java.io.FileReader("test.txt")) {
            // ...
        } catch (Exception e) {
            // ...
        }
    }
}
\`\`\`

### var が使えない場合

\`\`\`java
public void invalidUsage() {
    // 初期化子がないとコンパイルエラー
    // var x;              // NG: 型を推論できない

    // null での初期化はコンパイルエラー
    // var obj = null;     // NG: 型を推論できない

    // ラムダ式の直接代入はコンパイルエラー
    // var func = () -> "hello";  // NG: 関数型インターフェースの型が不明

    // 配列初期化子の直接使用はコンパイルエラー
    // var arr = {1, 2, 3};       // NG: 型を推論できない
    var arr = new int[]{1, 2, 3}; // OK: new int[] を付ければOK
}
\`\`\`

### var の型推論の注意点

\`\`\`java
// var は右辺の型をそのまま推論する
var num = 10;         // int（Integer ではない）
var decimal = 3.14;   // double（float ではない）
var ch = 'A';         // char

// ダイヤモンド演算子との組み合わせに注意
var list1 = new ArrayList<String>();  // ArrayList<String>
var list2 = new ArrayList<>();        // ArrayList<Object>（推論不可！）

// メソッドの戻り値で推論
var now = LocalDateTime.now();  // LocalDateTime
var str = "test".toUpperCase(); // String
\`\`\`

### var は予約語ではない

\`\`\`java
// var は「予約型名」であり、予約語ではない
// そのため変数名としても使用可能（ただし推奨しない）
var var = "これは有効なコードです";  // コンパイル可能

// ただしクラス名やインターフェース名としては使えない
// class var { } // コンパイルエラー
\`\`\`

### 試験のポイント

- \`var\` が使えるのは**ローカル変数の宣言のみ**（フィールド、引数、戻り値型は不可）
- \`var\` には必ず初期化子が必要（\`var x;\` は不可）
- \`var x = null;\` はコンパイルエラー
- \`var\` は予約語ではなく「予約型名」である
- ダイヤモンド演算子(\`<>\`)と \`var\` の組み合わせに注意`,
    },
  ],
};
